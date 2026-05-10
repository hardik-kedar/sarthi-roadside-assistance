export const ROLES = {
  USER: 'user',
  MECHANIC: 'mechanic',
  ADMIN: 'admin'
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];
