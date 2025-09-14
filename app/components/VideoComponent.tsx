"use client";

import { IKVideo } from "imagekitio-next";
import Link from "next/link";
import { IVideo } from "@/models/Video";
import { useState } from "react";

export default function VideoComponent({ video }: { video: IVideo }) {
  const [videoError, setVideoError] = useState(false);

  if (!video || !video.videoUrl) {
    return (
      <div className="card bg-base-100 shadow hover:shadow-lg transition-all duration-300">
        <div className="p-4 text-center text-gray-500">Invalid video data</div>
      </div>
    );
  }

  return (
    <div className="card bg-base-100 shadow hover:shadow-lg transition-all duration-300">
      <figure className="relative px-4 pt-4">
        <Link href={`/videos/${video._id}`} className="relative group w-full">
          <div
            className="rounded-xl overflow-hidden relative w-full bg-gray-200"
            style={{ aspectRatio: "16/9" }}
          >
            {videoError ? (
              <div className="w-full h-full flex items-center justify-center bg-gray-200">
                <p className="text-sm">Video failed to load</p>
              </div>
            ) : (
              <IKVideo
                src={video.videoUrl} // Use full URL with src prop
                transformation={[
                  {
                    height: video.transformation?.height || 720,
                    width: video.transformation?.width || 1280,
                    quality: video.transformation?.quality || 80,
                  },
                ]}
                controls={video.controls !== false}
                className="w-full h-full object-cover"
                onError={() => setVideoError(true)}
              />
            )}
          </div>
        </Link>
      </figure>

      <div className="card-body p-4">
        <Link href={`/videos/${video._id}`} className="hover:opacity-80 transition-opacity">
          <h2 className="card-title text-lg font-semibold text-gray-800 line-clamp-1">
            {video.title || "Untitled Video"}
          </h2>
        </Link>
        <p className="text-sm text-gray-600 line-clamp-2">
          {video.description || "No description provided"}
        </p>
        {video.createdAt && (
          <p className="text-xs text-gray-400 mt-2">
            Uploaded {new Date(video.createdAt).toLocaleDateString()}
          </p>
        )}
      </div>
    </div>
  );
}