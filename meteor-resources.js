// Resources data for meteor shower information
const meteorResources = [
  {
    "title": "April Will Have 2 Meteor Showers Happening Simultaneously - How to Watch the Rare Spectacle",
    "url": "https://people.com/how-to-watch-meteor-showers-in-april-2025-11709427?utm_source=chatgpt.com"
  },
  {
    "title": "Stargazing in April: Pink Moon and Lyrid Meteor Shower Events",
    "url": "https://www.beaumontenterprise.com/news/article/april-stargazing-guide-2025-20252663.php?utm_source=chatgpt.com"
  },
  {
    "title": "Meteor Shower Guide 2025: Next up is the April Lyrids",
    "url": "https://earthsky.org/astronomy-essentials/earthskys-meteor-shower-guide/?utm_source=chatgpt.com"
  },
  {
    "title": "Eta Aquarid Meteor Shower 2025 — Everything You Need to Know",
    "url": "https://www.space.com/36502-eta-aquarid-meteor-shower-guide.html?utm_source=chatgpt.com"
  },
  {
    "title": "Complete Guide to 2025's Meteor Showers",
    "url": "https://www.travelandleisure.com/meteor-shower-guide-for-2025-11688176?utm_source=chatgpt.com"
  },
  {
    "title": "What's Up: April 2025 Skywatching Tips from NASA",
    "url": "https://science.nasa.gov/solar-system/skywatching/whats-up-april-2025-skywatching-tips-from-nasa/?utm_source=chatgpt.com"
  },
  {
    "title": "2025 Lyrid Meteor Shower: All You Need to Know",
    "url": "https://earthsky.org/astronomy-essentials/everything-you-need-to-know-lyrid-meteor-shower/?utm_source=chatgpt.com"
  },
  {
    "title": "Lyrid Meteor Shower 2025: When, Where & How to See It",
    "url": "https://www.space.com/36381-lyrid-meteor-shower-guide.html?utm_source=chatgpt.com"
  },
  {
    "title": "A Pair of Meteor Showers Will Be Active at the Same Time in April",
    "url": "https://local12.com/news/nation-world/pair-meteor-showers-active-same-time-april-lyrids-eta-aquarids-cincinnati-comet-thatcher-visible-peak-halleys-meteors-moon?utm_source=chatgpt.com"
  },
  {
    "title": "April Lyrids Meteor Shower: Peak Times, Visibility, and Observation Guide",
    "url": "https://sky-tonight.com/object/meteor-shower/April%20Lyrids?utm_source=chatgpt.com"
  }
];

// Function to create learn more links section
function populateLearnMoreSection() {
  const learnMoreList = document.getElementById('learn-more-list');
  if (!learnMoreList) return;
  
  // Empty the list first
  learnMoreList.innerHTML = '';
  
  // Add all resource links
  meteorResources.forEach(resource => {
    const listItem = document.createElement('li');
    const link = document.createElement('a');
    link.href = resource.url;
    link.textContent = resource.title;
    link.target = "_blank"; // Open in new tab
    link.rel = "noopener noreferrer"; // Security best practice
    listItem.appendChild(link);
    learnMoreList.appendChild(listItem);
  });
}

// Function to toggle the learn more section visibility
function toggleLearnMoreSection() {
  const learnMoreSection = document.getElementById('learn-more-section');
  if (learnMoreSection) {
    learnMoreSection.classList.toggle('expanded');
    
    const toggleButton = document.getElementById('learn-more-toggle');
    if (toggleButton) {
      if (learnMoreSection.classList.contains('expanded')) {
        toggleButton.textContent = 'Hide Resources';
      } else {
        toggleButton.textContent = 'Show Resources';
      }
    }
  }
}

// Expose the toggle function globally
window.toggleLearnMoreSection = toggleLearnMoreSection;

// Viewing guide data for meteor showers
const meteorViewingGuide = {
  "meteor_showers": [
    {
      "name": "Lyrid Meteor Shower",
      "active_period": {
        "start": "2025-04-17",
        "end": "2025-04-26"
      },
      "peak_night": "2025-04-21",
      "peak_time": "Late night of April 21 into early morning of April 22",
      "best_viewing_time": "Midnight to dawn",
      "expected_rate_per_hour": "10-20",
      "visibility": {
        "hemisphere": "Both hemispheres, best in Northern Hemisphere",
        "moon_phase": "Waning crescent (low interference)",
        "optimal_conditions": "Dark, clear skies away from city lights"
      },
      "origin": "Debris from Comet C/1861 G1 (Thatcher)",
      "radiant": "Constellation Lyra (near bright star Vega)",
      "viewing_tips": [
        "Find a dark spot away from light pollution",
        "Allow 20–30 minutes for eyes to adjust to the dark",
        "Lie flat on your back facing east or straight up",
        "No special equipment needed",
        "Check weather forecast for cloud cover"
      ],
      "notable_features": [
        "One of the oldest known meteor showers",
        "Sometimes produces bright fireballs"
      ]
    },
    {
      "name": "Eta Aquarid Meteor Shower",
      "active_period": {
        "start": "2025-04-20",
        "end": "2025-05-21"
      },
      "peak_night": "2025-05-03",
      "peak_time": "Early morning of May 4",
      "best_viewing_time": "2 AM to dawn (pre-dawn hours)",
      "expected_rate_per_hour": "Up to 50 (Southern Hemisphere), 10-30 (Northern Hemisphere)",
      "visibility": {
        "hemisphere": "Best in Southern Hemisphere, visible in Northern Hemisphere",
        "moon_phase": "Waning crescent (minimal moonlight)",
        "optimal_conditions": "Dark, open sky with clear weather"
      },
      "origin": "Debris from Halley's Comet",
      "radiant": "Constellation Aquarius (near the star Eta Aquarii)",
      "viewing_tips": [
        "Face east or lie flat and look up",
        "Be patient and watch the sky for at least an hour",
        "Use a blanket or reclining chair",
        "Avoid looking at your phone to preserve night vision"
      ],
      "notable_features": [
        "Fast meteors with long-lasting trains",
        "Linked to the famous Halley's Comet"
      ]
    }
  ],
  "general_advice": [
    "Use a star map or astronomy app to locate the radiant points",
    "Bring warm clothing, snacks, and water if staying out long",
    "Avoid bright lights for better visibility",
    "Consider photographing with a long exposure camera"
  ]
};

