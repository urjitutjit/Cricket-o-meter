import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { matchAPI } from '../services/api';
import webSocketService from '../services/websocket';
import { FaPlay, FaEye, FaRefresh } from 'react-icons/fa';

const LiveContainer = styled.div`
  padding: 20px 0;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
`;

const Title = styled.h1`
  color: white;
  display: flex;
  align-items: center;
  
  svg {
    margin-right: 15px;
    color: #ff4757;
    animation: pulse 1.5s infinite;
  }
  
  @keyframes pulse {
    0% { opacity: 1; }
    50% { opacity: 0.5; }
    100% { opacity: 1; }
  }
`;

const RefreshButton = styled.button`
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.3);
  }
  
  svg {
    margin-right: 8px;
  }
`;

const MatchesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 25px;
`;

const LiveMatchCard = styled.div`
  background: rgba(255, 255, 255, 0.95);
  border-radius: 15px;
  padding: 25px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
  backdrop-filter: blur(10px);
  border: 2px solid #ff4757;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, #ff4757, #ff6b7a);
    animation: shimmer 2s infinite;
  }
  
  @keyframes shimmer {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(100%); }
  }
`;

const MatchTitle = styled.h3`
  color: #2c3e50;
  margin-bottom: 20px;
  font-size: 18px;
`;

const LiveIndicator = styled.div`
  position: absolute;
  top: 20px;
  right: 20px;
  display: flex;
  align-items: center;
  background: #ff4757;
  color: white;
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: bold;
  
  &::before {
    content: '';
    width: 8px;
    height: 8px;
    background: white;
    border-radius: 50%;
    margin-right: 6px;
    animation: blink 1s infinite;
  }
  
  @keyframes blink {
    0%, 50% { opacity: 1; }
    51%, 100% { opacity: 0.3; }
  }
`;

const ScoreSection = styled.div`
  margin: 20px 0;
`;

const TeamScore = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #ecf0f1;
  
  &:last-child {
    border-bottom: none;
  }
`;

const TeamName = styled.span`
  font-weight: 600;
  color: #34495e;
  font-size: 16px;
`;

const Score = styled.span`
  font-size: 20px;
  font-weight: bold;
  color: #2c3e50;
`;

const CurrentPlayers = styled.div`
  background: rgba(102, 126, 234, 0.1);
  padding: 15px;
  border-radius: 8px;
  margin: 15px 0;
`;

const PlayerInfo = styled.div`
  display: flex;
  justify-content: space-between;
  margin: 5px 0;
  font-size: 14px;
`;

const Commentary = styled.div`
  background: rgba(0, 0, 0, 0.05);
  border-left: 4px solid #ff4757;
  padding: 15px;
  border-radius: 0 8px 8px 0;
  font-style: italic;
  margin: 15px 0;
  color: #2c3e50;
`;

const MatchInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 20px;
  padding-top: 15px;
  border-top: 1px solid #ecf0f1;
`;

const Venue = styled.span`
  font-size: 14px;
  color: #7f8c8d;
`;

const ViewButton = styled(Link)`
  background: linear-gradient(45deg, #667eea, #764ba2);
  color: white;
  padding: 10px 20px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 500;
  display: flex;
  align-items: center;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
  }
  
  svg {
    margin-right: 8px;
  }
`;

const NoMatches = styled.div`
  text-align: center;
  color: white;
  font-size: 18px;
  padding: 60px 20px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  backdrop-filter: blur(10px);
`;

const LoadingMessage = styled.div`
  text-align: center;
  color: white;
  font-size: 18px;
  padding: 40px;
`;

const LiveMatches = () => {
  const [liveMatches, setLiveMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchLiveMatches = async () => {
    try {
      setLoading(true);
      const response = await matchAPI.getLiveMatches();
      setLiveMatches(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch live matches');
      console.error('Error fetching live matches:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLiveMatches();

    // Connect to WebSocket for real-time updates
    const connectWebSocket = async () => {
      try {
        await webSocketService.connect();
        webSocketService.subscribeToLiveUpdates((updatedMatch) => {
          setLiveMatches(prev => 
            prev.map(match => 
              match.id === updatedMatch.id ? updatedMatch : match
            )
          );
        });
      } catch (error) {
        console.error('WebSocket connection failed:', error);
      }
    };

    connectWebSocket();

    // Refresh data every 30 seconds
    const interval = setInterval(fetchLiveMatches, 30000);

    return () => {
      clearInterval(interval);
      webSocketService.disconnect();
    };
  }, []);

  const formatScore = (score, wickets, overs) => {
    if (score === null || score === undefined) return 'Yet to bat';
    return `${score}/${wickets || 0} (${overs || 0} ov)`;
  };

  if (loading && liveMatches.length === 0) {
    return <LoadingMessage>Loading live matches...</LoadingMessage>;
  }

  return (
    <LiveContainer>
      <Header>
        <Title>
          <FaPlay />
          Live Matches
        </Title>
        <RefreshButton onClick={fetchLiveMatches}>
          <FaRefresh />
          Refresh
        </RefreshButton>
      </Header>

      {liveMatches.length === 0 ? (
        <NoMatches>
          <h3>No Live Matches</h3>
          <p>There are currently no live cricket matches. Check back later!</p>
        </NoMatches>
      ) : (
        <MatchesGrid>
          {liveMatches.map(match => (
            <LiveMatchCard key={match.id}>
              <LiveIndicator>LIVE</LiveIndicator>
              
              <MatchTitle>{match.title}</MatchTitle>
              
              <ScoreSection>
                <TeamScore>
                  <TeamName>{match.team1}</TeamName>
                  <Score>{formatScore(match.team1Score, match.team1Wickets, match.team1Overs)}</Score>
                </TeamScore>
                <TeamScore>
                  <TeamName>{match.team2}</TeamName>
                  <Score>{formatScore(match.team2Score, match.team2Wickets, match.team2Overs)}</Score>
                </TeamScore>
              </ScoreSection>

              {(match.currentBatsman1 || match.currentBatsman2 || match.currentBowler) && (
                <CurrentPlayers>
                  <h4 style={{ margin: '0 0 10px 0', color: '#2c3e50' }}>Current Players</h4>
                  {match.currentBatsman1 && (
                    <PlayerInfo>
                      <span>Batsman 1:</span>
                      <strong>{match.currentBatsman1}</strong>
                    </PlayerInfo>
                  )}
                  {match.currentBatsman2 && (
                    <PlayerInfo>
                      <span>Batsman 2:</span>
                      <strong>{match.currentBatsman2}</strong>
                    </PlayerInfo>
                  )}
                  {match.currentBowler && (
                    <PlayerInfo>
                      <span>Bowler:</span>
                      <strong>{match.currentBowler}</strong>
                    </PlayerInfo>
                  )}
                </CurrentPlayers>
              )}

              {match.commentary && (
                <Commentary>
                  {match.commentary}
                </Commentary>
              )}

              <MatchInfo>
                <Venue>{match.venue} • {match.matchType}</Venue>
                <ViewButton to={`/match/${match.id}`}>
                  <FaEye />
                  View Details
                </ViewButton>
              </MatchInfo>
            </LiveMatchCard>
          ))}
        </MatchesGrid>
      )}
    </LiveContainer>
  );
};

export default LiveMatches;
