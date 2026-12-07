import { Col, Container, Row } from 'react-bootstrap';
import MovieCard from './MovieCard';

function MovieList({ movies, onBuy }) {
  return (
    <section id="movies" className="movies-section">
      <Container>
        <div className="section-heading">
          <div>
            <span className="eyebrow">FIND YOUR NEXT FAVORITE</span>
            <h2>Now Showing</h2>
          </div>
          <span className="movie-total">{movies.length} movies to explore</span>
        </div>
        <Row className="g-4">
          {movies.map(movie => (
            <Col xs={12} sm={6} lg={4} key={movie.id}>
              <MovieCard movie={movie} onBuy={onBuy} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default MovieList;
