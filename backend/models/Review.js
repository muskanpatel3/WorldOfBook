import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  product_id: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Product', 
    required: true 
  },
  author: { type: String, required: true },
  rating: { type: Number, min: 1, max: 5 },
  text: { type: String },
  created_at: { type: Date, default: Date.now }
});

export default mongoose.model('Review', reviewSchema);