import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import Contact from "@/models/Contact";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, message, type } = body;

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Name, email and message are required." }, { status: 400 });
    }

    await connectToDatabase();
    const doc = await Contact.create({ name, email, message, type: type ?? "email" });

    return NextResponse.json({ success: true, id: doc._id }, { status: 201 });
  } catch (err) {
    console.error("[contact/POST]", err);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
