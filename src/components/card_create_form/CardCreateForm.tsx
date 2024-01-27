import { useCallback, useState } from 'react';
import InputComponent from '../input/input';
import './CardCreateForm.css';
import { MovieModel } from '../../models/MovieModel';
import Button from 'react-bootstrap/esm/Button';

interface CardCreateFormProps {
  onChange?: (result: Omit<MovieModel, 'id'>) => void,
}

function CardCreateForm({ onChange }: CardCreateFormProps) {
  const [formData, setFormData] = useState<Omit<MovieModel, 'id'>>({
    title: '',
    description: '',
  });

  const handleInputChange = (field: string) => (value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = useCallback((event: React.ChangeEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const values = Object.fromEntries(formData.entries()) as Omit<MovieModel, 'id'>;
    onChange && onChange(values);
    setFormData({
      title: '',
      description: '',
      image: undefined,
    });
  }, [onChange]);

  return (
    <form onSubmit={handleSubmit}>
      <InputComponent
        type='text'
        label='title'
        placeholder='title'
        name='title'
        value={formData.title}
        required
        onChange={handleInputChange('title')}
      />

      <InputComponent
        type='text'
        label='description'
        placeholder='description'
        name='description'
        value={formData.description}
        required
        onChange={handleInputChange('description')}
      />

      <InputComponent
        type='text'
        label='image'
        placeholder='image'
        name='image'
        value={formData.image}
        onChange={handleInputChange('image')}
      />

      <Button type='submit' variant='outline-primary'>Add new item</Button>
    </form>
  )
}

export default CardCreateForm;
