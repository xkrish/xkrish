import { render, screen } from '@testing-library/react';
import App from './App';

test('renders viral script generator header', () => {
  render(<App />);
  const headerElement = screen.getByText(/Viral Script Generator/i);
  expect(headerElement).toBeInTheDocument();
});
