// CustomSelect.jsx
import { useState, useEffect, useRef } from "react";

export default function Select({ label, options, value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  const selectedLabel =
    options.find((opt) => opt.value === value)?.label || "Select...";

  // إغلاق القائمة عند الضغط خارجها
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="w-full relative z-[1000]"
      data-aos="fade-up"
    >
      {label && (
        <label className="block mb-2 text-sm font-medium text-gray-600">
          {label}
        </label>
      )}

      {/* Trigger */}
      <div
        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white cursor-pointer flex justify-between items-center focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span>{selectedLabel}</span>
        <svg
          className={`w-4 h-4 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>

      {/* Dropdown */}
      <div
        className={`absolute mt-1 w-full bg-white border border-gray-200 rounded-xl shadow-lg max-h-60 overflow-auto z-10 transform transition-all duration-200 origin-top ${
          isOpen
            ? "scale-y-100 opacity-100"
            : "scale-y-0 opacity-0 pointer-events-none"
        }`}
      >
        {options.map((opt) => (
          <div
            key={opt.value}
            onClick={() => {
              onChange(opt.value);
              setIsOpen(false);
            }}
            className={`px-4 py-2 cursor-pointer hover:bg-blue-50 transition ${
              value === opt.value ? "bg-blue-100" : ""
            }`}
          >
            {opt.label}
          </div>
        ))}
      </div>
    </div>
  );
}
