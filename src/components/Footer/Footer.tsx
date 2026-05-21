import { FaGithub, FaLinkedin } from "react-icons/fa";
import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      
      <div className="footer-top">
        <h2>Daily Dash Light</h2>
        <p>Track habits. Build discipline. Stay consistent.</p>
      </div>

      <div className="footer-links">
        <span>Home</span>
        <span>Stats</span>
        <span>Mood</span>
      </div>

      <div className="footer-socials">
        <FaGithub />
        <FaLinkedin />
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Daily Dash Light. All rights reserved.
      </div>

    </footer>
  );
}