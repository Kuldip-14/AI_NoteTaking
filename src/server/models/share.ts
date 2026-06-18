import { Schema, model, models } from "mongoose";

const shareSchema = new Schema(
  {
    noteId: {
      type: Schema.Types.ObjectId,
      ref: "Note",
      required: true,
    },

    token: {
      type: String,
      required: true,
      unique: true,
    },

    accessType: {
      type: String,
      enum: ["PUBLIC", "PASSWORD"],
      required: true,
    },

    shareType: {
      type: String,
      enum: ["ONE_TIME", "TIME_BASED"],
      required: true,
    },

    passwordHash: {
      type: String,
      default: null,
    },

    expiresAt: {
      type: Date,
      default: null,
    },

    revoked: {
      type: Boolean,
      default: false,
    },

    used: {
      type: Boolean,
      default: false,
    },

    viewCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Share =
  models.Share ||
  model("Share", shareSchema);

export default Share;