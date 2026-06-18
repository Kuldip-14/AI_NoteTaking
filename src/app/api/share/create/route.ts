import { NextResponse } from "next/server";
import { nanoid } from "nanoid";
import bcrypt from "bcryptjs";

import { connectDB } from "@/server/lib/db";
import Share from "@/server/models/share";
import Note from "@/server/models/Note";

export async function POST(request: Request) {
  try {
    await connectDB();

    const body = await request.json();

    const {
      noteId,
      shareType,
      accessType,
      password,
      expiryDate,
    } = body;

    const note = await Note.findById(noteId);

    if (!note) {
      return NextResponse.json(
        {
          success: false,
          message: "Note not found",
        },
        { status: 404 }
      );
    }

    const token = nanoid(16);

    let passwordHash = null;

    if (
      accessType === "PASSWORD" &&
      password
    ) {
      passwordHash = await bcrypt.hash(
        password,
        10
      );
    }

    const share = await Share.create({
      noteId,
      token,
      shareType,
      accessType,
      passwordHash,
      expiresAt:
        shareType === "TIME_BASED"
          ? expiryDate
          : null,
    });

    return NextResponse.json({
      success: true,
      share,
      shareUrl: `${process.env.NEXT_PUBLIC_APP_URL}/share/${token}`,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message:
          "Failed to create share link",
      },
      { status: 500 }
    );
  }
}