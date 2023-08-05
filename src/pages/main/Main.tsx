import MovieCard from '../../components/common/card/MovieCard';
import SearchInput from '../../components/common/search-input/SearchInput';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import './Main.css';

function Main() {
  return (
    <>
      <header>
        header
      </header>

      <main>
        <SearchInput />

        <section>
          <Row xs={2} md={4} className="g-4">
            {Array.from({ length: 10 }).map((_, idx) => (
              <Col key={idx}>
                <MovieCard />
              </Col>
            ))}
          </Row>
        </section>
      </main>

      <footer>
        footer
      </footer>
    </>
  );
}

export default Main;
