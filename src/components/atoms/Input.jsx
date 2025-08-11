export const Input = ({ label, type, value, onChange, placeholder }) => (
  <div className="mb-5">
    <label className="block mb-2 text-sm font-medium text-gray-600">{label}</label>
    <input
      className="w-full px-4 h-[50px] py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
    />
  </div>
);