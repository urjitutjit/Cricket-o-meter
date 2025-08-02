package com.cricketometer.repository;

import com.cricketometer.model.Match;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface MatchRepository extends JpaRepository<Match, Long> {
    
    List<Match> findByStatus(Match.MatchStatus status);
    
    @Query("SELECT m FROM Match m WHERE m.matchDate BETWEEN :startDate AND :endDate ORDER BY m.matchDate ASC")
    List<Match> findMatchesByDateRange(@Param("startDate") LocalDateTime startDate, 
                                      @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT m FROM Match m WHERE m.team1 = :team OR m.team2 = :team ORDER BY m.matchDate DESC")
    List<Match> findMatchesByTeam(@Param("team") String team);
    
    @Query("SELECT m FROM Match m WHERE m.status = 'LIVE' ORDER BY m.matchDate ASC")
    List<Match> findLiveMatches();
    
    @Query("SELECT m FROM Match m WHERE m.matchDate > :currentDate ORDER BY m.matchDate ASC")
    List<Match> findUpcomingMatches(@Param("currentDate") LocalDateTime currentDate);
    
    @Query("SELECT m FROM Match m WHERE m.status = 'COMPLETED' ORDER BY m.matchDate DESC")
    List<Match> findRecentMatches();
    
    @Query("SELECT m FROM Match m WHERE LOWER(m.title) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
           "OR LOWER(m.team1) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
           "OR LOWER(m.team2) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Match> searchMatches(@Param("keyword") String keyword);
}
