import React, { useState } from "react";

// Dummy data for users and drivers (replace with API calls in real app)
const dummyUsers = [
  { id: "u1", name: "Ravi Kumar", email: "ravi@example.com", role: "rider", status: "active" },
  { id: "u2", name: "Priya Singh", email: "priya@example.com", role: "driver", status: "pending" },
];
const dummyDrivers = [
  {
    id: "d1",
    name: "Arun Das",
    email: "arun@example.com",
    documents: { license: "verified", pan: "pending", aadhaar: "verified", vehicle: "verified" },
    status: "active",
  },
  {
    id: "d2",
    name: "Meena Roy",
    email: "meena@example.com",
    documents: { license: "pending", pan: "pending", aadhaar: "pending", vehicle: "pending" },
    status: "pending",
  },
];

export default function AdminPanel() {
  const [tab, setTab] = useState("users");
  const [users] = useState(dummyUsers);
  const [drivers] = useState(dummyDrivers);

  return (
    <div className="bg-white rounded shadow p-4 w-full max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-blue-700">Admin Dashboard</h2>
      <div className="flex gap-4 mb-6">
        <button
          className={`px-4 py-2 rounded ${tab === "users" ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700"}`}
          onClick={() => setTab("users")}
        >
          Users
        </button>
        <button
          className={`px-4 py-2 rounded ${tab === "drivers" ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700"}`}
          onClick={() => setTab("drivers")}
        >
          Drivers
        </button>
        <button
          className={`px-4 py-2 rounded ${tab === "disputes" ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700"}`}
          onClick={() => setTab("disputes")}
        >
          Disputes
        </button>
      </div>

      {tab === "users" && (
        <section>
          <h3 className="font-semibold mb-2">Manage Users</h3>
          <table className="min-w-full text-sm border">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-3 py-2 text-left">Name</th>
                <th className="px-3 py-2 text-left">Email</th>
                <th className="px-3 py-2 text-left">Role</th>
                <th className="px-3 py-2 text-left">Status</th>
                <th className="px-3 py-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id} className="border-b hover:bg-gray-50">
                  <td className="px-3 py-2">{user.name}</td>
                  <td className="px-3 py-2">{user.email}</td>
                  <td className="px-3 py-2 capitalize">{user.role}</td>
                  <td className="px-3 py-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      user.status === "active"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-3 py-2">
                    <button className="text-blue-600 hover:underline text-xs mr-2">View</button>
                    <button className="text-red-500 hover:underline text-xs">Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {tab === "drivers" && (
        <section>
          <h3 className="font-semibold mb-2">Manage Drivers</h3>
          <table className="min-w-full text-sm border">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-3 py-2 text-left">Name</th>
                <th className="px-3 py-2 text-left">Email</th>
                <th className="px-3 py-2 text-left">Documents</th>
                <th className="px-3 py-2 text-left">Status</th>
                <th className="px-3 py-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {drivers.map(driver => (
                <tr key={driver.id} className="border-b hover:bg-gray-50">
                  <td className="px-3 py-2">{driver.name}</td>
                  <td className="px-3 py-2">{driver.email}</td>
                  <td className="px-3 py-2">
                    <div className="flex flex-col gap-1">
                      {Object.entries(driver.documents).map(([doc, status]) => (
                        <span key={doc} className={`text-xs px-2 py-0.5 rounded ${
                          status === "verified"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}>
                          {doc.charAt(0).toUpperCase() + doc.slice(1)}: {status}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-3 py-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      driver.status === "active"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}>
                      {driver.status}
                    </span>
                  </td>
                  <td className="px-3 py-2">
                    <button className="text-blue-600 hover:underline text-xs mr-2">Verify</button>
                    <button className="text-red-500 hover:underline text-xs">Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {tab === "disputes" && (
        <section>
          <h3 className="font-semibold mb-2">Resolve Disputes</h3>
          <div className="text-gray-500 py-8 text-center">No disputes to resolve at the moment.</div>
        </section>
      )}
    </div>
  );
}