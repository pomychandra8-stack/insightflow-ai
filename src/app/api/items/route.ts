import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { INITIAL_ITEMS, ProjectItem } from "@/lib/data";
import { itemSchema } from "@/lib/validations";

const itemsStore: ProjectItem[] = [...INITIAL_ITEMS];

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ items: itemsStore });
}

export async function POST(req: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = itemSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
    }

    const newItem: ProjectItem = {
      id: Date.now().toString(),
      ...parsed.data,
      updatedAt: new Date().toISOString().split("T")[0],
    };
    itemsStore.unshift(newItem);
    return NextResponse.json({ item: newItem }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }
}