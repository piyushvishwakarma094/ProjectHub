
export enum Role {
  Buyer = 'Buyer',
  Seller = 'Seller',
  Admin = 'Admin',
}

export interface User {
  id: number;
  name: string;
  role: Role;
  avatar: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  techStack: string[];
  price: number;
  demoLink: string;
  imageUrl: string;
  sellerId: number;
  rating: number;
  sales: number;
  isFeatured?: boolean;
}

export interface Sale {
  id: number;
  projectId: number;
  buyerId: number;
  amount: number;
  date: string;
  commission: number;
}
