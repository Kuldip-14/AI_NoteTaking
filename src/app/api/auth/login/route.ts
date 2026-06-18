import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import { connectDB } from "@/server/lib/db";
import User from "@/server/models/User";

import { generateToken } from "@/server/lib/jwt";

export async function POST(
  request: Request
) {
  try {
    await connectDB();

    const body =
      await request.json();

    const {
      email,
      password,
    } = body;

    const user =await User.findOne({
        email,
      });

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Invalid credentials",
        },
        { status: 401 }
      );
    }

    const isMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!isMatch) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Invalid credentials",
        },
        { status: 401 }
      );
    }
    

    const token =
      generateToken(
        user._id.toString()
      );

    return NextResponse.json({
      success: true,
      token,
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