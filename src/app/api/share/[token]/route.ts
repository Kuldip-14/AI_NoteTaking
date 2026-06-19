import { NextResponse } from "next/server";

import { connectDB } from "@/server/lib/db";
import Share from "@/server/models/share";
import Note from "@/server/models/Note";

export async function GET(
  request: Request,
  {
    params,
  }: {
    params: Promise<{
      token: string;
    }>;
  }
) {
  try {
    await connectDB();

    const { token } =
      await params;

    const share =
      await Share.findOne({
        token,
      });

    if (!share) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Invalid share link",
        },
        { status: 404 }
      );
    }

    if (share.revoked) {
      return NextResponse.json(
        {
          success: false,
          message:
            "This link has been revoked",
          shareInfo: {
            accessType:
              share.accessType,
          },
        },
        { status: 403 }
      );
    }

    if (
      share.expiresAt &&
      new Date() >
        new Date(
          share.expiresAt
        )
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "This link has expired",
          shareInfo: {
            accessType:
              share.accessType,
          },
        },
        { status: 403 }
      );
    }

    if (
      share.accessType ===
      "PASSWORD"
    ) {
      return NextResponse.json({
        success: false,
        message:
          "Password required",
        shareInfo: {
          accessType:
            share.accessType,
        },
      });
    }

    if (
      share.shareType ===
        "ONE_TIME" &&
      share.used
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "This link has already been used",
          shareInfo: {
            accessType:
              share.accessType,
          },
        },
        { status: 403 }
      );
    }

    const note =
      await Note.findById(
        share.noteId
      );

    if (!note) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Note not found",
        },
        { status: 404 }
      );
    }

    await Share.findByIdAndUpdate(
      share._id,
      {
        $inc: {
          viewCount: 1,
        },
      }
    );

    if (
      share.shareType ===
      "ONE_TIME"
    ) {
      await Share.findByIdAndUpdate(
        share._id,
        {
          used: true,
        }
      );
    }

    return NextResponse.json({
      success: true,
      note,
      shareInfo: {
        viewCount:
          share.viewCount + 1,
        shareType:
          share.shareType,
        accessType:
          share.accessType,
      },
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message:
          "Failed to fetch shared note",
      },
      { status: 500 }
    );
  }
}