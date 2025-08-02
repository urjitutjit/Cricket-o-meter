package com.cricketometer.controller;

import com.cricketometer.model.Match;
import com.cricketometer.service.MatchService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/matches")
@CrossOrigin(origins = "http://localhost:3000")
public class MatchController {
    
    @Autowired
    private MatchService matchService;
    
    @GetMapping
    public ResponseEntity<List<Match>> getAllMatches() {
        List<Match> matches = matchService.getAllMatches();
        return ResponseEntity.ok(matches);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Match> getMatchById(@PathVariable Long id) {
        Optional<Match> match = matchService.getMatchById(id);
        return match.map(ResponseEntity::ok)
                   .orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping
    public ResponseEntity<Match> createMatch(@Valid @RequestBody Match match) {
        Match createdMatch = matchService.createMatch(match);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdMatch);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Match> updateMatch(@PathVariable Long id, @Valid @RequestBody Match matchDetails) {
        Match updatedMatch = matchService.updateMatch(id, matchDetails);
        return updatedMatch != null ? ResponseEntity.ok(updatedMatch) : ResponseEntity.notFound().build();
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMatch(@PathVariable Long id) {
        boolean deleted = matchService.deleteMatch(id);
        return deleted ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }
    
    @GetMapping("/live")
    public ResponseEntity<List<Match>> getLiveMatches() {
        List<Match> liveMatches = matchService.getLiveMatches();
        return ResponseEntity.ok(liveMatches);
    }
    
    @GetMapping("/upcoming")
    public ResponseEntity<List<Match>> getUpcomingMatches() {
        List<Match> upcomingMatches = matchService.getUpcomingMatches();
        return ResponseEntity.ok(upcomingMatches);
    }
    
    @GetMapping("/recent")
    public ResponseEntity<List<Match>> getRecentMatches() {
        List<Match> recentMatches = matchService.getRecentMatches();
        return ResponseEntity.ok(recentMatches);
    }
    
    @GetMapping("/team/{team}")
    public ResponseEntity<List<Match>> getMatchesByTeam(@PathVariable String team) {
        List<Match> matches = matchService.getMatchesByTeam(team);
        return ResponseEntity.ok(matches);
    }
    
    @GetMapping("/search")
    public ResponseEntity<List<Match>> searchMatches(@RequestParam String keyword) {
        List<Match> matches = matchService.searchMatches(keyword);
        return ResponseEntity.ok(matches);
    }
    
    @PutMapping("/{id}/live-score")
    public ResponseEntity<Match> updateLiveScore(
            @PathVariable Long id,
            @RequestParam(required = false) Integer team1Score,
            @RequestParam(required = false) Integer team1Wickets,
            @RequestParam(required = false) Double team1Overs,
            @RequestParam(required = false) Integer team2Score,
            @RequestParam(required = false) Integer team2Wickets,
            @RequestParam(required = false) Double team2Overs,
            @RequestParam(required = false) String commentary) {
        
        Match updatedMatch = matchService.updateLiveScore(id, team1Score, team1Wickets, team1Overs,
                                                         team2Score, team2Wickets, team2Overs, commentary);
        return updatedMatch != null ? ResponseEntity.ok(updatedMatch) : ResponseEntity.notFound().build();
    }
}
