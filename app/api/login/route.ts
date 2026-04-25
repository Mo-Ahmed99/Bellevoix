import { NextRequest, NextResponse } from "next/server";
import Tokens from "csrf";

const tokens = new Tokens();
const secret = process.env.CSRF_SECRET ?? "fallback_secret";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json(); // Parse incoming JSON
    const csrfToken = body.csrfToken as string;

    if (!csrfToken || !tokens.verify(secret, csrfToken)) {
      return NextResponse.json({ error: "Invalid CSRF token" }, { status: 403 });
    }

    // Proceed with login logic...
    // e.g., check body.username, body.password, etc.
    return NextResponse.json({ success: true });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
