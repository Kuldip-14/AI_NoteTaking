import { NextResponse } from "next/server";

import { connectDB } from "@/server/lib/db";
import Note from "@/server/models/Note";

export async function GET(request: Request) {
  try {
    await connectDB();

    const { searchParams } =
      new URL(request.url);

    const userId =
      searchParams.get("userId");

    const notes =
      await Note.find({
        ownerId: userId,
        isDeleted: false,
      }).sort({
        createdAt: -1,
      });

    return NextResponse.json({
      success: true,
      notes,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
      },
      { status: 500 }
    );
  }
}