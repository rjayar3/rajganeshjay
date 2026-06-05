// Event data
const eventData = {
  reinvent: {
    date: "DEC 2021",
    name: "AWS re:Invent",
    type: '<i class="fas fa-chalkboard-teacher"></i> Workshop · 135+ Participants',
    story: '"135+ engineers in one room, building real-time AI pipelines from scratch. The energy was electric — and the feedback was even better."'
  },
  confluent2024: {
    date: "SEP 2024",
    name: "Confluent Data in Motion",
    type: '<i class="fas fa-microphone-alt"></i> Featured Speaker',
    story: '"Kafka and GenAI on the same stage — showing the audience that real-time intelligence isn\'t a future concept, it\'s a design choice you make today."'
  },
  confluent2025: {
    date: "JAN 2025",
    name: "Confluent Data Streaming",
    type: '<i class="fas fa-microphone-alt"></i> Speaker',
    story: '"Advanced streaming analytics meets AI integration — the talk that pushed the conversation from \'what\'s possible\' to \'here\'s how you ship it\'."'
  },
  databricks: {
    date: "JUN 2023",
    name: "Databricks Summit",
    type: '<i class="fas fa-desktop"></i> Booth Demo',
    story: '"Live demo at the Databricks booth — a real-time GenAI + Lakehouse architecture that people could actually interact with, not just watch."'
  },
  atlanta: {
    date: "MAY 2022",
    name: "AWS Summit Atlanta",
    type: '<i class="fas fa-microphone-alt"></i> Technical Session',
    story: '"Spoke to government tech leaders in Atlanta about how embedded analytics can modernize legacy systems — a talk that sparked real procurement conversations."'
  },
  newyork: {
    date: "JUL 2023",
    name: "AWS Summit New York",
    type: '<i class="fas fa-microphone-alt"></i> Technical Session',
    story: '"New York crowd, high stakes — delivered a session on AI-powered BI that showed how analytics is evolving from dashboards to decisions."'
  },
  innovate: {
    date: "2022 & 2025",
    name: "AWS Innovate",
    type: '<i class="fas fa-globe"></i> Virtual Summit · 2 editions',
    story: '"Two years, two virtual summits — from embedded analytics in 2022 to GenAI adoption in 2025, showing how fast this space moves and how to keep up."'
  }
};

// Profile modal
function openProfileModal() {
  document.getElementById('profileModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeProfileModal() {
  document.getElementById('profileModal').classList.remove('active');
  document.body.style.overflow = '';
}

// Event modal
function openEventModal(eventId) {
  const event = eventData[eventId];
  if (!event) return;

  document.getElementById('modalDate').textContent = event.date;
  document.getElementById('modalName').textContent = event.name;
  document.getElementById('modalType').innerHTML = event.type;
  document.getElementById('modalStory').innerHTML = event.story;

  document.getElementById('eventModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeEventModal() {
  document.getElementById('eventModal').classList.remove('active');
  document.body.style.overflow = '';
}

// Close modals on ESC key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeProfileModal();
    closeEventModal();
  }
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.padding = '0.75rem 2rem';
  } else {
    navbar.style.padding = '1rem 2rem';
  }
});
