# Cricket-O-Meter Backend

A comprehensive Spring Boot backend application for Cricket-O-Meter that provides real-time cricket match insights, player statistics, and live commentary.

## Features

- **Real-time Match Data**: Live score updates and match status tracking
- **Player Statistics**: Comprehensive batting, bowling, and fielding statistics
- **WebSocket Support**: Real-time updates for live matches
- **RESTful APIs**: Complete CRUD operations for matches and player stats
- **H2 Database**: In-memory database for development and testing
- **Data Initialization**: Sample cricket data for immediate testing

## Technology Stack

- **Java 17**
- **Spring Boot 3.2.0**
- **Spring Data JPA**
- **Spring WebSocket**
- **H2 Database**
- **Maven**

## Getting Started

### Prerequisites

- Java 17 or higher
- Maven 3.6 or higher

### Installation

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   mvn clean install
   ```

3. Run the application:
   ```bash
   mvn spring-boot:run
   ```

The application will start on `http://localhost:8080`

### API Endpoints

#### Match Endpoints
- `GET /api/matches` - Get all matches
- `GET /api/matches/{id}` - Get match by ID
- `GET /api/matches/live` - Get live matches
- `GET /api/matches/upcoming` - Get upcoming matches
- `GET /api/matches/recent` - Get recent matches
- `POST /api/matches` - Create new match
- `PUT /api/matches/{id}` - Update match
- `DELETE /api/matches/{id}` - Delete match
- `PUT /api/matches/{id}/live-score` - Update live score

#### Player Stats Endpoints
- `GET /api/player-stats` - Get all player statistics
- `GET /api/player-stats/{id}` - Get player stats by ID
- `GET /api/player-stats/match/{matchId}` - Get stats by match
- `GET /api/player-stats/player/{playerName}` - Get stats by player name
- `GET /api/player-stats/team/{team}` - Get stats by team
- `GET /api/player-stats/top-scorers` - Get top scorers
- `GET /api/player-stats/top-wicket-takers` - Get top wicket takers
- `GET /api/player-stats/best-strike-rates` - Get best strike rates

### WebSocket Endpoints

- `/ws` - WebSocket connection endpoint
- `/topic/live-updates` - Subscribe to live match updates
- `/topic/match/{matchId}` - Subscribe to specific match updates
- `/topic/commentary/{matchId}` - Subscribe to match commentary

### Database

The application uses H2 in-memory database. You can access the H2 console at:
`http://localhost:8080/api/h2-console`

**Connection Details:**
- JDBC URL: `jdbc:h2:mem:cricketdb`
- Username: `sa`
- Password: `password`

### Sample Data

The application automatically initializes with sample cricket data including:
- Live match between India vs Australia
- Upcoming match between England vs Pakistan
- Completed match between South Africa vs New Zealand
- Player statistics for all matches

## Configuration

Key configuration properties in `application.yml`:
- Server port: 8080
- Context path: /api
- CORS enabled for frontend (http://localhost:3000)
- H2 console enabled
- JPA DDL auto-creation enabled

## Development

### Adding New Features

1. Create model classes in `com.cricketometer.model`
2. Create repository interfaces in `com.cricketometer.repository`
3. Implement service classes in `com.cricketometer.service`
4. Create REST controllers in `com.cricketometer.controller`

### Testing

Run tests with:
```bash
mvn test
```

## Deployment

For production deployment:
1. Update `application.yml` with production database settings
2. Build the application: `mvn clean package`
3. Run the JAR file: `java -jar target/cricket-o-meter-backend-0.0.1-SNAPSHOT.jar`
