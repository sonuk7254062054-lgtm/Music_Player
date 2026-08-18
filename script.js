let songName=document.querySelector("#song-name")
let songSinger=document.querySelector("#song-singer")
let songImage=document.querySelector(".song-image")
let playPauseImg=document.querySelector("#play-pause")
let volumeRange=document.querySelector("#volume-range")
let songRange=document.querySelector("#song-duration")
let volumesvg=document.querySelector("#volume-svg")
let musicAnim=document.querySelector("#musicanim")
let playlistImg = document.querySelector("#playlist-img")
let playlist = document.querySelector(".playlist")
let index = 7;
let playingSong=false;
let track=document.createElement("audio");

// attach audio event listeners once
track.addEventListener('loadedmetadata', ()=>{
    if(songRange) songRange.max = Math.floor(track.duration) || 0;
})

track.addEventListener('timeupdate', ()=>{
    if(songRange) songRange.value = Math.floor(track.currentTime) || 0;
})

track.addEventListener('ended', ()=>{
    nextSong();
})

track.addEventListener('error', (e)=>{
    console.error('Audio playback error', e);
})

//***************************** Song details.******************************//


let songs=[
    {
        name:"Ve kamleya",
        path:"song_ve kamelya.mp3",
        image:"images1.jpg",
        singer:"Arjit Singh"
    },

    {
        name:"Satranga",
        path:"song_satranga.mp3",
        image:"images2.jpg",
        singer:"Arjit Singh"
    },

    {
        name:"Phle Bhi Main",
        path:"song_pehle bhi main.mp3",
        image:"images3.jpg",
        singer:"Vishal Mishra"
    },

    {
        name:"Apna Bana Le Piya",
        path:"song_apna bana le - bhediya.mp3",
        image:"images4.jpg",
        singer:"Arjit Singh"
    },

   {
        name:"Phir Mohabaat",
        path:"song_phir mohabbat.mp3",
        image:"images5.jpg",
        singer:"Arjit Singh"
    },

    {
        name:"Kaun Tujhe",
        path:"song_kaun tujhe.mp3",
        image:"images6.jpg",
        singer: "Palak Muchhal"
    },

    {
        name:"Maan Meri Jaan",
        path:"song_maan meri jaan.mp3",
        image:"images7.jpg",
        singer:"King"
    },

    {
        name:"Paro",
        path:"song_paaro.mp3",
        image:"images8.jpg",
        singer:"Aditya Rikhari"
    },

    {
        name:"Sheesha",
        path:"song_sheesha.mp3",
        image:"images9.jpg",
        singer:"Mitta Ror and Swara Verma"
    },

    {
        name:"Barsaat",
        path:"songbarsaat.mp3",
        image:"images10.jpg",
        singer:" Banjaare"
    }
]





function loadTrack(index){

    track.src = songs[index].path;
    track.load();

    songName.textContent = songs[index].name;
    songSinger.textContent = songs[index].singer;
    songImage.style.backgroundImage = `url('${songs[index].image}')`;

    volume()
    duration()
    if(songRange) songRange.value = 0;
    track.currentTime = 0;
    // keep simple: no dynamic active state updater
}

// load initial track
loadTrack(index);


function playPause(){
    if(playingSong==false){
        playSong()
    }else{
        pauseSong()
        
    }
}


function playSong(){
    track.play();
    playingSong=true;
    playPauseImg.src="pause.svg"
    musicAnim.style.display="block"
}


function pauseSong(){
   track.pause();
    playingSong=false;
    playPauseImg.src="play.svg"
    musicAnim.style.display="none"
}


function nextSong(){
    if(index<songs.length-1){
        index++;
    loadTrack(index)
    playSong()
}else{
    index=0;
    loadTrack(index)
    playSong()
}
}


function periviousSong(){
    if(index>0){
        index--;
    loadTrack(index)
    playSong()
}else{
    index=songs.length-1;
    loadTrack(index)
    playSong()
}
}


function volume(){
    track.volume=volumeRange.value/100;
    if(volumeRange.value==0){
        volumesvg.src="mute.svg"
    }else{
        volumesvg.src="volume.svg"
    }
}



function duration(){
    track.currentTime=songRange.value
}

playlistImg.addEventListener("click",()=>{
    playlist.classList.toggle("playlist-active")
      if(playlist.classList.contains("playlist-active")){
        playlistImg.src="cross.svg"
      }else{
        playlistImg.src="playlist.svg"
      }

})

// attach click handlers to existing playlist items
let playlistSong = document.querySelectorAll('.playlist-song')
playlistSong.forEach((song, i)=>{
        song.addEventListener('click', ()=>{
                index = i;
                loadTrack(index);
                playSong();
                playlist.classList.remove("playlist-active")
                playlistImg.src="playlist.svg"
        })
})
