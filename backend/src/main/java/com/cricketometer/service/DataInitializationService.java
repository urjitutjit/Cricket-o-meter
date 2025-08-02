package com.cricketometer.service;

import com.cricketometer.model.Match;
import com.cricketometer.model.PlayerStats;
import com.cricketometer.repository.MatchRepository;
import com.cricketometer.repository.PlayerStatsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;

@Service
public class DataInitializationService implements CommandLineRunner {
    
    @Autowired
    private MatchRepository matchRepository;
    
    @Autowired
    private PlayerStatsRepository playerStatsRepository;
    
    @Override
    public void run(String... args) throws Exception {
        if (matchRepository.count() == 0) {
            initializeSampleData();
        }
    }
    
    private void initializeSampleData() {
        // Create sample matches
        Match match1 = new Match(
            "India vs Australia - T20 World Cup Final",
            "India",
            "Australia",
            LocalDateTime.now().plusHours(2),
            "Melbourne Cricket Ground",
            "T20"
        );
        match1.setStatus(Match.MatchStatus.LIVE);
        match1.setTeam1Score(165);
        match1.setTeam1Wickets(4);
        match1.setTeam1Overs(18.3);
        match1.setTeam2Score(89);
        match1.setTeam2Wickets(2);
        match1.setTeam2Overs(12.0);
        match1.setCurrentBatsman1("Steve Smith");
        match1.setCurrentBatsman2("Glenn Maxwell");
        match1.setCurrentBowler("Jasprit Bumrah");
        match1.setCommentary("Bumrah bowls a yorker, Smith manages to dig it out for a single. Australia needs 77 runs from 39 balls.");
        
        Match match2 = new Match(
            "England vs Pakistan - ODI Series",
            "England",
            "Pakistan",
            LocalDateTime.now().plusDays(1),
            "Lord's Cricket Ground",
            "ODI"
        );
        match2.setStatus(Match.MatchStatus.UPCOMING);
        
        Match match3 = new Match(
            "South Africa vs New Zealand - Test Match",
            "South Africa",
            "New Zealand",
            LocalDateTime.now().minusDays(2),
            "Newlands Cricket Ground",
            "Test"
        );
        match3.setStatus(Match.MatchStatus.COMPLETED);
        match3.setTeam1Score(287);
        match3.setTeam1Wickets(10);
        match3.setTeam1Overs(89.4);
        match3.setTeam2Score(245);
        match3.setTeam2Wickets(10);
        match3.setTeam2Overs(78.2);
        match3.setWinnerTeam("South Africa");
        
        List<Match> matches = Arrays.asList(match1, match2, match3);
        matchRepository.saveAll(matches);
        
        // Create sample player stats for the live match
        PlayerStats viratStats = new PlayerStats("Virat Kohli", "India", match1);
        viratStats.setRuns(45);
        viratStats.setBallsFaced(32);
        viratStats.setFours(4);
        viratStats.setSixes(1);
        
        PlayerStats rohitStats = new PlayerStats("Rohit Sharma", "India", match1);
        rohitStats.setRuns(38);
        rohitStats.setBallsFaced(28);
        rohitStats.setFours(5);
        rohitStats.setSixes(0);
        
        PlayerStats bumrahStats = new PlayerStats("Jasprit Bumrah", "India", match1);
        bumrahStats.setWickets(2);
        bumrahStats.setOversBowled(3.3);
        bumrahStats.setRunsConceded(18);
        
        PlayerStats smithStats = new PlayerStats("Steve Smith", "Australia", match1);
        smithStats.setRuns(34);
        smithStats.setBallsFaced(29);
        smithStats.setFours(3);
        smithStats.setSixes(1);
        
        PlayerStats maxwellStats = new PlayerStats("Glenn Maxwell", "Australia", match1);
        maxwellStats.setRuns(25);
        maxwellStats.setBallsFaced(18);
        maxwellStats.setFours(2);
        maxwellStats.setSixes(1);
        
        List<PlayerStats> playerStatsList = Arrays.asList(
            viratStats, rohitStats, bumrahStats, smithStats, maxwellStats
        );
        playerStatsRepository.saveAll(playerStatsList);
        
        System.out.println("Sample cricket data initialized successfully!");
    }
}
