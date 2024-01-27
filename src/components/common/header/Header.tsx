import './Header.css';
import { PiTelevisionSimpleBold } from "react-icons/pi";


function Header() {
  return (
    <header className='header'>
      <a href="/" className='header__logo-link'>
        <PiTelevisionSimpleBold size={32} />

        <span className='header__company-name'>Rudekk</span>
      </a>
    </header>
  );
}

export default Header;
