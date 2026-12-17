
export type UserRole = 'ADMIN' | 'EMPLOYEE';

export interface User {
  email: string;
  role: UserRole;
  name: string;
}
