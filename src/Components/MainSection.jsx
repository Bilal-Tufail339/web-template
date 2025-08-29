import React from 'react';
import video from './rightvideo2.mp4'; 
import "./Main.css"
const MainSection = () => {
    return (
        <div className='main-container'>
            <div className='main-left'>
                <p>
                    Your Story,
                    Your Design
                    Create from scratch or use our adaptive components that match your brand’s colors, fonts, and style. Full creative control, easy collaboration, and instant scaling. No limits, just captivating stories.
                </p>
            </div>
            <div className='main-right-left'>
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
};

export default MainSection;
