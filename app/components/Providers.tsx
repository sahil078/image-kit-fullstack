"use client";

import { ImageKitProvider } from "@imagekit/next";
import { SessionProvider } from "next-auth/react";

// Check if the URL endpoint is defined
const urlEndPoint = process.env.NEXT_PUBLIC_URL_ENDPOINT;

if (!urlEndPoint) {
  console.error("NEXT_PUBLIC_URL_ENDPOINT environment variable is not set");
  // You might want to throw an error or handle this differently in production
}

export default function Providers({ children }: { children: React.ReactNode }) {
  if (!urlEndPoint) {
    // Fallback UI if ImageKit is not configured
    return (
      <SessionProvider refetchInterval={5 * 60}>
        <div className="p-4 bg-red-100 text-red-800">
          <h2>Configuration Error</h2>
          <p>ImageKit URL endpoint is not configured. Please check your environment variables.</p>
        </div>
        {children}
      </SessionProvider>
    );
  }

  return (
    <SessionProvider refetchInterval={5 * 60}>
      <ImageKitProvider
        urlEndpoint={urlEndPoint}
      >
        {children}
      </ImageKitProvider>
    </SessionProvider>
  );
}