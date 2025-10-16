import React from 'react';
import { Link } from 'react-router-dom';
import { Book, Users, Globe, Shield } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Book className="h-8 w-8" />,
      title: 'Book Discovery',
      description: 'Explore thousands of books across all genres with our intuitive browsing system.'
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Community Driven',
      description: 'Read and share reviews with our community of book enthusiasts.'
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: 'Global Collection',
      description: 'Access books from around the world with our comprehensive database.'
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: 'Ethical Scraping',
      description: 'We respect website terms and use responsible data collection practices.'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">About World of Books Explorer</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          A modern, production-ready platform for exploring the vast collection of books 
          available through World of Books.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {features.map((feature, index) => (
          <div key={index} className="card p-6 text-center">
            <div className="text-primary-600 mb-4 flex justify-center">
              {feature.icon}
            </div>
            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-600">{feature.description}</p>
          </div>
        ))}
      </div>

      <div className="prose max-w-none mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
        <p className="text-gray-700 mb-6">
          World of Books Explorer is built to provide book lovers with an exceptional 
          online experience for discovering new reads. Our platform combines modern web 
          technologies with ethical data practices to bring you comprehensive book 
          information while respecting source websites.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">Technology Stack</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Frontend</h3>
            <ul className="text-gray-700 list-disc list-inside space-y-1">
              <li>React with Vite for fast development</li>
              <li>Tailwind CSS for responsive design</li>
              <li>React Router for navigation</li>
              <li>Axios for API communication</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Backend</h3>
            <ul className="text-gray-700 list-disc list-inside space-y-1">
              <li>Node.js with Express.js</li>
              <li>MongoDB for data storage</li>
              <li>Puppeteer for web scraping</li>
              <li>Rate limiting and security features</li>
            </ul>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">Ethical Practices</h2>
        <p className="text-gray-700 mb-4">
          We are committed to responsible web scraping practices:
        </p>
        <ul className="text-gray-700 list-disc list-inside space-y-2 mb-6">
          <li>Respect robots.txt and website terms of service</li>
          <li>Implement rate limiting and delays between requests</li>
          <li>Cache results to minimize repeated requests</li>
          <li>Use proper error handling and exponential backoff</li>
        </ul>
      </div>

      <div className="text-center">
        <Link to="/" className="btn-primary">
          Start Exploring Books
        </Link>
      </div>
    </div>
  );
};

export default About;