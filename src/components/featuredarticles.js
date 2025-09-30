import React from 'react';
import ArticleCard from './articlecard';
import './featuredarticles.css';

function FeaturedArticles() {
  // Outdoor themed sample data (3 articles only)
  const articles = [
    {
      title: "Top 10 Weekend Hikes Near You",
      description: "Discover easy-to-reach trails perfect for a quick adventure outdoors.",
      image: "https://images.unsplash.com/photo-1508780709619-79562169bc64?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Bushcraft Basics",
      description: "Learn how to build a shelter, make a fire, and survive in the wild.",
      image: "https://picsum.photos/300/200?random=102"
    },
    {
      title: "Beginner’s Guide to Trekking",
      description: "What to pack, where to go, and how to stay safe on your first trek.",
      image: "https://picsum.photos/300/200?random=103"
    }
  ];

  return (
    <section className="featured-articles">
      <h2>Featured Articles</h2>
      <div className="articles-grid">
        {articles.map((article, index) => (
          <ArticleCard 
            key={index} 
            title={article.title} 
            description={article.description} 
            image={article.image} 
          />
        ))}
      </div>
    </section>
  );
}

export default FeaturedArticles;
