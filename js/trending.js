// Toggle sidebar menu on mobile
function toggleSidebar() {
  const sidebar = document.getElementById('sidebarMenu');
  const menuIcon = document.getElementById('menuIcon');
  sidebar.classList.toggle('open');
  const expanded = menuIcon.getAttribute('aria-expanded') === 'true';
  menuIcon.setAttribute('aria-expanded', !expanded);
}

// Logo click redirects to dashboard
document.getElementById('logo').addEventListener('click', () => {
  window.location.href = 'dashboard.html';
});

// Sample trending memes data (sorted by likes descending)
const trendingMemes = [
  { img: "https://i.imgflip.com/1ur9b0.jpg", title: "Leonardo DiCaprio Cheers", likes: 170, comments: 30 },
  { img: "https://i.imgflip.com/30b1gx.jpg", title: "Distracted Boyfriend", likes: 120, comments: 35 },
  { img: "https://i.imgflip.com/1ihzfe.jpg", title: "SpongeBob Ight Imma Head Out", likes: 140, comments: 28 },
  { img: "https://i.imgflip.com/26am.jpg", title: "Grumpy Cat", likes: 150, comments: 40 },
  { img: "https://i.imgflip.com/9ehk.jpg", title: "Y U No Guy", likes: 110, comments: 22 },
  { img: "https://i.imgflip.com/4acd7j.jpg", title: "Is This a Pigeon?", likes: 105, comments: 25 },
  { img: "https://i.imgflip.com/3si4.jpg", title: "Third World Skeptical Kid", likes: 95, comments: 15 },
  { img: "https://i.imgflip.com/2fm6x.jpg", title: "Success Kid", likes: 130, comments: 18 },
  { img: "https://i.imgflip.com/1bij.jpg", title: "One Does Not Simply", likes: 98, comments: 20 },
  { img: "https://i.imgflip.com/39t1o.jpg", title: "Bad Luck Brian", likes: 85, comments: 12 }
];

function createMemeCard(meme) {
  const card = document.createElement('div');
  card.className = 'meme-card';

  card.innerHTML = `
    <img src="${meme.img}" alt="${meme.title}" />
    <div class="meme-info">${meme.title}</div>
    <div class="interactions">
      <div class="interaction-item"><i class='bx bx-like'></i> ${meme.likes}</div>
      <div class="interaction-item"><i class='bx bx-comment'></i> ${meme.comments}</div>
    </div>
  `;
  return card;
}

function loadTrendingMemes() {
  const grid = document.getElementById('trending-meme-grid');
  trendingMemes.forEach(meme => grid.appendChild(createMemeCard(meme)));
}

window.onload = loadTrendingMemes;
