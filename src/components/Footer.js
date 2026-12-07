import { Container } from 'react-bootstrap';
import { FaFilm } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="site-footer">
      <Container className="footer-content">
        <div>
          <div className="brand"><FaFilm /> CINEMA<span>TICKET</span></div>
          <p>Your seat to the best movie moments.</p>
          <p>Student: Luong Trong Thai · ID: HE191520 · Class: BL5_FER202</p>
        </div>
        <div className="footer-contact">
          <strong>Contact</strong>
          <span>Email address: [Your email address]</span>
          <span>Contact information: [Your contact information]</span>
          <span>© 2026 CINEMA TICKET. All rights reserved.</span>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
