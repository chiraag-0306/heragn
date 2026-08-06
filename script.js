const button = document.getElementById("openPoetry");
const poem = document.getElementById("poemContainer");

if(button && poem){

    button.addEventListener("click",function(){

        button.style.display="none";
        poem.style.display="block";

    });

}
const audio = document.querySelector("audio");
const afterSong = document.getElementById("afterSong");

if(audio && afterSong){

    audio.addEventListener("ended", function(){

        afterSong.style.display = "block";

        afterSong.scrollIntoView({
            behavior: "smooth"
        });

    });

}