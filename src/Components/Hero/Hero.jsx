import React from 'react';
import './Hero.css'
import hand_icon from '../Assets/Hello.jpg';
import arrow_icon from '../Assets/ArrowIcon.jpg';
import hero_icon from '../Assets/Hero.png';
const Hero = () => {
    return (
<div className='hero'>
<div className='hero-left'>
<h2>DISCOVER THE LATEST</h2>
<div>
    <div className='hand-hand-icon'>
        <p>Fresh</p>
        <img src={hand_icon} alt='Hand Icon'/>
    </div>
    <p>Trendy Collections</p>
    <p>For Every Style</p>
</div>

    <div className='hero-btn'>
        <div>
            Latest Trends
        </div>
       <img src={arrow_icon} alt="" />
    </div>

</div>
<div className='hero-right'>
    <img src={hero_icon} alt="" />
</div>
</div>
    )
}

export default Hero;