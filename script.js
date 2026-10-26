 let currentSong = new Audio();
 let songs;
let curFolder;

 function secondsToMinutesSeconds(seconds) {
    if (isNaN(seconds) || seconds < 0) {
        return "00:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(remainingSeconds).padStart(2, '0');

    return `${formattedMinutes}:${formattedSeconds}`;
}
 

 async function getsongs(folder){
    curFolder=folder;
let a = await fetch(`http://127.0.0.1:3000/songs/${folder}/`)
let response =await a.text();
// console.log(response)
let div =document.createElement("div")
div.innerHTML=response;
 let as=div.getElementsByTagName("a")
//  console.log(as)
 songs =[]
for (let index = 0; index < as.length; index++) {
    const element = as[index];
    if (element.href.endsWith(".mp3")){
        let parts = element.href.split("%5C"); 
        songs.push(parts[parts.length - 1]);
    }
}


    let songUL = document.querySelector(".songlist").getElementsByTagName("ul")[0]
    songUL.innerHTML=" ";
    for(const song of songs){
        songUL.innerHTML=songUL.innerHTML+`<li data-song="${song}">     
                                <image class="music invert" src="img/music.svg" alt="music"></image>
                                <div class="info">
                                <div class="songname">
                                    <div class="songname1">${song.replaceAll("%20"," ").replace("320 Kbps.mp3","")}
                                    </div>
                                    <div>🎵</div>
                                    </div>
                                </div>
                                <div class="playnow">
                                    <span>play now</span>
                                <image class ="invert playsong" src="img/play.svg" alt=""></image>  
                                </div></li>`;
// //     //play the songs one by one
//     let audio = new Audio(songs[0]);
//     // audio.play();  

// //    audio.addEventListener("loadeddata",()=>{
// //     let duration = audio.duration;
// //     console.log(audio.duration, audio.currentSrc, audio.currentTime );
// //   });
   }
   //attach a event listener to each song
   Array.from(document.querySelector(".songlist").getElementsByTagName("li")).forEach(e=>{
    e.addEventListener("click",element=>{
    // console.log("Playing:", e.dataset.song);
            playMusic(e.dataset.song);
   })
   })
   return songs;
}



const playMusic= (track,pause=false) =>{
    // let audio = new Audio("/songs/"+track)
    currentSong.src = `/songs/${curFolder}/${track}`;
    if(!pause){
    currentSong.play()
    play.src = "img/pause.svg"; // If we are playing it, show the pause button.
    }  
    else{
        // Otherwise, if we are just loading it (paused)...
        play.src = "img/play.svg"; // ...show the play button.
    }

    // play.src="pause.svg"
    document.querySelector(".songinfo").innerHTML = decodeURI(track).replace("320 Kbps.mp3","")
    document.querySelector(".songtime").innerHTML = "00:00/00:00"
}



 async function displayAlbums(){
   
let a = await fetch(`http://127.0.0.1:3000/songs/`)
let response =await a.text();
let div =document.createElement("div")
div.innerHTML=response;
// console.log(div)
let anchors=div.getElementsByTagName("a")
// console.log(anchors)
let cardcontainer = document.querySelector(".cardcontainer")
let array = Array.from(anchors)
    for (let index = 0; index < array.length; index++) {
        const e = array[index];
        
    // console.log(e.href)

    if (e.href.includes("%5Csongs%5C")){
        let folder = (e.href.split("%5C").slice(-1)[0]).replace("/","");

        // for meta data of every folder
       let a = await fetch(`http://127.0.0.1:3000/songs/${folder}/info.json`)
       let response1 =await a.json(); 
    //    console.log(response1)
       cardcontainer.innerHTML = cardcontainer.innerHTML + ` <div data-folder="${folder}" class="card">
                            <div class="play">
                               <svg xmlns="http://www.w3.org/2000/svg" width="40"  viewBox="-4 6 100 100">
                               <circle cx="50" cy="50" r="48" fill="none"/>
  
                               <path d="M 63 50 L 37 34 L 37 66 Z" fill="black"/>
                               </svg>
                            </div>
                            <image src="/songs/${folder}/cover.jpg" alt="">
                            </image>
                            <h4>${response1.title}</h4>
                            <p>${response1.description}</p>
                    </div>`
    }
    }


     // for changing folder
 Array.from( document.querySelectorAll(".card")).forEach(e=>{
    e.addEventListener("click",async item=>{
    //   console.log(item, item.currentTarget.dataset)
        songs = await getsongs(item.currentTarget.dataset.folder);
        playMusic(songs[0])
    })
 })

 }



async function main(){

    
 //get the list of songs
    await getsongs("ncs");
    playMusic(songs[0],true)    
//  console.log(songs)

   // Attach an event listener to the play button
   play.addEventListener("click",()=>{
    if(currentSong.paused){
        currentSong.play()
        play.src="img/pause.svg"
    }
    else{
        currentSong.pause()
        play.src="img/play.svg"
    }
})
// time update ke liya event listener
currentSong.addEventListener("timeupdate",()=>{
    currentSong.currentTime, currentSong.duration;
    document.querySelector(".songtime").innerHTML =  `${secondsToMinutesSeconds(currentSong.currentTime)} / ${secondsToMinutesSeconds(currentSong.duration)}`
    document.querySelector(".circle").style.left = (currentSong.currentTime/currentSong.duration)*100+"%"
})
// add an event listener to seeek bar
document.querySelector(".seekbar").addEventListener("click",(e)=>{
    let percent = (e.offsetX/e.target.getBoundingClientRect().width)*100;
document.querySelector(".circle").style.left=percent+"%"
currentSong.currentTime=((currentSong.duration)*percent)/100
})
 
// ye event listener hamburger button ke liya hai
 document.querySelector(".hamburger").addEventListener("click",(e)=>{
    document.querySelector(".left").style.left="0px"
 })
// ye event listener close button ke liya hai
  document.querySelector(".close").addEventListener("click",(e)=>{
    document.querySelector(".left").style.left="-100%"
 })

 //ye song ko previous or next karne ke liya hai
 previous.addEventListener("click",()=>{
    currentSong.pause()
    // console.log("previous clicked")
    // console.log(currentSong.src)
    let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0])
    if((index-1)>=0){
    playMusic(songs[index-1])
    }
 })
  next.addEventListener("click",()=>{
    currentSong.pause()
    // console.log("next clicked")

    // console.log(currentSong.src)
    let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0])
    if((index+1)<=songs.length-1){
    playMusic(songs[index+1])
    }
 })

 // volume control
 document.querySelector(".range").getElementsByTagName("input")[0].addEventListener("change",(e)=>{
    // console.log("value of volume" ,e.target.value)
    currentSong.volume = parseInt(e.target.value)/100
    if(currentSong.volume>0){
          document.querySelector(".volume>img").src = document.querySelector(".volume>img").src.replace("mute.svg", "volume.svg");
    }
 })

 // for mute the volume
 document.querySelector(".volume>img").addEventListener("click", e=>{
    // console.log(e.target)
    // console.log(e.target.src)
    if(e.target.src.includes("volume.svg")){
        e.target.src = e.target.src.replace("volume.svg", "mute.svg");
        currentSong.volume = 0;
        document.querySelector(".range").getElementsByTagName("input")[0].value = 0;
    }
    else{
        e.target.src = e.target.src.replace("mute.svg", "volume.svg");
        currentSong.volume = .20;
        document.querySelector(".range").getElementsByTagName("input")[0].value = 20;
    }
 })
}
displayAlbums();
 main();