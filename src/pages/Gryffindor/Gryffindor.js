import React from "react";
import './Gryffindor.css';
import ImageCarousel from './ImageCarousel';
// import { Carousel } from "bootstrap";

const Gryffindor = () => {
   
  const text = "Gryffindor";

  return (
    <div className="Gryffindor-page">
<video autoPlay muted loop className="bg-video">
        <source src="/slytherin-bg.mp4" type="video/mp4" />
        vdo
      </video>

      <h1 className="magicc-text">
        {text.split("").map((char, index) => (
          <span key={index} className="letter" data-letter={char}>
            {char}
          </span>
        ))}
      </h1>
       <div>
      <ImageCarousel />
    </div>
      </div>
  );}


export default Gryffindor;
