# TaskFlow - Task Management System

A modern task management application built with Next.js for efficient project tracking and team collaboration.

## 🌟 Features

- **Task Management**: Create, edit, and delete tasks with ease
- **Smart Grouping**: Group tasks by assignee or labels for better organization
- **Real-time Search**: Filter tasks instantly as you type
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional interface with intuitive navigation
- **Type Safety**: Built with TypeScript for better development experience

## 🛠️ Built With

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful, customizable icons
- **React Context API** - State management

## 🚀 Getting Started

### Prerequisites

- Node.js 18.0 or later
- npm or yarn package manager

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/axkkkur/TaskFlow
   cd taskflow-nextjs
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📱 Features Overview

### Core Functionality
- ✅ **Task CRUD Operations**: Create, read, update, delete tasks
- ✅ **Task Properties**: Title, description, assignees, labels, due dates, status
- ✅ **Group-by Views**: Organize tasks by person or label
- ✅ **Search & Filter**: Real-time search across all task properties
- ✅ **Responsive Design**: Mobile-first, works on all screen sizes

### User Interface
- ✅ **Modern Card Layout**: Clean task cards with all essential information
- ✅ **Color-coded Labels**: Visual distinction for different task categories
- ✅ **User Avatars**: Easy identification of task assignees
- ✅ **Status Indicators**: Clear visual cues for task progress
- ✅ **Intuitive Navigation**: Sidebar navigation with statistics

### Technical Features
- ✅ **TypeScript**: Full type safety throughout the application
- ✅ **API Routes**: RESTful API endpoints for all operations
- ✅ **Context State Management**: Efficient state handling with React Context
- ✅ **Error Handling**: Proper error states and user feedback
- ✅ **Loading States**: Smooth loading indicators for better UX

## 🗂️ Project Structure

```
taskflow-nextjs/
├── app/
│   ├── api/                 # API routes
│   │   ├── tasks/          # Task CRUD operations
│   │   ├── users/          # User data
│   │   └── labels/         # Label data
│   ├── components/         # React components
│   │   ├── layout/         # Layout components (Header, Sidebar)
│   │   ├── tasks/          # Task-related components
│   │   ├── modals/         # Modal components
│   │   └── ui/             # Reusable UI components
│   ├── context/            # React Context providers
│   ├── types/              # TypeScript type definitions
│   ├── utils/              # Utility functions and mock data
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Main dashboard page
├── public/                 # Static assets
├── package.json            # Dependencies and scripts
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── README.md               # This file
```

## 🔄 API Endpoints

### Tasks
- `GET /api/tasks` - Fetch all tasks
- `POST /api/tasks` - Create a new task
- `GET /api/tasks/[id]` - Fetch a specific task
- `PUT /api/tasks/[id]` - Update a specific task
- `DELETE /api/tasks/[id]` - Delete a specific task

### Users & Labels
- `GET /api/users` - Fetch all users
- `GET /api/labels` - Fetch all labels

## 🎨 UI Components

### Layout Components
- **Header**: Logo, search bar, add task button, user profile
- **Sidebar**: Navigation, group-by options, statistics, quick filters

### Task Components
- **TaskCard**: Individual task display with all properties
- **TaskModal**: Create/edit task form with validation
- **TaskList**: Container for grouped tasks

### Features
- **Group-by Views**: Switch between viewing all tasks, grouped by person, or grouped by label
- **Search**: Real-time filtering across task titles, descriptions, assignees, and labels
- **Status Management**: Visual status indicators (To Do, In Progress, Review, Done)
- **Due Date Tracking**: Visual indicators for overdue tasks

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to Vercel:**
   - Visit [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will automatically detect Next.js and deploy

### Alternative Deployment

You can also deploy to other platforms like Netlify, Railway, or any platform that supports Next.js applications.

## 🤝 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Adding New Features

1. **New Components**: Add to `app/components/` with appropriate TypeScript types
2. **New API Routes**: Add to `app/api/` following the existing pattern
3. **State Management**: Extend the TaskContext as needed
4. **Styling**: Use Tailwind CSS classes for consistency

## 📝 Assignment Requirements Met

- ✅ **Frontend Framework**: Next.js & React.js
- ✅ **UI Design**: Modern, responsive interface recreated from reference
- ✅ **Task Functionality**: Complete CRUD with all required properties
- ✅ **Group-by Views**: Person and Label grouping implemented
- ✅ **APIs**: Mock APIs with proper HTTP methods and responses
- ✅ **Bonus**: Search and filtering functionality included
- ✅ **Deployment**: Ready for Vercel deployment

## 🛡️ Data Storage

This application uses in-memory storage for demonstration purposes. In a production environment, you would typically:

- Replace mock data with a real database (PostgreSQL, MongoDB, etc.)
- Add user authentication and authorization
- Implement real-time updates with WebSockets
- Add data validation and sanitization
- Implement proper error handling and logging

## 📞 Support

If you encounter any issues or have questions about the implementation, please check:

1. **Console Errors**: Check browser developer tools for JavaScript errors
2. **Network Tab**: Verify API calls are working correctly
3. **Dependencies**: Ensure all packages are installed correctly

## 🎯 Future Enhancements

- [ ] User authentication system
- [ ] Real-time collaboration
- [ ] File attachments for tasks
- [ ] Task comments and activity feed
- [ ] Email notifications
- [ ] Advanced filtering and sorting
- [ ] Drag and drop task management
- [ ] Dark mode support
- [ ] Mobile app version

---

**Built with ❤️ using Next.js and TypeScript**
