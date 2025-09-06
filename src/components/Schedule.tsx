"use client";

import { useState, useMemo } from "react";
import type { Match } from "@/types";
import { Calendar, Clock, MapPin, Search, Filter } from "lucide-react";
import { format, parseISO } from "date-fns";

interface ScheduleProps {
  schedule: Match[];
}

export default function Schedule({ schedule }: ScheduleProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "upcoming" | "completed"
  >("all");
  const [teamFilter, setTeamFilter] = useState("all");

  const teams = useMemo(() => {
    const teamSet = new Set<string>();
    schedule.forEach((match) => {
      teamSet.add(match.team1.shortName);
      teamSet.add(match.team2.shortName);
    });
    return Array.from(teamSet).sort();
  }, [schedule]);

  const filteredSchedule = useMemo(() => {
    return schedule.filter((match) => {
      const matchesSearch =
        match.team1.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        match.team2.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        match.team1.shortName
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        match.team2.shortName
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        match.venue.toLowerCase().includes(searchTerm.toLowerCase()) ||
        match.matchNumber.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === "all" || match.status === statusFilter;

      const matchesTeam =
        teamFilter === "all" ||
        match.team1.shortName === teamFilter ||
        match.team2.shortName === teamFilter;

      return matchesSearch && matchesStatus && matchesTeam;
    });
  }, [schedule, searchTerm, statusFilter, teamFilter]);

  const groupedMatches = useMemo(() => {
    const groups: { [key: string]: Match[] } = {};

    filteredSchedule.forEach((match) => {
      const date = format(parseISO(match.date), "yyyy-MM-dd");
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(match);
    });

    return Object.entries(groups)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, matches]) => ({
        date,
        displayDate: format(parseISO(date), "EEEE, MMMM dd, yyyy"),
        matches: matches.sort((a, b) => a.time.localeCompare(b.time)),
      }));
  }, [filteredSchedule]);

  return (
    <div className="card">
      <h2 className="text-xl font-bold text-gray-800 mb-6">Match Schedule</h2>

      {/* Filters */}
      <div className="mb-6 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search matches, teams, or venues..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-ipl-blue focus:border-transparent"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(
                  e.target.value as "all" | "upcoming" | "completed"
                )
              }
              className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-ipl-blue focus:border-transparent"
            >
              <option value="all">All Matches</option>
              <option value="upcoming">Upcoming</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <select
              value={teamFilter}
              onChange={(e) => setTeamFilter(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-ipl-blue focus:border-transparent"
            >
              <option value="all">All Teams</option>
              {teams.map((team) => (
                <option key={team} value={team}>
                  {team}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Schedule */}
      <div className="space-y-6">
        {groupedMatches.map(({ date, displayDate, matches }) => (
          <div
            key={date}
            className="border border-gray-200 rounded-lg overflow-hidden"
          >
            <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
              <h3 className="font-semibold text-gray-800">{displayDate}</h3>
            </div>

            <div className="divide-y divide-gray-200">
              {matches.map((match) => (
                <div
                  key={match.id}
                  className="p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    {/* Match Info */}
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-sm font-semibold text-ipl-blue">
                          {match.matchNumber}
                        </span>
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            match.status === "live"
                              ? "status-live"
                              : match.status === "upcoming"
                              ? "status-upcoming"
                              : "status-completed"
                          }`}
                        >
                          {match.status.toUpperCase()}
                        </span>
                        {match.matchType !== "group" && (
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              match.matchType === "playoff"
                                ? "bg-purple-100 text-purple-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {match.matchType.toUpperCase()}
                          </span>
                        )}
                      </div>

                      {/* Teams */}
                      <div className="flex items-center space-x-4 mb-3">
                        <div className="flex items-center space-x-2">
                          <div className="team-badge bg-blue-100 text-blue-800">
                            {match.team1.shortName}
                          </div>
                          <span className="font-medium text-gray-800">
                            {match.team1.name}
                          </span>
                        </div>

                        <span className="text-gray-400 font-bold">VS</span>

                        <div className="flex items-center space-x-2">
                          <div className="team-badge bg-red-100 text-red-800">
                            {match.team2.shortName}
                          </div>
                          <span className="font-medium text-gray-800">
                            {match.team2.name}
                          </span>
                        </div>
                      </div>

                      {/* Match Details */}
                      <div className="flex flex-wrap items-center space-x-4 text-sm text-gray-600">
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{match.time} IST</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-4 w-4" />
                          <span className="truncate max-w-xs">
                            {match.venue}
                          </span>
                        </div>
                      </div>

                      {/* Result */}
                      {match.result && (
                        <div className="mt-2 text-sm font-medium text-gray-700">
                          {match.result}
                        </div>
                      )}
                    </div>

                    {/* Score (if completed) */}
                    {match.status === "completed" &&
                      (match.score1 || match.score2) && (
                        <div className="lg:ml-4 mt-3 lg:mt-0">
                          <div className="text-right">
                            <div className="text-sm text-gray-600 mb-1">
                              Final Score
                            </div>
                            <div className="space-y-1">
                              {match.score1 && (
                                <div className="text-sm font-medium">
                                  {match.team1.shortName}: {match.score1}
                                  {match.overs1 && ` (${match.overs1})`}
                                </div>
                              )}
                              {match.score2 && (
                                <div className="text-sm font-medium">
                                  {match.team2.shortName}: {match.score2}
                                  {match.overs2 && ` (${match.overs2})`}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {filteredSchedule.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-500 text-lg mb-2">No matches found</div>
          <div className="text-gray-400 text-sm">
            Try adjusting your search or filters
          </div>
        </div>
      )}
    </div>
  );
}
