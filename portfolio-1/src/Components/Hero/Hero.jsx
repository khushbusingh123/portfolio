import React from 'react';
import './Hero.css';
import profile_img from '../../assets/khushbu.jpeg'; // Make sure khushbu.jpeg is inside your src/assets folder
import resumePDF from './Black and White Simple Business School Graduate Corporate Resume (2) (1).pdf';

const Hero = () => {
  return (
    <div id='home' className='hero'>
      <img src={profile_img} alt="Khushbu Singh Profile" />

      <h1>
        <span>I'm Khushbu Singh,</span> frontend developer based in India.
      </h1>

      <p>
        I'm a passionate web developer, specialized in frontend development.
      </p>

      <div className="hero-action">
        <div className="hero-connect">
          <a className='anchor-link' offset={50} href='#contact'>
            Connect with me
          </a>
        </div>

        <a
          href={resumePDF}
          target='_blank'
          rel='noopener noreferrer'
          className="anchor-link"
        >
          <div className="hero-resume">
            My resume
          </div>
        </a>
      </div>
    </div>
  );
};

export default Hero;