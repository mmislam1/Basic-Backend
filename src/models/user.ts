export interface User {
  id: number;
  name: string;
  email: string;
  password: string; // hashed
}

// Temporary in-memory DB
export const users: User[] = [];
