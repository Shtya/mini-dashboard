import React from "react";

export default function Pagination({ page, totalPages, onChange }) {
  const pages = [];
  for (let i = 1; i <= totalPages; i++) pages.push(i);

  return (
    <div className="flex items-center gap-2 justify-center mt-6">
      {/* Previous Button */}
      <button
        onClick={() => onChange(Math.max(1, page - 1))}
        className={`px-4 py-2 rounded-lg border border-gray-300 text-gray-600 
                    hover:bg-gray-100 hover:text-gray-800 transition-all duration-200
                    disabled:opacity-50 disabled:cursor-not-allowed`}
        disabled={page === 1}
      >
        ◀ Prev
      </button>

      {/* Page Numbers */}
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className={`px-4 py-2 rounded-lg border text-sm font-medium transition-all duration-200
            ${
              p === page
                ? "bg-blue-600 text-white border-blue-600 shadow-md scale-105"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
            }`}
        >
          {p}
        </button>
      ))}

      {/* Next Button */}
      <button
        onClick={() => onChange(Math.min(totalPages, page + 1))}
        className={`px-4 py-2 rounded-lg border border-gray-300 text-gray-600 
                    hover:bg-gray-100 hover:text-gray-800 transition-all duration-200
                    disabled:opacity-50 disabled:cursor-not-allowed`}
        disabled={page === totalPages}
      >
        Next ▶
      </button>
    </div>
  );
}
