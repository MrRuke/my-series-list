import './App.css';
import Footer from './components/common/footer/Footer';
import Header from './components/common/header/Header';
import Main from './pages/main/Main';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <div className="App">
      <Header />

      <Main />

      <Footer />
    </div>
  );
}

export default App;
