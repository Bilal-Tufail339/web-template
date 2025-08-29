import { useState } from 'react';
import './App.css';
import Navbar from './Components/Navbar';
import Hero from './Components/Hero';
import Card from './Components/Card';
import MainSection from './Components/MainSection';
import Footer from './Components/Footer';

import card1 from './Components/card1.webp';
import card2 from './Components/card2.webp';
import card3 from './Components/card3.webp';
import card4 from './Components/card4.webp';
import card5 from './Components/card5.webp';

function App() {
  const cards = [
    { image: card1, title: 'Cutting-Edge Technology', desc: 'Unleash the power of WebGL, timelines, animations, and map journeys to craft interactive experiences that captivate and engage your audience' },
    { image: card2, title: 'Storytelling Focus', desc: 'Empower your narrative with tools designed for storytelling. Create immersive, engaging tales that resonate with your audience' },
    { image: card3, title: 'Customization', desc: 'Go beyond templates with fully customizable designs. Tailor your stories to match your brand’s unique identity with ease.' },
    { image: card4, title: 'User-Friendly Editing', desc: 'Enjoy an intuitive editing experience, enabling you to craft your stories effortlessly' },
    { image: card5, title: 'Responsive Designs', desc: 'Seamlessly adapt your stories for mobile and desktop. Our platform ensures they look stunning on every device' },
     { image: card1, title: 'Cutting-Edge Technology', desc: 'Unleash the power of WebGL, timelines, animations, and map journeys to craft interactive experiences that captivate and engage your audience' },
    { image: card2, title: 'Storytelling Focus', desc: 'Empower your narrative with tools designed for storytelling. Create immersive, engaging tales that resonate with your audience' },
    { image: card3, title: 'Customization', desc: 'Go beyond templates with fully customizable designs. Tailor your stories to match your brand’s unique identity with ease.' },
  ];

  return (
    <>
      <Navbar />
      <Hero />
      <div className="cards">
        {cards.map((card, index) => (
          <Card
            key={index}
            image={card.image}  
            title={card.title}
            desc={card.desc}
          />
        ))}
      </div>
      <MainSection />
      <Footer />
    </>
  );
}

export default App;
