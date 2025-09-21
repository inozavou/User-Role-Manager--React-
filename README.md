# User Role Manager

This is an application that helps users change and manage user roles. In the app the user can change their role , view the audit log in reverse order.

## Features

- **User List:** Display users with their name, email, and current role.
- **Role Management:** Change a user’s role using a dropdown.
- **Audit Log:** Automatically logs all role changes with the time that the change event happened.
- **Reset Button:** Resets users and clears the audit log.
- **Styling:** SCSS
- **Testing:** Components are tested using Vitest and React Testing Library.

## Getting Started

### Prerequisites

- Node.js >= 18
- npm or yarn
- React 18+ with TypeScript

# Install Dependencies

-npm install

# Start the development server

-npm start

# Create production build

-npm run build

## Testing

The application uses Vitest and @testing-library/react for testing the three components:
-AuditLog - checkes the logged messages are correct,
-UserList - checks the rendered users and info ResetButton - checks the state resets when click the button

# Run test

-npm run test
