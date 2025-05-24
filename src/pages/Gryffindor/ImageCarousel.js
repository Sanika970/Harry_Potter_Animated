import React from 'react';
import { Carousel } from 'react-bootstrap';
import './Gryffindor.css';
const ImageCarousel = () => {
  return (
    <div className="carousel">
    <Carousel>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src="/harry.jpg" 
          alt="First slide"
        />
        <Carousel.Caption>
          <h3>Harry</h3>
          <p>Friendship, courage, and a destiny written in the stars.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src="/hermione.jpg"
          alt="Second slide"
        />
        <Carousel.Caption>
          <h3>Hermione Granger</h3>
          <p>Brains, bravery, and a heart full of magic.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src="/dumble.jpg"
          alt="Third slide"
        />
        <Carousel.Caption>
          <h3>Dumbledore</h3>
          <p>Wisdom in his words, fire in his wand.</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
    </div>
  );
};

export default ImageCarousel;
