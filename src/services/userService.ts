import { type User } from "../models/User";

let users: User[] = []; 
export const getUsers = async (): Promise<User[]> => {
  if (users.length === 0) {
    const res = await fetch("https://webassignmentbackend-2.onrender.com/users");
    users = await res.json();
  }
  return users;
};

export const addUser = (user: User) => {
  users.push({ ...user, id: users.length + 1 });
};

export const updateUser = (updatedUser: User) => {
  users = users.map(u => (u.id === updatedUser.id ? updatedUser : u));
};

export const deleteUser = (id: number) => {
  users = users.filter(u => u.id !== id);
};
