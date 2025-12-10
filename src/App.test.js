import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom'; // Import this for the matchers like 'toBeInTheDocument'
import App from './App';

// Verify that the app renders without crashing and shows the title.
test('renders the game title', () => {
  render(<App />);
  const titleElement = screen.getByText(/Ultimate Tic Tac Toe/i);
  expect(titleElement).toBeInTheDocument();
});

// Verify that the game starts with Player X.
test('initially shows Next player: X', () => {
  render(<App />);
  const statusElement = screen.getByText(/Next player: X/i);
  expect(statusElement).toBeInTheDocument();
});

// Simulates a user clicking the very first square and checks if the turn changes to O.
test('clicking a square changes turn to O', () => {
  render(<App />);
  
  const allButtons = screen.getAllByRole('button');
  
  const firstSquare = allButtons.find(btn => btn.textContent === "");
  
  if (firstSquare) {
    fireEvent.click(firstSquare);
  }

  const statusElement = screen.getByText(/Next player: O/i);
  expect(statusElement).toBeInTheDocument();
});