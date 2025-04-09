// JavaScript code for meteor shower game functionality
document.addEventListener('DOMContentLoaded', async () => {
  // Initialize the WebSim connection
  const room = new WebsimSocket();
  await room.initialize();
  
  // Set initial presence with player position and score
  room.updatePresence({
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
    score: 0,
    color: getRandomColor(),
    name: room.peers[room.clientId].username || 'Stargazer'
  });
  
  // Make room globally accessible for tab switching
  window.room = room;
  
  // Initialize the room state if it doesn't exist
  if (!room.roomState.meteorShower) {
    room.updateRoomState({
      meteorShower: {
        totalScore: 0,
        activeShower: 'lyrids',
        meteors: {}
      }
    });
  }
  
  // Setup event listeners and game logic
  setupMeteorShowerGame(room);
  
  // Update player count
  updatePlayerCount(room);
  
  // Setup shower tab switching
  setupShowerTabs();
  
  // Populate shower details dynamically
  const showerDetails = {
    lyrids: {
      peak: 'April 22-23, 2025',
      rate: '10-20 meteors per hour',
      source: 'Comet Thatcher',
      bestViewing: 'Northern Hemisphere, away from city lights',
      description: 'The Lyrids are one of the oldest known meteor showers, with records dating back 2,700 years. Look towards the constellation Lyra for best viewing.'
    },
    'eta-aquarids': {
      peak: 'May 5-6, 2025',
      rate: '20-30 meteors per hour',
      source: 'Halley\'s Comet',
      bestViewing: 'Southern Hemisphere and equatorial north, predawn hours',
      description: 'The Eta Aquarids are fast meteors with long trains, produced by dust grains left behind by the famous Halley\'s Comet.'
    }
  };
  
  Object.keys(showerDetails).forEach(shower => {
    const showerInfo = showerDetails[shower];
    const showerElement = document.getElementById(`${shower}-info`);
    
    showerElement.innerHTML = `
      <h2>${shower.charAt(0).toUpperCase() + shower.slice(1)} Meteor Shower</h2>
      <p><strong>Peak:</strong> ${showerInfo.peak}</p>
      <p><strong>Rate:</strong> ${showerInfo.rate}</p>
      <p><strong>Source:</strong> ${showerInfo.source}</p>
      <p><strong>Best Viewing:</strong> ${showerInfo.bestViewing}</p>
      <p>${showerInfo.description}</p>
    `;
  });
});

function setupMeteorShowerGame(room) {
  const nightSky = document.getElementById('night-sky');
  const meteorsContainer = document.getElementById('meteors-container');
  const playersContainer = document.getElementById('players-container');
  const userScoreElement = document.getElementById('user-score');
  const totalScoreElement = document.getElementById('total-score');
  
  // Track mouse movement and update presence
  nightSky.addEventListener('mousemove', (e) => {
    const rect = nightSky.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    room.updatePresence({
      x: x,
      y: y
    });
  });
  
  // For mobile support
  nightSky.addEventListener('touchmove', (e) => {
    e.preventDefault();
    if (e.touches.length > 0) {
      const rect = nightSky.getBoundingClientRect();
      const x = e.touches[0].clientX - rect.left;
      const y = e.touches[0].clientY - rect.top;
      
      room.updatePresence({
        x: x,
        y: y
      });
    }
  });
  
  // Subscribe to presence updates (player movements)
  room.subscribePresence((presence) => {
    renderPlayers(room, playersContainer);
    updatePlayerCount(room);
  });
  
  // Subscribe to room state updates (meteors)
  room.subscribeRoomState((roomState) => {
    if (roomState.meteorShower) {
      renderMeteors(roomState.meteorShower.meteors, meteorsContainer, room);
      totalScoreElement.textContent = roomState.meteorShower.totalScore || 0;
      
      // Update the active shower tab if changed
      if (roomState.meteorShower.activeShower) {
        updateActiveShower(roomState.meteorShower.activeShower);
      }
    }
  });
  
  // Check for meteor catches
  setInterval(() => {
    checkMeteorCatches(room);
  }, 100);
  
  // Spawn new meteors periodically
  setInterval(() => {
    spawnMeteor(room);
  }, 2000);
}

