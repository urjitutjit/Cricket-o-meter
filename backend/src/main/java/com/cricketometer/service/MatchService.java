package com.cricketometer.service;

import com.cricketometer.model.Match;
import com.cricketometer.repository.MatchRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class MatchService {
    
    @Autowired
    private MatchRepository matchRepository;
    
    public List<Match> getAllMatches() {
        return matchRepository.findAll();
    }
    
    public Optional<Match> getMatchById(Long id) {
        return matchRepository.findById(id);
    }
    
    public Match createMatch(Match match) {
        return matchRepository.save(match);
    }
    
    public Match updateMatch(Long id, Match matchDetails) {
        Optional<Match> optionalMatch = matchRepository.findById(id);
        if (optionalMatch.isPresent()) {
            Match match = optionalMatch.get();
            match.setTitle(matchDetails.getTitle());
            match.setTeam1(matchDetails.getTeam1());
            match.setTeam2(matchDetails.getTeam2());
            match.setMatchDate(matchDetails.getMatchDate());
            match.setVenue(matchDetails.getVenue());
            match.setMatchType(matchDetails.getMatchType());
            match.setStatus(matchDetails.getStatus());
            match.setTeam1Score(matchDetails.getTeam1Score());
            match.setTeam1Wickets(matchDetails.getTeam1Wickets());
            match.setTeam1Overs(matchDetails.getTeam1Overs());
            match.setTeam2Score(matchDetails.getTeam2Score());
            match.setTeam2Wickets(matchDetails.getTeam2Wickets());
            match.setTeam2Overs(matchDetails.getTeam2Overs());
            match.setCurrentBatsman1(matchDetails.getCurrentBatsman1());
            match.setCurrentBatsman2(matchDetails.getCurrentBatsman2());
            match.setCurrentBowler(matchDetails.getCurrentBowler());
            match.setWinnerTeam(matchDetails.getWinnerTeam());
            match.setCommentary(matchDetails.getCommentary());
            return matchRepository.save(match);
        }
        return null;
    }
    
    public boolean deleteMatch(Long id) {
        if (matchRepository.existsById(id)) {
            matchRepository.deleteById(id);
            return true;
        }
        return false;
    }
    
    public List<Match> getLiveMatches() {
        return matchRepository.findLiveMatches();
    }
    
    public List<Match> getUpcomingMatches() {
        return matchRepository.findUpcomingMatches(LocalDateTime.now());
    }
    
    public List<Match> getRecentMatches() {
        return matchRepository.findRecentMatches();
    }
    
    public List<Match> getMatchesByTeam(String team) {
        return matchRepository.findMatchesByTeam(team);
    }
    
    public List<Match> searchMatches(String keyword) {
        return matchRepository.searchMatches(keyword);
    }
    
    public List<Match> getMatchesByDateRange(LocalDateTime startDate, LocalDateTime endDate) {
        return matchRepository.findMatchesByDateRange(startDate, endDate);
    }
    
    public Match updateLiveScore(Long matchId, Integer team1Score, Integer team1Wickets, Double team1Overs,
                                Integer team2Score, Integer team2Wickets, Double team2Overs, String commentary) {
        Optional<Match> optionalMatch = matchRepository.findById(matchId);
        if (optionalMatch.isPresent()) {
            Match match = optionalMatch.get();
            match.setTeam1Score(team1Score);
            match.setTeam1Wickets(team1Wickets);
            match.setTeam1Overs(team1Overs);
            match.setTeam2Score(team2Score);
            match.setTeam2Wickets(team2Wickets);
            match.setTeam2Overs(team2Overs);
            match.setCommentary(commentary);
            match.setStatus(Match.MatchStatus.LIVE);
            return matchRepository.save(match);
        }
        return null;
    }
}
