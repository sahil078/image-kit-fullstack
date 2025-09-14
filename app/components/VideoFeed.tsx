import React from "react";
import VideoComponent from "./VideoComponent";
import { IVideo } from "@/models/Video";

const VideoFeed = ({ videos }: { videos: IVideo[] }) => {
  console.log("VideoFeed received videos:", videos);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      {videos && videos.length > 0 ? (
        videos.map((video) => (
          <VideoComponent key={String(video._id) || Math.random().toString()} video={video} />
        ))
      ) : (
        <div className="col-span-full text-center py-12">
          <div className="bg-white p-8 rounded-lg shadow-sm">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
              />
            </svg>
            <h3 className="mt-4 text-lg font-medium text-gray-900">No videos yet</h3>
            <p className="mt-2 text-sm text-gray-500">
              Get started by uploading your first video.
            </p>
            <div className="mt-6">
              <a
                href="/upload"
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Upload Video
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VideoFeed;