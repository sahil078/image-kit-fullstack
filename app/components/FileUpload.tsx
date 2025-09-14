import React, { useState } from 'react';

interface FileUploadProps {
  onSuccess: (res: any) => void;
  onProgress: (progress: number) => void;
  fileType?: "image" | "video";
}

function FileUpload({ onSuccess, onProgress, fileType }: FileUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);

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

    try {
      // Get authentication parameters from our API
      const authRes = await fetch("/api/image-kit/auth");
      
      if (!authRes.ok) {
        const errorData = await authRes.text();
        throw new Error(`Authentication failed: ${authRes.status} ${errorData}`);
      }
      
      const authData = await authRes.json();
      
      // Check if we got an error response
      if (authData.error) {
        throw new Error(authData.error);
      }

      // Create form data for the upload
      const formData = new FormData();
      formData.append('file', file);
      formData.append('fileName', file.name);
      formData.append('publicKey', process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY!);
      formData.append('signature', authData.signature);
      formData.append('expire', authData.expire);
      formData.append('token', authData.token);

      // Use fetch with progress tracking
      const xhr = new XMLHttpRequest();
      
      xhr.upload.addEventListener('progress', (event) => {
        if (event.lengthComputable && onProgress) {
          const progress = Math.round((event.loaded / event.total) * 100);
          setUploadProgress(progress);
          onProgress(progress);
        }
      });

      xhr.addEventListener('load', () => {
        if (xhr.status === 200) {
          try {
            const response = JSON.parse(xhr.responseText);
            onSuccess(response);
          } catch (parseError) {
            setError('Failed to parse upload response');
            console.error('Parse error:', parseError);
          }
        } else {
          setError(`Upload failed: ${xhr.status} ${xhr.statusText}`);
        }
        setUploading(false);
      });

      xhr.addEventListener('error', () => {
        setError('Upload failed - network error');
        setUploading(false);
      });

      xhr.open('POST', 'https://upload.imagekit.io/api/v1/files/upload');
      xhr.send(formData);

    } catch (err: any) {
      console.error("File Upload Error:", err);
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

export default FileUpload;