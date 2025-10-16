import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ExternalLink } from 'lucide-react';

const ProductCard = ({ product }) => {
  return (
    <div className="card p-4 group">
      <div className="relative overflow-hidden rounded-lg mb-4">
        <img
          src={product.image_url || '/placeholder-book.jpg'}
          alt={product.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-200"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/200x300?text=No+Image';
          }}
        />
        <div className="absolute top-2 right-2 bg-primary-600 text-white px-2 py-1 rounded text-sm font-medium">
          ${product.price}
        </div>
      </div>

      <div className="flex-grow">
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
          {product.title}
        </h3>
        
        <div className="flex items-center justify-between mt-4">
          <Link
            to={`/product/${product._id}`}
            className="btn-primary text-sm flex items-center space-x-1"
          >
            <span>View Details</span>
            <ExternalLink className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;