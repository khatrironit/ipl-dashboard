"use client";

import type { LiveMatch } from "@/types";
import { Clock, MapPin, Radio, TrendingUp } from "lucide-react";

interface LiveMatchProps {
  match: LiveMatch;
}

export default function LiveMatch({ match }: LiveMatchProps) {
  return (
    <div className="card bg-gradient-to-r from-red-50 to-orange-50 border-red-200">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          <h2 className="text-xl font-bold text-red-800">LIVE MATCH</h2>
        </div>
        <span className="status-live">LIVE</span>
      </div>

      {/* Match Header */}
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {match.matchNumber}
        </h3>
        <div className="flex items-center justify-center space-x-4 text-sm text-gray-600 mb-4">
          <div className="flex items-center space-x-1">
            <MapPin className="h-4 w-4" />
            <span>{match.venue}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="h-4 w-4" />
            <span>{match.time}</span>
          </div>
        </div>
      </div>

      {/* Teams and Score */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Team 1 */}
        <div className="text-center">
          <div className="team-badge bg-blue-100 text-blue-800 mb-2">
            {match.team1.shortName}
          </div>
          <h4 className="text-lg font-semibold text-gray-800 mb-1">
            {match.team1.name}
          </h4>
          {match.score1 && (
            <div className="text-2xl font-bold text-gray-900">
              {match.score1}
              {match.overs1 && (
                <span className="text-sm font-normal text-gray-600 ml-2">
                  ({match.overs1})
                </span>
              )}
            </div>
          )}
        </div>

        {/* VS */}
        <div className="flex items-center justify-center">
          <div className="text-2xl font-bold text-gray-400">VS</div>
        </div>

        {/* Team 2 */}
        <div className="text-center">
          <div className="team-badge bg-red-100 text-red-800 mb-2">
            {match.team2.shortName}
          </div>
          <h4 className="text-lg font-semibold text-gray-800 mb-1">
            {match.team2.name}
          </h4>
          {match.score2 && (
            <div className="text-2xl font-bold text-gray-900">
              {match.score2}
              {match.overs2 && (
                <span className="text-sm font-normal text-gray-600 ml-2">
                  ({match.overs2})
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Live Score */}
      <div className="bg-white rounded-lg p-4 mb-6 border border-gray-200">
        <div className="text-center">
          <div className="text-sm text-gray-600 mb-2">
            {match.currentInnings === 1
              ? `${match.team1.shortName} Batting`
              : `${match.team2.shortName} Batting`}
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-2">
            {match.currentScore}
          </div>
          <div className="text-lg text-gray-700">
            Overs: {match.currentOvers}
          </div>
        </div>
      </div>

      {/* Match Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {match.requiredRunRate && (
          <div className="text-center">
            <div className="text-sm text-gray-600">Required RR</div>
            <div className="text-lg font-semibold text-red-600">
              {match.requiredRunRate}
            </div>
          </div>
        )}
        {match.currentRunRate && (
          <div className="text-center">
            <div className="text-sm text-gray-600">Current RR</div>
            <div className="text-lg font-semibold text-green-600">
              {match.currentRunRate}
            </div>
          </div>
        )}
        <div className="text-center">
          <div className="text-sm text-gray-600">Last Ball</div>
          <div className="text-lg font-semibold text-gray-900">
            {match.lastBall}
          </div>
        </div>
        <div className="text-center">
          <div className="text-sm text-gray-600">Innings</div>
          <div className="text-lg font-semibold text-gray-900">
            {match.currentInnings}/2
          </div>
        </div>
      </div>

      {/* Recent Overs */}
      {match.recentOvers && match.recentOvers.length > 0 && (
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
            <TrendingUp className="h-4 w-4 mr-2" />
            Recent Overs
          </h4>
          <div className="flex flex-wrap gap-2">
            {match.recentOvers.slice(-3).map((over, index) => (
              <div
                key={index}
                className="bg-gray-100 px-3 py-1 rounded-md text-sm font-mono"
              >
                {over}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Live Commentary */}
      {match.commentary && match.commentary.length > 0 && (
        <div>
          <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
            <Radio className="h-4 w-4 mr-2" />
            Live Commentary
          </h4>
          <div className="bg-white rounded-lg p-4 border border-gray-200 max-h-32 overflow-y-auto">
            {match.commentary.slice(-3).map((comment, index) => (
              <div key={index} className="text-sm text-gray-700 mb-2 last:mb-0">
                {comment}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
