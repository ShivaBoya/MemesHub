import { auth, db } from "../js/firebas-config.js";
import { addDoc, collection } from "https://www.gstatic.com/firebasejs/11.7.3/firebase-firestore.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.7.3/firebase-auth.js";

let currentUser = null;

function createMemeCard(meme, index, type) {
  const card = document.createElement("div");
  card.className = "meme-card";
  card.innerHTML = `
    <img src="${meme.imageUrl}" alt="Meme Image" />
    <div class="meme-info">
      <p><strong>Top:</strong> ${meme.topText}</p>
      <p><strong>Bottom:</strong> ${meme.bottomText}</p>
      <p><small>${new Date(meme.createdAt).toLocaleString()}</small></p>
      <div class="meme-actions">
        <button class="edit-btn" data-index="${index}" data-type="${type}">✏️ Edit</button>
        <button class="delete-btn" data-index="${index}" data-type="${type}">🗑️ Delete</button>
      </div>
    </div>
  `;
  return card;
}

function attachMemeEventListeners(container) {
  container.querySelectorAll(".edit-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const idx = e.target.dataset.index;
      const type = e.target.dataset.type;
      const memes = JSON.parse(localStorage.getItem(`${currentUser.uid}_${type}Memes`)) || [];
      const meme = memes[idx];

      // Populate form with meme data
      document.getElementById("meme-image-url").value = meme.imageUrl;
      document.getElementById("meme-top-text").value = meme.topText;
      document.getElementById("meme-bottom-text").value = meme.bottomText;
      document.getElementById("font-style").value = meme.fontStyle;
      document.getElementById("font-size").value = meme.fontSize;
      document.getElementById("font-color").value = meme.fontColor;
      document.getElementById("text-align").value = meme.textAlign;

      loadImage(meme.imageUrl);

      memes.splice(idx, 1);
      localStorage.setItem(`${currentUser.uid}_${type}Memes`, JSON.stringify(memes));

      if (type === "published") renderPublishedMemes();
      else renderDraftMemes();
    });
  });

  container.querySelectorAll(".delete-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const idx = e.target.dataset.index;
      const type = e.target.dataset.type;
      const memes = JSON.parse(localStorage.getItem(`${currentUser.uid}_${type}Memes`)) || [];
      memes.splice(idx, 1);
      localStorage.setItem(`${currentUser.uid}_${type}Memes`, JSON.stringify(memes));

      if (type === "published") renderPublishedMemes();
      else renderDraftMemes();
    });
  });
}

function renderPublishedMemes() {
  if (!currentUser) return;
  const memes = JSON.parse(localStorage.getItem(`${currentUser.uid}_publishedMemes`)) || [];
  const section = document.getElementById("published-section");
  section.innerHTML = "<h2>Published Memes</h2>";

  if (memes.length === 0) {
    section.innerHTML += "<p>No published memes yet.</p>";
    return;
  }

  const container = document.createElement("div");
  container.className = "meme-section";
  memes.forEach((meme, index) => {
    container.appendChild(createMemeCard(meme, index, "published"));
  });

  section.appendChild(container);
  attachMemeEventListeners(container);
}

function renderDraftMemes() {
  if (!currentUser) return;
  const memes = JSON.parse(localStorage.getItem(`${currentUser.uid}_draftMemes`)) || [];
  const section = document.getElementById("draft-section");
  section.innerHTML = "<h2>Draft Memes</h2>";

  if (memes.length === 0) {
    section.innerHTML += "<p>No drafts yet.</p>";
    return;
  }

  const container = document.createElement("div");
  container.className = "meme-section";
  memes.forEach((meme, index) => {
    container.appendChild(createMemeCard(meme, index, "draft"));
  });

  section.appendChild(container);
  attachMemeEventListeners(container);
}

let loadImage;

