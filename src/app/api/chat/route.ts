import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { isAuthenticated } from "@/lib/auth";
import { chatSchema } from "@/lib/validations";

export async function POST(req: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "GEMINI_API_KEY is not configured on the server." },
      { status: 500 }
    );
  }

  try {
    const body = await req.json();
    const parsed = chatSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0].message },
        { status: 400 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });
    const responseStream = await ai.models.generateContentStream({
      model: "gemini-3.5-flash-lite",
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `You are InsightFlow AI, a concise SaaS analytics assistant. Help the user analyze business metrics, campaigns, and UI/UX growth strategies.\n\nUser question: ${parsed.data.message}`,
            },
          ],
        },
      ],
    });

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of responseStream) {
            if (chunk.text) {
              controller.enqueue(encoder.encode(chunk.text));
            }
          }
          controller.close();
        } catch (err: unknown) {
          const message = err instanceof Error ? err.message : String(err);
          console.error("Gemini Stream Error:", message);
          controller.enqueue(encoder.encode(`\n[Stream Error: ${message}]`));
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("Gemini API Error:", message);
    return NextResponse.json(
      { error: `Failed to generate AI response: ${message}` },
      { status: 500 }
    );
  }
}