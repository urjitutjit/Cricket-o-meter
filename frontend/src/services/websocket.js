import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

class WebSocketService {
  constructor() {
    this.client = null;
    this.connected = false;
    this.subscriptions = new Map();
  }

  connect() {
    return new Promise((resolve, reject) => {
      this.client = new Client({
        webSocketFactory: () => new SockJS('http://localhost:8080/api/ws'),
        connectHeaders: {},
        debug: (str) => {
          console.log('STOMP: ' + str);
        },
        reconnectDelay: 5000,
        heartbeatIncoming: 4000,
        heartbeatOutgoing: 4000,
      });

      this.client.onConnect = (frame) => {
        console.log('Connected: ' + frame);
        this.connected = true;
        resolve(frame);
      };

      this.client.onStompError = (frame) => {
        console.error('Broker reported error: ' + frame.headers['message']);
        console.error('Additional details: ' + frame.body);
        reject(frame);
      };

      this.client.onWebSocketError = (error) => {
        console.error('WebSocket error:', error);
        reject(error);
      };

      this.client.activate();
    });
  }

  disconnect() {
    if (this.client && this.connected) {
      this.client.deactivate();
      this.connected = false;
      this.subscriptions.clear();
    }
  }

  subscribeToLiveUpdates(callback) {
    if (!this.connected) {
      console.error('WebSocket not connected');
      return null;
    }

    const subscription = this.client.subscribe('/topic/live-updates', (message) => {
      const data = JSON.parse(message.body);
      callback(data);
    });

    this.subscriptions.set('live-updates', subscription);
    return subscription;
  }

  subscribeToMatch(matchId, callback) {
    if (!this.connected) {
      console.error('WebSocket not connected');
      return null;
    }

    const topic = `/topic/match/${matchId}`;
    const subscription = this.client.subscribe(topic, (message) => {
      const data = JSON.parse(message.body);
      callback(data);
    });

    this.subscriptions.set(`match-${matchId}`, subscription);
    return subscription;
  }

  subscribeToCommentary(matchId, callback) {
    if (!this.connected) {
      console.error('WebSocket not connected');
      return null;
    }

    const topic = `/topic/commentary/${matchId}`;
    const subscription = this.client.subscribe(topic, (message) => {
      const data = JSON.parse(message.body);
      callback(data);
    });

    this.subscriptions.set(`commentary-${matchId}`, subscription);
    return subscription;
  }

  unsubscribe(subscriptionKey) {
    const subscription = this.subscriptions.get(subscriptionKey);
    if (subscription) {
      subscription.unsubscribe();
      this.subscriptions.delete(subscriptionKey);
    }
  }

  sendLiveUpdate(matchData) {
    if (!this.connected) {
      console.error('WebSocket not connected');
      return;
    }

    this.client.publish({
      destination: '/app/live-score',
      body: JSON.stringify(matchData),
    });
  }
}

const webSocketService = new WebSocketService();
export default webSocketService;
