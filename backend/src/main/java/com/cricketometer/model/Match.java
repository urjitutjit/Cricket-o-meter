package com.cricketometer.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "matches")
public class Match {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @NotBlank(message = "Match title is required")
    @Column(nullable = false)
    private String title;
    
    @NotBlank(message = "Team 1 is required")
    @Column(nullable = false)
    private String team1;
    
    @NotBlank(message = "Team 2 is required")
    @Column(nullable = false)
    private String team2;
    
    @NotNull(message = "Match date is required")
    @Column(nullable = false)
    private LocalDateTime matchDate;
    
    @Enumerated(EnumType.STRING)
    private MatchStatus status;
    
    private String venue;
    private String matchType; // T20, ODI, Test
    private Integer team1Score;
    private Integer team1Wickets;
    private Double team1Overs;
    private Integer team2Score;
    private Integer team2Wickets;
    private Double team2Overs;
    private String currentBatsman1;
    private String currentBatsman2;
    private String currentBowler;
    private String winnerTeam;
    private String commentary;
    
    @OneToMany(mappedBy = "match", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<PlayerStats> playerStats;
    
    // Constructors
    public Match() {}
    
    public Match(String title, String team1, String team2, LocalDateTime matchDate, String venue, String matchType) {
        this.title = title;
        this.team1 = team1;
        this.team2 = team2;
        this.matchDate = matchDate;
        this.venue = venue;
        this.matchType = matchType;
        this.status = MatchStatus.UPCOMING;
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    
    public String getTeam1() { return team1; }
    public void setTeam1(String team1) { this.team1 = team1; }
    
    public String getTeam2() { return team2; }
    public void setTeam2(String team2) { this.team2 = team2; }
    
    public LocalDateTime getMatchDate() { return matchDate; }
    public void setMatchDate(LocalDateTime matchDate) { this.matchDate = matchDate; }
    
    public MatchStatus getStatus() { return status; }
    public void setStatus(MatchStatus status) { this.status = status; }
    
    public String getVenue() { return venue; }
    public void setVenue(String venue) { this.venue = venue; }
    
    public String getMatchType() { return matchType; }
    public void setMatchType(String matchType) { this.matchType = matchType; }
    
    public Integer getTeam1Score() { return team1Score; }
    public void setTeam1Score(Integer team1Score) { this.team1Score = team1Score; }
    
    public Integer getTeam1Wickets() { return team1Wickets; }
    public void setTeam1Wickets(Integer team1Wickets) { this.team1Wickets = team1Wickets; }
    
    public Double getTeam1Overs() { return team1Overs; }
    public void setTeam1Overs(Double team1Overs) { this.team1Overs = team1Overs; }
    
    public Integer getTeam2Score() { return team2Score; }
    public void setTeam2Score(Integer team2Score) { this.team2Score = team2Score; }
    
    public Integer getTeam2Wickets() { return team2Wickets; }
    public void setTeam2Wickets(Integer team2Wickets) { this.team2Wickets = team2Wickets; }
    
    public Double getTeam2Overs() { return team2Overs; }
    public void setTeam2Overs(Double team2Overs) { this.team2Overs = team2Overs; }
    
    public String getCurrentBatsman1() { return currentBatsman1; }
    public void setCurrentBatsman1(String currentBatsman1) { this.currentBatsman1 = currentBatsman1; }
    
    public String getCurrentBatsman2() { return currentBatsman2; }
    public void setCurrentBatsman2(String currentBatsman2) { this.currentBatsman2 = currentBatsman2; }
    
    public String getCurrentBowler() { return currentBowler; }
    public void setCurrentBowler(String currentBowler) { this.currentBowler = currentBowler; }
    
    public String getWinnerTeam() { return winnerTeam; }
    public void setWinnerTeam(String winnerTeam) { this.winnerTeam = winnerTeam; }
    
    public String getCommentary() { return commentary; }
    public void setCommentary(String commentary) { this.commentary = commentary; }
    
    public List<PlayerStats> getPlayerStats() { return playerStats; }
    public void setPlayerStats(List<PlayerStats> playerStats) { this.playerStats = playerStats; }
    
    public enum MatchStatus {
        UPCOMING, LIVE, COMPLETED, CANCELLED
    }
}
