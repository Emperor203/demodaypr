"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function HomeSearch() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      router.push("/products");
      return;
    }
    router.push(`/products?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <form onSubmit={handleSubmit} className="relative group w-full max-w-[300px]">
      <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center opacity-70">
        &#128269;
      </div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Поиск товаров..."
        className="w-full border border-[var(--color-border)] bg-[var(--color-surface)] py-3 pl-10 pr-12 text-sm outline-none transition focus:border-[var(--foreground)]"
      />
      <button
        type="submit"
        aria-label="Найти"
        className="absolute inset-y-1 right-1 cursor-pointer bg-[var(--foreground)] px-3 text-xs font-bold text-[var(--background)] transition hover:opacity-85"
      >
        &#8594;
      </button>
    </form>
  );
}
