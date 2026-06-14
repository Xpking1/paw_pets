"use client";

import { useState } from "react";

export function CertificateImage({ id }: { id: string }) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="relative w-full aspect-[1.414/1] rounded-xl overflow-hidden shadow-2xl border-8 border-white bg-gray-50 flex items-center justify-center">
      {/* Fallback text if image is missing */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 p-8 text-center bg-gray-100">
        <p className="mb-4 text-red-500 font-semibold">Certificate Image Not Found</p>
        <p className="text-sm">Please place the uploaded image at:</p>
        <code className="bg-gray-200 text-gray-800 px-4 py-2 rounded mt-2 text-sm">public/images/{id}.jpg</code>
      </div>
      
      {/* The Certificate Image */}
      {!hasError && (
        <img 
          src={`/images/${id}.jpg`} 
          alt={`Certificate of Completion for ${id}`} 
          className="absolute inset-0 w-full h-full object-contain z-10 bg-white"
          onError={() => setHasError(true)}
        />
      )}
    </div>
  );
}
