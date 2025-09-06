import axios from "axios";
import * as cheerio from "cheerio";
import { format, parseISO } from "date-fns";
import {
  Team,
  Match,
  LiveMatch,
  PointsTableEntry,
  ScrapingResult,
} from "@/types";

// Dummy data as fallback
const dummyTeams: Team[] = [
  {
    id: "csk",
    name: "Chennai Super Kings",
    shortName: "CSK",
    primaryColor: "#FFFF00",
  },
  {
    id: "mi",
    name: "Mumbai Indians",
    shortName: "MI",
    primaryColor: "#004BA0",
  },
  {
    id: "rcb",
    name: "Royal Challengers Bangalore",
    shortName: "RCB",
    primaryColor: "#D1171C",
  },
  {
    id: "kkr",
    name: "Kolkata Knight Riders",
    shortName: "KKR",
    primaryColor: "#2E0854",
  },
  {
    id: "dc",
    name: "Delhi Capitals",
    shortName: "DC",
    primaryColor: "#0078BC",
  },
  {
    id: "pbks",
    name: "Punjab Kings",
    shortName: "PBKS",
    primaryColor: "#ED1B24",
  },
  {
    id: "rr",
    name: "Rajasthan Royals",
    shortName: "RR",
    primaryColor: "#254AA5",
  },
  {
    id: "srh",
    name: "Sunrisers Hyderabad",
    shortName: "SRH",
    primaryColor: "#FF822A",
  },
  {
    id: "gt",
    name: "Gujarat Titans",
    shortName: "GT",
    primaryColor: "#1C2C5C",
  },
  {
    id: "lsg",
    name: "Lucknow Super Giants",
    shortName: "LSG",
    primaryColor: "#A7C5EB",
  },
];

const dummyVenues = [
  "M. A. Chidambaram Stadium, Chennai",
  "Wankhede Stadium, Mumbai",
  "M. Chinnaswamy Stadium, Bangalore",
  "Eden Gardens, Kolkata",
  "Arun Jaitley Stadium, Delhi",
  "IS Bindra Stadium, Mohali",
  "Sawai Mansingh Stadium, Jaipur",
  "Rajiv Gandhi Stadium, Hyderabad",
  "Narendra Modi Stadium, Ahmedabad",
  "BRSABV Ekana Stadium, Lucknow",
];

export class IPLScraper {
  private static instance: IPLScraper;
  private cache: Map<string, { data: any; timestamp: number }> = new Map();
  private readonly CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

  public static getInstance(): IPLScraper {
    if (!IPLScraper.instance) {
      IPLScraper.instance = new IPLScraper();
    }
    return IPLScraper.instance;
  }

  private getCachedData(key: string): any | null {
    const cached = this.cache.get(key);
    if (cached && Date.now() - cached.timestamp < this.CACHE_DURATION) {
      return cached.data;
    }
    return null;
  }

  private setCachedData(key: string, data: any): void {
    this.cache.set(key, { data, timestamp: Date.now() });
  }

  async scrapeIPLData(): Promise<ScrapingResult> {
    try {
      console.log("Attempting to scrape IPL data...");

      // Try to scrape live data first
      const liveData = await this.scrapeLiveData();
      if (liveData.success) {
        return liveData;
      }

      // Fallback to dummy data
      console.log("Using dummy data as fallback");
      return this.generateDummyData();
    } catch (error) {
      console.error("Error scraping IPL data:", error);
      return this.generateDummyData();
    }
  }

