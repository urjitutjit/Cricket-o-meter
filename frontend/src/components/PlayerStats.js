import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { playerStatsAPI } from '../services/api';
import { FaUsers, FaTrophy, FaChartBar, FaSearch } from 'react-icons/fa';

const StatsContainer = styled.div`
  padding: 20px 0;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 40px;
`;

const Title = styled.h1`
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
  
  svg {
    margin-right: 15px;
    color: #ffd700;
  }
`;

const SearchSection = styled.div`
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 30px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 12px 20px;
  border: 2px solid #ecf0f1;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

const TabsContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 30px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 5px;
  backdrop-filter: blur(10px);
`;

const Tab = styled.button`
  background: ${props => props.active ? 'rgba(255, 255, 255, 0.9)' : 'transparent'};
  color: ${props => props.active ? '#2c3e50' : 'white'};
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin: 0 5px;
  
  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
`;

const PlayerCard = styled.div`
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const PlayerName = styled.h3`
  color: #2c3e50;
  margin-bottom: 10px;
  font-size: 18px;
`;

const TeamName = styled.div`
  color: #7f8c8d;
  font-size: 14px;
  margin-bottom: 15px;
  font-weight: 500;
`;

const StatsRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin: 8px 0;
  padding: 5px 0;
  border-bottom: 1px solid #ecf0f1;
  
  &:last-child {
    border-bottom: none;
  }
`;

const StatLabel = styled.span`
  color: #7f8c8d;
  font-size: 14px;
`;

const StatValue = styled.span`
  color: #2c3e50;
  font-weight: 600;
  font-size: 14px;
`;

const RankBadge = styled.div`
  position: absolute;
  top: -10px;
  right: -10px;
  background: linear-gradient(45deg, #ffd700, #ffed4e);
  color: #2c3e50;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 12px;
  box-shadow: 0 2px 10px rgba(255, 215, 0, 0.3);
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

const NoResults = styled.div`
  text-align: center;
  color: white;
  font-size: 16px;
  padding: 40px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  backdrop-filter: blur(10px);
`;

const PlayerStats = () => {
  const [activeTab, setActiveTab] = useState('topScorers');
  const [playerStats, setPlayerStats] = useState([]);
  const [filteredStats, setFilteredStats] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const tabs = [
    { key: 'topScorers', label: 'Top Scorers', icon: FaTrophy },
    { key: 'topWicketTakers', label: 'Top Bowlers', icon: FaChartBar },
    { key: 'bestStrikeRates', label: 'Best Strike Rates', icon: FaChartBar }
  ];

  const fetchPlayerStats = async (category) => {
    try {
      setLoading(true);
      let response;
      
      switch (category) {
        case 'topScorers':
          response = await playerStatsAPI.getTopScorers();
          break;
        case 'topWicketTakers':
          response = await playerStatsAPI.getTopWicketTakers();
          break;
        case 'bestStrikeRates':
          response = await playerStatsAPI.getBestStrikeRates();
          break;
        default:
          response = await playerStatsAPI.getTopScorers();
      }
      
      setPlayerStats(response.data);
      setFilteredStats(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch player statistics');
      console.error('Error fetching player stats:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlayerStats(activeTab);
  }, [activeTab]);

  useEffect(() => {
    if (searchTerm) {
      const filtered = playerStats.filter(player =>
        player.playerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        player.team.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredStats(filtered);
    } else {
      setFilteredStats(playerStats);
    }
  }, [searchTerm, playerStats]);

  const handleTabChange = (tabKey) => {
    setActiveTab(tabKey);
    setSearchTerm('');
  };

  const renderPlayerCard = (player, index) => (
    <PlayerCard key={player.id} style={{ position: 'relative' }}>
      {index < 3 && <RankBadge>{index + 1}</RankBadge>}
      
      <PlayerName>{player.playerName}</PlayerName>
      <TeamName>{player.team}</TeamName>
      
      {activeTab === 'topScorers' && (
        <>
          <StatsRow>
            <StatLabel>Runs</StatLabel>
            <StatValue>{player.runs || 0}</StatValue>
          </StatsRow>
          <StatsRow>
            <StatLabel>Balls Faced</StatLabel>
            <StatValue>{player.ballsFaced || 0}</StatValue>
          </StatsRow>
          <StatsRow>
            <StatLabel>Fours</StatLabel>
            <StatValue>{player.fours || 0}</StatValue>
          </StatsRow>
          <StatsRow>
            <StatLabel>Sixes</StatLabel>
            <StatValue>{player.sixes || 0}</StatValue>
          </StatsRow>
          <StatsRow>
            <StatLabel>Strike Rate</StatLabel>
            <StatValue>{player.strikeRate ? player.strikeRate.toFixed(2) : '0.00'}</StatValue>
          </StatsRow>
        </>
      )}
      
      {activeTab === 'topWicketTakers' && (
        <>
          <StatsRow>
            <StatLabel>Wickets</StatLabel>
            <StatValue>{player.wickets || 0}</StatValue>
          </StatsRow>
          <StatsRow>
            <StatLabel>Overs Bowled</StatLabel>
            <StatValue>{player.oversBowled || 0}</StatValue>
          </StatsRow>
          <StatsRow>
            <StatLabel>Runs Conceded</StatLabel>
            <StatValue>{player.runsConceded || 0}</StatValue>
          </StatsRow>
          <StatsRow>
            <StatLabel>Economy Rate</StatLabel>
            <StatValue>{player.economyRate ? player.economyRate.toFixed(2) : '0.00'}</StatValue>
          </StatsRow>
        </>
      )}
      
      {activeTab === 'bestStrikeRates' && (
        <>
          <StatsRow>
            <StatLabel>Strike Rate</StatLabel>
            <StatValue>{player.strikeRate ? player.strikeRate.toFixed(2) : '0.00'}</StatValue>
          </StatsRow>
          <StatsRow>
            <StatLabel>Runs</StatLabel>
            <StatValue>{player.runs || 0}</StatValue>
          </StatsRow>
          <StatsRow>
            <StatLabel>Balls Faced</StatLabel>
            <StatValue>{player.ballsFaced || 0}</StatValue>
          </StatsRow>
          <StatsRow>
            <StatLabel>Fours</StatLabel>
            <StatValue>{player.fours || 0}</StatValue>
          </StatsRow>
          <StatsRow>
            <StatLabel>Sixes</StatLabel>
            <StatValue>{player.sixes || 0}</StatValue>
          </StatsRow>
        </>
      )}
    </PlayerCard>
  );

  return (
    <StatsContainer>
      <Header>
        <Title>
          <FaUsers />
          Player Statistics
        </Title>
      </Header>

      <SearchSection>
        <SearchInput
          type="text"
          placeholder="Search players or teams..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </SearchSection>

      <TabsContainer>
        {tabs.map(tab => (
          <Tab
            key={tab.key}
            active={activeTab === tab.key}
            onClick={() => handleTabChange(tab.key)}
          >
            {tab.label}
          </Tab>
        ))}
      </TabsContainer>

      {loading ? (
        <LoadingMessage>Loading player statistics...</LoadingMessage>
      ) : error ? (
        <ErrorMessage>{error}</ErrorMessage>
      ) : filteredStats.length === 0 ? (
        <NoResults>
          {searchTerm ? `No players found matching "${searchTerm}"` : 'No player statistics available'}
        </NoResults>
      ) : (
        <StatsGrid>
          {filteredStats.slice(0, 12).map((player, index) => renderPlayerCard(player, index))}
        </StatsGrid>
      )}
    </StatsContainer>
  );
};

export default PlayerStats;
