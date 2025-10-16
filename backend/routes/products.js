import express from 'express';
import Product from '../models/Product.js';
import ProductDetail from '../models/ProductDetail.js';
import Review from '../models/Review.js';
import Category from '../models/Category.js';
import WorldOfBooksScraper from '../scraper/scraper.js';

const router = express.Router();

// Get products by category
router.get('/category/:slug', async (req, res) => {
  try {
    const { slug } = req.params;
    const { page = 1, limit = 12 } = req.query;

    const category = await Category.findOne({ slug });
    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }

    let products = await Product.find({ category_id: category._id })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ last_scraped_at: -1 });

    // If no products, scrape them
    if (products.length === 0) {
      const scraper = new WorldOfBooksScraper();
      await scraper.init();
      
      const scrapedProducts = await scraper.scrapeProducts(
        `https://www.worldofbooks.com/en-us/categories/${slug}`,
        limit
      );
      await scraper.close();

      // Save to database
      for (const prod of scrapedProducts) {
        const product = new Product({
          ...prod,
          category_id: category._id,
          last_scraped_at: new Date()
        });
        await product.save();
        products.push(product);
      }
    }

    const total = await Product.countDocuments({ category_id: category._id });

    res.json({
      products,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// Get product details
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    let productDetail = await ProductDetail.findOne({ product_id: product._id })
      .populate('product_id');

    let reviews = await Review.find({ product_id: product._id })
      .sort({ created_at: -1 });

    // If no details or reviews, scrape them
    if (!productDetail || reviews.length === 0) {
      const scraper = new WorldOfBooksScraper();
      await scraper.init();
      
      const scrapedDetails = await scraper.scrapeProductDetail(product.source_url);
      await scraper.close();

      // Save product details
      if (!productDetail) {
        productDetail = new ProductDetail({
          product_id: product._id,
          description: scrapedDetails.description,
          ratings_avg: scrapedDetails.ratings_avg,
          reviews_count: scrapedDetails.reviews_count
        });
        await productDetail.save();
      }

      // Save reviews
      if (reviews.length === 0 && scrapedDetails.reviews.length > 0) {
        for (const rev of scrapedDetails.reviews) {
          const review = new Review({
            product_id: product._id,
            author: rev.author,
            rating: rev.rating,
            text: rev.text
          });
          await review.save();
          reviews.push(review);
        }
      }
    }

    res.json({
      product,
      details: productDetail,
      reviews
    });
  } catch (error) {
    console.error('Error fetching product details:', error);
    res.status(500).json({ error: 'Failed to fetch product details' });
  }
});

// Search products
router.get('/search/:query', async (req, res) => {
  try {
    const { query } = req.params;
    const { page = 1, limit = 12 } = req.query;

    const products = await Product.find({
      $or: [
        { title: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } }
      ]
    })
    .limit(limit * 1)
    .skip((page - 1) * limit)
    .sort({ last_scraped_at: -1 });

    const total = await Product.countDocuments({
      $or: [
        { title: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } }
      ]
    });

    res.json({
      products,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Error searching products:', error);
    res.status(500).json({ error: 'Failed to search products' });
  }
});

export default router;