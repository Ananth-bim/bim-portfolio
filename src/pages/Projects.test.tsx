import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { Projects } from './Projects';

describe('Projects discipline and software filtering', () => {
  it('filters projects by discipline and software tool and resets cleanly', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }} initialEntries={['/projects']}>
        <Projects />
      </MemoryRouter>
    );

    expect(screen.getByText(/Showing 7 of 7/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Structural BIM' }));
    expect(screen.getByText(/Showing 1 of 7/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Sample: RCC Structural Framing & Foundation Model/i)
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Navisworks' }));
    expect(screen.getByText(/No projects match the selected combination/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /reset filters/i }));
    expect(screen.getByText(/Showing 7 of 7/i)).toBeInTheDocument();
  });
});
