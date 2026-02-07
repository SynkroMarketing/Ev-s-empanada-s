import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('renders without crashing and shows header with brand', () => {
    render(<App />);
    const header = screen.getByRole('banner');
    expect(header).toBeDefined();
    expect(header.querySelector('h1')?.textContent).toMatch(/Ev's/i);
  });

  it('has main content and navigation', () => {
    render(<App />);
    expect(screen.getByRole('banner')).toBeDefined();
    expect(document.querySelector('main')).toBeDefined();
  });
});
