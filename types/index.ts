export interface User {
  id: string;
  email: string;
  name: string;
  profilePicture?: string;
  createdAt: Date;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
  description: string;
  imageUrl?: string;
  availableCopies: number;
  totalCopies: number;
  createdAt: Date;
}

export interface Category {
  id: string;
  name: string;
  description: string;
}

export interface Transaction {
  id: string;
  userId: string;
  bookId: string;
  type: 'borrow' | 'return';
  status: 'pending' | 'approved' | 'borrowed' | 'returned' | 'overdue' | 'cancelled';
  borrowDate?: Date;
  dueDate?: Date;
  returnDate?: Date;
  proofOfPaymentUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Review {
  id: string;
  userId: string;
  bookId: string;
  rating: number;
  comment: string;
  createdAt: Date;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
}

export interface Log {
  id: string;
  userId?: string;
  action: string;
  details: string;
  timestamp: Date;
}