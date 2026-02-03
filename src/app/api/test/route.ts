import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  return NextResponse.json({
    message: 'HELLO WORLD!',
  });
}

export async function POST(req: Request) {
  return NextResponse.json({
    message: 'HELLO WORLD!',
  });
}

export async function PUT(req: Request) {
  return NextResponse.json({
    message: 'HELLO WORLD!',
  });
}

export async function DELETE(req: Request) {
  return NextResponse.json({
    message: 'HELLO WORLD!',
  });
}
