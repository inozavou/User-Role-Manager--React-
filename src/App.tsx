import { useState } from 'react';

import UserList from './components/UserList';
import AuditLog from './components/AuditLog';
import ResetButton from './components/ResetButton';

import { initialUsers } from './users';

import type { Role, UserType } from './users';

import './App.scss';

export interface LoggedUser {
  time: string;
  name: string;
  newRole: Role;
  prevRole: Role;
  id: number;
}

function App() {
  const [users, setUsers] = useState<UserType[]>(initialUsers);
  const [loggedUsers, setLoggedUsers] = useState<LoggedUser[]>([]);

  function handleUserRoleChange(newRole: Role, user: UserType) {
    const time = new Date();
    const formattedTime = `${time.getFullYear()}-${time.getMonth() + 1}-${time.getDate()} ${time.getHours()}:${time.getMinutes()}:${time.getSeconds()}`;

    setUsers((prevUsers) =>
      prevUsers.map((prevUser) =>
        prevUser.id === user.id ? { ...prevUser, role: newRole } : prevUser
      )
    );

    setLoggedUsers((prevLoggedUsers) => [
      ...prevLoggedUsers,
      {
        time: formattedTime,
        name: user.name,
        newRole,
        prevRole: user.role,
        id: user.id,
      },
    ]);
  }

  return (
    <main className="app">
      <h1>User Role Manager</h1>
      <div className="app-container">
        <UserList users={users} handleUserRoleChange={handleUserRoleChange} />
        <div className="audit-log-button-container">
          <AuditLog loggedUsers={loggedUsers} />
          <ResetButton setUsers={setUsers} setLoggedUsers={setLoggedUsers} />
        </div>
      </div>
    </main>
  );
}

export default App;
