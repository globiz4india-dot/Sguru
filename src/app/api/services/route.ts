import { NextResponse } from "next/server";

import { createService, listServices } from "@/lib/services";

export async function GET() {
  return NextResponse.json({ services: listServices() });
}

export async function POST(request: Request) {
  const body = (await request.json()) as {
    name?: string;
    category?: string;
    description?: string;
  };

  const name = body.name?.trim() ?? "";
  const category = body.category?.trim() ?? "";
  const description = body.description?.trim() ?? "";

  if (!name || !category || !description) {
    return NextResponse.json(
      { error: "Name, category, and description are required." },
      { status: 400 },
    );
  }

  const service = createService({ name, category, description });
  return NextResponse.json({ service }, { status: 201 });
}
