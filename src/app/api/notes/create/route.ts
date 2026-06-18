import { NextResponse } from "next/server";

import { connectDB } from "@/server/lib/db";
import Note from "@/server/models/Note";

export async function POST(request: Request) {
  try {
    await connectDB();

    const body = await request.json();

    const {
      title,
      content,
      userId,
    } = body;

    const note = await Note.create({
      title,
      content,
      ownerId: userId,
    });

    return NextResponse.json({
      success: true,
      note,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create note",
      },
      { status: 500 }
    );
  }
}