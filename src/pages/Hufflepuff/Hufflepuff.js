import React, { useState } from 'react';
import './Hufflepuff.css'
import { motion , AnimatePresence} from 'framer-motion';

const spells = [
  { img: "/lumos.png", description: "Creates light at wand tip." },
  { img: "/nox.jpg", description: "Extinguishes the light." },
  { img: "/expecto.jpg", description: "The guardian born from pure joy." },
  { img: "/alohomora.jpg", description: "Unlocks doors and windows." },
];



const Hufflepuff = () => {

const [clickedIndex, setClickedIndex] = useState(null);

  const handleClick = (index) => {
    setClickedIndex(index);
    setTimeout(() => setClickedIndex(null), 700); // clear spark after animation
  };


    const text = "Hufflepuff";
 return(

    <div className="Hufflepuff-page">
<video autoPlay muted loop className="bg-video">
        <source src="/slytherin-bg.mp4" type="video/mp4" />
        vdo
      </video>

      <h1 className="magicx-text">
        {text}
      </h1>  
{/* animation */}
<div className="spellbook-container">
      {spells.map((spell, index) => (
        <motion.div
          className="spell-card"
          key={index}
          onClick={() => handleClick(index)}
          whileHover={{ rotateY: 180 }}
          style={{ perspective: 800 }}
        >
          {/* Front side */}
          <div className="card-face card-front">
            <img src={spell.img} alt="Spell" className="spell-img" />


          </div>

          {/* Back side */}
          <div className="card-face card-back">
            <p>{spell.description}</p>
          </div>

          {/* Spark animation */}
          <AnimatePresence>
            {clickedIndex === index && (
              <motion.div
                className="spark"
                initial={{ opacity: 1, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ duration: 0.7 }}
              />
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>


      </div>
  
)
};

export default Hufflepuff;
