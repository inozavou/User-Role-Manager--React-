import type { Dispatch, SetStateAction } from 'react';
import type { UserType } from '../users';
import type { LoggedUser } from '../App';
import { initialUsers } from '../users';
import './ResetButton.scss';

type ResetButtonProps = {
  setUsers: Dispatch<SetStateAction<UserType[]>>;
  setLoggedUsers: Dispatch<SetStateAction<LoggedUser[]>>;
};

function ResetButton({ setUsers, setLoggedUsers }: ResetButtonProps) {
  function handleReset() {
    setUsers(initialUsers);
    setLoggedUsers([]);
  }
  return (
    <button className="button-reset" onClick={handleReset}>
      Reset
    </button>
  );
}

export default ResetButton;
