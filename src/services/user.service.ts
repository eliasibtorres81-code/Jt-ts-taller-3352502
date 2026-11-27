// src/services/user.service.ts
import { type User } from "../interfaces/user.interface";

export const countUsersByStatus = (usersList: User[]): { active: number; inactive: number } => {
  const active = usersList.filter(u => u.isActive).length;
  const inactive = usersList.length - active;
  return { active, inactive };
};

export const getUserSummary = (user: User): [string, string, boolean] => {
  return [user.name, user.role, user.isActive];
};