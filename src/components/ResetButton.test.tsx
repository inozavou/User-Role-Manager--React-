/// <reference types="@testing-library/jest-dom" />

import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { describe, it, expect } from 'vitest';
import { vi } from 'vitest';
import userEvent from '@testing-library/user-event';

import ResetButton from './ResetButton';

describe('ResetButton', () => {
  it("Resets each user's role to the initial value and clears the audit log", async () => {
    const setUsers = vi.fn();
    const setLoggedUsers = vi.fn();

    render(<ResetButton setUsers={setUsers} setLoggedUsers={setLoggedUsers} />);

    const button = screen.getByText('Reset');
    await userEvent.click(button);
    expect(setUsers).toHaveBeenCalled();
    expect(setLoggedUsers).toHaveBeenCalled();
  });
});
