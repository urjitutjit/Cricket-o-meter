# Cricket-O-Meter Frontend

A modern React frontend application for Cricket-O-Meter that provides an intuitive interface for viewing real-time cricket match insights, player statistics, and live commentary.

## Features

- **Dashboard**: Overview of live, upcoming, and recent matches
- **Live Matches**: Real-time score updates and commentary
- **Match Details**: Comprehensive match information and player statistics
- **Player Statistics**: Top scorers, wicket-takers, and performance metrics
- **Real-time Updates**: WebSocket integration for live data
- **Responsive Design**: Mobile-friendly interface
- **Modern UI**: Beautiful gradient backgrounds and smooth animations

## Technology Stack

- **React 18**
- **React Router DOM**
- **Styled Components**
- **Axios** (API calls)
- **STOMP.js & SockJS** (WebSocket)
- **React Icons**
- **Chart.js & React-ChartJS-2** (Data visualization)
- **Moment.js** (Date handling)

## Getting Started

### Prerequisites

- Node.js 16 or higher
- npm or yarn package manager

### Installation

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The application will start on `http://localhost:3000`

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
src/
├── components/          # React components
│   ├── Dashboard.js     # Main dashboard page
│   ├── Header.js        # Navigation header
│   ├── LiveMatches.js   # Live matches page
│   ├── MatchDetails.js  # Individual match details
│   └── PlayerStats.js   # Player statistics page
├── services/           # API and WebSocket services
│   ├── api.js          # REST API calls
│   └── websocket.js    # WebSocket service
├── App.js              # Main app component
├── App.css             # Global styles
├── index.js            # App entry point
└── index.css           # Base styles
```

## Features Overview

### Dashboard
- Quick overview of all match categories
- Live match indicators with pulsing animations
- Recent and upcoming match previews
- Beautiful gradient card designs

### Live Matches
- Real-time score updates
- Current player information
- Live commentary feed
- Auto-refresh functionality
- WebSocket integration for instant updates

### Match Details
- Comprehensive match information
- Team-wise player statistics
- Live commentary (for ongoing matches)
- Match history and results
- Responsive scoreboard design

### Player Statistics
- Top scorers leaderboard
- Best bowlers statistics
- Strike rate rankings
- Search and filter functionality
- Team-wise player grouping

## API Integration

The frontend communicates with the backend through:
- REST API calls using Axios
- WebSocket connections for real-time updates
- Automatic error handling and loading states

### API Configuration
Base URL: `http://localhost:8080/api`
WebSocket URL: `http://localhost:8080/api/ws`

## Styling

The application uses:
- **Styled Components** for component-level styling
- **CSS Grid & Flexbox** for responsive layouts
- **Gradient backgrounds** for modern aesthetics
- **Smooth animations** and transitions
- **Mobile-first responsive design**

### Color Scheme
- Primary: Linear gradient from #667eea to #764ba2
- Accent: Gold (#ffd700) for highlights
- Live indicator: Red (#ff4757)
- Success: Green (#2ed573)
- Text: Dark blue-gray (#2c3e50)

## Real-time Features

### WebSocket Integration
- Automatic connection to backend WebSocket
- Live match score updates
- Real-time commentary feed
- Connection status monitoring
- Automatic reconnection on failure

### Live Updates
- Match scores update in real-time
- Commentary appears instantly
- Player statistics refresh automatically
- Visual indicators for live content

## Responsive Design

The application is fully responsive and works on:
- Desktop computers (1200px+)
- Tablets (768px - 1199px)
- Mobile phones (< 768px)

### Mobile Features
- Collapsible navigation
- Touch-friendly buttons
- Optimized card layouts
- Readable typography

## Development

### Adding New Components
1. Create component file in `src/components/`
2. Import and use styled-components for styling
3. Add routing in `App.js` if needed
4. Connect to API services as required

### API Service Usage
```javascript
import { matchAPI, playerStatsAPI } from '../services/api';

// Get live matches
const liveMatches = await matchAPI.getLiveMatches();

// Get player stats
const playerStats = await playerStatsAPI.getTopScorers();
```

### WebSocket Usage
```javascript
import webSocketService from '../services/websocket';

// Connect and subscribe to updates
await webSocketService.connect();
webSocketService.subscribeToLiveUpdates((data) => {
  // Handle live updates
});
```

## Build and Deployment

### Production Build
```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

### Deployment Options
- **Static hosting**: Netlify, Vercel, GitHub Pages
- **CDN deployment**: AWS CloudFront, Azure CDN
- **Container deployment**: Docker with nginx

### Environment Variables
Create a `.env` file for environment-specific configuration:
```
REACT_APP_API_BASE_URL=http://localhost:8080/api
REACT_APP_WS_URL=http://localhost:8080/api/ws
```

## Performance Optimizations

- **Code splitting** with React.lazy()
- **Memoization** for expensive calculations
- **Optimized images** and assets
- **Efficient re-rendering** with React hooks
- **WebSocket connection pooling**

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Troubleshooting

### Common Issues
- **CORS errors**: Ensure backend CORS is configured for localhost:3000
- **WebSocket connection fails**: Check backend WebSocket endpoint
- **API calls fail**: Verify backend is running on port 8080
- **Styling issues**: Clear browser cache and restart dev server
