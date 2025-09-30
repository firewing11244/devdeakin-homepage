import React from 'react';
import './banner.css';

function Banner() {
  return (
    <div className="banner">
      <img 
        src="https://picsum.photos/1200/400" 
        alt="Banner" 
        className="banner-image"
      />
      <div className="banner-text">
        <h1>Welcome to DEV@Deakin</h1>
        <p>Explore articles, tutorials and more.</p>
      </div>
    </div>
  );
}

export default Banner;
