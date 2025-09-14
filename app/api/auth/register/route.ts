"use server";

import { connectToDB  } from "@/lib/db";
import User from "@/models/User";
import { NextResponse , NextRequest} from "next/server";

export async function POST (request: NextRequest) {
    try{
        const {email, password} = await request.json();

        if(!email || !password) {
            return NextResponse.json({error: "Email and password are required"}, {status: 400});
        }

        await connectToDB();

        const existingUser = await User.findOne({email});

        if(existingUser) {
            return NextResponse.json({error: "User already exists"}, {status: 400});
        }

        await User.create({email, password});

        return NextResponse.json({message: "User registered successfully"}, {status: 201});
    }catch(err) {
        console.log(err);
        console.error('Error in /api/auth/register:', err);
        return NextResponse.json({error: "Internal Server Error"}, {status: 500});
    }
}