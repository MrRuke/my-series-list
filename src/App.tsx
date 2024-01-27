import './App.css';
import Footer from './components/common/footer/Footer';
import Header from './components/common/header/Header';
import Main from './pages/main/Main';
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const NotFound = () => <div>404 Not found</div>;

  return (
    <div className="App">
      <Router>
        <Header />

        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <Footer />
      </Router>
    </div>
  );
}

export default App;
