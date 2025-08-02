package com.cricketometer.service;

import com.cricketometer.model.PlayerStats;
import com.cricketometer.repository.PlayerStatsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PlayerStatsService {
    
    @Autowired
    private PlayerStatsRepository playerStatsRepository;
    
    public List<PlayerStats> getAllPlayerStats() {
        return playerStatsRepository.findAll();
    }
    
    public Optional<PlayerStats> getPlayerStatsById(Long id) {
        return playerStatsRepository.findById(id);
    }
    
    public PlayerStats createPlayerStats(PlayerStats playerStats) {
        return playerStatsRepository.save(playerStats);
    }
    
    public PlayerStats updatePlayerStats(Long id, PlayerStats statsDetails) {
        Optional<PlayerStats> optionalStats = playerStatsRepository.findById(id);
        if (optionalStats.isPresent()) {
            PlayerStats stats = optionalStats.get();
            stats.setPlayerName(statsDetails.getPlayerName());
            stats.setTeam(statsDetails.getTeam());
            stats.setRuns(statsDetails.getRuns());
            stats.setBallsFaced(statsDetails.getBallsFaced());
            stats.setFours(statsDetails.getFours());
            stats.setSixes(statsDetails.getSixes());
            stats.setWickets(statsDetails.getWickets());
            stats.setOversBowled(statsDetails.getOversBowled());
            stats.setRunsConceded(statsDetails.getRunsConceded());
            stats.setCatches(statsDetails.getCatches());
            stats.setRunOuts(statsDetails.getRunOuts());
            return playerStatsRepository.save(stats);
        }
        return null;
    }
    
    public boolean deletePlayerStats(Long id) {
        if (playerStatsRepository.existsById(id)) {
            playerStatsRepository.deleteById(id);
            return true;
        }
        return false;
    }
    
    public List<PlayerStats> getPlayerStatsByMatch(Long matchId) {
        return playerStatsRepository.findByMatchId(matchId);
    }
    
    public List<PlayerStats> getPlayerStatsByName(String playerName) {
        return playerStatsRepository.findByPlayerName(playerName);
    }
    
    public List<PlayerStats> getPlayerStatsByTeam(String team) {
        return playerStatsRepository.findByTeam(team);
    }
    
    public List<PlayerStats> getPlayerHistory(String playerName) {
        return playerStatsRepository.findPlayerHistory(playerName);
    }
    
    public List<PlayerStats> getTopScorers() {
        return playerStatsRepository.findTopScorers();
    }
    
    public List<PlayerStats> getTopWicketTakers() {
        return playerStatsRepository.findTopWicketTakers();
    }
    
    public List<PlayerStats> getBestStrikeRates() {
        return playerStatsRepository.findBestStrikeRates();
    }
    
    public List<PlayerStats> getTeamStats(Long matchId, String team) {
        return playerStatsRepository.findByMatchIdAndTeam(matchId, team);
    }
}
