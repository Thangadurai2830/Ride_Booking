import React from "react";

/**
 * ActivityLog component
 * Shows a paginated list of user or driver activities (rides, payments, status).
 * Props:
 *   activities: Array of activity objects:
 *     {
 *       id: string,
 *       type: "ride" | "payment" | "profile" | "other",
 *       date: ISO string,
 *       description: string,
 *       status: string,
 *       amount: number (optional),
 *       details: object (optional)
 *     }
 *   role: "rider" | "driver"
 */
export default function ActivityLog({ activities = [], role = "rider" }) {
  return (
    <div className="bg-white rounded shadow p-4">
      <h2 className="text-lg font-semibold mb-4">
        {role === "driver" ? "Driver Activity Log" : "Ride Activity Log"}
      </h2>
      {activities.length === 0 ? (
        <div className="text-gray-500 text-center py-8">
          No activities found.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-gray-100 border-b">
                <th className="px-3 py-2 text-left">Date</th>
                <th className="px-3 py-2 text-left">Type</th>
                <th className="px-3 py-2 text-left">Description</th>
                <th className="px-3 py-2 text-left">Status</th>
                {role === "rider" && <th className="px-3 py-2 text-left">Amount</th>}
              </tr>
            </thead>
            <tbody>
              {activities.map((activity) => (
                <tr key={activity.id} className="border-b hover:bg-gray-50">
                  <td className="px-3 py-2">
                    {new Date(activity.date).toLocaleString()}
                  </td>
                  <td className="px-3 py-2 capitalize">
                    {activity.type}
                  </td>
                  <td className="px-3 py-2">
                    {activity.description}
                  </td>
                  <td className="px-3 py-2">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        activity.status === "completed"
                          ? "bg-green-100 text-green-700"
                          : activity.status === "pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {activity.status}
                    </span>
                  </td>
                  {role === "rider" && (
                    <td className="px-3 py-2">
                      {activity.amount
                        ? `₹${activity.amount.toFixed(2)}`
                        : "--"}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {/* Pagination Placeholder */}
      {/* Implement pagination based on your needs */}
    </div>
  );
}