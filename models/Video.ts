import mongoose, { Document, Schema } from "mongoose";

export interface IVideo extends Document {
  videoUrl: string;
  thumbnailUrl: string;
  title: string;
  description: string;
  controls?: boolean;
  transformation?: {
    width: number;
    height: number;
    quality: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

const VideoSchema: Schema = new Schema(
  {
    videoUrl: {
      type: String,
      required: true,
    },
    thumbnailUrl: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    controls: {
      type: Boolean,
      default: true,
    },
    transformation: {
      width: {
        type: Number,
        default: 1280,
      },
      height: {
        type: Number,
        default: 720,
      },
      quality: {
        type: Number,
        default: 80,
      },
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Video || mongoose.model<IVideo>("Video", VideoSchema);