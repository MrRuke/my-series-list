import './Header.css';
import { PiTelevisionSimpleBold } from "react-icons/pi";

function Header() {
  return (
    <header className='header'>
      <a href="/" className='header__logo'>
        <PiTelevisionSimpleBold size={32} />

        <span className='header__company-name'>Company logo</span>
      </a>
    </header>
  );
}

export default Header;
