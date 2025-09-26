import "./page.css";
import Image from "next/image";
import browserIcon from "../public/browserIcon.png";

export default function Home() {
  return (
    <div className="container">
      <div className="title">
        <Image src={browserIcon} alt="Green Shoeprint" className="image"/>
        <h1>Imprint</h1>
      </div>
      <div className="content">
        <div className="bullets">
        <li>
          Import your CSV.
        </li>
        <li className="tracking-[-.01em]">
          Discover your imprint on the planet.
        </li>
        </div>
        <div className="flex gap-4 items-center flex-col sm:flex-row">
          <a
            className="scan-btn"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Begin Scan
          </a>
          <a
            className="mission-btn"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Learn about our mission.
          </a>
        </div>
      </div>
    </div>
  );
}
