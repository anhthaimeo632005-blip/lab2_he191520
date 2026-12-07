import { Container, Table } from 'react-bootstrap';
import { FaTicketAlt } from 'react-icons/fa';

function MyTickets({ tickets }) {
  const total = tickets.reduce((sum, ticket) => sum + ticket.quantity * ticket.price, 0);

  return (
    <section id="my-tickets" className="tickets-section">
      <Container>
        <div className="section-heading">
          <div>
            <span className="eyebrow">YOUR MOVIE NIGHTS</span>
            <h2>My Tickets</h2>
          </div>
          <span className="movie-total">{tickets.reduce((sum, ticket) => sum + ticket.quantity, 0)} tickets purchased</span>
        </div>
        {tickets.length === 0 ? (
          <div className="empty-tickets"><FaTicketAlt /><h3>No tickets yet</h3><p>Pick a movie above and book your first ticket.</p></div>
        ) : (
          <div className="ticket-table-wrap">
            <Table responsive className="ticket-table mb-0">
              <thead><tr><th>Movie name</th><th>Number of tickets</th><th>Ticket price</th><th>Total price</th></tr></thead>
              <tbody>
                {tickets.map(ticket => (
                  <tr key={ticket.id}>
                    <td>{ticket.name}</td><td>{ticket.quantity}</td><td>{ticket.price.toLocaleString('vi-VN')} ₫</td><td>{(ticket.quantity * ticket.price).toLocaleString('vi-VN')} ₫</td>
                  </tr>
                ))}
              </tbody>
              <tfoot><tr><td colSpan={3}>Total</td><td>{total.toLocaleString('vi-VN')} ₫</td></tr></tfoot>
            </Table>
          </div>
        )}
      </Container>
    </section>
  );
}

export default MyTickets;