  private async scrapeLiveData(): Promise<ScrapingResult> {
    try {
      const response = await axios.get("https://www.iplt20.com/", {
        timeout: 10000,
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
        },
      });

      const $ = cheerio.load(response.data);

      // This is a simplified scraping attempt
      // In a real implementation, you would need to analyze the actual HTML structure
      // and extract the specific data elements

      return {
        success: false,
        error: "Live scraping not implemented - using dummy data",
        lastUpdated: new Date().toISOString(),
      };
    } catch (error) {
      return {
        success: false,
        error: `Scraping failed: ${error}`,
        lastUpdated: new Date().toISOString(),
      };
    }
  }

  private generateDummyData(): ScrapingResult {
    const now = new Date();
    const upcomingMatches = this.generateUpcomingMatches();
    const pointsTable = this.generatePointsTable();
    const schedule = this.generateFullSchedule();

    return {
      success: true,
      data: {
        upcomingMatches,
        pointsTable,
        schedule,
      },
      lastUpdated: now.toISOString(),
    };
  }

  private generateUpcomingMatches(): Match[] {
    const matches: Match[] = [];
    const now = new Date();

    for (let i = 1; i <= 5; i++) {
      const matchDate = new Date(now.getTime() + i * 24 * 60 * 60 * 1000);
      const team1 = dummyTeams[Math.floor(Math.random() * dummyTeams.length)];
      let team2 = dummyTeams[Math.floor(Math.random() * dummyTeams.length)];

      // Ensure teams are different
      while (team2.id === team1.id) {
        team2 = dummyTeams[Math.floor(Math.random() * dummyTeams.length)];
      }

      matches.push({
        id: `match-${i}`,
        matchNumber: `Match ${i}`,
        team1,
        team2,
        venue: dummyVenues[Math.floor(Math.random() * dummyVenues.length)],
        date: format(matchDate, "yyyy-MM-dd"),
        time: "19:30",
        status: "upcoming",
        matchType: "group",
      });
    }

    return matches;
  }

  private generatePointsTable(): PointsTableEntry[] {
    return dummyTeams
      .map((team, index) => ({
        position: index + 1,
        team,
        played: Math.floor(Math.random() * 14) + 1,
        won: Math.floor(Math.random() * 10) + 1,
        lost: Math.floor(Math.random() * 8) + 1,
        tied: Math.floor(Math.random() * 2),
        noResult: Math.floor(Math.random() * 2),
        points: Math.floor(Math.random() * 20) + 10,
        netRunRate: parseFloat((Math.random() * 2 - 1).toFixed(3)),
        forRuns: Math.floor(Math.random() * 2000) + 1000,
        forOvers: Math.floor(Math.random() * 200) + 100,
        againstRuns: Math.floor(Math.random() * 2000) + 1000,
        againstOvers: Math.floor(Math.random() * 200) + 100,
      }))
      .sort((a, b) => b.points - a.points || b.netRunRate - a.netRunRate);
  }

  private generateFullSchedule(): Match[] {
    const schedule: Match[] = [];
    const startDate = new Date("2024-03-22");

    // Generate 74 matches (typical IPL season)
    for (let i = 1; i <= 74; i++) {
      const matchDate = new Date(
        startDate.getTime() + (i - 1) * 2 * 24 * 60 * 60 * 1000
      );
      const team1 = dummyTeams[Math.floor(Math.random() * dummyTeams.length)];
      let team2 = dummyTeams[Math.floor(Math.random() * dummyTeams.length)];

      while (team2.id === team1.id) {
        team2 = dummyTeams[Math.floor(Math.random() * dummyTeams.length)];
      }

      const status = matchDate < new Date() ? "completed" : "upcoming";

      schedule.push({
        id: `schedule-${i}`,
        matchNumber: `Match ${i}`,
        team1,
        team2,
        venue: dummyVenues[Math.floor(Math.random() * dummyVenues.length)],
        date: format(matchDate, "yyyy-MM-dd"),
        time: i % 2 === 0 ? "19:30" : "15:30",
        status,
        result:
          status === "completed"
            ? `${team1.shortName} won by ${
                Math.floor(Math.random() * 50) + 1
              } runs`
            : undefined,
        matchType: i > 70 ? "playoff" : "group",
      });
    }

    return schedule;
  }

  async getLiveMatch(): Promise<LiveMatch | null> {
    // Simulate a live match occasionally
    if (Math.random() > 0.7) {
      const team1 = dummyTeams[Math.floor(Math.random() * dummyTeams.length)];
      let team2 = dummyTeams[Math.floor(Math.random() * dummyTeams.length)];

      while (team2.id === team1.id) {
        team2 = dummyTeams[Math.floor(Math.random() * dummyTeams.length)];
      }

      return {
        id: "live-match-1",
        matchNumber: "Match 45",
        team1,
        team2,
        venue: dummyVenues[Math.floor(Math.random() * dummyVenues.length)],
        date: format(new Date(), "yyyy-MM-dd"),
        time: "19:30",
        status: "live",
        matchType: "group",
        currentInnings: 2,
        currentScore: "156/4",
        currentOvers: "15.2",
        requiredRunRate: "8.5",
        currentRunRate: "7.2",
        lastBall: "1",
        commentary: [
          "Good length delivery, defended to cover",
          "Single taken, good running between the wickets",
          "Boundary! Excellent shot through the covers",
        ],
        recentOvers: ["1,1,4,0,1,1", "0,1,2,1,0,1", "4,1,0,1,1,0"],
      };
    }

    return null;
  }
}
