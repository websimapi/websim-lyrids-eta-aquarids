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

// Initialize the learn more section when DOM is loaded
document.addEventListener('DOMContentLoaded', populateLearnMoreSection);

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