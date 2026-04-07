//store files in the cache memory:
//step one
if("serviceWorker" in navigator){
  navigator.serviceWorker.register("service-worker.js");
}

//------------------------------------------------------------------

let currentImage = document.getElementById("cover");
let songTitle = document.getElementById("imgTitle");
let songAuthor = document.getElementById("author");
let audio = document.getElementById("song");
let currentSongTime = document.getElementById("currentTime");
let totalTime = document.getElementById("totalTime");
let progressBar = document.getElementById("progress-bar");
let playBtn = document.getElementById("pause");
let playBtnImage = document.getElementById("playBtnImage");

let songDetails = [
  { 
    imageSrc:"resources/cover-1.jpg",
    title: "lost in the city lights",
    author: "Cosmo Sheldrake",
    songSrc: "resources/lost-in-city-lights-145038.mp3",
    endTime: "01:12",
  },
  {
    imageSrc:"resources/cover-2.jpg",
    title: "Forest Lullaby",
    author: "Lesfm",
    songSrc: "resources/forest-lullaby-110624.mp3",
    endTime: "02:18",
  }
];
let currentSong = 0;

//current song
function showSong(){
  currentImage.src = songDetails[currentSong].imageSrc;
  songTitle.textContent = songDetails[currentSong].title;
  songAuthor.textContent = songDetails[currentSong].author;
  audio.src = songDetails[currentSong].songSrc;
  totalTime.textContent = songDetails[currentSong].endTime;
}
showSong();

//previous song
function prevSong(){
  currentSong--;
  showSong();
  audio.play();
  playBtnImage.src = "resources/pause_fill.svg";
}

//next song
function nextSong(){
  currentSong++;
  showSong();
  audio.play();
  playBtnImage.src = "resources/pause_fill.svg";
}

//play and pause function
playBtn.onclick = function(){
  if(audio.paused){
    audio.play();
    playBtnImage.src = "resources/pause_fill.svg";
  }else{
    audio.pause();
    playBtnImage.src = "resources/Play_fill.svg";
  }
}


//progress bar function

audio.addEventListener("timeupdate",function(){
  let minutes = Math.floor(audio.currentTime / 60);
  let seconds = Math.floor(audio.currentTime % 60)
  currentSongTime.textContent = minutes + ":" + seconds;
  let currentSongProgress = (audio.currentTime / audio.duration) * 100;
  progressBar.value = audio.currentTime;
  progressBar.style.background = `linear-gradient(to right , #C93B76 ${currentSongProgress}% , #E5E7EB ${currentSongProgress}%)`;
  if(audio.currentTime >= audio.duration){
    nextSong();
  }
});

progressBar.addEventListener("input" , function(){
  audio.currentTime = (progressBar.value/100)*audio.duration;
})