import { authOptions } from "@/lib/auth";
import { connectToDB } from "@/lib/db";
import Video, { IVideo } from "@/models/Video";
import { getServerSession } from "next-auth";
import { NextRequest } from "next/server"; // Import NextRequest

export async function GET(request: NextRequest) {
  console.log("=== GET /api/video called ===");
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      console.error("Unauthorized access to /api/video");
      return Response.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // Ensure the required environment variable is set
    if (!process.env.MONGODB_URI) {
      console.error("MONGODB_URI is not set");
      return Response.json(
        { error: "Database connection string is missing" },
        { status: 500 }
      );
    }

    // Connect to the database
    await connectToDB();
    console.log("Database connected successfully");

    // Fetch videos from the database
    const videos = await Video.find({}).sort({ createdAt: -1 });
    console.log(`Found ${videos.length} videos`);

    // Handle the case where no videos are found
    if (!videos || videos.length === 0) {
      console.log("No videos found - returning empty array");
      return Response.json([], { status: 200 });
    }

    // Serialize video data for the response
    const baseUrl = request.nextUrl.origin;
    const serializedVideos = videos.map(video => ({
      _id: video._id.toString(),
      videoUrl: video.videoUrl.startsWith('http')
        ? video.videoUrl
        : `${baseUrl}${video.videoUrl}`,
      thumbnailUrl: video.thumbnailUrl.startsWith('http')
        ? video.thumbnailUrl
        : `${baseUrl}${video.thumbnailUrl}`,
      title: video.title,
      description: video.description,
      controls: video.controls,
      transformation: video.transformation,
      createdAt: video.createdAt.toISOString(),
      updatedAt: video.updatedAt.toISOString(),
    }));

    console.log("Returning videos:", serializedVideos.length);

    // Return the serialized videos
    return Response.json(serializedVideos, { status: 200 });

  } catch (err: any) {
    console.error("Error in GET /api/video:", {
      message: err.message,
      stack: err.stack,
    });

    // Return a proper error response
    return Response.json(
      {
        error: "Failed to fetch videos",
        details: err.message || "An unknown error occurred",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    console.log("Received video upload request");
    
    const session = await getServerSession(authOptions);

    if (!session) {
      console.log("Unauthorized request - no session found");
      return Response.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }
    
    console.log("User authenticated:", session.user?.email);
    
    await connectToDB();
    console.log("Connected to database");

    const body = await request.json();
    console.log("Request body received");
    
    const { videoUrl, thumbnailUrl, title, description } = body;
    
    if (!videoUrl || !thumbnailUrl || !title || !description) {
      console.log("Missing required fields:", {
        videoUrl: !!videoUrl,
        thumbnailUrl: !!thumbnailUrl,
        title: !!title,
        description: !!description
      });
      return Response.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    const videoData = {
      videoUrl,
      thumbnailUrl,
      title,
      description,
      controls: body?.controls ?? true,
      transformation: {
        width: body?.transformation?.width ?? 1280,
        height: body?.transformation?.height ?? 720,
        quality: body?.transformation?.quality ?? 80,
      }
    };

    console.log("Creating video with data:", videoData);
    
    const newVideo = await Video.create(videoData);
    console.log("Video created successfully:", newVideo._id);

    return Response.json({
      ...newVideo.toObject(),
      _id: newVideo._id.toString(),
      createdAt: newVideo.createdAt.toISOString(),
      updatedAt: newVideo.updatedAt.toISOString(),
    }, { status: 201 });
    
  } catch (err: any) {
    console.error("Failed to upload video:", err);
    
    // More detailed error logging
    if (err.name === 'ValidationError') {
      console.error("Validation errors:", err.errors);
      return Response.json(
        { error: `Validation error: ${err.message}`, details: err.errors },
        { status: 400 }
      );
    }
    
    if (err.code === 11000) {
      console.error("Duplicate key error:", err.keyValue);
      return Response.json(
        { error: "Duplicate video entry", details: err.keyValue },
        { status: 409 }
      );
    }
    
    return Response.json(
      { error: "Failed to upload video", details: err.message },
      { status: 500 }
    );
  }
}