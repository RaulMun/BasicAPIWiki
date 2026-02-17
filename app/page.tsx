"use client";

import { useState } from "react";
import ImageDropzone from "./components/ImageDropzone";

export default function Home() {
  const [mode, setMode] = useState<"add" | "patch">("add");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const method = mode === "add" ? "POST" : "PATCH";
    const res = await fetch("/api/characters", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, description, image: imageUrl }),
    });
    if (res.ok) {
      alert(`Character ${mode === "add" ? "added" : "patched"} successfully!`);
      setName("");
      setDescription("");
      setImageUrl("");
    } else {
      alert("Something went wrong.");
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-md flex-col gap-8 rounded-2xl bg-white p-10 shadow dark:bg-zinc-900">
        <h1 className="text-2xl font-semibold tracking-tight text-black dark:text-zinc-50">
          Character Wiki
        </h1>

        {/* Toggle */}
        <div className="flex rounded-full border border-zinc-200 dark:border-zinc-700">
          <button
            type="button"
            onClick={() => setMode("add")}
            className={`flex-1 rounded-full py-2 text-sm font-medium transition-colors ${
              mode === "add"
                ? "bg-black text-white dark:bg-zinc-50 dark:text-black"
                : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300"
            }`}
          >
            Add
          </button>
          <button
            type="button"
            onClick={() => setMode("patch")}
            className={`flex-1 rounded-full py-2 text-sm font-medium transition-colors ${
              mode === "patch"
                ? "bg-black text-white dark:bg-zinc-50 dark:text-black"
                : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300"
            }`}
          >
            Patch
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="name"
              className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Character Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="eu personagem/personaje vaya"
              required
              className="rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm text-black outline-none placeholder:text-zinc-400 focus:border-black dark:border-zinc-600 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:focus:border-zinc-50"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="description"
              className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              {mode === "add" ? "Description" : "Description (optional)"}
            </label>
            <input
              id="description"
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="eu descrição breve/descripcion breve vaya"
              required={mode === "add"}
              className="rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm text-black outline-none placeholder:text-zinc-400 focus:border-black dark:border-zinc-600 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:focus:border-zinc-50"
            />
          </div>

          {mode === "add" ? (
            <ImageDropzone imageUrl={imageUrl} onUploaded={setImageUrl} />
          ) : (
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="imageUrl"
                className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                Image URL (optional)
              </label>
              <input
                id="imageUrl"
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://ejemplao.com/imagem.png"
                className="rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm text-black outline-none placeholder:text-zinc-400 focus:border-black dark:border-zinc-600 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:focus:border-zinc-50"
              />
            </div>
          )}

          <button
            type="submit"
            className="mt-2 rounded-full bg-black py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-black dark:hover:bg-zinc-200"
          >
            {mode === "add" ? "Add Character" : "Patch Character"}
          </button>
        </form>
      </main>
    </div>
  );
}
