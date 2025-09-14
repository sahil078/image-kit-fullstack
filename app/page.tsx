// app/page.tsx
import { Header } from "./components/Header";
import VideoFeed from "./components/VideoFeed";
import { redirect } from "next/navigation";

async function getVideos() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const apiUrl = `${baseUrl}/api/video`;

    const res = await fetch(apiUrl, { cache: "no-store" });
    const contentType = res.headers.get("content-type");

    if (res.status === 401) {
      console.error("User is not authenticated. Redirecting to login...");
      redirect("/login?callbackUrl=/"); // Redirect to login with a callback URL
      return [];
    }

    if (contentType && contentType.includes("application/json")) {
      const data = await res.json();
      if (!res.ok) {
        console.error("API returned error:", data);
        return [];
      }
      return data;
    } else {
      const text = await res.text();
      console.error("Non-JSON response:", text.substring(0, 200));
      throw new Error("Invalid response from server");
    }
  } catch (error) {
    console.error("Error fetching videos:", error);
    return [];
  }
}

export default async function Home() {
  const videos = await getVideos();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Welcome to Video with AI</h1>
          <p className="text-lg text-gray-600">Create and share videos powered by AI</p>
        </div>
        <VideoFeed videos={videos} />
      </div>
    </div>
  );
}