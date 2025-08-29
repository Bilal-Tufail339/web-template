import React from 'react';
import "./Hero.css";
import video from "./rightvideo.mp4";


const Hero = () => {
  return (
    <div className='hero-container rounded-4'>
      <div className="left-card">
        <h3>Heading</h3>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem, debitis alias!
          Odio placeat sit dignissimos alias tenetur ab, pariatur veritatis, perferendis ullam,
          debitis laboriosam ipsam. Sequi aut expedita dolores consequuntur!
        </p>
      </div>

      <div className="right-card rounded-4">
        <video
          src={video}
          autoPlay
          loop
          muted
          playsInline
          className="hero-video"
        />
      </div>
    </div>
  );
}

export default Hero;
