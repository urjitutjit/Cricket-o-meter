package com.cricketometer.repository;

import com.cricketometer.model.PlayerStats;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PlayerStatsRepository extends JpaRepository<PlayerStats, Long> {
    
    List<PlayerStats> findByMatchId(Long matchId);
    
    List<PlayerStats> findByPlayerName(String playerName);
    
    List<PlayerStats> findByTeam(String team);
    
    @Query("SELECT ps FROM PlayerStats ps WHERE ps.match.id = :matchId AND ps.team = :team")
    List<PlayerStats> findByMatchIdAndTeam(@Param("matchId") Long matchId, @Param("team") String team);
    
    @Query("SELECT ps FROM PlayerStats ps WHERE ps.playerName = :playerName ORDER BY ps.match.matchDate DESC")
    List<PlayerStats> findPlayerHistory(@Param("playerName") String playerName);
    
    @Query("SELECT ps FROM PlayerStats ps WHERE ps.runs > 0 ORDER BY ps.runs DESC")
    List<PlayerStats> findTopScorers();
    
    @Query("SELECT ps FROM PlayerStats ps WHERE ps.wickets > 0 ORDER BY ps.wickets DESC")
    List<PlayerStats> findTopWicketTakers();
    
    @Query("SELECT ps FROM PlayerStats ps WHERE ps.strikeRate > 0 ORDER BY ps.strikeRate DESC")
    List<PlayerStats> findBestStrikeRates();
}
