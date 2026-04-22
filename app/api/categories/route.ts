import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const filePath = path.join(process.cwd(), 'data', 'categories.json');

export async function GET() {
  try {
    const data = fs.readFileSync(filePath, 'utf8');
    const categories = JSON.parse(data);
    return NextResponse.json(categories);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to read categories' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { category } = body;
    if (!category) {
      return NextResponse.json({ error: 'Missing category' }, { status: 400 });
    }
    const data = fs.readFileSync(filePath, 'utf8');
    const categories = JSON.parse(data);
    if (categories.includes(category)) {
      return NextResponse.json({ error: 'Category already exists' }, { status: 400 });
    }
    categories.push(category);
    fs.writeFileSync(filePath, JSON.stringify(categories, null, 2));
    return NextResponse.json({ message: 'Category added' }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to add category' }, { status: 500 });
  }
}