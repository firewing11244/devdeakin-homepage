import React from 'react';
import './subscribe.css';

function Subscribe() {
  return (
    <div className="subscribe">
      <h3>Subscribe</h3>
      <p className="sub-text">Get the latest hikes, treks and tutorials straight to your inbox.</p>
      <input type="email" placeholder="Your email" />
      <button>Subscribe</button>
    </div>
  );
}

export default Subscribe;
