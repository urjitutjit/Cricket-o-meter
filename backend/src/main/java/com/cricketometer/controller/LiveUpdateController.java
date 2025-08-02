package com.cricketometer.controller;

import com.cricketometer.model.Match;
import com.cricketometer.service.MatchService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@Controller
public class LiveUpdateController {
    
    @Autowired
    private SimpMessagingTemplate messagingTemplate;
    
    @Autowired
    private MatchService matchService;
    
    @MessageMapping("/live-score")
    @SendTo("/topic/live-updates")
    public Match sendLiveUpdate(Match match) {
        return match;
    }
    
    public void broadcastMatchUpdate(Long matchId) {
        matchService.getMatchById(matchId).ifPresent(match -> {
            messagingTemplate.convertAndSend("/topic/match/" + matchId, match);
            messagingTemplate.convertAndSend("/topic/live-updates", match);
        });
    }
    
    public void broadcastCommentary(Long matchId, String commentary) {
        Map<String, Object> update = Map.of(
            "matchId", matchId,
            "commentary", commentary,
            "timestamp", System.currentTimeMillis()
        );
        messagingTemplate.convertAndSend("/topic/commentary/" + matchId, update);
    }
}
