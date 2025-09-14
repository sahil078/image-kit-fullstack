import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI!;

if(!MONGODB_URI) {
    throw new Error("Please define the MONGODB_URI environment variable inside .env.local");
}

let catched = global.mongoose

if(!catched) {
    catched = global.mongoose = {conn: null, promise: null};

}
export async function connectToDB () {
    if(catched.conn) {
        return catched.conn;
    }

   if(!catched.promise) {
    const opts = {
        bufferCommands: true,
        maxPoolSize: 10,
    }
    mongoose.connect(MONGODB_URI, opts)
    .then(() => {
        console.log("Connected to MongoDB");
    })
    .catch((err) => {
        console.log("Error connecting to MongoDB", err);
        throw err;
    });
   }

   try {
    catched.conn = await catched.promise;
   }
   catch(err) {
    catched.promise = null;
    throw err;
   }

    return catched.conn;
}