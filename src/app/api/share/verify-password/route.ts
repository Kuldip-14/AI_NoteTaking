import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import { connectDB } from "@/server/lib/db";
import Share from "@/server/models/share";
import Note from "@/server/models/Note";

export async function POST(request: Request) {
  try {
    await connectDB();

    const body = await request.json();

    const {
      token,
      password,
    } = body;

    const share = await Share.findOne({
      token,
    });

    if (!share) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid share link",
        },
        { status: 404 }
      );
    }

    const isMatch =
      await bcrypt.compare(
        password,
        share.passwordHash
      );

    if (!isMatch) {
      return NextResponse.json(
        {
          success: false,
          message: "Incorrect password",
        },
        { status: 401 }
      );
    }

    const note = await Note.findById(
      share.noteId
    );

    return NextResponse.json({
      success: true,
      note,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message:
          "Password verification failed",
      },
      { status: 500 }
    );
  }
}