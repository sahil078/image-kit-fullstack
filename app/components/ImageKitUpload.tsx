// components/ImageKitUpload.tsx
"use client";

import React, { useState, useRef } from 'react';
import ImageKit from 'imagekit-javascript';

interface ImageKitUploadProps {
  onSuccess: (res: any) => void;
  onProgress: (progress: number) => void;
  fileType?: "image" | "video";
}

function ImageKitUpload({ onSuccess, onProgress, fileType }: ImageKitUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateFile = (file: File) => {
    if (fileType === "video") {
      if (!file.type.startsWith("video/")) {
        setError("Please upload a valid video file");
        return false;
      }
    }

    if (file.size > 100 * 1024 * 1024) {
      setError("File size should be less than 100MB");
      return false;
    }

    return true;
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;
    
    if (!validateFile(file)) return;

    setUploading(true);
    setError(null);
    setUploadProgress(0);

    try {
      // First get authentication parameters
      const authRes = await fetch("/api/image-kit/auth");
      
      if (!authRes.ok) {
        const errorData = await authRes.text();
        throw new Error(`Authentication failed: ${authRes.status} ${errorData}`);
      }
      
      const authData = await authRes.json();
      
      if (authData.error) {
        throw new Error(authData.error);
      }

      // Initialize ImageKit
      const imagekit = new ImageKit({
        publicKey: process.env.NEXT_PUBLIC_PUBLIC_KEY!,
        urlEndpoint: process.env.NEXT_PUBLIC_URL_ENDPOINT!,
      });

      // Upload file using ImageKit SDK
    interface AuthData {
      token: string;
      expire: number;
      signature: string;
    }

    interface UploadResult {
      fileId: string;
      name: string;
      url: string;
      thumbnailUrl?: string;
      height?: number;
      width?: number;
      size: number;
      filePath: string;
      fileType: string;
    }

    const result: UploadResult = await imagekit.upload({
      file: file,
      fileName: file.name,
      ...authData as AuthData,
    });

      onSuccess(result);
      setUploading(false);

    } catch (err: any) {
      console.error("ImageKit Upload Error:", err);
      setError(err.message || 'Upload failed');
      setUploading(false);
    }
  }

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {fileType === "video" ? "Upload Video" : "Upload Image"}
      </label>
      <input 
        ref={fileInputRef}
        type="file" 
        accept={fileType === "video" ? "video/*" : "image/*"}
        onChange={handleFileChange}
        disabled={uploading}
        className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
      />
      {uploading && (
        <div className="mt-2">
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div
              className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
              style={{ width: `${uploadProgress}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-500 mt-1">Uploading... {uploadProgress}%</p>
        </div>
      )}
      {error && (
        <div className="mt-2 text-red-500 text-sm">{error}</div>
      )}
    </div>
  );
}

export default ImageKitUpload;