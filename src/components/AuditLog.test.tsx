/// <reference types="@testing-library/jest-dom" />

import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { describe, it, expect } from 'vitest';
import type { LoggedUser } from '../App';

import AuditLog from './AuditLog';

const mockLoggedUsers: LoggedUser[] = [
  {
    time: '2025-09-20 23:32:56',
    name: 'Anatoly Karpov',
    newRole: 'Editor',
    prevRole: 'Admin',
    id: 1,
  },
  {
    time: '2025-09-20 23:34:34',
    name: 'Hou Yifan',
    newRole: 'Admin',
    prevRole: 'Viewer',
    id: 2,
  },
];

describe('AuditLog', () => {
  it('Renders the logged users in reverse order', () => {
    render(<AuditLog loggedUsers={mockLoggedUsers} />);
    expect(
      screen.getByText(
        '[2025-09-20 23:34:34] Changed role for Hou Yifan from Viewer to Admin'
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        '[2025-09-20 23:32:56] Changed role for Anatoly Karpov from Admin to Editor'
      )
    ).toBeInTheDocument();
  });
});
