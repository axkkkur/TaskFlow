import { NextRequest, NextResponse } from 'next/server';
import { taskStorage } from '@/utils/mockData';

export async function GET() {
  try {
    const tasks = taskStorage.getTasks();
    return NextResponse.json({ tasks });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch tasks' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    if (!body.title || !body.description) {
      return NextResponse.json(
        { error: 'Title and description are required' },
        { status: 400 }
      );
    }

    const newTask = taskStorage.addTask({
      title: body.title,
      description: body.description,
      assignees: body.assignees || [],
      labels: body.labels || [],
      dueDate: body.dueDate || new Date().toISOString().split('T')[0],
      status: body.status || 'todo'
    });

    return NextResponse.json(newTask, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create task' }, { status: 500 });
  }
}
