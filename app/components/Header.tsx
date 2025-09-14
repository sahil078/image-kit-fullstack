"use client";

import { Home } from "lucide-react";
import Link from "next/link";
import React from "react";
import { useNotification } from "./Notification";

export const Header = () => {
  const { showNotification } = useNotification();

  return (
    <header className="navbar bg-gradient-to-r from-blue-500 to-purple-600 text-white sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto flex items-center justify-between px-4 py-2">
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="flex items-center gap-2 text-2xl font-bold hover:opacity-90 transition-opacity"
            prefetch={true}
            onClick={() =>
              showNotification("Welcome to ImageKit ReelsPro", "info")
            }
          >
            <Home className="w-6 h-6" />
            <span>Video with AI</span>
          </Link>
        </div>
        <nav className="flex items-center gap-4">
          <Link
            href="/explore"
            className="btn btn-sm btn-outline text-white hover:bg-white hover:text-blue-500 transition-all"
          >
            Explore
          </Link>
          <Link
            href="/upload"
            className="btn btn-sm btn-primary bg-white text-blue-500 hover:bg-blue-600 hover:text-white transition-all"
          >
            Upload
          </Link>
        </nav>
      </div>
    </header>
  );
};