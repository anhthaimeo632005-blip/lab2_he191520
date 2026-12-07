import { useEffect, useState } from 'react';
import { Container } from 'react-bootstrap';
import Header from './components/Header';
import Banner from './components/Banner';
import MovieList from './components/MovieList';
import MyTickets from './components/MyTickets';
import Footer from './components/Footer';
import initialMovies from './datas/movies';
import './App.css';

function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [tickets, setTickets] = useState([]);
  const ticketCount = tickets.reduce((sum, ticket) => sum + ticket.quantity, 0);

  useEffect(() => {
    document.title = `CINEMA TICKET | My Tickets (${ticketCount})`;
  }, [ticketCount]);

  function buyTicket(id) {
    const movie = movies.find(item => item.id === id);
    if (!movie || movie.availableTickets === 0) return;

    setMovies(current => current.map(item => item.id === id
      ? { ...item, availableTickets: item.availableTickets - 1, soldTickets: item.soldTickets + 1,
          status: item.availableTickets === 1 ? 'OUT OF STOCK' : 'AVAILABLE' }
      : item));
    setTickets(current => {
      const existing = current.find(ticket => ticket.id === id);
      if (existing) {
        return current.map(ticket => ticket.id === id ? { ...ticket, quantity: ticket.quantity + 1 } : ticket);
      }
      return [...current, { id: movie.id, name: movie.name, price: movie.price, quantity: 1 }];
    });
  }

  return (
    <>
      <Header ticketCount={ticketCount} />
      <main>
        <Banner />
        <MovieList movies={movies} onBuy={buyTicket} />
        <section id="coming-soon" className="coming-soon-section">
          <Container><span className="eyebrow">STAY TUNED</span><h2>Coming Soon</h2><p>More movie experiences are on the way.</p></Container>
        </section>
        <MyTickets tickets={tickets} />
      </main>
      <Footer />
    </>
  );
}

export default App;
