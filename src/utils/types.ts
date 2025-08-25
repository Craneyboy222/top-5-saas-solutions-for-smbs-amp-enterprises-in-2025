export type User = {
  id: number;
  username: string;
  email: string;
  role: string;
};

export type SaaSSolution = {
  id: number;
  name: string;
  description: string;
  category: string;
  enterprise: boolean;
  smb: boolean;
};