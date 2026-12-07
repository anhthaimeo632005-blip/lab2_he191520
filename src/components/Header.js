import { Container, Navbar, Nav } from 'react-bootstrap';
import { FaFilm, FaTicketAlt } from 'react-icons/fa';

function Header({ ticketCount }) {
  return (
    <Navbar expand="md" variant="dark" className="site-header">
      <Container>
        <Navbar.Brand href="#home" className="brand"><FaFilm /> CINEMA<span>TICKET</span></Navbar.Brand>
        <Navbar.Toggle aria-controls="cinema-navigation" />
        <Navbar.Collapse id="cinema-navigation">
          <Nav className="ms-auto align-items-md-center">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#movies">Now Showing</Nav.Link>
            <Nav.Link href="#coming-soon">Coming Soon</Nav.Link>
            <Nav.Link href="#my-tickets" className="tickets-link"><FaTicketAlt /> My Tickets <span className="ticket-count">{ticketCount}</span></Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
