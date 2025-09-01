const songs = [
  { title:"Song 1", artist:"Artist 1", src:"songs/1.mp3", cover:"covers/1.jpg" },
  { title:"Song 2", artist:"Artist 2", src:"songs/2.mp3", cover:"covers/2.jpg" },
  { title:"Song 3", artist:"Artist 3", src:"songs/3.mp3", cover:"covers/3.jpg" },
  { title:"Song 4", artist:"Artist 4", src:"songs/4.mp3", cover:"covers/4.jpg" },
  { title:"Song 5", artist:"Artist 5", src:"songs/5.mp3", cover:"covers/5.jpg" },
  { title:"Song 6", artist:"Artist 6", src:"songs/6.mp3", cover:"covers/6.jpg" },
  { title:"Song 7", artist:"Artist 7", src:"songs/7.mp3", cover:"covers/7.jpg" },
  { title:"Song 8", artist:"Artist 8", src:"songs/8.mp3", cover:"covers/8.jpg" },
  { title:"Song 9", artist:"Artist 9", src:"songs/9.mp3", cover:"covers/9.jpg" },
  { title:"Song 10", artist:"Artist 10", src:"songs/10.mp3", cover:"covers/10.jpg" },
];
const songsList = document.getElementById("songsList");
const searchResults = document.getElementById("searchResults");
const libraryList = document.getElementById("libraryList");
const songTitle = document.getElementById("songTitle");
const artistName = document.getElementById("artistName");
const cover = document.getElementById("cover");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");
const searchInput = document.getElementById("searchInput");

let audio = new Audio();
let currentIndex = 0;
let isPlaying = false;
let library = [];

// Render Songs
function renderSongs(container, list){
  container.innerHTML = "";
  list.forEach((song,index) => {
    let card = document.createElement("div");
    card.classList.add("song-card");
    card.innerHTML = `
      <img src="${song.cover}" alt="${song.title}"/>
      <h4>${song.title}</h4>
      <p>${song.artist}</p>
      <button onclick="playSong(${songs.indexOf(song)})">Play</button>
      <button class="like-btn ${library.includes(song) ? 'liked':''}" onclick="toggleLike(${songs.indexOf(song)})">❤️</button>
    `;
    container.appendChild(card);
  });
}

renderSongs(songsList, songs);

// Play Song
function playSong(index){
  currentIndex = index;
  let song = songs[index];
  audio.src = song.src;
  songTitle.innerText = song.title;
  artistName.innerText = song.artist;
  cover.src = song.cover;
  audio.play();
  isPlaying = true;
  playBtn.innerText = "⏸";
}

// Controls
playBtn.addEventListener("click",()=>{
  if(isPlaying){ audio.pause(); isPlaying=false; playBtn.innerText="▶️"; }
  else { audio.play(); isPlaying=true; playBtn.innerText="⏸"; }
});
nextBtn.addEventListener("click",()=>{
  currentIndex=(currentIndex+1)%songs.length;
  playSong(currentIndex);
});
prevBtn.addEventListener("click",()=>{
  currentIndex=(currentIndex-1+songs.length)%songs.length;
  playSong(currentIndex);
});

// Progress
audio.addEventListener("timeupdate",()=>{
  progress.value=(audio.currentTime/audio.duration)*100;
});
progress.addEventListener("input",()=>{
  audio.currentTime=(progress.value*audio.duration)/100;
});

// Navbar
document.querySelectorAll(".nav-link").forEach(link=>{
  link.addEventListener("click",e=>{
    e.preventDefault();
    document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
    document.querySelectorAll(".nav-link").forEach(n=>n.classList.remove("active"));
    document.getElementById(link.dataset.page).classList.add("active");
    link.classList.add("active");
  });
});

// // Search
// searchInput.addEventListener("input",()=>{
//   let q=searchInput.value.toLowerCase();
//   let results=songs.filter(s=>s.title.toLowerCase().includes(q)||s.artist.toLowerCase().includes(q));
//   renderSongs(searchResults,results);
// });
// Search
searchInput.addEventListener("input", () => {
  let q = searchInput.value.toLowerCase();
  let results = songs.filter(s =>
    s.title.toLowerCase().includes(q) || s.artist.toLowerCase().includes(q)
  );
  renderSongs(searchResults, results);
});

// Render Library as List
function renderLibrary() {
  libraryList.innerHTML = "";

  if (library.length === 0) {
    libraryList.innerHTML = `<p class="empty-library">No liked songs yet. Add some ❤️</p>`;
    return;
  }

  library.forEach((song, index) => {
    let item = document.createElement("div");
    item.classList.add("library-item");
    item.innerHTML = `
      <div class="library-details">
        <img src="${song.cover}" alt="${song.title}" onerror="this.src='covers/default.jpg'"/>
        <div class="library-info">
          <h4>${song.title}</h4>
          <p>${song.artist}</p>
        </div>
      </div>
      <div class="library-actions">
        <button class="play-btn" onclick="playSong(${songs.indexOf(song)})">▶️</button>
        <button onclick="toggleLike(${songs.indexOf(song)})">❌</button>
      </div>
    `;
    libraryList.appendChild(item);
  });
}

// Update toggleLike() to refresh library view
function toggleLike(index) {
  let song = songs[index];
  if (library.includes(song)) {
    library = library.filter(s => s !== song);
  } else {
    library.push(song);
  }
  renderSongs(songsList, songs);
  renderSongs(
    searchResults,
    songs.filter(s => s.title.toLowerCase().includes(searchInput.value.toLowerCase()))
  );
  renderLibrary();
}


renderLibrary();


