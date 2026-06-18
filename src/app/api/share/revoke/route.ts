import { NextResponse } from "next/server";

import { connectDB } from "@/server/lib/db";
import Share from "@/server/models/share";

export async function POST(request: Request) {
  try {
    await connectDB();

    const { shareId } =
      await request.json();

    const share =
      await Share.findByIdAndUpdate(
        shareId,
        {
          revoked: true,
        },
        {
          new: true,
        }
      );

    if (!share) {
      return NextResponse.json(
        {
          success: false,
          message: "Share not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Link revoked",
      share,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to revoke link",
      },
      { status: 500 }
    );
  }
}