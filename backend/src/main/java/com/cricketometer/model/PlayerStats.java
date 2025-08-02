package com.cricketometer.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;

@Entity
@Table(name = "player_stats")
public class PlayerStats {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @NotBlank(message = "Player name is required")
    @Column(nullable = false)
    private String playerName;
    
    @Column(nullable = false)
    private String team;
    
    private Integer runs = 0;
    private Integer ballsFaced = 0;
    private Integer fours = 0;
    private Integer sixes = 0;
    private Double strikeRate = 0.0;
    
    // Bowling stats
    private Integer wickets = 0;
    private Double oversBowled = 0.0;
    private Integer runsConceded = 0;
    private Double economyRate = 0.0;
    
    // Fielding stats
    private Integer catches = 0;
    private Integer runOuts = 0;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "match_id")
    private Match match;
    
    // Constructors
    public PlayerStats() {}
    
    public PlayerStats(String playerName, String team, Match match) {
        this.playerName = playerName;
        this.team = team;
        this.match = match;
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getPlayerName() { return playerName; }
    public void setPlayerName(String playerName) { this.playerName = playerName; }
    
    public String getTeam() { return team; }
    public void setTeam(String team) { this.team = team; }
    
    public Integer getRuns() { return runs; }
    public void setRuns(Integer runs) { 
        this.runs = runs;
        calculateStrikeRate();
    }
    
    public Integer getBallsFaced() { return ballsFaced; }
    public void setBallsFaced(Integer ballsFaced) { 
        this.ballsFaced = ballsFaced;
        calculateStrikeRate();
    }
    
    public Integer getFours() { return fours; }
    public void setFours(Integer fours) { this.fours = fours; }
    
    public Integer getSixes() { return sixes; }
    public void setSixes(Integer sixes) { this.sixes = sixes; }
    
    public Double getStrikeRate() { return strikeRate; }
    public void setStrikeRate(Double strikeRate) { this.strikeRate = strikeRate; }
    
    public Integer getWickets() { return wickets; }
    public void setWickets(Integer wickets) { this.wickets = wickets; }
    
    public Double getOversBowled() { return oversBowled; }
    public void setOversBowled(Double oversBowled) { 
        this.oversBowled = oversBowled;
        calculateEconomyRate();
    }
    
    public Integer getRunsConceded() { return runsConceded; }
    public void setRunsConceded(Integer runsConceded) { 
        this.runsConceded = runsConceded;
        calculateEconomyRate();
    }
    
    public Double getEconomyRate() { return economyRate; }
    public void setEconomyRate(Double economyRate) { this.economyRate = economyRate; }
    
    public Integer getCatches() { return catches; }
    public void setCatches(Integer catches) { this.catches = catches; }
    
    public Integer getRunOuts() { return runOuts; }
    public void setRunOuts(Integer runOuts) { this.runOuts = runOuts; }
    
    public Match getMatch() { return match; }
    public void setMatch(Match match) { this.match = match; }
    
    // Helper methods
    private void calculateStrikeRate() {
        if (ballsFaced != null && ballsFaced > 0 && runs != null) {
            this.strikeRate = (runs.doubleValue() / ballsFaced.doubleValue()) * 100;
        }
    }
    
    private void calculateEconomyRate() {
        if (oversBowled != null && oversBowled > 0 && runsConceded != null) {
            this.economyRate = runsConceded.doubleValue() / oversBowled;
        }
    }
}
