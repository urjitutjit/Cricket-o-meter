import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { matchAPI } from '../services/api';
import webSocketService from '../services/websocket';
import { FaPlay, FaClock, FaCheckCircle, FaEye } from 'react-icons/fa';

const DashboardContainer = styled.div`
  padding: 20px 0;
`;

const WelcomeSection = styled.div`
  text-align: center;
  margin-bottom: 40px;
  color: white;
`;

const Title = styled.h1`
  font-size: 3rem;
  margin-bottom: 10px;
  background: linear-gradient(45deg, #ffd700, #ffed4e);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  opacity: 0.9;
`;

const SectionTitle = styled.h2`
  color: white;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  
  svg {
    margin-right: 10px;
    color: #ffd700;
  }
`;

const MatchGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
`;

const MatchCard = styled.div`
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const MatchHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
`;

const MatchTitle = styled.h3`
  color: #2c3e50;
  font-size: 16px;
  margin: 0;
`;

const StatusBadge = styled.span`
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  
  &.live {
    background: #ff4757;
    color: white;
  }
  
  &.upcoming {
    background: #3742fa;
    color: white;
  }
  
  &.completed {
    background: #2ed573;
    color: white;
  }
`;

const TeamsContainer = styled.div`
  margin: 15px 0;
`;

const TeamRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 8px 0;
`;

const TeamName = styled.span`
  font-weight: 600;
  color: #34495e;
`;

const Score = styled.span`
  font-size: 18px;
  font-weight: bold;
  color: #2c3e50;
`;

const MatchInfo = styled.div`
  margin-top: 15px;
  padding-top: 15px;
  border-top: 1px solid #ecf0f1;
  font-size: 14px;
  color: #7f8c8d;
`;

const ViewButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  background: linear-gradient(45deg, #667eea, #764ba2);
  color: white;
  padding: 8px 16px;
  border-radius: 6px;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  margin-top: 10px;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
  }
  
  svg {
    margin-right: 5px;
  }
`;

const LoadingMessage = styled.div`
  text-align: center;
  color: white;
  font-size: 18px;
  padding: 40px;
`;

const ErrorMessage = styled.div`
  background: #ff6b6b;
  color: white;
  padding: 15px;
  border-radius: 8px;
  margin: 20px 0;
  text-align: center;
`;

const Dashboard = () => {
  const [liveMatches, setLiveMatches] = useState([]);
  const [upcomingMatches, setUpcomingMatches] = useState([]);
  const [recentMatches, setRecentMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [liveResponse, upcomingResponse, recentResponse] = await Promise.all([
          matchAPI.getLiveMatches(),
          matchAPI.getUpcomingMatches(),
          matchAPI.getRecentMatches()
        ]);

        setLiveMatches(liveResponse.data);
        setUpcomingMatches(upcomingResponse.data.slice(0, 3));
        setRecentMatches(recentResponse.data.slice(0, 3));
        setError(null);
      } catch (err) {
        setError('Failed to fetch match data. Please try again later.');
        console.error('Error fetching dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    // Connect to WebSocket for live updates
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

    return () => {
      webSocketService.disconnect();
    };
  }, []);

  const formatScore = (score, wickets, overs) => {
    if (score === null || score === undefined) return 'Yet to bat';
    return `${score}/${wickets || 0} (${overs || 0} ov)`;
  };

  const renderMatchCard = (match) => (
    <MatchCard key={match.id}>
      <MatchHeader>
        <MatchTitle>{match.title}</MatchTitle>
        <StatusBadge className={match.status.toLowerCase()}>
          {match.status === 'LIVE' && <FaPlay style={{ marginRight: '5px' }} />}
          {match.status}
        </StatusBadge>
      </MatchHeader>
      
      <TeamsContainer>
        <TeamRow>
          <TeamName>{match.team1}</TeamName>
          <Score>{formatScore(match.team1Score, match.team1Wickets, match.team1Overs)}</Score>
        </TeamRow>
        <TeamRow>
          <TeamName>{match.team2}</TeamName>
          <Score>{formatScore(match.team2Score, match.team2Wickets, match.team2Overs)}</Score>
        </TeamRow>
      </TeamsContainer>
      
      <MatchInfo>
        <div><strong>Venue:</strong> {match.venue}</div>
        <div><strong>Type:</strong> {match.matchType}</div>
        <div><strong>Date:</strong> {new Date(match.matchDate).toLocaleDateString()}</div>
        {match.winnerTeam && (
          <div><strong>Winner:</strong> {match.winnerTeam}</div>
        )}
      </MatchInfo>
      
      <ViewButton to={`/match/${match.id}`}>
        <FaEye />
        View Details
      </ViewButton>
    </MatchCard>
  );

  if (loading) {
    return <LoadingMessage>Loading cricket data...</LoadingMessage>;
  }

  if (error) {
    return <ErrorMessage>{error}</ErrorMessage>;
  }

  return (
    <DashboardContainer>
      <WelcomeSection>
        <Title>Cricket-O-Meter</Title>
        <Subtitle>Your ultimate destination for real-time cricket insights</Subtitle>
      </WelcomeSection>

      {liveMatches.length > 0 && (
        <>
          <SectionTitle>
            <FaPlay />
            Live Matches
          </SectionTitle>
          <MatchGrid>
            {liveMatches.map(renderMatchCard)}
          </MatchGrid>
        </>
      )}

      {upcomingMatches.length > 0 && (
        <>
          <SectionTitle>
            <FaClock />
            Upcoming Matches
          </SectionTitle>
          <MatchGrid>
            {upcomingMatches.map(renderMatchCard)}
          </MatchGrid>
        </>
      )}

      {recentMatches.length > 0 && (
        <>
          <SectionTitle>
            <FaCheckCircle />
            Recent Matches
          </SectionTitle>
          <MatchGrid>
            {recentMatches.map(renderMatchCard)}
          </MatchGrid>
        </>
      )}
    </DashboardContainer>
  );
};

export default Dashboard;
