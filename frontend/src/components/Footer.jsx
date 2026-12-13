import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-branding">
          <p className="footer-text">Skill Navigator <br /> Navigate your future, one skill at a time.</p>
        </div>

        <div className="footer-links flex flex-wrap justify-between">
          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link to="/index.html">Home</Link></li>
              <li><Link to="/index.html#skills-section">Skills</Link></li>
              <li><Link to="/roadmap.html">Roadmap</Link></li>
            </ul>
          </div>

          <div>
            <h4>Support</h4>
            <ul>
              <li><Link to="/index.html#faq-section">FAQs</Link></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Help Center</a></li>
            </ul>
          </div>

          <div>
            <h4>Legal</h4>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Use</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2025 Skill Navigator. All rights reserved.</p>
      </div>

    </footer>
  );
}
