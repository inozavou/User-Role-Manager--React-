import './UserList.scss';
import type { Role, UserType } from '../users';

type UserListProps = {
  users: UserType[];
  handleUserRoleChange: (newRole: Role, user: UserType) => void;
};

function UserList({ users, handleUserRoleChange }: UserListProps) {
  return (
    <ul className="user-list">
      {users.map((user) => (
        <li className="user-list__item" key={user.id}>
          <div className="user-list__item-content">
            <div>{user.name}</div>
            <div>{user.email}</div>
          </div>

          <label>
            Select Role
            <select
              aria-label={`Select role for ${user.name}`}
              value={user.role}
              onChange={(e) =>
                handleUserRoleChange(e.target.value as Role, user)
              }
            >
              <option value="Admin">Admin</option>
              <option value="Editor">Editor</option>
              <option value="Viewer">Viewer</option>
            </select>
          </label>
        </li>
      ))}
    </ul>
  );
}

export default UserList;