function renderPlayers(room, container) {
  container.innerHTML = '';
  
  Object.keys(room.presence).forEach(clientId => {
    const playerData = room.presence[clientId];
    const peerInfo = room.peers[clientId] || {};
    
    if (playerData && playerData.x !== undefined && playerData.y !== undefined) {
      const playerElement = document.createElement('div');
      playerElement.className = 'player';
      playerElement.style.left = `${playerData.x}px`;
      playerElement.style.top = `${playerData.y}px`;
      playerElement.style.backgroundColor = playerData.color || '#ffffff';
      
      const nameTag = document.createElement('div');
      nameTag.className = 'player-name';
      nameTag.textContent = playerData.name || peerInfo.username || 'Stargazer';
      
      playerElement.appendChild(nameTag);
      container.appendChild(playerElement);
      
      // Update score display for current user
      if (clientId === room.clientId) {
        document.getElementById('user-score').textContent = playerData.score || 0;
      }
    }
  });
  
  // Update leaderboard after rendering players
  updateLeaderboard(room);
}

function renderMeteors(meteors, container, room) {
  // Clear old meteors that aren't in the state
  Array.from(container.children).forEach(child => {
    if (!meteors[child.id]) {
      container.removeChild(child);
    }
  });
  
  // Add or update meteors
  Object.keys(meteors).forEach(id => {
    const meteorData = meteors[id];
    let meteorElement = document.getElementById(id);
    
    if (!meteorElement && !meteorData.caught) {
      meteorElement = document.createElement('div');
      meteorElement.id = id;
      meteorElement.className = 'meteor';
      meteorElement.style.left = `${meteorData.x}px`;
      meteorElement.style.top = `${meteorData.y}px`;
      meteorElement.style.animationDuration = `${meteorData.speed}s`;
      
      // Set meteor appearance based on shower type
      if (meteorData.shower === 'eta-aquarids') {
        meteorElement.classList.add('eta-aquarid');
      } else {
        meteorElement.classList.add('lyrid');
      }
      
      container.appendChild(meteorElement);
    } else if (meteorElement && meteorData.caught) {
      // Remove caught meteors
      if (meteorElement.parentNode) {
        meteorElement.classList.add('caught');
        setTimeout(() => {
          if (meteorElement.parentNode) {
            meteorElement.parentNode.removeChild(meteorElement);
          }
        }, 500);
      }
    }
  });
}

function spawnMeteor(room) {
  const nightSky = document.getElementById('night-sky');
  const rect = nightSky.getBoundingClientRect();
  
  // Create a random meteor
  const id = 'meteor-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
  const activeShower = room.roomState.meteorShower?.activeShower || 'lyrids';
  
  const meteorData = {
    id: id,
    x: Math.random() * rect.width,
    y: -20, // Start above the visible area
    speed: Math.random() * 3 + 2, // Random speed between 2-5 seconds
    shower: activeShower,
    caught: false,
    createdAt: Date.now()
  };
  
  // Add meteor to room state
  const meteors = {...(room.roomState.meteorShower?.meteors || {})};
  meteors[id] = meteorData;
  
  room.updateRoomState({
    meteorShower: {
      ...room.roomState.meteorShower,
      meteors: meteors
    }
  });
  
  // Clean up meteor after animation ends
  setTimeout(() => {
    const updatedMeteors = {...(room.roomState.meteorShower?.meteors || {})};
    if (updatedMeteors[id] && !updatedMeteors[id].caught) {
      delete updatedMeteors[id];
      
      room.updateRoomState({
        meteorShower: {
          ...room.roomState.meteorShower,
          meteors: updatedMeteors
        }
      });
    }
  }, meteorData.speed * 1000 + 1000); // Cleanup after animation plus a buffer
}

function checkMeteorCatches(room) {
  if (!room.roomState.meteorShower || !room.roomState.meteorShower.meteors) return;
  
  const playerData = room.presence[room.clientId];
  if (!playerData || playerData.x === undefined || playerData.y === undefined) return;
  
  const meteors = {...room.roomState.meteorShower.meteors};
  let caught = false;
  
  Object.keys(meteors).forEach(id => {
    const meteor = meteors[id];
    if (meteor.caught) return; // Skip already caught meteors
    
    const meteorElement = document.getElementById(id);
    if (!meteorElement) return;
    
    const meteorRect = meteorElement.getBoundingClientRect();
    const nightSkyRect = document.getElementById('night-sky').getBoundingClientRect();
    
    // Adjust coordinates relative to the night sky container
    const meteorX = meteorRect.left - nightSkyRect.left + meteorRect.width/2;
    const meteorY = meteorRect.top - nightSkyRect.top + meteorRect.height/2;
    
    // Check if player caught this meteor (proximity check)
    const distance = Math.sqrt(
      Math.pow(playerData.x - meteorX, 2) + 
      Math.pow(playerData.y - meteorY, 2)
    );
    
    if (distance < 40) { // Catch radius
      caught = true;
      meteor.caught = true;
      meteor.caughtBy = room.clientId;
      
      // Update meteor in room state
      room.updateRoomState({
        meteorShower: {
          ...room.roomState.meteorShower,
          meteors: meteors,
          totalScore: (room.roomState.meteorShower.totalScore || 0) + 1
        }
      });
      
      // Update player score
      room.updatePresence({
        score: (playerData.score || 0) + 1
      });
      
      // Play catch sound effect
      playMeteorCatchSound();
      
      // Broadcast meteor catch event
      room.send({
        type: "meteorCaught",
        meteorId: id,
        clientId: room.clientId,
        username: playerData.name,
        shower: meteor.shower
      });
    }
  });
}

