export type Role = 'Admin' | 'Editor' | 'Viewer';

export interface UserType {
  name: string;
  email: string;
  role: Role;
  id: number;
}

export const initialUsers: UserType[] = [
  { name: 'Ino Zavvou', email: 'ino@mail.com', role: 'Editor', id: 1 },
  {
    name: 'Aliki Skandalou',
    email: 'aliki@mail.com',
    role: 'Admin',
    id: 2,
  },
  {
    name: 'Spyros Skandalos',
    email: 'spy@mail.com',
    role: 'Viewer',
    id: 3,
  },
];
