import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { App } from './App';

describe('Application route verification', () => {
  it.each([
    ['/', /^BIM MODELLER$/i],
    ['/about', /About — BIM MODELLER/i],
    ['/projects', /BIM Projects & Documentation/i],
    ['/families', /Custom Revit Families/i],
    ['/skills', /BIM Software & Workflow Skills/i],
    ['/contact', /Contact & Resume/i],
    ['/projects/sample-architectural-residential-building', /Multi-Storey Residential/i],
    ['/does-not-exist', /Page does not exist/i],
  ])('renders route %s without crashing', (route, expectedHeading) => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }} initialEntries={[route]}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { level: 1, name: expectedHeading })).toBeInTheDocument();
  });
});