onAuthStateChanged(auth, user => {
  if (user) {
    currentUser = user;
    renderPublishedMemes();
    renderDraftMemes();
  } else {
    window.location.href = "login.html";
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("create-meme-form");
  const imageUrlInput = document.getElementById("meme-image-url");
  const topTextInput = document.getElementById("meme-top-text");
  const bottomTextInput = document.getElementById("meme-bottom-text");
  const fontStyleSelect = document.getElementById("font-style");
  const fontSizeInput = document.getElementById("font-size");
  const fontColorInput = document.getElementById("font-color");
  const textAlignSelect = document.getElementById("text-align");
  const aiCaptionBtn = document.getElementById("ai-caption-btn");

  const canvas = document.getElementById("meme-preview");
  const ctx = canvas.getContext("2d");

  let img = new Image();
  let imageLoaded = false;

  function drawMeme() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (!imageLoaded) {
      ctx.fillStyle = "#ddd";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#666";
      ctx.font = "20px Arial";
      ctx.textAlign = "center";
      ctx.fillText("Enter a valid Image URL", canvas.width / 2, canvas.height / 2);
      return;
    }

    const scale = Math.min(canvas.width / img.width, canvas.height / img.height);
    const x = (canvas.width / 2) - (img.width / 2) * scale;
    const y = (canvas.height / 2) - (img.height / 2) * scale;

    ctx.drawImage(img, x, y, img.width * scale, img.height * scale);

    const fontSize = parseInt(fontSizeInput.value, 10);
    ctx.fillStyle = fontColorInput.value;
    ctx.textAlign = textAlignSelect.value;
    ctx.font = `${fontSize}px ${fontStyleSelect.value}`;
    ctx.lineWidth = fontSize / 8;
    ctx.strokeStyle = "black";

    let textX = ctx.textAlign === "left" ? x + 10 :
                ctx.textAlign === "right" ? x + img.width * scale - 10 :
                canvas.width / 2;

    if (topTextInput.value.trim()) {
      ctx.textBaseline = "top";
      ctx.strokeText(topTextInput.value.toUpperCase(), textX, y + 10);
      ctx.fillText(topTextInput.value.toUpperCase(), textX, y + 10);
    }

    if (bottomTextInput.value.trim()) {
      ctx.textBaseline = "bottom";
      ctx.strokeText(bottomTextInput.value.toUpperCase(), textX, y + img.height * scale - 10);
      ctx.fillText(bottomTextInput.value.toUpperCase(), textX, y + img.height * scale - 10);
    }
  }

  loadImage = function(url) {
    imageLoaded = false;
    img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      imageLoaded = true;
      drawMeme();
    };
    img.onerror = () => {
      imageLoaded = false;
      drawMeme();
    };
    img.src = url;
  };

  imageUrlInput.addEventListener("input", () => {
    const url = imageUrlInput.value.trim();
    if (url) loadImage(url);
    else {
      imageLoaded = false;
      drawMeme();
    }
  });

  [topTextInput, bottomTextInput, fontStyleSelect, fontSizeInput, fontColorInput, textAlignSelect]
    .forEach(elem => elem.addEventListener("input", drawMeme));

  aiCaptionBtn.addEventListener("click", () => {
    alert("AI Caption feature coming soon!");
  });

  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (!currentUser) return;

    const submitter = e.submitter;
    if (!imageLoaded) {
      alert("Please provide a valid image URL.");
      return;
    }

    const memeDataUrl = canvas.toDataURL("image/png");

    const status = submitter.id === "save-draft-btn" ? "draft" : "published";
    const memeData = {
      userId: currentUser.uid,
      imageUrl: imageUrlInput.value.trim(),
      topText: topTextInput.value.trim(),
      bottomText: bottomTextInput.value.trim(),
      fontStyle: fontStyleSelect.value,
      fontSize: parseInt(fontSizeInput.value, 10),
      fontColor: fontColorInput.value,
      textAlign: textAlignSelect.value,
      createdAt: new Date().toISOString(),
      status
    };

    try {
      const docRef = await addDoc(collection(db, "memes"), {
        ...memeData,
        memeBase64: memeDataUrl
      });

      console.log("Document written with ID:", docRef.id);
      const key = `${currentUser.uid}_${status}Memes`;
      const stored = JSON.parse(localStorage.getItem(key)) || [];
      stored.unshift(memeData);
      localStorage.setItem(key, JSON.stringify(stored));

      alert(`Meme ${status === "draft" ? "saved as draft" : "published"}!`);
      form.reset();
      imageLoaded = false;
      drawMeme();

      status === "published" ? renderPublishedMemes() : renderDraftMemes();
    } catch (err) {
      console.error("Error saving meme:", err);
      alert("Failed to save meme.");
    }
  });

  drawMeme();
});
