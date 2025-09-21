import './AuditLog.scss';

import type { LoggedUser } from '../App';

type AuditLogProps = {
  loggedUsers: LoggedUser[];
};

function AuditLog({ loggedUsers }: AuditLogProps) {
  const loggedUsersReversed = [...loggedUsers].reverse();

  return (
    <div className="audit-log">
      <h3>Audit Log</h3>
      <ul>
        {loggedUsersReversed.map(
          ({ id, time, name, newRole, prevRole }, index) => (
            <li
              key={`${id}_${index}`}
            >{`[${time}] Changed role for ${name} from ${prevRole} to ${newRole}`}</li>
          )
        )}
      </ul>
    </div>
  );
}

export default AuditLog;
