# IPL T20 Dashboard

A responsive, real-time dashboard application that displays comprehensive IPL T20 match information sourced from iplt20.com. Built with Next.js, TypeScript, and Tailwind CSS.

## 🏏 Features

### Core Functionality
- **Live Match Display**: Real-time live match information with current scores, overs, run rates, and live commentary
- **Upcoming Matches**: Display of upcoming matches with team details, venues, and timings
- **Points Table**: Interactive points table with sorting capabilities and visual indicators for team standings
- **Match Schedule**: Complete match schedule with search and filtering capabilities

### Technical Features
- **Mobile-First Design**: Responsive design optimized for smartphones and tablets
- **Real-Time Updates**: Auto-refresh every 30 seconds to keep data current
- **Data Scraping**: Web scraping from iplt20.com with fallback to structured dummy data
- **Caching**: Built-in caching mechanism to minimize unnecessary API calls
- **TypeScript**: Full type safety throughout the application
- **Modern UI**: Clean, intuitive interface inspired by ESPNcricinfo

### Bonus Features
- **Search & Filter**: Advanced search and filtering in the schedule section
- **Sortable Tables**: Interactive points table with multiple sorting options
- **Visual Indicators**: Color-coded status badges and team position indicators
- **Live Commentary**: Real-time match commentary display
- **Match Statistics**: Detailed match statistics including run rates and recent overs

## 🛠 Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Data Fetching**: Axios, Cheerio
- **Date Handling**: date-fns
- **Deployment**: Vercel-ready

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ipl-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   └── scrape/        # Data scraping endpoint
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main dashboard page
├── components/            # React components
│   ├── Header.tsx         # Navigation header
│   ├── LiveMatch.tsx      # Live match display
│   ├── UpcomingMatches.tsx # Upcoming matches grid
│   ├── PointsTable.tsx    # Interactive points table
│   └── Schedule.tsx       # Match schedule with filters
├── lib/                   # Utility libraries
│   └── scraper.ts         # Web scraping logic
├── types/                 # TypeScript type definitions
│   └── index.ts           # All type definitions
└── utils/                 # Utility functions
```

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file for any environment-specific configurations:

```env
# Add any environment variables here
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### Tailwind Configuration
The project uses custom IPL-themed colors defined in `tailwind.config.js`:

```javascript
colors: {
  ipl: {
    blue: '#1e3a8a',
    orange: '#ea580c',
    red: '#dc2626',
    green: '#16a34a',
    yellow: '#eab308',
  },
}
```

## 📊 Data Sources

### Web Scraping
The application attempts to scrape real-time data from iplt20.com using:
- **Cheerio**: HTML parsing and data extraction
- **Axios**: HTTP requests with proper headers
- **Fallback System**: Structured dummy data when scraping fails

### Data Structure
All data follows TypeScript interfaces for type safety:

```typescript
interface Match {
  id: string;
  matchNumber: string;
  team1: Team;
  team2: Team;
  venue: string;
  date: string;
  time: string;
  status: 'upcoming' | 'live' | 'completed' | 'cancelled';
  // ... additional properties
}
```

## 🎨 Design System

### Color Palette
- **Primary**: IPL Blue (#1e3a8a)
- **Secondary**: Orange (#ea580c)
- **Success**: Green (#16a34a)
- **Warning**: Yellow (#eab308)
- **Error**: Red (#dc2626)

### Components
- **Cards**: Consistent card design with hover effects
- **Buttons**: Primary and secondary button styles
- **Status Badges**: Color-coded status indicators
- **Team Badges**: Team-specific styling

## 📱 Responsive Design

The application is built with a mobile-first approach:

- **Mobile**: Single column layout with optimized touch targets
- **Tablet**: Two-column grid layouts
- **Desktop**: Multi-column layouts with enhanced navigation

## 🔄 Real-Time Updates

- **Auto-refresh**: Data updates every 30 seconds
- **Manual Refresh**: Refresh button in header
- **Live Indicators**: Visual indicators for live matches
- **Caching**: 5-minute cache duration to reduce server load

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Other Platforms
The application can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the ISC License.

## 🙏 Acknowledgments

- **iplt20.com**: Data source for IPL information
- **ESPNcricinfo**: Design inspiration
- **Next.js Team**: Excellent framework
- **Tailwind CSS**: Utility-first CSS framework

## 📞 Support

For questions or issues:
1. Check the documentation
2. Search existing issues
3. Create a new issue with detailed information

---

**Note**: This application uses dummy data as a fallback when web scraping is not available. In a production environment, you would need to implement proper web scraping or use official APIs.
