import { Carousel } from 'react-bootstrap';
import banner1 from '../datas/banner1.jpg';
import banner2 from '../datas/banner2.jpg';
import banner3 from '../datas/banner3.jpg';

const slides = [
  { image: banner1, title: 'DISCOVER YOUR MOVIE', description: 'Enjoy the latest movies and exciting cinema experiences.' },
  { image: banner2, title: 'SPECIAL MOVIE TICKET', description: 'Get special offers when booking your favorite movie tickets.' },
  { image: banner3, title: 'BOOK YOUR TICKETS NOW', description: 'Choose your favorite movie and book your tickets today.' }
];

function Banner() {
  return (
    <section id="home" aria-label="Movie promotions">
      <Carousel className="hero-carousel" interval={4000} indicators controls>
        {slides.map(slide => (
          <Carousel.Item key={slide.title}>
            <img className="hero-image" src={slide.image} alt={slide.title} />
            <div className="hero-shade" />
            <Carousel.Caption className="hero-caption">
              <span className="eyebrow">THE BIG SCREEN AWAITS</span>
              <h1>{slide.title}</h1>
              <p>{slide.description}</p>
              <a className="hero-button" href="#movies">Explore movies <span aria-hidden="true">→</span></a>
            </Carousel.Caption>
          </Carousel.Item>
        ))}
      </Carousel>
    </section>
  );
}

export default Banner;
