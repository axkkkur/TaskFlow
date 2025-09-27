import { Task, User, Label, Status } from '@/types';

export const mockTasks: Task[] = [
  {
    id: 1,
    title: "Design Landing Page",
    description: "Create responsive landing page design for new product launch",
    assignees: ["john_doe", "jane_smith"],
    labels: ["design", "high-priority", "frontend"],
    dueDate: "2025-10-15",
    status: "in-progress",
    createdAt: "2025-09-20"
  },
  {
    id: 2,
    title: "API Integration",
    description: "Integrate payment gateway API for e-commerce platform",
    assignees: ["mike_wilson"],
    labels: ["backend", "api", "urgent"],
    dueDate: "2025-10-10",
    status: "todo",
    createdAt: "2025-09-22"
  },
  {
    id: 3,
    title: "Database Migration",
    description: "Migrate user data from legacy system to new database",
    assignees: ["sarah_jones"],
    labels: ["database", "migration", "backend"],
    dueDate: "2025-10-20",
    status: "review",
    createdAt: "2025-09-18"
  },
  {
    id: 4,
    title: "User Testing",
    description: "Conduct usability testing for mobile app interface",
    assignees: ["jane_smith", "tom_brown"],
    labels: ["testing", "mobile", "ux"],
    dueDate: "2025-10-25",
    status: "done",
    createdAt: "2025-09-15"
  },
  {
    id: 5,
    title: "Security Audit",
    description: "Perform comprehensive security audit of web application",
    assignees: ["alex_green"],
    labels: ["security", "audit", "high-priority"],
    dueDate: "2025-10-30",
    status: "todo",
    createdAt: "2025-09-25"
  },
  {
    id: 6,
    title: "Content Writing",
    description: "Write blog posts for SEO optimization campaign",
    assignees: ["emily_davis"],
    labels: ["content", "seo", "marketing"],
    dueDate: "2025-10-18",
    status: "in-progress",
    createdAt: "2025-09-21"
  }
];

export const mockUsers: User[] = [
  { id: "john_doe", name: "John Doe", email: "john@example.com", avatar: "JD" },
  { id: "jane_smith", name: "Jane Smith", email: "jane@example.com", avatar: "JS" },
  { id: "mike_wilson", name: "Mike Wilson", email: "mike@example.com", avatar: "MW" },
  { id: "sarah_jones", name: "Sarah Jones", email: "sarah@example.com", avatar: "SJ" },
  { id: "tom_brown", name: "Tom Brown", email: "tom@example.com", avatar: "TB" },
  { id: "alex_green", name: "Alex Green", email: "alex@example.com", avatar: "AG" },
  { id: "emily_davis", name: "Emily Davis", email: "emily@example.com", avatar: "ED" }
];

export const mockLabels: Label[] = [
  { id: "design", name: "Design", color: "#3B82F6" },
  { id: "frontend", name: "Frontend", color: "#10B981" },
  { id: "backend", name: "Backend", color: "#F59E0B" },
  { id: "api", name: "API", color: "#8B5CF6" },
  { id: "database", name: "Database", color: "#EF4444" },
  { id: "testing", name: "Testing", color: "#06B6D4" },
  { id: "mobile", name: "Mobile", color: "#84CC16" },
  { id: "ux", name: "UX", color: "#EC4899" },
  { id: "security", name: "Security", color: "#64748B" },
  { id: "audit", name: "Audit", color: "#DC2626" },
  { id: "content", name: "Content", color: "#7C3AED" },
  { id: "seo", name: "SEO", color: "#059669" },
  { id: "marketing", name: "Marketing", color: "#D97706" },
  { id: "migration", name: "Migration", color: "#BE123C" },
  { id: "high-priority", name: "High Priority", color: "#DC2626" },
  { id: "urgent", name: "Urgent", color: "#FF0000" }
];

export const mockStatuses: Status[] = [
  { id: "todo", name: "To Do", color: "#6B7280" },
  { id: "in-progress", name: "In Progress", color: "#3B82F6" },
  { id: "review", name: "Review", color: "#F59E0B" },
  { id: "done", name: "Done", color: "#10B981" }
];

// In-memory storage for development
let tasks = [...mockTasks];
let taskIdCounter = Math.max(...mockTasks.map(t => t.id)) + 1;

export const taskStorage = {
  getTasks: () => tasks,
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...task,
      id: taskIdCounter++,
      createdAt: new Date().toISOString().split('T')[0]
    };
    tasks.push(newTask);
    return newTask;
  },
  updateTask: (id: number, updates: Partial<Task>) => {
    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) return null;
    tasks[index] = { ...tasks[index], ...updates };
    return tasks[index];
  },
  deleteTask: (id: number) => {
    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) return false;
    tasks.splice(index, 1);
    return true;
  },
  getTask: (id: number) => {
    return tasks.find(t => t.id === id) || null;
  }
};
