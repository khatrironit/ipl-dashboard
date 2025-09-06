"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import LiveMatch from "@/components/LiveMatch";
import UpcomingMatches from "@/components/UpcomingMatches";
import PointsTable from "@/components/PointsTable";
import Schedule from "@/components/Schedule";
import type { ScrapingResult, LiveMatch as LiveMatchType } from "@/types";
import { IPLScraper } from "@/lib/scraper";

export default function Dashboard() {
  const [data, setData] = useState<ScrapingResult | null>(null);
  const [liveMatch, setLiveMatch] = useState<LiveMatchType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch main data
      const response = await fetch("/api/scrape");
      const result = await response.json();

      if (result.success && result.data) {
        setData(result.data);
        setLastUpdated(result.timestamp);
      } else {
        throw new Error(result.error || "Failed to fetch data");
      }

      // Check for live match
      const scraper = IPLScraper.getInstance();
      const liveMatchData = await scraper.getLiveMatch();
      setLiveMatch(liveMatchData);
    } catch (err) {
      console.error("Error fetching data:", err);
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();

    // Set up auto-refresh every 30 seconds
    const interval = setInterval(() => {
      fetchData();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    fetchData();
  };

  if (loading && !data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="loading-spinner mx-auto mb-4"></div>
          <div className="text-gray-600">Loading IPL Dashboard...</div>
        </div>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 text-lg mb-4">
            Error loading dashboard
          </div>
          <div className="text-gray-600 mb-4">{error}</div>
          <button onClick={handleRefresh} className="btn-primary">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header
        onRefresh={handleRefresh}
        lastUpdated={lastUpdated || undefined}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Live Match Section */}
          <section id="live">
            {liveMatch ? (
              <LiveMatch match={liveMatch} />
            ) : (
              <div className="card">
                <h2 className="text-xl font-bold text-gray-800 mb-4">
                  Live Match
                </h2>
                <div className="text-center py-8">
                  <div className="text-gray-500 text-lg mb-2">
                    No live match at the moment
                  </div>
                  <div className="text-gray-400 text-sm">
                    Check back later for live updates
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* Upcoming Matches Section */}
          <section id="upcoming">
            {data?.data?.upcomingMatches && (
              <UpcomingMatches matches={data.data.upcomingMatches} />
            )}
          </section>

          {/* Points Table Section */}
          <section id="points">
            {data?.data?.pointsTable && (
              <PointsTable pointsTable={data.data.pointsTable} />
            )}
          </section>

          {/* Schedule Section */}
          <section id="schedule">
            {data?.data?.schedule && <Schedule schedule={data.data.schedule} />}
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p className="mb-2">
              IPL T20 Dashboard - Real-time match information and statistics
            </p>
            <p className="text-sm">
              Data sourced from iplt20.com • Last updated:{" "}
              {lastUpdated ? new Date(lastUpdated).toLocaleString() : "Never"}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
