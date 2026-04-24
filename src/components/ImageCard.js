import React from "react";
import "./ImageCard.css";

function ImageCard({ image, index }) {

  const delay = Math.min(index * 0.1, 0.5);

  return (
    <div
      className="card"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="card-image-wrapper">
        <img
          src={image.url}
          alt={image.title}
          className="card-image"
          loading="lazy"  
        />

        <div className="card-overlay">
          <span className="card-category">{image.category}</span>
          <h3 className="card-overlay-title">{image.title}</h3>
          <p className="card-overlay-description">{image.description}</p>
        </div>
      </div>

    </div>
  );
}

export default ImageCard;
