import React from "react";

export default function Spinner({ text = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      {/* Spinner */}
      <div className="w-20 h-20 border-4 border-gray-200 border-t-transparent rounded-full animate-spin 
                      bg-gradient-to-tr from-blue-500 to-indigo-500 p-[2px]">
        <div className="w-full h-full bg-white rounded-full" />
      </div>

      {/* Optional Loading Text */}
      {text && (
        <p className="mt-4 text-sm font-medium text-gray-600 animate-pulse">
          {text}
        </p>
      )}
    </div>
  );
}
