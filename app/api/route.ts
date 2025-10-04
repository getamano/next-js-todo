import { todos } from "@/app/todos";

import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(todos);
}

export async function POST(request: Request) {
  const body = await request.json();

  const newTodo = {
    id: todos.length + 1,
    name: body.name,
    completed: false,
  };

  todos.push(newTodo);

  return NextResponse.json(body, { status: 201 });
}
