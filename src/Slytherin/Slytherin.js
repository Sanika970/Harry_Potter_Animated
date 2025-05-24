import React from 'react';
import './page.css';

const Slytherin = () => {
  const text = "Welcome to Slytherin";

  return (
    <div className="slytherin-page">
<video autoPlay muted loop className="bg-video">
        <source src="/slytherin-bg.mp4" type="video/mp4" />
        vdo
      </video>

      <h1 className="magic-text">
        {text.split("").map((char, index) => (
          <span key={index} className="letter" data-letter={char}>
            {char}
          </span>
        ))}
      </h1>
      
      {/* Voldemort Card */}
      <div className="cardb-container">
  <div className="cardb">
    <div className="cardb-left">
      <img src="/voldemort.jpg" alt="Voldemort" />
    </div>
    <div className="cardb-right">
      <div className="cardb-front">
        <h2>Voldemort</h2>
      </div>
      <div className="cardb-back">
        <p>He Who Must Not Be Named, feared dark wizard and leader of the Death Eaters.</p>
      </div>
    </div>
  </div>
</div>


      {/* snape card */}
       <div className="cardb-container">
        <div className="cardb">
          <div className="cardb-left">
            <img src="/snape.jpg" alt="snape" />
          </div>
          <div className="cardb-right">
            <div className="cardb-front">
              <h2>Snape</h2>
            </div>
            <div className="cardb-back">
              <p>Potions Master, brave double agent, and Head of Slytherin House.</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Slytherin;
