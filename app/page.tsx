"use client";

import { useTask } from '@/context/TaskContext';
import TaskCard from '@/components/tasks/TaskCard';
import Header from '@/components/layout/Header';
import Sidebar from '@/components/layout/Sidebar';
import { useState } from 'react';
import { Filter, Grid, List } from 'lucide-react';

export default function Dashboard() {
  const { tasks, users, labels, loading, searchQuery, groupBy } = useTask();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Filter tasks based on search
  const filteredTasks = tasks.filter(task => {
    const searchLower = searchQuery.toLowerCase();
    return (
      task.title.toLowerCase().includes(searchLower) ||
      task.description.toLowerCase().includes(searchLower) ||
      task.labels.some(labelId => {
        const label = labels.find(l => l.id === labelId);
        return label?.name.toLowerCase().includes(searchLower);
      }) ||
      task.assignees.some(userId => {
        const user = users.find(u => u.id === userId);
        return user?.name.toLowerCase().includes(searchLower);
      })
    );
  });

  // Group tasks logic
  const groupedTasks = () => {
    if (groupBy === 'none') {
      return { 'All Tasks': filteredTasks };
    }

    if (groupBy === 'person') {
      const grouped: Record<string, typeof filteredTasks> = {};

      // Add tasks with assignees
      filteredTasks.forEach(task => {
        if (task.assignees.length === 0) {
          if (!grouped['Unassigned']) grouped['Unassigned'] = [];
          grouped['Unassigned'].push(task);
        } else {
          task.assignees.forEach(userId => {
            const user = users.find(u => u.id === userId);
            const userName = user ? user.name : 'Unknown User';
            if (!grouped[userName]) grouped[userName] = [];
            if (!grouped[userName].some(t => t.id === task.id)) {
              grouped[userName].push(task);
            }
          });
        }
      });

      return grouped;
    }

    if (groupBy === 'label') {
      const grouped: Record<string, typeof filteredTasks> = {};

      filteredTasks.forEach(task => {
        if (task.labels.length === 0) {
          if (!grouped['No Label']) grouped['No Label'] = [];
          grouped['No Label'].push(task);
        } else {
          task.labels.forEach(labelId => {
            const label = labels.find(l => l.id === labelId);
            const labelName = label ? label.name : 'Unknown Label';
            if (!grouped[labelName]) grouped[labelName] = [];
            if (!grouped[labelName].some(t => t.id === task.id)) {
              grouped[labelName].push(task);
            }
          });
        }
      });

      return grouped;
    }

    return { 'All Tasks': filteredTasks };
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex items-center justify-center h-[calc(100vh-4rem)]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading tasks...</p>
          </div>
        </div>
      </div>
    );
  }

  const groupedData = groupedTasks();
  const totalTasks = filteredTasks.length;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6">
          {/* Controls */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-gray-900">
                {groupBy === 'none' ? 'All Tasks' : 
                 groupBy === 'person' ? 'Tasks by Person' : 'Tasks by Label'}
              </h1>
              <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                {totalTasks} task{totalTasks !== 1 ? 's' : ''}
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Tasks */}
          {totalTasks === 0 ? (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Filter className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks found</h3>
              <p className="text-gray-600 mb-4">
                {searchQuery ? 'Try adjusting your search terms.' : 'Get started by creating your first task.'}
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              {Object.entries(groupedData).map(([groupName, groupTasks]) => (
                <div key={groupName} className="">
                  {/* Group Header */}
                  {groupBy !== 'none' && (
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                        {groupName}
                        <span className="ml-2 px-2 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">
                          {groupTasks.length}
                        </span>
                      </h2>
                    </div>
                  )}

                  {/* Tasks Grid/List */}
                  <div className={
                    viewMode === 'grid' 
                      ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
                      : "space-y-3"
                  }>
                    {groupTasks.map(task => (
                      <TaskCard key={`${groupName}-${task.id}`} task={task} />
                    ))}
                  </div>

                  {groupTasks.length === 0 && groupBy !== 'none' && (
                    <div className="text-center py-8 bg-gray-50 rounded-lg">
                      <p className="text-gray-500">No tasks in this group</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
