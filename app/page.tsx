// impact home page
"use client";

import "./page.css";
import AboutSection from "./about/about";

function scrollToAbout() {
  document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
}

export default function Home() {
  return (
    <div className="container">
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Montenegrin+Gothic+One&display=swap');
      </style>
        <video
        autoPlay={true}
        loop={true}
        className="video"
        src="earth.mp4"
        width={1000}
        height={1000}
        />
        <div className="videoText">
          <div className="title">Impact</div>
          <div className="statement">Discover your impact on the planet</div>
          <button onClick={scrollToAbout}>
            Learn about our mission
          </button>
        </div>
        <AboutSection />
    </div>
    
  );
}
