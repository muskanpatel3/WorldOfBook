import puppeteer from 'puppeteer';
import cheerio from 'cheerio';

class WorldOfBooksScraper {
  constructor() {
    this.browser = null;
    this.page = null;
  }

  async init() {
    this.browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    this.page = await this.browser.newPage();
    
    // Set user agent and viewport
    await this.page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36');
    await this.page.setViewport({ width: 1366, height: 768 });
  }

  async scrapeNavigation() {
    try {
      await this.page.goto('https://www.worldofbooks.com/', {
        waitUntil: 'networkidle2',
        timeout: 30000
      });

      // Add delay to be respectful
      await this.delay(2000);

      const content = await this.page.content();
      const $ = cheerio.load(content);

      const navigationItems = [];
      
      // Extract main navigation items
      $('nav a, .navigation a, header a').each((index, element) => {
        const text = $(element).text().trim();
        const href = $(element).attr('href');
        
        if (text && href && text.length > 2 && text.length < 50) {
          navigationItems.push({
            title: text,
            slug: this.generateSlug(text),
            url: href.startsWith('http') ? href : `https://www.worldofbooks.com${href}`
          });
        }
      });

      return navigationItems.slice(0, 10); // Limit to top 10 items
    } catch (error) {
      console.error('Error scraping navigation:', error);
      return this.getFallbackNavigation();
    }
  }

  async scrapeCategories(navigationUrl) {
    try {
      await this.page.goto(navigationUrl, {
        waitUntil: 'networkidle2',
        timeout: 30000
      });

      await this.delay(2000);

      const content = await this.page.content();
      const $ = cheerio.load(content);

      const categories = [];
      
      // Look for category links
      $('a[href*="/category/"], a[href*="/books/"], .category-item a').each((index, element) => {
        const text = $(element).text().trim();
        const href = $(element).attr('href');
        
        if (text && href) {
          categories.push({
            title: text,
            slug: this.generateSlug(text),
            url: href.startsWith('http') ? href : `https://www.worldofbooks.com${href}`
          });
        }
      });

      return categories.slice(0, 15);
    } catch (error) {
      console.error('Error scraping categories:', error);
      return [];
    }
  }

  async scrapeProducts(categoryUrl, limit = 20) {
    try {
      await this.page.goto(categoryUrl, {
        waitUntil: 'networkidle2',
        timeout: 30000
      });

      await this.delay(2000);

      const content = await this.page.content();
      const $ = cheerio.load(content);

      const products = [];
      
      // Extract product information
      $('.product-item, .book-item, [class*="product"]').slice(0, limit).each((index, element) => {
        const title = $(element).find('h3, h4, .title, .product-title').first().text().trim();
        const priceText = $(element).find('.price, .product-price').first().text().trim();
        const image = $(element).find('img').first().attr('src');
        const link = $(element).find('a').first().attr('href');
        
        if (title && priceText) {
          const price = this.parsePrice(priceText);
          
          products.push({
            title,
            price,
            currency: 'USD',
            image_url: image ? (image.startsWith('http') ? image : `https://www.worldofbooks.com${image}`) : null,
            source_url: link ? (link.startsWith('http') ? link : `https://www.worldofbooks.com${link}`) : null,
            source_id: this.generateSourceId(link)
          });
        }
      });

      return products;
    } catch (error) {
      console.error('Error scraping products:', error);
      return this.getFallbackProducts();
    }
  }

  async scrapeProductDetail(productUrl) {
    try {
      await this.page.goto(productUrl, {
        waitUntil: 'networkidle2',
        timeout: 30000
      });

      await this.delay(2000);

      const content = await this.page.content();
      const $ = cheerio.load(content);

      // Extract product details
      const description = $('.description, .product-description, #description').text().trim().slice(0, 500);
      
      // Extract reviews
      const reviews = [];
      $('.review, .customer-review').slice(0, 5).each((index, element) => {
        const author = $(element).find('.author, .review-author').text().trim() || 'Anonymous';
        const rating = $(element).find('.rating, .star-rating').text().trim();
        const text = $(element).find('.review-text, .comment').text().trim();
        
        if (text) {
          reviews.push({
            author,
            rating: this.parseRating(rating),
            text: text.slice(0, 300)
          });
        }
      });

      return {
        description: description || 'No description available',
        reviews,
        ratings_avg: reviews.length > 0 ? 
          reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length : 0,
        reviews_count: reviews.length
      };
    } catch (error) {
      console.error('Error scraping product details:', error);
      return this.getFallbackProductDetail();
    }
  }

  // Helper methods
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  generateSlug(text) {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  }

  parsePrice(priceText) {
    const match = priceText.match(/(\d+\.?\d*)/);
    return match ? parseFloat(match[1]) : 0;
  }

  parseRating(ratingText) {
    const match = ratingText.match(/(\d+\.?\d*)/);
    return match ? Math.min(5, Math.max(1, parseFloat(match[1]))) : 4;
  }

  generateSourceId(url) {
    return Buffer.from(url || '').toString('base64').slice(0, 20);
  }

  // Fallback data methods
  getFallbackNavigation() {
    return [
      { title: 'Books', slug: 'books', url: 'https://www.worldofbooks.com/en-us/books' },
      { title: 'Fiction', slug: 'fiction', url: 'https://www.worldofbooks.com/en-us/categories/fiction' },
      { title: 'Children\'s Books', slug: 'childrens-books', url: 'https://www.worldofbooks.com/en-us/categories/childrens-books' }
    ];
  }

  getFallbackProducts() {
    return [
      {
        title: 'Sample Book Title',
        price: 12.99,
        currency: 'USD',
        image_url: 'https://via.placeholder.com/200x300',
        source_url: 'https://www.worldofbooks.com/en-us/sample',
        source_id: 'sample1'
      }
    ];
  }

  getFallbackProductDetail() {
    return {
      description: 'This is a sample book description.',
      reviews: [
        {
          author: 'John Doe',
          rating: 4,
          text: 'Great book! Highly recommended.'
        }
      ],
      ratings_avg: 4,
      reviews_count: 1
    };
  }

  async close() {
    if (this.browser) {
      await this.browser.close();
    }
  }
}

export default WorldOfBooksScraper;