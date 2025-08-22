function toggleSidebar() {
      const sidebar = document.getElementById('sidebarMenu');
      const menuIcon = document.getElementById('menuIcon');
      sidebar.classList.toggle('open');
      const expanded = menuIcon.getAttribute('aria-expanded') === 'true';
      menuIcon.setAttribute('aria-expanded', !expanded);
    }

    document.getElementById('logo').addEventListener('click', () => {
      window.location.href = 'dashboard.html';
    });

    function scrollToSection(id) {
      const section = document.getElementById(id);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    const memes = {
  funny: [
    { img: "https://i.imgflip.com/30b1gx.jpg", title: "Distracted Boyfriend", likes: 120, comments: 35 },
    { img: "https://i.imgflip.com/1ur9b0.jpg", title: "Leonardo DiCaprio Cheers", likes: 170, comments: 30 },
    { img: "https://i.imgflip.com/4acd7j.jpg", title: "Is This a Pigeon?", likes: 105, comments: 25 },
    { img: "https://i.imgflip.com/1bij.jpg", title: "One Does Not Simply", likes: 98, comments: 20 },
    { img: "https://i.imgflip.com/26am.jpg", title: "Grumpy Cat", likes: 150, comments: 40 },
    { img: "https://i.imgflip.com/2fm6x.jpg", title: "Success Kid", likes: 130, comments: 18 },
    { img: "https://i.imgflip.com/9ehk.jpg", title: "Y U No Guy", likes: 110, comments: 22 },
    { img: "https://i.imgflip.com/3si4.jpg", title: "Third World Skeptical Kid", likes: 95, comments: 15 },
    { img: "https://i.imgflip.com/1ihzfe.jpg", title: "SpongeBob Ight Imma Head Out", likes: 140, comments: 28 },
    { img: "https://i.imgflip.com/39t1o.jpg", title: "Bad Luck Brian", likes: 85, comments: 12 }
  ],
  political: [
    { img: "https://i.imgflip.com/4t0m5.jpg", title: "Change My Mind", likes: 85, comments: 20 },
    { img: "https://i.imgflip.com/1ur9b0.jpg", title: "Trump Cheers", likes: 100, comments: 25 },
    { img: "https://i.imgflip.com/1bij.jpg", title: "One Does Not Simply Pass a Bill", likes: 78, comments: 18 },
    { img: "https://i.imgflip.com/3si4.jpg", title: "Skeptical Kid on Government", likes: 105, comments: 19 },
    { img: "https://i.imgflip.com/4acd7j.jpg", title: "Is This Democracy?", likes: 92, comments: 17 },
    { img: "https://i.imgflip.com/9ehk.jpg", title: "Y U No Vote", likes: 70, comments: 10 },
    { img: "https://i.imgflip.com/26am.jpg", title: "Grumpy Cat on Politicians", likes: 95, comments: 12 },
    { img: "https://i.imgflip.com/2fm6x.jpg", title: "Success Kid Election Win", likes: 88, comments: 15 },
    { img: "https://i.imgflip.com/1ihzfe.jpg", title: "SpongeBob Politics", likes: 110, comments: 22 },
    { img: "https://i.imgflip.com/30b1gx.jpg", title: "Distracted by Policies", likes: 120, comments: 30 }
  ],
  social: [
    { img: "https://i.imgflip.com/4c1udj.jpg", title: "Social Media Life vs Reality", likes: 90, comments: 14 },
    { img: "https://i.imgflip.com/43t0m5.jpg", title: "Online Classes Be Like", likes: 85, comments: 11 },
    { img: "https://i.imgflip.com/3txjd.jpg", title: "Texting vs Talking", likes: 70, comments: 9 },
    { img: "https://i.imgflip.com/2kbn1e.jpg", title: "Social Media Validation", likes: 77, comments: 10 },
    { img: "https://i.imgflip.com/3vzej.jpg", title: "That Group Chat Moment", likes: 82, comments: 17 },
    { img: "https://i.imgflip.com/2fm6x.jpg", title: "Success Kid Getting Likes", likes: 91, comments: 16 },
    { img: "https://i.imgflip.com/26am.jpg", title: "Grumpy Cat Avoiding Parties", likes: 65, comments: 8 },
    { img: "https://i.imgflip.com/39t1o.jpg", title: "Bad Luck Brian on Insta Live", likes: 73, comments: 12 },
    { img: "https://i.imgflip.com/1g8my4.jpg", title: "Social Anxiety Starter Pack", likes: 95, comments: 20 },
    { img: "https://i.imgflip.com/4o6j.jpg", title: "Social Distancing 101", likes: 88, comments: 12 }
  ]
};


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

    function loadMemes() {
      const funnyGrid = document.getElementById('funny-meme-grid');
      memes.funny.forEach(meme => funnyGrid.appendChild(createMemeCard(meme)));
    
      const politicalGrid = document.getElementById('political-meme-grid');
      memes.political.forEach(meme => politicalGrid.appendChild(createMemeCard(meme)));

      const socialGrid = document.getElementById('social-meme-grid');
      memes.social.forEach(meme => socialGrid.appendChild(createMemeCard(meme)));
  }


    window.onload = loadMemes;