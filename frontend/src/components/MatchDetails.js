import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import styled from 'styled-components';
import { matchAPI, playerStatsAPI } from '../services/api';
import webSocketService from '../services/websocket';
import { FaArrowLeft, FaPlay, FaClock, FaCheckCircle, FaTrophy } from 'react-icons/fa';

const DetailsContainer = styled.div`
  padding: 20px 0;
`;

const BackButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  color: white;
  text-decoration: none;
  margin-bottom: 20px;
  padding: 10px 15px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.3);
  }
  
  svg {
    margin-right: 8px;
  }
`;

const MatchCard = styled.div`
  background: rgba(255, 255, 255, 0.95);
  border-radius: 15px;
  padding: 30px;
  margin-bottom: 30px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
  backdrop-filter: blur(10px);
`;

const MatchHeader = styled.div`
  text-align: center;
  margin-bottom: 30px;
`;

const MatchTitle = styled.h1`
  color: #2c3e50;
  margin-bottom: 15px;
  font-size: 28px;
`;

const StatusBadge = styled.div`
  display: inline-flex;
  align-items: center;
  padding: 8px 20px;
  border-radius: 25px;
  font-weight: bold;
  font-size: 14px;
  
  &.live {
    background: #ff4757;
    color: white;
    
    &::before {
      content: '';
      width: 10px;
      height: 10px;
      background: white;
      border-radius: 50%;
      margin-right: 8px;
      animation: pulse 1s infinite;
    }
  }
  
  &.upcoming {
    background: #3742fa;
    color: white;
  }
  
  &.completed {
    background: #2ed573;
    color: white;
  }
  
  @keyframes pulse {
    0% { opacity: 1; }
    50% { opacity: 0.5; }
    100% { opacity: 1; }
  }
`;

const ScoreBoard = styled.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 30px;
  align-items: center;
  margin: 30px 0;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;

const TeamSection = styled.div`
  text-align: ${props => props.align || 'center'};
`;

const TeamName = styled.h2`
  color: #2c3e50;
  margin-bottom: 10px;
  font-size: 24px;
`;

const TeamScore = styled.div`
  font-size: 36px;
  font-weight: bold;
  color: #e74c3c;
  margin-bottom: 5px;
`;

const TeamOvers = styled.div`
  color: #7f8c8d;
  font-size: 16px;
`;

const VSSection = styled.div`
  text-align: center;
  font-size: 24px;
  font-weight: bold;
  color: #95a5a6;
  
  @media (max-width: 768px) {
    order: -1;
  }
`;

const MatchInfo = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin: 30px 0;
  padding: 20px;
  background: rgba(52, 73, 94, 0.05);
  border-radius: 10px;
`;

const InfoItem = styled.div`
  text-align: center;
`;

const InfoLabel = styled.div`
  font-size: 14px;
  color: #7f8c8d;
  margin-bottom: 5px;
`;

const InfoValue = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #2c3e50;
`;

const CurrentPlayersSection = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px;
  border-radius: 10px;
  margin: 20px 0;
`;

const SectionTitle = styled.h3`
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  
  svg {
    margin-right: 10px;
  }
`;

const PlayerGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
`;

const PlayerCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  padding: 15px;
  border-radius: 8px;
  text-align: center;
`;

const Commentary = styled.div`
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  padding: 25px;
  margin: 20px 0;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
`;

const CommentaryText = styled.div`
  font-size: 16px;
  line-height: 1.6;
  color: #2c3e50;
  font-style: italic;
  border-left: 4px solid #3498db;
  padding-left: 20px;
`;

const PlayerStatsSection = styled.div`
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  padding: 25px;
  margin: 20px 0;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  margin-top: 20px;
`;

const TeamStats = styled.div`
  border: 1px solid #ecf0f1;
  border-radius: 8px;
  overflow: hidden;
`;

const TeamHeader = styled.div`
  background: #34495e;
  color: white;
  padding: 15px;
  font-weight: bold;
  text-align: center;
`;

const PlayerRow = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 1fr;
  padding: 10px 15px;
  border-bottom: 1px solid #ecf0f1;
  font-size: 14px;
  
  &:last-child {
    border-bottom: none;
  }
  
  &:nth-child(even) {
    background: rgba(0, 0, 0, 0.02);
  }
`;

const LoadingMessage = styled.div`
  text-align: center;
  color: white;
  font-size: 18px;
  padding: 40px;
`;

const ErrorMessage = styled.div`
  background: #e74c3c;
  color: white;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
  margin: 20px 0;
