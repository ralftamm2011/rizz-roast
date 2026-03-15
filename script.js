// ============================================
// TARU-FOCUSED ROAST ARRAY
// ============================================
const roasts = [
  "Taru, you spend more time on Roblox than Mari spends thinking about you 😭",
  "Bro, even your Roblox avatar has better game than your rizz 😏",
  "Taru, your flirting is so weak NPCs pity you 🤖",
  "Mari called… she wants you to log off and exist in 2026 🫣",
  "Your rizz is lagging harder than your Roblox server 🌐💀",
  "Bro, your pickaxe gets more action than you do ⛏️",
  "Taru, you’re like a Roblox server… empty and laggy 🤡",
  "Even your Roblox pets have more chemistry than you and Mari 🐶",
  "Taru, your rizz is a hurricane of awkward 🌪️😬",
  "Mari’s patience has more endurance than your flirting 💀",
  "Bro, you AFK in-game and in life 💤",
  "Taru, you play Roblox full day, still lose at Mari’s heart daily 💔",
  "Bro, your Roblox dances have more swag than your words 💃",
  "Taru, the only thing you level up is cringe XP 💻",
  "Even ChatGPT is confused how you still exist online 🤯",
  "Taru, your Wi-Fi is faster than your rizz ⚡",
  "Bro, Mari could leave you in-game and still find someone more interesting 😎",
  "Taru, your pickup lines are like expired items in Roblox 🥴",
  "Bro, your ‘main game’ should be learning to talk to girls 🙃",
  "Taru, even NPCs reject your moves 🤖💀",
];

// ============================================
// MEME BACKGROUNDS (unchanged)
// ============================================
const memes = [];
for (let i = 1; i <= 200; i++) {
  memes.push(`https://picsum.photos/seed/meme${i}/1200/800`);
}

// ============================================
// LEADERBOARD STORAGE
// ============================================
let leaderboard = JSON.parse(localStorage.getItem("rizzBoard")) || [];
updateBoard();

// ============================================
// BUTTON CLICK FUNCTION
// ============================================
document.getElementById("roastBtn").addEventListener("click", roastRizz);

function roastRizz() {
  const rizz = document.getElementById("rizzInput").value.trim();
  const resultBox = document.getElementById("roastResult");

  if (!rizz) {
    resultBox.innerText = "Enter a rizz first! 💀";
    return;
  }

  // 🧨 RANDOM TARU ROAST
  const roast = roasts[Math.floor(Math.random() * roasts.length)];
  resultBox.innerText = roast;

  // 🎨 RANDOM MEME BACKGROUND
  const meme = memes[Math.floor(Math.random() * memes.length)];
  document.body.style.backgroundImage = `url(${meme})`;
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundPosition = "center";
  document.body.style.backgroundRepeat = "no-repeat";

  // 🧾 UPDATE LEADERBOARD
  leaderboard.push({ rizz, roast });
  if (leaderboard.length > 10) leaderboard.shift();
  localStorage.setItem("rizzBoard", JSON.stringify(leaderboard));
  updateBoard();
}

function updateBoard() {
  const list = document.getElementById("leaderboard");
  list.innerHTML = "";
  leaderboard.slice(-10).reverse().forEach((item) => {
    const li = document.createElement("li");
    li.innerText = `"${item.rizz}" → ${item.roast}`;
    list.appendChild(li);
  });
}