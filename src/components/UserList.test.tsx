/// <reference types="@testing-library/jest-dom" />

import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { describe, it, expect } from 'vitest';

import UserList from './UserList';
import type { UserType } from '../users';

const mockUserList: UserType[] = [
  { id: 1, name: 'Bobby Fischer', email: 'bob@mail.com', role: 'Viewer' },
  { id: 2, name: 'Magnus Carlsen', email: 'magn@mail.com', role: 'Editor' },
];

describe('UserList', () => {
  it('renders each user and email', () => {
    render(<UserList users={mockUserList} handleUserRoleChange={() => {}} />);
    expect(screen.getByText('Bobby Fischer')).toBeInTheDocument();
    expect(screen.getByText('bob@mail.com')).toBeInTheDocument();
    const select1 = screen.getByLabelText(
      'Select role for Bobby Fischer'
    ) as HTMLSelectElement;
    expect(select1.value).toBe('Viewer');

    expect(screen.getByText('Magnus Carlsen')).toBeInTheDocument();
    expect(screen.getByText('magn@mail.com')).toBeInTheDocument();
    const select2 = screen.getByLabelText(
      'Select role for Magnus Carlsen'
    ) as HTMLSelectElement;
    expect(select2.value).toBe('Editor');
  });
});
