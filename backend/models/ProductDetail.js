import mongoose from 'mongoose';

const productDetailSchema = new mongoose.Schema({
  product_id: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Product', 
    required: true,
    unique: true
  },
  description: { type: String },
  specs: { type: Object },
  ratings_avg: { type: Number, default: 0 },
  reviews_count: { type: Number, default: 0 }
});

export default mongoose.model('ProductDetail', productDetailSchema);