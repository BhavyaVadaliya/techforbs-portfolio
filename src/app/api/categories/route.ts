import { NextRequest, NextResponse } from "next/server";
import { getAdminSession, requireAdmin } from "@/lib/auth";
import { createCategory, listCategories } from "@/lib/db";

export async function GET(req: NextRequest) {
  const includeDraftsParam = req.nextUrl.searchParams.get("includeDrafts") === "1";
  const session = includeDraftsParam ? await getAdminSession() : null;
  const categories = listCategories(Boolean(session));
  return NextResponse.json({ categories });
}

export async function POST(req: NextRequest) {
  try {
    await requireAdmin();
    const body = (await req.json()) as {
      name?: string;
      description?: string;
      accentColor?: string;
      icon?: string;
    };
    if (!body.name || !body.name.trim()) {
      return NextResponse.json(
        { error: "Category name is required." },
        { status: 400 }
      );
    }
    const category = createCategory({
      name: body.name,
      description: body.description,
      accentColor: body.accentColor,
      icon: body.icon,
    });
    return NextResponse.json({ category }, { status: 201 });
  } catch (err) {
    if ((err as Error).message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json(
      { error: (err as Error).message || "Failed to create category" },
      { status: 500 }
    );
  }
}
