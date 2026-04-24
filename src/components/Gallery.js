import React, { Fragment, useState } from "react";
import ImageCard from "./ImageCard";
import FilterBar from "./FilterBar";
import images from "../data/images";
import "./Gallery.css";

function Gallery() {

  const [activeFilter, setActiveFilter] = useState("All");

  const categories = ["All", ...new Set(images.map((img) => img.category))];

  const filteredImages =
    activeFilter === "All"
      ? images
      : images.filter((img) => img.category === activeFilter);

  function handleFilterChange(category) {
    setActiveFilter(category);
  }

  return (
    <Fragment>

      <header className="gallery-header">
        <h1>The<em>Franchise</em></h1>
        <p>{images.length} Players &nbsp;·&nbsp; Four franchises</p>
      </header>

      <FilterBar
        categories={categories}
        activeFilter={activeFilter}
        onFilterChange={handleFilterChange}
      />

      <main className="gallery-grid" key={activeFilter}>
        {filteredImages.map((image, index) => (
          <ImageCard
            key={image.id}
            image={image}
            index={index}   
          />
        ))}
      </main>

      <footer className="gallery-footer">
        <p>Showing {filteredImages.length} of {images.length} photos</p>
        <p>Made with ❤️ for cricket fans</p>
      </footer>

    </Fragment>
  );
}

export default Gallery;
