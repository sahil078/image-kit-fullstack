"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import ImageKitUpload from "./ImageKitUpload";
import { useNotification } from "./Notification";

function VideoUploadForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const { showNotification } = useNotification();

  const handleVideoUploadSuccess = (res: any) => {
    setVideoUrl(res.url);
    setThumbnailUrl(res.thumbnailUrl || res.url);
    setIsUploading(false);
    setUploadProgress(100);
    showNotification("Video uploaded successfully!", "success");
  };

  const handleProgress = (progress: number) => {
    setUploadProgress(progress);
    if (progress > 0 && progress < 100) {
      setIsUploading(true);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!videoUrl || !title || !description) {
      showNotification("Please fill out all fields and upload a video", "error");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/video", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          videoUrl,
          thumbnailUrl: thumbnailUrl || videoUrl,
          title,
          description,
        }),
      });

      const responseData = await response.json();

      if (response.ok) {
        showNotification("Video published successfully!", "success");
        router.push("/");
        router.refresh();
      } else {
        showNotification(
          `Failed to publish video: ${responseData.error || response.statusText}`,
          "error"
        );
      }
    } catch (err: any) {
      console.error("Error publishing video:", err);
      showNotification("Failed to publish video: Network error", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto bg-white shadow-md rounded-lg p-6">
      <h2 className="text-2xl font-bold mb-4 text-center">Upload Your Video</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <ImageKitUpload
            onSuccess={handleVideoUploadSuccess}
            onProgress={handleProgress}
            fileType="video"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter video title"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            disabled={isUploading || isSubmitting}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter video description"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={4}
            required
            disabled={isUploading || isSubmitting}
          ></textarea>
        </div>
        
        <button
          type="submit"
          disabled={!videoUrl || isUploading || isSubmitting}
          className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-all disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {isSubmitting 
            ? "Publishing..." 
            : isUploading 
              ? `Uploading... ${uploadProgress}%` 
              : "Publish Video"
          }
        </button>
      </form>
    </div>
  );
}

export default VideoUploadForm;