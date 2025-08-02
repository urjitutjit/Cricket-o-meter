package com.cricketometer.controller;

import com.cricketometer.model.PlayerStats;
import com.cricketometer.service.PlayerStatsService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/player-stats")
@CrossOrigin(origins = "http://localhost:3000")
public class PlayerStatsController {
    
    @Autowired
    private PlayerStatsService playerStatsService;
    
    @GetMapping
    public ResponseEntity<List<PlayerStats>> getAllPlayerStats() {
        List<PlayerStats> stats = playerStatsService.getAllPlayerStats();
        return ResponseEntity.ok(stats);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<PlayerStats> getPlayerStatsById(@PathVariable Long id) {
        Optional<PlayerStats> stats = playerStatsService.getPlayerStatsById(id);
        return stats.map(ResponseEntity::ok)
                   .orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping
    public ResponseEntity<PlayerStats> createPlayerStats(@Valid @RequestBody PlayerStats playerStats) {
        PlayerStats createdStats = playerStatsService.createPlayerStats(playerStats);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdStats);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<PlayerStats> updatePlayerStats(@PathVariable Long id, @Valid @RequestBody PlayerStats statsDetails) {
        PlayerStats updatedStats = playerStatsService.updatePlayerStats(id, statsDetails);
        return updatedStats != null ? ResponseEntity.ok(updatedStats) : ResponseEntity.notFound().build();
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePlayerStats(@PathVariable Long id) {
        boolean deleted = playerStatsService.deletePlayerStats(id);
        return deleted ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }
    
    @GetMapping("/match/{matchId}")
    public ResponseEntity<List<PlayerStats>> getPlayerStatsByMatch(@PathVariable Long matchId) {
        List<PlayerStats> stats = playerStatsService.getPlayerStatsByMatch(matchId);
        return ResponseEntity.ok(stats);
    }
    
    @GetMapping("/player/{playerName}")
    public ResponseEntity<List<PlayerStats>> getPlayerStatsByName(@PathVariable String playerName) {
        List<PlayerStats> stats = playerStatsService.getPlayerStatsByName(playerName);
        return ResponseEntity.ok(stats);
    }
    
    @GetMapping("/team/{team}")
    public ResponseEntity<List<PlayerStats>> getPlayerStatsByTeam(@PathVariable String team) {
        List<PlayerStats> stats = playerStatsService.getPlayerStatsByTeam(team);
        return ResponseEntity.ok(stats);
    }
    
    @GetMapping("/player/{playerName}/history")
    public ResponseEntity<List<PlayerStats>> getPlayerHistory(@PathVariable String playerName) {
        List<PlayerStats> history = playerStatsService.getPlayerHistory(playerName);
        return ResponseEntity.ok(history);
    }
    
    @GetMapping("/top-scorers")
    public ResponseEntity<List<PlayerStats>> getTopScorers() {
        List<PlayerStats> topScorers = playerStatsService.getTopScorers();
        return ResponseEntity.ok(topScorers);
    }
    
    @GetMapping("/top-wicket-takers")
    public ResponseEntity<List<PlayerStats>> getTopWicketTakers() {
        List<PlayerStats> topWicketTakers = playerStatsService.getTopWicketTakers();
        return ResponseEntity.ok(topWicketTakers);
    }
    
    @GetMapping("/best-strike-rates")
    public ResponseEntity<List<PlayerStats>> getBestStrikeRates() {
        List<PlayerStats> bestStrikeRates = playerStatsService.getBestStrikeRates();
        return ResponseEntity.ok(bestStrikeRates);
    }
    
    @GetMapping("/match/{matchId}/team/{team}")
    public ResponseEntity<List<PlayerStats>> getTeamStats(@PathVariable Long matchId, @PathVariable String team) {
        List<PlayerStats> teamStats = playerStatsService.getTeamStats(matchId, team);
        return ResponseEntity.ok(teamStats);
    }
}
