import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET(req: NextRequest) {
  const userToken = req.headers.get("x-whop-user-token");

  if (!userToken) {
    return NextResponse.json(
      { error: "Access denied. Open this planner inside Whop." },
      { status: 401 }
    );
  }

  try {
    const htmlPath = path.join(process.cwd(), "src", "app", "planner-template.html");
    const html = fs.readFileSync(htmlPath, "utf8");
    return new NextResponse(html, {
      status: 200,
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
  } catch {
    return NextResponse.json(
      { error: "Planner file missing on server." },
      { status: 500 }
    );
  }
}