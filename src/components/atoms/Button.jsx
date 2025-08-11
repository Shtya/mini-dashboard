export const Button = ({ children , className , loading, ...props }) => (
  <button
    {...props}
    disabled={loading}
    className={` ${className} w-full py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 ${
      loading ? 'opacity-80 cursor-not-allowed' : ''
    }`}
  >
    {loading && (
      <svg
        className="animate-spin h-5 w-5 text-white"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        ></circle>
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
        ></path>
      </svg>
    )}
    {children}
  </button>
);