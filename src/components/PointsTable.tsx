"use client";

import { useState } from "react";
import type { PointsTableEntry } from "@/types";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface PointsTableProps {
  pointsTable: PointsTableEntry[];
}

export default function PointsTable({ pointsTable }: PointsTableProps) {
  const [sortBy, setSortBy] = useState<"position" | "points" | "netRunRate">(
    "position"
  );
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const handleSort = (column: "position" | "points" | "netRunRate") => {
    if (sortBy === column) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setSortOrder("asc");
    }
  };

  const sortedTable = [...pointsTable].sort((a, b) => {
    let comparison = 0;

    switch (sortBy) {
      case "position":
        comparison = a.position - b.position;
        break;
      case "points":
        comparison = b.points - a.points;
        break;
      case "netRunRate":
        comparison = b.netRunRate - a.netRunRate;
        break;
    }

    return sortOrder === "asc" ? comparison : -comparison;
  });

  const getPositionColor = (position: number) => {
    if (position <= 4) return "bg-green-50 border-green-200";
    if (position <= 6) return "bg-yellow-50 border-yellow-200";
    return "bg-gray-50 border-gray-200";
  };

  const getNRRColor = (nrr: number) => {
    if (nrr > 0) return "text-green-600";
    if (nrr < 0) return "text-red-600";
    return "text-gray-600";
  };

  return (
    <div className="card">
      <h2 className="text-xl font-bold text-gray-800 mb-6">Points Table</h2>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-gray-700">
                <button
                  onClick={() => handleSort("position")}
                  className="flex items-center space-x-1 hover:text-ipl-blue transition-colors"
                >
                  <span>Pos</span>
                  {sortBy === "position" &&
                    (sortOrder === "asc" ? (
                      <TrendingUp className="h-4 w-4" />
                    ) : (
                      <TrendingDown className="h-4 w-4" />
                    ))}
                </button>
              </th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">
                Team
              </th>
              <th className="text-center py-3 px-4 font-semibold text-gray-700">
                P
              </th>
              <th className="text-center py-3 px-4 font-semibold text-gray-700">
                W
              </th>
              <th className="text-center py-3 px-4 font-semibold text-gray-700">
                L
              </th>
              <th className="text-center py-3 px-4 font-semibold text-gray-700">
                T
              </th>
              <th className="text-center py-3 px-4 font-semibold text-gray-700">
                NR
              </th>
              <th className="text-center py-3 px-4 font-semibold text-gray-700">
                <button
                  onClick={() => handleSort("points")}
                  className="flex items-center space-x-1 hover:text-ipl-blue transition-colors"
                >
                  <span>Pts</span>
                  {sortBy === "points" &&
                    (sortOrder === "asc" ? (
                      <TrendingUp className="h-4 w-4" />
                    ) : (
                      <TrendingDown className="h-4 w-4" />
                    ))}
                </button>
              </th>
              <th className="text-center py-3 px-4 font-semibold text-gray-700">
                <button
                  onClick={() => handleSort("netRunRate")}
                  className="flex items-center space-x-1 hover:text-ipl-blue transition-colors"
                >
                  <span>NRR</span>
                  {sortBy === "netRunRate" &&
                    (sortOrder === "asc" ? (
                      <TrendingUp className="h-4 w-4" />
                    ) : (
                      <TrendingDown className="h-4 w-4" />
                    ))}
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedTable.map((entry, index) => (
              <tr
                key={entry.team.id}
                className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${getPositionColor(
                  entry.position
                )}`}
              >
                <td className="py-3 px-4">
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-gray-900">
                      {entry.position}
                    </span>
                    {index < 4 && (
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    )}
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center space-x-3">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm"
                      style={{
                        backgroundColor: entry.team.primaryColor || "#6B7280",
                      }}
                    >
                      {entry.team.shortName}
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">
                        {entry.team.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {entry.team.shortName}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4 text-center font-medium text-gray-900">
                  {entry.played}
                </td>
                <td className="py-3 px-4 text-center font-medium text-green-600">
                  {entry.won}
                </td>
                <td className="py-3 px-4 text-center font-medium text-red-600">
                  {entry.lost}
                </td>
                <td className="py-3 px-4 text-center font-medium text-gray-600">
                  {entry.tied}
                </td>
                <td className="py-3 px-4 text-center font-medium text-gray-600">
                  {entry.noResult}
                </td>
                <td className="py-3 px-4 text-center font-bold text-gray-900">
                  {entry.points}
                </td>
                <td
                  className={`py-3 px-4 text-center font-medium ${getNRRColor(
                    entry.netRunRate
                  )}`}
                >
                  {entry.netRunRate > 0 ? "+" : ""}
                  {entry.netRunRate.toFixed(3)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Legend */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h4 className="text-sm font-semibold text-gray-700 mb-3">Legend</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-gray-600">Playoff Qualification</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <span className="text-gray-600">Mid Table</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
            <span className="text-gray-600">Bottom Half</span>
          </div>
        </div>
      </div>
    </div>
  );
}
