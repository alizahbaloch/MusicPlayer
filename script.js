let songs = [
{title:"Shape of You", file:"shape_of_you.mp3", category:"pop"},
{title:"Rock Energy", file:"rock_music.mp3", category:"rock"},
{title:"Lofi Study Beats", file:"lofi_study.mp3", category:"lofi"}
];

let audio = document.getElementById("audio");
let playlist = document.getElementById("playlist");
let currentSong = 0;

function loadPlaylist(list){
playlist.innerHTML="";
list.forEach((song,index)=>{
let li=document.createElement("li");
li.innerText=song.title + " ("+song.category+")";
li.onclick=()=>playSong(index);
playlist.appendChild(li);
});
}

function playSong(index){
currentSong=index;
audio.src=songs[index].file;
audio.play();
}

function playPause(){
if(audio.paused){
audio.play();
}else{
audio.pause();
}
}

function nextSong(){
currentSong=(currentSong+1)%songs.length;
playSong(currentSong);
}

function prevSong(){
currentSong=(currentSong-1+songs.length)%songs.length;
playSong(currentSong);
}

function setVolume(v){
audio.volume=v;
}

function searchSong(){
let keyword=document.getElementById("search").value.toLowerCase();
let filtered=songs.filter(s=>s.title.toLowerCase().includes(keyword));
loadPlaylist(filtered);
}

function filterCategory(){
let cat=document.getElementById("category").value;
if(cat=="all"){
loadPlaylist(songs);
}else{
let filtered=songs.filter(s=>s.category==cat);
loadPlaylist(filtered);
}
}

loadPlaylist(songs);