function playMeteorCatchSound() {
  // Create a simple sound effect for catching a meteor
  const context = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = context.createOscillator();
  const gainNode = context.createGain();
  
  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(440, context.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(880, context.currentTime + 0.2);
  
  gainNode.gain.setValueAtTime(0.3, context.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 0.3);
  
  oscillator.connect(gainNode);
  gainNode.connect(context.destination);
  
  oscillator.start();
  oscillator.stop(context.currentTime + 0.3);
}

function setupShowerTabs() {
  const tabs = document.querySelectorAll('.shower-tab');
  
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const shower = tab.getAttribute('data-shower');
      
      // Hide all shower details
      document.querySelectorAll('.shower-details').forEach(el => {
        el.classList.add('hidden');
      });
      
      // Show selected shower details
      document.getElementById(`${shower}-info`).classList.remove('hidden');
      
      // Update active tab
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      // Update active shower in room state
      const room = window.room;
      if (room && room.roomState.meteorShower) {
        room.updateRoomState({
          meteorShower: {
            ...room.roomState.meteorShower,
            activeShower: shower
          }
        });
      }
    });
  });
}

function updateActiveShower(shower) {
  // Update the UI to match the active shower in state
  const tabs = document.querySelectorAll('.shower-tab');
  tabs.forEach(tab => {
    if (tab.getAttribute('data-shower') === shower) {
      tab.click();
    }
  });
}

function updatePlayerCount(room) {
  const count = Object.keys(room.presence).length;
  document.getElementById('player-count').textContent = count;
}

function updateLeaderboard(room) {
  const leaderboardList = document.getElementById('leaderboard-list');
  leaderboardList.innerHTML = '';
  
  // Get all players with scores
  const players = Object.keys(room.presence)
    .map(clientId => {
      const playerData = room.presence[clientId];
      const peerInfo = room.peers[clientId] || {};
      return {
        id: clientId,
        name: playerData.name || peerInfo.username || 'Stargazer',
        score: playerData.score || 0,
        color: playerData.color || '#ffffff'
      };
    })
    .filter(player => player.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3); // Top 3 players
  
  if (players.length === 0) {
    const noPlayers = document.createElement('div');
    noPlayers.className = 'no-players';
    noPlayers.textContent = 'Be the first to catch meteors!';
    leaderboardList.appendChild(noPlayers);
    return;
  }
  
  players.forEach((player, index) => {
    const playerItem = document.createElement('div');
    playerItem.className = 'leaderboard-item';
    if (player.id === room.clientId) {
      playerItem.classList.add('current-player');
    }
    
    const medal = document.createElement('div');
    medal.className = `medal medal-${index + 1}`;
    medal.textContent = index + 1;
    
    const colorDot = document.createElement('div');
    colorDot.className = 'color-dot';
    colorDot.style.backgroundColor = player.color;
    
    const playerName = document.createElement('div');
    playerName.className = 'leaderboard-name';
    playerName.textContent = player.name;
    
    const playerScore = document.createElement('div');
    playerScore.className = 'leaderboard-score';
    playerScore.textContent = player.score;
    
    playerItem.appendChild(medal);
    playerItem.appendChild(colorDot);
    playerItem.appendChild(playerName);
    playerItem.appendChild(playerScore);
    
    leaderboardList.appendChild(playerItem);
  });
}

function getRandomColor() {
  const colors = [
    '#FF6B6B', '#4ECDC4', '#FFD166', '#06D6A0', '#118AB2',
    '#EF476F', '#FFC43D', '#1B9AAA', '#6A4C93', '#F15BB5'
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}