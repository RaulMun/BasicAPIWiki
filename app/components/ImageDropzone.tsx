"use client";

import { useState, useCallback, useRef } from "react";
import Image from "next/image";

interface ImageDropzoneProps {
  imageUrl: string;
  onUploaded: (url: string) => void;
}

export default function ImageDropzone({
  imageUrl,
  onUploaded,
}: ImageDropzoneProps) {
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const upload = useCallback(
    async (file: File) => {
      setUploading(true);
      try {
        const formData = new FormData();
        formData.append("file", file);
        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });
        if (!res.ok) throw new Error("Upload failed");
        const data = await res.json();
        onUploaded(data.url);
      } catch {
        alert("Image upload failed.");
      } finally {
        setUploading(false);
      }
    },
    [onUploaded]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const file = e.dataTransfer.files?.[0];
      if (file && file.type.startsWith("image/")) {
        upload(file);
      }
    },
    [upload]
  );

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) upload(file);
    },
    [upload]
  );

  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
        Image
      </span>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`relative flex min-h-[120px] cursor-pointer items-center justify-center overflow-hidden rounded-lg border-2 border-dashed transition-colors ${
          dragging
            ? "border-black bg-zinc-100 dark:border-zinc-50 dark:bg-zinc-800"
            : "border-zinc-300 hover:border-zinc-400 dark:border-zinc-600 dark:hover:border-zinc-500"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />

        {uploading ? (
          <span className="text-sm text-zinc-500 dark:text-zinc-400">
            Uploading…
          </span>
        ) : imageUrl ? (
          <Image
            src={imageUrl}
            alt="Character preview"
            width={128}
            height={128}
            className="h-32 w-32 rounded-md object-cover"
            unoptimized
          />
        ) : (
          <span className="px-4 text-center text-sm text-zinc-400 dark:text-zinc-500">
            Drag &amp; drop an image here or click to browse
          </span>
        )}
      </div>
    </div>
  );
}
