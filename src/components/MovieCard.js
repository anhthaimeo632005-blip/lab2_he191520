import { Badge, Button, Card } from 'react-bootstrap';
import { FaTicketAlt } from 'react-icons/fa';

function MovieCard({ movie, onBuy }) {
  const available = movie.availableTickets > 0;

  return (
    <Card className="movie-card h-100">
      <div className="poster-wrap">
        <Card.Img variant="top" src={movie.image} alt={`${movie.name} poster`} className="movie-poster" loading="lazy" />
        <Badge bg={available ? 'success' : 'danger'} className="status-badge">
          {movie.status}
        </Badge>
      </div>
      <Card.Body className="d-flex flex-column">
        <Card.Title>{movie.name}</Card.Title>
        <p className="movie-genre">{movie.genre}</p>
        <div className="movie-details">
          <span>Ticket price</span><strong>{movie.price.toLocaleString('vi-VN')} ₫</strong>
        </div>
        <div className="movie-details">
          <span>Available tickets</span><strong>{movie.availableTickets}</strong>
        </div>
        <Button variant={available ? 'danger' : 'secondary'} className="buy-button mt-auto" onClick={() => onBuy(movie.id)} disabled={!available}>
          <FaTicketAlt /> Buy Ticket
        </Button>
      </Card.Body>
    </Card>
  );
}

export default MovieCard;
