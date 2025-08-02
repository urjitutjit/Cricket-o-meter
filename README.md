# Cricket-O-Meter

Cricket-O-Meter is a dynamic web application that delivers real-time cricket match insights, player statistics, and live commentary. Designed to provide a smooth and interactive experience, it simplifies match tracking for casual fans and hardcore enthusiasts alike.

## 🏏 Features

### Real-time Match Tracking
- **Live Scores**: Real-time score updates with WebSocket integration
- **Match Status**: Live, upcoming, and completed match tracking
- **Current Players**: Display of current batsmen and bowlers
- **Live Commentary**: Real-time commentary feed for ongoing matches

### Player Statistics
- **Top Scorers**: Leaderboard of highest run scorers
- **Best Bowlers**: Top wicket-takers and economy rates
- **Strike Rates**: Best batting strike rates and performance metrics
- **Team Statistics**: Team-wise player performance analysis

### Interactive Dashboard
- **Match Overview**: Quick glance at all match categories
- **Beautiful UI**: Modern gradient design with smooth animations
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Search & Filter**: Easy navigation and data filtering

## 🛠️ Technology Stack

### Backend
- **Java 17** with **Spring Boot 3.2.0**
- **Spring Data JPA** for database operations
- **Spring WebSocket** for real-time updates
- **H2 Database** for development
- **Maven** for dependency management

### Frontend
- **React 18** with modern hooks
- **React Router DOM** for navigation
- **Styled Components** for styling
- **Axios** for API calls
- **STOMP.js & SockJS** for WebSocket
- **React Icons** for beautiful icons

## 🚀 Quick Start

### Prerequisites
- **Java 17+**
- **Node.js 16+**
- **Maven 3.6+**
- **npm or yarn**

### Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "Cricket o meter"
   ```

2. **Start the Backend**
   ```bash
   cd backend
   mvn clean install
   mvn spring-boot:run
   ```
   Backend will run on `http://localhost:8080`

3. **Start the Frontend** (in a new terminal)
   ```bash
   cd frontend
   npm install
   npm start
   ```
   Frontend will run on `http://localhost:3000`

4. **Access the Application**
   - Open your browser and go to `http://localhost:3000`
   - The application will automatically connect to the backend

## 📱 Application Screenshots

### Dashboard
- Overview of live, upcoming, and recent matches
- Beautiful card-based design with live indicators
- Quick navigation to detailed match views

### Live Matches
- Real-time score updates with pulsing live indicators
- Current player information and commentary
- Auto-refresh functionality

### Match Details
- Comprehensive match information and statistics
- Team-wise player performance breakdown
- Live commentary feed for ongoing matches

### Player Statistics
- Top performers across different categories
- Search and filter functionality
- Detailed batting and bowling statistics

## 🔧 API Endpoints

### Match Endpoints
```
GET    /api/matches              - Get all matches
GET    /api/matches/live         - Get live matches
GET    /api/matches/upcoming     - Get upcoming matches
GET    /api/matches/recent       - Get recent matches
GET    /api/matches/{id}         - Get match by ID
POST   /api/matches              - Create new match
PUT    /api/matches/{id}         - Update match
DELETE /api/matches/{id}         - Delete match
PUT    /api/matches/{id}/live-score - Update live score
```

### Player Statistics Endpoints
```
GET /api/player-stats                    - Get all player statistics
GET /api/player-stats/top-scorers        - Get top scorers
GET /api/player-stats/top-wicket-takers  - Get top bowlers
GET /api/player-stats/best-strike-rates  - Get best strike rates
GET /api/player-stats/match/{matchId}    - Get stats by match
GET /api/player-stats/player/{name}      - Get stats by player
```

### WebSocket Endpoints
```
/ws                           - WebSocket connection
/topic/live-updates          - Live match updates
/topic/match/{matchId}       - Specific match updates
/topic/commentary/{matchId}  - Match commentary
```

## 🗄️ Database

The application uses **H2 in-memory database** for development:
- **Console**: `http://localhost:8080/api/h2-console`
- **JDBC URL**: `jdbc:h2:mem:cricketdb`
- **Username**: `sa`
- **Password**: `password`

### Sample Data
The application automatically initializes with:
- Live match: India vs Australia (T20 World Cup Final)
- Upcoming match: England vs Pakistan (ODI Series)
- Completed match: South Africa vs New Zealand (Test Match)
- Player statistics for all matches

## 🎨 Design Features

### Modern UI/UX
- **Gradient Backgrounds**: Beautiful color transitions
- **Smooth Animations**: Hover effects and transitions
- **Live Indicators**: Pulsing animations for live content
- **Responsive Design**: Mobile-first approach

### Color Scheme
- **Primary**: Linear gradient (#667eea to #764ba2)
- **Accent**: Gold (#ffd700) for highlights
- **Live**: Red (#ff4757) for live indicators
- **Success**: Green (#2ed573) for completed matches
- **Text**: Dark blue-gray (#2c3e50)

## 🔄 Real-time Features

### WebSocket Integration
- Automatic connection to backend
- Real-time score updates
- Live commentary feed
- Connection status monitoring
- Automatic reconnection

### Live Updates
- Match scores update instantly
- Commentary appears in real-time
- Player statistics refresh automatically
- Visual indicators for live content

## 📱 Responsive Design

The application is fully responsive:
- **Desktop**: Full feature set with optimal layout
- **Tablet**: Adapted layouts for touch interaction
- **Mobile**: Optimized for small screens with collapsible navigation

## 🛡️ Error Handling

- **API Error Handling**: Graceful error messages
- **Loading States**: Beautiful loading indicators
- **Offline Support**: Cached data when possible
- **WebSocket Reconnection**: Automatic reconnection on failure

## 🚀 Deployment

### Backend Deployment
```bash
cd backend
mvn clean package
java -jar target/cricket-o-meter-backend-0.0.1-SNAPSHOT.jar
```

### Frontend Deployment
```bash
cd frontend
npm run build
# Deploy the build/ folder to your hosting service
```

### Recommended Hosting
- **Backend**: Heroku, AWS, Google Cloud, Azure
- **Frontend**: Netlify, Vercel, GitHub Pages
- **Database**: PostgreSQL, MySQL for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Spring Boot** for the robust backend framework
- **React** for the powerful frontend library
- **Cricket fans** worldwide for inspiration
- **Open source community** for amazing tools and libraries

## 📞 Support

For support, email support@cricket-o-meter.com or create an issue in the repository.

---

**Cricket-O-Meter** - Your ultimate destination for real-time cricket insights! 🏏✨
