import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import { connectDB } from "@/server/lib/db";
import User from "@/server/models/User";

export async function POST(
  request: Request
) {
  try {
    await connectDB();

    const body = await request.json();

    const {
      name,
      email,
      password,
    } = body;

    const existingUser =
      await User.findOne({ email });

    if (existingUser) {
      return NextResponse.json(
        {
          success: false,
          message:
            "User already exists",
        },
        { status: 400 }
      );
    }

    const hashedPassword =
      await bcrypt.hash(
        password,
        10
      );

    const user =
      await User.create({
        name,
        email,
        password:
          hashedPassword,
      });

    return NextResponse.json({
      success: true,
      user,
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