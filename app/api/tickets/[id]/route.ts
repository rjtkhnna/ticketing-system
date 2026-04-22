import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const filePath = path.join(process.cwd(), 'data', 'tickets.json');

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const data = fs.readFileSync(filePath, 'utf8');
    const tickets = JSON.parse(data);
    const ticket = tickets.find((t: any) => t.id === id);
    if (!ticket) {
      return NextResponse.json({ error: 'Ticket not found' }, { status: 404 });
    }
    return NextResponse.json(ticket);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to read ticket' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const body = await request.json();
    const { status } = body;
    if (!status) {
      return NextResponse.json({ error: 'Missing status' }, { status: 400 });
    }
    const data = fs.readFileSync(filePath, 'utf8');
    const tickets = JSON.parse(data);
    const index = tickets.findIndex((t: any) => t.id === id);
    if (index === -1) {
      return NextResponse.json({ error: 'Ticket not found' }, { status: 404 });
    }
    tickets[index].status = status;
    tickets[index].updatedAt = new Date().toISOString();
    fs.writeFileSync(filePath, JSON.stringify(tickets, null, 2));
    return NextResponse.json(tickets[index]);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update ticket' }, { status: 500 });
  }
}