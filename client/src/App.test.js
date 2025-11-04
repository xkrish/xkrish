import { render, screen } from '@testing-library/react';
import App from './App';

test('renders profile audit header', () => {
  render(<App />);
  const headerElement = screen.getByText(/Profile Audit/i);
  expect(headerElement).toBeInTheDocument();
});