// Function to populate viewing guides
function populateViewingGuides() {
  updateLyridDetails();
  updateEtaAquaridDetails();
  updateViewingGuideInfo();
}

function updateLyridDetails() {
  const lyridInfo = document.getElementById('lyrids-info');
  if (!lyridInfo) return;
  
  const lyrid = meteorViewingGuide.meteor_showers.find(shower => shower.name === "Lyrid Meteor Shower");
  if (!lyrid) return;
  
  lyridInfo.innerHTML = `
    <h2>${lyrid.name}</h2>
    <p><strong>Active Period:</strong> ${formatDate(lyrid.active_period.start)} to ${formatDate(lyrid.active_period.end)}</p>
    <p><strong>Peak:</strong> ${lyrid.peak_time}</p>
    <p><strong>Rate:</strong> ${lyrid.expected_rate_per_hour} meteors per hour</p>
    <p><strong>Source:</strong> ${lyrid.origin}</p>
    <p><strong>Best Viewing:</strong> ${lyrid.visibility.hemisphere}, ${lyrid.best_viewing_time}</p>
    <p>${lyrid.notable_features.join('. ')}. Look towards the constellation ${lyrid.radiant} for best viewing.</p>
    
    <div class="viewing-tips">
      <h4>Viewing Tips:</h4>
      <ul>
        ${lyrid.viewing_tips.map(tip => `<li>${tip}</li>`).join('')}
      </ul>
    </div>
  `;
}

function updateEtaAquaridDetails() {
  const etaInfo = document.getElementById('eta-aquarids-info');
  if (!etaInfo) return;
  
  const eta = meteorViewingGuide.meteor_showers.find(shower => shower.name === "Eta Aquarid Meteor Shower");
  if (!eta) return;
  
  etaInfo.innerHTML = `
    <h2>${eta.name}</h2>
    <p><strong>Active Period:</strong> ${formatDate(eta.active_period.start)} to ${formatDate(eta.active_period.end)}</p>
    <p><strong>Peak:</strong> ${eta.peak_time}</p>
    <p><strong>Rate:</strong> ${eta.expected_rate_per_hour} meteors per hour</p>
    <p><strong>Source:</strong> ${eta.origin}</p>
    <p><strong>Best Viewing:</strong> ${eta.visibility.hemisphere}, ${eta.best_viewing_time}</p>
    <p>${eta.notable_features.join('. ')}. Look towards the constellation ${eta.radiant} for best viewing.</p>
    
    <div class="viewing-tips">
      <h4>Viewing Tips:</h4>
      <ul>
        ${eta.viewing_tips.map(tip => `<li>${tip}</li>`).join('')}
      </ul>
    </div>
  `;
}

function updateViewingGuideInfo() {
  const viewingGuideInfo = document.getElementById('viewing-guide-info');
  if (!viewingGuideInfo) return;
  
  viewingGuideInfo.innerHTML = `
    <h2>Meteor Shower Viewing Guide</h2>
    
    <div class="viewing-section">
      <h4>General Viewing Advice</h4>
      <ul class="viewing-tips-list">
        ${meteorViewingGuide.general_advice.map(tip => `<li>${tip}</li>`).join('')}
      </ul>
    </div>
    
    <div class="viewing-section">
      <h4>Lyrid Meteor Shower</h4>
      <p><strong>Active Period:</strong> ${formatDate(meteorViewingGuide.meteor_showers[0].active_period.start)} to ${formatDate(meteorViewingGuide.meteor_showers[0].active_period.end)}</p>
      <p><strong>Peak:</strong> ${meteorViewingGuide.meteor_showers[0].peak_time}</p>
      <p><strong>Radiant:</strong> ${meteorViewingGuide.meteor_showers[0].radiant}</p>
      <div class="viewing-tips">
        <h4>Tips:</h4>
        <ul>
          ${meteorViewingGuide.meteor_showers[0].viewing_tips.map(tip => `<li>${tip}</li>`).join('')}
        </ul>
      </div>
    </div>
    
    <div class="viewing-section">
      <h4>Eta Aquarid Meteor Shower</h4>
      <p><strong>Active Period:</strong> ${formatDate(meteorViewingGuide.meteor_showers[1].active_period.start)} to ${formatDate(meteorViewingGuide.meteor_showers[1].active_period.end)}</p>
      <p><strong>Peak:</strong> ${meteorViewingGuide.meteor_showers[1].peak_time}</p>
      <p><strong>Radiant:</strong> ${meteorViewingGuide.meteor_showers[1].radiant}</p>
      <div class="viewing-tips">
        <h4>Tips:</h4>
        <ul>
          ${meteorViewingGuide.meteor_showers[1].viewing_tips.map(tip => `<li>${tip}</li>`).join('')}
        </ul>
      </div>
    </div>
  `;
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

// Expose the functions globally
window.populateViewingGuides = populateViewingGuides;

// Initialize the learn more section when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  populateLearnMoreSection();
  populateViewingGuides();
});