`;

const MatchDetails = () => {
  const { id } = useParams();
  const [match, setMatch] = useState(null);
  const [playerStats, setPlayerStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMatchDetails = async () => {
      try {
        setLoading(true);
        const [matchResponse, statsResponse] = await Promise.all([
          matchAPI.getMatchById(id),
          playerStatsAPI.getPlayerStatsByMatch(id)
        ]);

        setMatch(matchResponse.data);
        setPlayerStats(statsResponse.data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch match details');
        console.error('Error fetching match details:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMatchDetails();

    // Connect to WebSocket for live updates
    const connectWebSocket = async () => {
      try {
        await webSocketService.connect();
        webSocketService.subscribeToMatch(id, (updatedMatch) => {
          setMatch(updatedMatch);
        });
      } catch (error) {
        console.error('WebSocket connection failed:', error);
      }
    };

    connectWebSocket();

    return () => {
      webSocketService.unsubscribe(`match-${id}`);
    };
  }, [id]);

  const formatScore = (score, wickets, overs) => {
    if (score === null || score === undefined) return 'Yet to bat';
    return `${score}/${wickets || 0}`;
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'LIVE': return <FaPlay />;
      case 'UPCOMING': return <FaClock />;
      case 'COMPLETED': return <FaCheckCircle />;
      default: return null;
    }
  };

  const groupPlayersByTeam = (stats) => {
    return stats.reduce((acc, player) => {
      if (!acc[player.team]) {
        acc[player.team] = [];
      }
      acc[player.team].push(player);
      return acc;
    }, {});
  };

  if (loading) {
    return <LoadingMessage>Loading match details...</LoadingMessage>;
  }

  if (error || !match) {
    return <ErrorMessage>{error || 'Match not found'}</ErrorMessage>;
  }

  const teamStats = groupPlayersByTeam(playerStats);

  return (
    <DetailsContainer>
      <BackButton to="/">
        <FaArrowLeft />
        Back to Dashboard
      </BackButton>

      <MatchCard>
        <MatchHeader>
          <MatchTitle>{match.title}</MatchTitle>
          <StatusBadge className={match.status.toLowerCase()}>
            {getStatusIcon(match.status)}
            {match.status}
          </StatusBadge>
        </MatchHeader>

        <ScoreBoard>
          <TeamSection align="right">
            <TeamName>{match.team1}</TeamName>
            <TeamScore>{formatScore(match.team1Score, match.team1Wickets)}</TeamScore>
            <TeamOvers>{match.team1Overs ? `(${match.team1Overs} overs)` : ''}</TeamOvers>
          </TeamSection>

          <VSSection>VS</VSSection>

          <TeamSection align="left">
            <TeamName>{match.team2}</TeamName>
            <TeamScore>{formatScore(match.team2Score, match.team2Wickets)}</TeamScore>
            <TeamOvers>{match.team2Overs ? `(${match.team2Overs} overs)` : ''}</TeamOvers>
          </TeamSection>
        </ScoreBoard>

        <MatchInfo>
          <InfoItem>
            <InfoLabel>Venue</InfoLabel>
            <InfoValue>{match.venue}</InfoValue>
          </InfoItem>
          <InfoItem>
            <InfoLabel>Match Type</InfoLabel>
            <InfoValue>{match.matchType}</InfoValue>
          </InfoItem>
          <InfoItem>
            <InfoLabel>Date</InfoLabel>
            <InfoValue>{new Date(match.matchDate).toLocaleDateString()}</InfoValue>
          </InfoItem>
          {match.winnerTeam && (
            <InfoItem>
              <InfoLabel>Winner</InfoLabel>
              <InfoValue>
                <FaTrophy style={{ marginRight: '5px', color: '#f39c12' }} />
                {match.winnerTeam}
              </InfoValue>
            </InfoItem>
          )}
        </MatchInfo>

        {match.status === 'LIVE' && (match.currentBatsman1 || match.currentBatsman2 || match.currentBowler) && (
          <CurrentPlayersSection>
            <SectionTitle>
              <FaPlay />
              Current Players
            </SectionTitle>
            <PlayerGrid>
              {match.currentBatsman1 && (
                <PlayerCard>
                  <div>Batsman 1</div>
                  <strong>{match.currentBatsman1}</strong>
                </PlayerCard>
              )}
              {match.currentBatsman2 && (
                <PlayerCard>
                  <div>Batsman 2</div>
                  <strong>{match.currentBatsman2}</strong>
                </PlayerCard>
              )}
              {match.currentBowler && (
                <PlayerCard>
                  <div>Bowler</div>
                  <strong>{match.currentBowler}</strong>
                </PlayerCard>
              )}
            </PlayerGrid>
          </CurrentPlayersSection>
        )}

        {match.commentary && (
          <Commentary>
            <SectionTitle>Latest Commentary</SectionTitle>
            <CommentaryText>{match.commentary}</CommentaryText>
          </Commentary>
        )}
      </MatchCard>

      {playerStats.length > 0 && (
        <PlayerStatsSection>
          <SectionTitle>Player Statistics</SectionTitle>
          <StatsGrid>
            {Object.entries(teamStats).map(([team, players]) => (
              <TeamStats key={team}>
                <TeamHeader>{team}</TeamHeader>
                <PlayerRow style={{ fontWeight: 'bold', background: '#ecf0f1' }}>
                  <div>Player</div>
                  <div>Runs</div>
                  <div>Balls</div>
                  <div>4s/6s</div>
                  <div>SR</div>
                </PlayerRow>
                {players.map(player => (
                  <PlayerRow key={player.id}>
                    <div>{player.playerName}</div>
                    <div>{player.runs || 0}</div>
                    <div>{player.ballsFaced || 0}</div>
                    <div>{player.fours || 0}/{player.sixes || 0}</div>
                    <div>{player.strikeRate ? player.strikeRate.toFixed(1) : '0.0'}</div>
                  </PlayerRow>
                ))}
              </TeamStats>
            ))}
          </StatsGrid>
        </PlayerStatsSection>
      )}
    </DetailsContainer>
  );
};

export default MatchDetails;
