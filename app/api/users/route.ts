import { NextResponse } from 'next/server';
import { mockUsers } from '@/utils/mockData';

export async function GET() {
  try {
    return NextResponse.json({ users: mockUsers });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 });
  }
}
