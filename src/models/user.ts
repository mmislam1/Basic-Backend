export interface User {
  id: number;
  name: string;
  email: string;
  password: string; // hashed
}

// Temporary in-memory DB
export const users: User[] = [
  {
    id: 1,
    name: "mm",
    email: "mm@google.com",
    password: "$2a$10$Zg1td/Vn7.cWz5q5oZXxNueq5QdJ1C1V8vwrPyfnSPVGE79ptmW8G"
  },
];
