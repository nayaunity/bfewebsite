"use client";

import { useState, useEffect } from "react";
import { WindowBar } from "@/components/studio/StudioChrome";
import { useSubscribe } from "@/hooks/useSubscribe";

interface SubscribeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SubscribeModal({ isOpen, onClose }: SubscribeModalProps) {
  const [email, setEmail] = useState("");
  const { isLoading, isSuccess, error, message, subscribe } = useSubscribe();

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await subscribe(email, {
      tags: ["bfewebsite", "newsletter", "modal"],
      onSuccess: () => {
        setEmail("");
        // Close modal after a short delay on success
        setTimeout(() => onClose(), 2000);
      },
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div role="dialog" aria-modal="true" aria-labelledby="subscribe-title" className="studio-subscribe studio-window relative max-w-md w-full mx-4 shadow-2xl">
        <WindowBar title="notes-in-your-inbox" detail="" />
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close newsletter signup"
          className="absolute top-2 right-3 text-[var(--gray-600)] hover:text-[var(--foreground)] transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Content */}
        <div className="p-6 md:p-8 text-center">
          <h2 id="subscribe-title" className="font-bold tracking-tight text-3xl md:text-4xl text-[var(--foreground)] mb-3">
            Stay in the loop
          </h2>
          <p className="text-[var(--gray-600)] mb-8">
            Get AI, career, and income insights delivered to your inbox.
          </p>

          {isSuccess ? (
            <div className="p-4 bg-[var(--accent-green-bg)] text-[var(--accent-green-text)] rounded-full text-center">
              {message}
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="flex flex-col gap-3">
                <input
                  type="email"
                  autoFocus
                  aria-label="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  disabled={isLoading}
                  className="min-w-0 w-full px-5 py-4 bg-[var(--background)] border border-[var(--card-border)] text-[var(--foreground)] rounded-md focus:border-[var(--accent)] disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={isLoading}
                  className="studio-action justify-center bg-[var(--cta-bg)] text-[var(--cta-text)] px-8 py-4 rounded-md font-medium hover:bg-[var(--accent-hover)] transition-colors disabled:opacity-50 whitespace-nowrap"
                >
                  {isLoading ? "..." : "Subscribe"}
                </button>
              </div>
              {error && (
                <p className="mt-3 text-sm text-red-400">{error}</p>
              )}
            </form>
          )}

          <p className="mt-6 text-[var(--gray-600)] text-sm">
            No spam. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </div>
  );
}
