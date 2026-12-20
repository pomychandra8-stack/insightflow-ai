import { NextResponse } from "next/server";
import { loginSchema } from "@/lib/validations";
import { SESSION_COOKIE } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
    }

    const validEmail = process.env.DEMO_ADMIN_EMAIL ?? "admin@insightflow.ai";
    const validPass = process.env.DEMO_ADMIN_PASSWORD ?? "Password123!";

    if (parsed.data.email !== validEmail || parsed.data.password !== validPass) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    const res = NextResponse.json({ ok: true });
    res.cookies.set(SESSION_COOKIE, "authenticated", {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}