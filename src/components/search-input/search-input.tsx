import InputComponent from '../input/input';
import './search-input.css';

function SearchInputComponent() {
  return (
    <InputComponent
      type="search"
      placeholder="Search your movies..."
    />
  );
}

export default SearchInputComponent;
