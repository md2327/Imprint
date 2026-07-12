"use client"; // for React hooks

import "./about.css";
import { useState, useEffect } from "react";
import Image from "next/image";

// image array
const images = [
    "/aboutImg/pexels-akilmazumder-1072824.jpg",
    "/aboutImg/pexels-biluk-165537.jpg",
    "/aboutImg/pexels-iammottakin-28769443.jpg",
    "/aboutImg/pexels-pixabay-460621.jpg",
    "/aboutImg/pexels-wisdomsky-1673973.jpg",
];

// cycles through the images and loops
export default function About() {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) => 
                (prevIndex + 1) % images.length
            );
        }, 3000); // change image every 3 seconds

        return () => clearInterval(interval);
    }, []);

    // Next.js Image component for optimization
    return(
        <div className="container" id="about">
            <div className="image">
                <Image
                    className="aboutImg" 
                    src={images[currentImageIndex]} 
                    alt={`About image ${currentImageIndex + 1}`}
                    width={200}
                    height={200}
                />
            </div>
        </div>
    );
}