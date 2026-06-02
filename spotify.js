console.log("welcome to spotify");
let audioelement = new Audio("song/1.mp3");
let songindex = 0;
let masterplay = document.getElementById("masterplay");
let bar = document.querySelector("#myyprogress");
let gif = document.getElementById("gif");
let songitems = Array.from(document.getElementsByClassName("songitems"));
let songjon=document.getElementById("songjon");

let songs = [
    { songname: "salam", filepath: "song/1.mp3", cover: "covers/1.jpg" },
    { songname: "YOOOYOO"   , filepath: "song/2.mp3", cover: "covers/2.jpg" },
    { songname: "isaq", filepath: "song/3.mp3", cover: "covers/5.jpg" },
    { songname: "salam-isaq", filepath: "song/4.mp3", cover: "covers/3.jpg" },
    { songname: "salam-isaq", filepath: "song/5.mp3", cover: "covers/4.jpg" },
    { songname: "salam-isaq", filepath: "song/6.mp3", cover: "covers/6.jpg" },
]

songitems.forEach((element, i) => {
    element.getElementsByTagName("img")[0].src = songs[i].cover;
    element.getElementsByClassName("songname")[0].innerText = songs[i].songname;
})

masterplay.addEventListener("click", () => {
    if (audioelement.paused || audioelement.currentTime <= 0) {
        audioelement.play();
        masterplay.classList.remove("fa-circle-play");
        masterplay.classList.add("fa-circle-pause");
        gif.style.opacity = 1;
    } else {
        audioelement.pause();
        masterplay.classList.remove("fa-circle-pause");
        masterplay.classList.add("fa-circle-play");
        
        gif.style.opacity = 0;

    }
})

audioelement.addEventListener("timeupdate", () => {
    let progres = parseInt((audioelement.currentTime / audioelement.duration) * 100);
    bar.value = progres;
})

bar.addEventListener("change", () => {
    audioelement.currentTime = bar.value * audioelement.duration / 100;

})
let makeall = () => {
    Array.from(document.getElementsByClassName("songitemplay")).forEach((element) => {
        
            element.classList.remove("fa-circle-pause");
            element.classList.add("fa-circle-play");
        
    })

}
Array.from(document.getElementsByClassName("songitemplay")).forEach((element) => {
    element.addEventListener("click", (e) => {
        songjon.innerText= songs[songindex].songname;
        
        songindex = parseInt(e.target.id);
        
            
            
            audioelement.src = `song/${songindex + 1}.mp3`;
            audioelement.currentTime = 0;
            audioelement.play();
            makeall();
            e.target.classList.remove("fa-circle-play");
            e.target.classList.add("fa-circle-pause");
            
            
            masterplay.classList.remove("fa-circle-play");
            masterplay.classList.add("fa-circle-pause");
            gif.style.opacity = 1;


        


    })
})

document.getElementById('next').addEventListener('click', ()=>{
    if(songindex>=9){
        songindex = 0
    }
    else{
        songindex += 1;
    }
    audioelement.src = `song/${songindex+1}.mp3`;
    songjon.innerText= songs[songindex].songname;
    audioelement.currentTime = 0;
    audioelement.play();
    masterplay.classList.remove('fa-play-circle');
    masterplay.classList.add('fa-pause-circle');

})

document.getElementById('previous').addEventListener('click', ()=>{
    if(songindex<=0){
        songindex = 0
    }
    else{
        songindex -= 1;
    }
    audioelement.src = `song/${songindex+1}.mp3`;
    songjon.innerText= songs[songindex].songname;
    audioelement.currentTime = 0;
    audioelement.play();
    masterplay.classList.remove('fa-play-circle');
    masterplay.classList.add('fa-pause-circle');
})

  






// audioelement.play();
;
