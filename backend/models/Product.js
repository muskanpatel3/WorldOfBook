import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  source_id: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  price: { type: Number, required: true },
  currency: { type: String, default: 'USD' },
  image_url: { type: String },
  source_url: { type: String, required: true },
  category_id: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Category' 
  },
  last_scraped_at: { type: Date, default: Date.now }
});

export default mongoose.model('Product', productSchema);