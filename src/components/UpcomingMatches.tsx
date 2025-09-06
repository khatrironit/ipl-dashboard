"use client";

import type { Match } from "@/types";
import { Calendar, Clock, MapPin } from "lucide-react";
import { format, parseISO } from "date-fns";

interface UpcomingMatchesProps {
  matches: Match[];
}

export default function UpcomingMatches({ matches }: UpcomingMatchesProps) {
  return (
    <div className="card">
      <h2 className="text-xl font-bold text-gray-800 mb-6">Upcoming Matches</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {matches.map((match) => (
          <div
            key={match.id}
            className="card-hover bg-white border border-gray-200 rounded-lg p-4"
          >
            {/* Match Number */}
            <div className="text-sm font-semibold text-ipl-blue mb-3">
              {match.matchNumber}
            </div>

            {/* Teams */}
            <div className="flex items-center justify-between mb-4">
              <div className="text-center flex-1">
                <div className="team-badge bg-blue-100 text-blue-800 mb-1">
                  {match.team1.shortName}
                </div>
                <div className="text-sm font-medium text-gray-800 truncate">
                  {match.team1.name}
                </div>
              </div>

              <div className="mx-3 text-lg font-bold text-gray-400">VS</div>

              <div className="text-center flex-1">
                <div className="team-badge bg-red-100 text-red-800 mb-1">
                  {match.team2.shortName}
                </div>
                <div className="text-sm font-medium text-gray-800 truncate">
                  {match.team2.name}
                </div>
              </div>
            </div>

            {/* Match Details */}
            <div className="space-y-2">
              <div className="flex items-center text-sm text-gray-600">
                <Calendar className="h-4 w-4 mr-2" />
                <span>{format(parseISO(match.date), "MMM dd, yyyy")}</span>
              </div>

              <div className="flex items-center text-sm text-gray-600">
                <Clock className="h-4 w-4 mr-2" />
                <span>{match.time} IST</span>
              </div>

              <div className="flex items-center text-sm text-gray-600">
                <MapPin className="h-4 w-4 mr-2" />
                <span className="truncate">{match.venue}</span>
              </div>
            </div>

            {/* Match Type Badge */}
            <div className="mt-3">
              <span
                className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                  match.matchType === "playoff"
                    ? "bg-purple-100 text-purple-800"
                    : match.matchType === "final"
                    ? "bg-yellow-100 text-yellow-800"
                    : "bg-green-100 text-green-800"
                }`}
              >
                {match.matchType.toUpperCase()}
              </span>
            </div>
          </div>
        ))}
      </div>

      {matches.length === 0 && (
        <div className="text-center py-8">
          <div className="text-gray-500 text-lg">
            No upcoming matches scheduled
          </div>
        </div>
      )}
    </div>
  );
}
