import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const Footer = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <footer className={`footer ${theme}`}>
      <div className="footer-content">
        <p>© 2025 Contact Manager</p>
        <p>Built with ❤️ by You</p>
      </div>
    </footer>
  );
};

export default Footer;
