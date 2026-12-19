import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SmartImage } from './SmartImage';

describe('SmartImage missing image handling', () => {
  it('renders an accessible architectural fallback when image fails to load', () => {
    render(
      <SmartImage
        src="images/architectural/non-existent.webp"
        alt="Architectural floor plan preview"
        fallbackLabel="Sheet A-101"
      />
    );

    const img = screen.getByAltText('Architectural floor plan preview');
    fireEvent.error(img);

    expect(screen.getByTestId('smart-image-fallback')).toBeInTheDocument();
    expect(screen.getByText('Sheet A-101')).toBeInTheDocument();
  });
});
