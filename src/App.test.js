import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import initialMovies from './datas/movies';

test('shows six movies and starts with zero tickets', () => {
  render(<App />);
  expect(screen.getAllByRole('button', { name: /buy ticket/i })).toHaveLength(6);
  expect(screen.getByText('0 tickets purchased')).toBeInTheDocument();
  expect(screen.getAllByText('OUT OF STOCK')).toHaveLength(2);
});

test('buying tickets updates only the selected movie and the purchased list', () => {
  render(<App />);
  const buttons = screen.getAllByRole('button', { name: /buy ticket/i });
  fireEvent.click(buttons[0]);
  fireEvent.click(buttons[0]);
  expect(screen.getByText('2 tickets purchased')).toBeInTheDocument();
  expect(screen.getByText('68')).toBeInTheDocument();
  expect(screen.getByText('60')).toBeInTheDocument();
  expect(screen.getAllByText('180.000 ₫')).toHaveLength(2);
  expect(buttons[1]).toBeDisabled();
});

test('the last available ticket changes the movie to out of stock', () => {
  const movie = initialMovies[0];
  const originalTickets = movie.availableTickets;
  movie.availableTickets = 1;

  try {
    render(<App />);
    const buttons = screen.getAllByRole('button', { name: /buy ticket/i });
    fireEvent.click(buttons[0]);

    expect(screen.getAllByText('OUT OF STOCK')).toHaveLength(3);
    expect(buttons[0]).toBeDisabled();
    expect(screen.getByText('1 tickets purchased')).toBeInTheDocument();
    expect(within(screen.getByRole('table')).getAllByText('90.000 ₫')).toHaveLength(3);

    fireEvent.click(buttons[0]);
    expect(screen.getByText('1 tickets purchased')).toBeInTheDocument();
  } finally {
    movie.availableTickets = originalTickets;
  }
});
