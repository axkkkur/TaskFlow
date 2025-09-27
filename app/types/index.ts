export interface Task {
  id: number;
  title: string;
  description: string;
  assignees: string[];
  labels: string[];
  dueDate: string;
  status: 'todo' | 'in-progress' | 'review' | 'done';
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
}

export interface Label {
  id: string;
  name: string;
  color: string;
}

export interface Status {
  id: string;
  name: string;
  color: string;
}

export interface TaskFormData {
  title: string;
  description: string;
  assignees: string[];
  labels: string[];
  dueDate: string;
  status: Task['status'];
}
