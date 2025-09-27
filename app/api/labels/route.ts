import { NextResponse } from 'next/server';
import { mockLabels } from '@/utils/mockData';

export async function GET() {
  try {
    return NextResponse.json({ labels: mockLabels });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch labels' }, { status: 500 });
  }
}
