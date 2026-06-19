import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import { connectDB } from "@/server/lib/db";
import Share from "@/server/models/share";
import Note from "@/server/models/Note";

export async function POST(
request: Request
) {
try {
await connectDB();

const body =
  await request.json();

const {
  token,
  password,
} = body;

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
    },
    { status: 403 }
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
      message:
        "Incorrect password",
    },
    { status: 401 }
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
  },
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
