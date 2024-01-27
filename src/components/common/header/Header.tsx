import './Header.css';
import { PiTelevisionSimpleBold } from "react-icons/pi";
import { Link } from "react-router-dom";


function Header() {
  return (
    <header className='header'>
      <Link to="/" className='header__logo-link'>
        <PiTelevisionSimpleBold size={32} />

        <span className='header__company-name'>Rudekk</span>
      </Link>
    </header>
  );
}

export default Header;
