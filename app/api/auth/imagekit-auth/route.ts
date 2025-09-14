import { getUploadAuthParams } from "@imagekit/next/server";

export async function GET() {
  try {
    // Check if required environment variables are set
    if (!process.env.IMAGEKIT_PRIVATE_KEY) {
      throw new Error("IMAGEKIT_PRIVATE_KEY is not set");
    }
    
    if (!process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY) {
      throw new Error("NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY is not set");
    }

    const authenticationParams = getUploadAuthParams({
      privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
      publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY,
    });

    return Response.json(authenticationParams);
  } catch (err: any) {
    console.error("ImageKit Auth Error:", err);
    
    // Return a proper error response
    return Response.json(
      { error: err.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}