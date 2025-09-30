import React from 'react';
import ArticleCard from './articlecard';   // we reuse the same card component
import './featuredtutorials.css';

function FeaturedTutorials() {
  const tutorials = [
    {
      title: "How to Start a Campfire Safely",
      description: "Learn the step-by-step process to build and light a fire without matches.",
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Packing for a Multi-Day Trek",
      description: "A checklist of essentials so you never overpack or forget the important stuff.",
      image: "https://picsum.photos/300/200?random=201"
    },
    {
      title: "Navigation Basics with a Compass",
      description: "Master the skill of using a compass and map to find your way outdoors.",
      image: "https://picsum.photos/300/200?random=202"
    }
  ];

  return (
    <section className="featured-tutorials">
      <h2>Featured Tutorials</h2>
      <div className="tutorials-grid">
        {tutorials.map((tutorial, index) => (
          <ArticleCard 
            key={index} 
            title={tutorial.title} 
            description={tutorial.description} 
            image={tutorial.image} 
          />
        ))}
      </div>
    </section>
  );
}

export default FeaturedTutorials;
