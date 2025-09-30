import React from 'react';
import './articlecard.css';

function ArticleCard({ title, description, image }) {
  return (
    <div className="article-card">
      <img src={image} alt={title} className="article-image" />
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default ArticleCard;
