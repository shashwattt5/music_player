const songs=[
{title:"Midnight Drive",artist:"Neon Pulse",cover:"https://picsum.photos/seed/song1/400/400",src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"},
{title:"Golden Hour",artist:"Soleil Wave",cover:"https://picsum.photos/seed/song2/400/400",src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"},
{title:"City Lights",artist:"Echo Lane",cover:"https://picsum.photos/seed/song3/400/400",src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"},
{title:"Lost in Space",artist:"Orbit FM",cover:"https://picsum.photos/seed/song4/400/400",src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"},
{title:"Rainy Season",artist:"Lo-Fi Drift",cover:"https://picsum.photos/seed/song5/400/400",src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"}];

const audio=document.getElementById("audio"),cover=document.getElementById("cover"),title=document.getElementById("title"),
artist=document.getElementById("artist"),play=document.getElementById("play"),prev=document.getElementById("prev"),
next=document.getElementById("next"),progress=document.getElementById("progress"),current=document.getElementById("current"),
duration=document.getElementById("duration"),volume=document.getElementById("volume"),playlist=document.getElementById("playlist");
let index=0;
function fmt(t){if(isNaN(t))return"0:00";let m=Math.floor(t/60),s=Math.floor(t%60);return m+":"+(s<10?"0":"")+s;}
function render(){playlist.innerHTML="";songs.forEach((s,i)=>{let li=document.createElement("li");li.textContent=(i+1)+". "+s.title+" - "+s.artist;li.className=i===index?"active":"";li.onclick=()=>{index=i;load();audio.play();play.textContent="⏸";};playlist.appendChild(li);});}
function load(){let s=songs[index];cover.src=s.cover;title.textContent=s.title;artist.textContent=s.artist;audio.src=s.src;render();}
play.onclick=()=>{if(audio.paused){audio.play();play.textContent="⏸";}else{audio.pause();play.textContent="▶";}};
prev.onclick=()=>{index=(index-1+songs.length)%songs.length;load();audio.play();play.textContent="⏸";};
next.onclick=()=>{index=(index+1)%songs.length;load();audio.play();play.textContent="⏸";};
audio.ontimeupdate=()=>{progress.value=(audio.currentTime/audio.duration||0)*100;current.textContent=fmt(audio.currentTime);duration.textContent=fmt(audio.duration);}
progress.oninput=()=>{if(audio.duration)audio.currentTime=progress.value/100*audio.duration;}
volume.oninput=()=>audio.volume=volume.value/100;
audio.onended=()=>next.onclick();
load();audio.volume=1;
