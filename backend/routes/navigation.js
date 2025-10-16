import express from 'express';
import Navigation from '../models/Navigation.js';
import Category from '../models/Category.js';
import WorldOfBooksScraper from '../scraper/scraper.js';

const router = express.Router();

// Get all navigation items
router.get('/', async (req, res) => {
  try {
    let navigation = await Navigation.find().sort({ title: 1 });
    
    // If no navigation in DB, scrape it
    if (navigation.length === 0) {
      const scraper = new WorldOfBooksScraper();
      await scraper.init();
      
      const scrapedNavigation = await scraper.scrapeNavigation();
      await scraper.close();

      // Save to database
      for (const item of scrapedNavigation) {
        const navItem = new Navigation({
          title: item.title,
          slug: item.slug,
          last_scraped_at: new Date()
        });
        await navItem.save();
      }

      navigation = await Navigation.find().sort({ title: 1 });
    }

    res.json(navigation);
  } catch (error) {
    console.error('Error fetching navigation:', error);
    res.status(500).json({ error: 'Failed to fetch navigation' });
  }
});

// Get categories for a navigation item
router.get('/:slug/categories', async (req, res) => {
  try {
    const navigation = await Navigation.findOne({ slug: req.params.slug });
    if (!navigation) {
      return res.status(404).json({ error: 'Navigation item not found' });
    }

    let categories = await Category.find({ navigation_id: navigation._id });
    
    // If no categories, scrape them
    if (categories.length === 0) {
      const scraper = new WorldOfBooksScraper();
      await scraper.init();
      
      // Use fallback URL for demo
      const scrapedCategories = await scraper.scrapeCategories(
        `https://www.worldofbooks.com/en-us/categories/${navigation.slug}`
      );
      await scraper.close();

      // Save to database
      for (const cat of scrapedCategories) {
        const category = new Category({
          navigation_id: navigation._id,
          title: cat.title,
          slug: cat.slug,
          last_scraped_at: new Date()
        });
        await category.save();
      }

      categories = await Category.find({ navigation_id: navigation._id });
    }

    res.json(categories);
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

export default router;