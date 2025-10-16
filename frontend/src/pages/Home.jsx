import React from 'react';
import { Link } from 'react-router-dom';
import { useNavigation } from '../context/NavigationContext';
import { ArrowRight, BookOpen, Users, Star } from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';

const Home = () => {
  const { navigation, loading, error } = useNavigation();

  const features = [
    {
      icon: <BookOpen className="h-8 w-8" />,
      title: 'Vast Collection',
      description: 'Explore thousands of books across all genres and categories'
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Community Reviews',
      description: 'Read genuine reviews from our community of book lovers'
    },
    {
      icon: <Star className="h-8 w-8" />,
      title: 'Curated Selection',
      description: 'Hand-picked recommendations and trending titles'
    }
  ];

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center text-red-600">
          <p>Failed to load navigation. Please try refreshing the page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <section className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
          Discover Your Next
          <span className="text-primary-600"> Favorite Book</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Explore our vast collection of books across all genres. From fiction to academic, 
          find your perfect read with World of Books.
        </p>
        <Link
          to="/category/books"
          className="btn-primary inline-flex items-center space-x-2 text-lg px-8 py-3"
        >
          <span>Start Exploring</span>
          <ArrowRight className="h-5 w-5" />
        </Link>
      </section>

      {/* Features Section */}
      <section className="mb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center p-6 card">
              <div className="text-primary-600 mb-4 flex justify-center">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Navigation Categories */}
      <section>
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Browse Categories
        </h2>
        
        {loading ? (
          <div className="flex justify-center">
            <LoadingSpinner size="lg" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {navigation.map((item) => (
              <Link
                key={item._id}
                to={`/category/${item.slug}`}
                className="card p-6 text-center group hover:border-primary-500 border-2 border-transparent transition-all duration-200"
              >
                <BookOpen className="h-12 w-12 text-primary-600 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                  {item.title}
                </h3>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;