import { connectToDB } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectToDB();
    return NextResponse.json({ 
      success: true, 
      message: "Database connection successful" 
    });
  } catch (error: any) {
    return NextResponse.json(
      { 
        success: false, 
        message: "Database connection failed",
        error: error.message 
      },
      { status: 500 }
    );
  }
}