import InputComponent from '../../input/input';
import './SearchInput.css';

function SearchInput() {
  return (
    <InputComponent
      type="search"
      placeholder="Search your movies..."
    />
  );
}

export default SearchInput;
