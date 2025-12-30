export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

export type SortBy = 'date' | 'status';
