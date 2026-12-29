export type Role = "admin" | "user";

export interface AuthUser {
  uid: string;
  email: string;
  role: Role;
}
