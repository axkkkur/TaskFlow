"use client";

import { Task } from '@/types';
import { Calendar, Edit, Trash2, Clock } from 'lucide-react';
import { useTask } from '@/context/TaskContext';
import { useState } from 'react';
import TaskModal from '../modals/TaskModal';

interface TaskCardProps {
  task: Task;
}

export default function TaskCard({ task }: TaskCardProps) {
  const { users, labels, deleteTask } = useTask();
  const [showEditModal, setShowEditModal] = useState(false);

  const getStatusColor = (status: string) => {
    const colors = {
      'todo': 'bg-gray-100 text-gray-800',
      'in-progress': 'bg-blue-100 text-blue-800',
      'review': 'bg-yellow-100 text-yellow-800',
      'done': 'bg-green-100 text-green-800'
    };
    return colors[status as keyof typeof colors] || colors.todo;
  };

  const getStatusName = (status: string) => {
    const names = {
      'todo': 'To Do',
      'in-progress': 'In Progress',
      'review': 'Review',
      'done': 'Done'
    };
    return names[status as keyof typeof names] || status;
  };

  const isOverdue = new Date(task.dueDate) < new Date() && task.status !== 'done';

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await deleteTask(task.id);
      } catch (error) {
        console.error('Failed to delete task:', error);
      }
    }
  };

  return (
    <>
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer group">
        {/* Header */}
        <div className="flex justify-between items-start mb-3">
          <h3 className="font-semibold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
            {task.title}
          </h3>
          <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setShowEditModal(true);
              }}
              className="text-gray-400 hover:text-blue-600 p-1"
            >
              <Edit className="w-4 h-4" />
            </button>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                handleDelete();
              }}
              className="text-gray-400 hover:text-red-600 p-1"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{task.description}</p>

        {/* Labels */}
        {task.labels.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {task.labels.slice(0, 3).map(labelId => {
              const label = labels.find(l => l.id === labelId);
              return label ? (
                <span
                  key={labelId}
                  className="px-2 py-1 text-xs rounded-full text-white"
                  style={{ backgroundColor: label.color }}
                >
                  {label.name}
                </span>
              ) : null;
            })}
            {task.labels.length > 3 && (
              <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-600">
                +{task.labels.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between">
          {/* Assignees */}
          <div className="flex -space-x-1">
            {task.assignees.slice(0, 3).map(userId => {
              const user = users.find(u => u.id === userId);
              return user ? (
                <div
                  key={userId}
                  className="w-7 h-7 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-medium border-2 border-white shadow-sm"
                  title={user.name}
                >
                  {user.avatar}
                </div>
              ) : null;
            })}
            {task.assignees.length > 3 && (
              <div className="w-7 h-7 bg-gray-400 rounded-full flex items-center justify-center text-white text-xs font-medium border-2 border-white">
                +{task.assignees.length - 3}
              </div>
            )}
            {task.assignees.length === 0 && (
              <div className="w-7 h-7 bg-gray-200 rounded-full flex items-center justify-center border-2 border-white">
                <span className="text-gray-400 text-xs">?</span>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-2">
            {/* Status */}
            <div className={`px-2 py-1 text-xs rounded-full ${getStatusColor(task.status)}`}>
              {getStatusName(task.status)}
            </div>

            {/* Due Date */}
            <div className={`flex items-center text-xs ${isOverdue ? 'text-red-600' : 'text-gray-500'}`}>
              <Calendar className="w-3 h-3 mr-1" />
              {new Date(task.dueDate).toLocaleDateString()}
            </div>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {showEditModal && (
        <TaskModal
          isOpen={showEditModal}
          onClose={() => setShowEditModal(false)}
          task={task}
        />
      )}
    </>
  );
}
