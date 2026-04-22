import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const filePath = path.join(process.cwd(), 'data', 'tickets.json');

export async function GET() {
  try {
    const data = fs.readFileSync(filePath, 'utf8');
    const tickets = JSON.parse(data);
    return NextResponse.json(tickets);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to read tickets' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, description, category, priority, user } = body;
    if (!title || !description || !category || !priority || !user) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }
    const data = fs.readFileSync(filePath, 'utf8');
    const tickets = JSON.parse(data);
    const newTicket = {
      id: Date.now().toString(),
      title,
      description,
      category,
      priority,
      status: 'Open',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      user,
    };
    tickets.push(newTicket);
    fs.writeFileSync(filePath, JSON.stringify(tickets, null, 2));
    return NextResponse.json(newTicket, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create ticket' }, { status: 500 });
  }
}