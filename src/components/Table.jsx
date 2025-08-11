import React from "react";

const Row = React.memo(function Row({ user }) {
  return (
    <tr className="hover:bg-blue-50 transition-colors duration-200">
      <td className="px-4 py-3 border-b border-gray-200 text-gray-700">{user.id}</td>
      <td className="px-4 py-3 border-b border-gray-200 font-medium text-gray-800">{user.name}</td>
      <td className="px-4 py-3 border-b border-gray-200 text-gray-600">{user.email}</td>
      <td className="px-4 py-3 border-b border-gray-200 text-gray-600">
        {user.address?.city || "-"}
      </td>
      <td className="px-4 py-3 border-b border-gray-200 text-gray-600">{user.phone}</td>
    </tr>
  );
});

export default function Table({ data }) {
  return (
    <div className="overflow-x-auto rounded-xl shadow-sm border border-gray-200">
      <table className="min-w-full bg-white">
        <thead>
          <tr className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white">
            <th className="px-4 py-3 text-left font-semibold">ID</th>
            <th className="px-4 py-3 text-left font-semibold">Name</th>
            <th className="px-4 py-3 text-left font-semibold">Email</th>
            <th className="px-4 py-3 text-left font-semibold">City</th>
            <th className="px-4 py-3 text-left font-semibold">Phone</th>
          </tr>
        </thead>
        <tbody>
          {data.map((u, index) => (
            <Row key={u.id} user={u} index={index} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
