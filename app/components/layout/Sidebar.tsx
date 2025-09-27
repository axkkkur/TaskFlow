"use client";

import { Home, BarChart3, Users, Tag } from 'lucide-react';
import { useTask } from '@/context/TaskContext';

export default function Sidebar() {
  const { groupBy, setGroupBy, tasks, users, labels } = useTask();

  const getTaskCount = () => tasks.length;
  const getInProgressCount = () => tasks.filter(t => t.status === 'in-progress').length;
  const getCompletedCount = () => tasks.filter(t => t.status === 'done').length;

  return (
    <aside className="w-64 bg-white border-r border-gray-200 h-[calc(100vh-4rem)]">
      <div className="p-6">
        {/* Navigation */}
        <div className="mb-8">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
            Navigation
          </h3>
          <nav className="space-y-1">
            <a
              href="#"
              className="flex items-center px-3 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg"
            >
              <Home className="w-4 h-4 mr-3" />
              Dashboard
            </a>
            <a
              href="#"
              className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg"
            >
              <BarChart3 className="w-4 h-4 mr-3" />
              Analytics
            </a>
          </nav>
        </div>

        {/* Group By */}
        <div className="mb-8">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
            Group By
          </h3>
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="radio"
                name="groupBy"
                value="none"
                checked={groupBy === 'none'}
                onChange={(e) => setGroupBy(e.target.value as any)}
                className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700">All Tasks</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="groupBy"
                value="person"
                checked={groupBy === 'person'}
                onChange={(e) => setGroupBy(e.target.value as any)}
                className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700 flex items-center">
                <Users className="w-4 h-4 mr-1" />
                Person
              </span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="groupBy"
                value="label"
                checked={groupBy === 'label'}
                onChange={(e) => setGroupBy(e.target.value as any)}
                className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700 flex items-center">
                <Tag className="w-4 h-4 mr-1" />
                Label
              </span>
            </label>
          </div>
        </div>

        {/* Stats */}
        <div className="mb-8">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
            Statistics
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-sm text-gray-600">Total Tasks</span>
              <span className="text-sm font-semibold text-gray-900">{getTaskCount()}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <span className="text-sm text-blue-600">In Progress</span>
              <span className="text-sm font-semibold text-blue-900">{getInProgressCount()}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <span className="text-sm text-green-600">Completed</span>
              <span className="text-sm font-semibold text-green-900">{getCompletedCount()}</span>
            </div>
          </div>
        </div>

        {/* Quick Filters */}
        <div>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
            Quick Filters
          </h3>
          <div className="space-y-1">
            <button className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg">
              My Tasks
            </button>
            <button className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg">
              Due Today
            </button>
            <button className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg">
              High Priority
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
