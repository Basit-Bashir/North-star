"use client";

import { useEffect } from "react";
import { Button } from "@mantine/core";
import { IconAlertTriangle } from "@tabler/icons-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global Error Caught:", error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-red-50 border border-red-100 rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-sm">
        <IconAlertTriangle size={64} className="text-red-500 mb-6" />
        <h2 className="text-2xl font-black text-hp-navy mb-3">Something went wrong</h2>
        <p className="text-hp-gray mb-8 leading-relaxed font-semibold">
          We encountered an unexpected error processing your request. Please try again or return home.
        </p>
        <div className="flex gap-4 w-full">
          <Button onClick={() => reset()} fullWidth color="red" variant="light" size="md">
            Try Again
          </Button>
          <Button component="a" href="/" fullWidth color="#002D72" size="md">
            Return Home
          </Button>
        </div>
      </div>
    </div>
  );
}
