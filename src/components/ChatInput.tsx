"use client";

import { useState } from "react";

export function ChatInput() {
  const [message, setMessage] = useState("");

  return (
    <form
      className="flex items-end gap-3 rounded-3xl border border-nimbus-blue-100 bg-white/95 p-4 shadow-soft backdrop-blur"
      onSubmit={(event) => {
        event.preventDefault();
        setMessage("");
      }}
    >
      <div className="flex items-center gap-2 px-3 text-nimbus-blue-500">
        <button
          type="button"
          aria-label="Add emoji"
          className="rounded-full p-2 transition-colors hover:bg-nimbus-blue-50"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M8 14s1.5 2 4 2 4-2 4-2" />
            <line x1="9" y1="9" x2="9.01" y2="9" />
            <line x1="15" y1="9" x2="15.01" y2="9" />
          </svg>
        </button>
      </div>

      <label className="flex-1">
        <span className="sr-only">Message</span>
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={1}
          placeholder="Craft your next step in marketing or support…"
          className="w-full resize-none rounded-2xl border border-transparent bg-nimbus-blue-50/60 px-4 py-3 text-sm text-nimbus-slate outline-none transition focus:border-nimbus-blue-300 focus:bg-white focus:shadow-soft"
        />
      </label>

      <div className="flex items-center gap-2 text-nimbus-blue-500">
        <button
          type="button"
          aria-label="Record voice note"
          className="rounded-full p-2 transition-colors hover:bg-nimbus-blue-50"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 1v11" />
            <path d="M8 5v4a4 4 0 0 0 8 0V5" />
            <path d="M5 10a7 7 0 0 0 14 0" />
            <path d="M12 19v4" />
            <path d="M8 23h8" />
          </svg>
        </button>
        <button
          type="submit"
          aria-label="Send message"
          className="flex items-center justify-center rounded-full bg-nimbus-blue-500 p-3 text-white shadow-soft transition hover:bg-nimbus-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nimbus-blue-500"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 2L11 13" />
            <path d="M22 2L15 22L11 13L2 9L22 2Z" />
          </svg>
        </button>
      </div>
    </form>
  );
}
