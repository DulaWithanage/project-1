// messages + images
const moments = [
    { text: "Before you start playing, please wear your glasses. I want your eyes safe..you stare at the screen too long already 🎮💞.", img: "images/pic6.jpg" },
    { text: "I'm proud of you 😘.", img: "images/pic2.jpg" },
    { text: "Rest well. Your health is more important than anything 💗.", img: "images/pic3.jpg" },
    { text: "Don't forget to drink water🤗.", img: "images/pic4.jpg" },
    { text: "Your effort matters even if nobody said it 😌.", img: "images/pic5.jpg" },
    { text: "I'm always here for you 💞.", img: "images/pic1.jpg" },
    { text: "I want you more than any blue sky 💙.", img: "images/pic7.jpg" },
    { text: "I Love you 💖 more than you think", img: "images/pic8.jpg" },
    { text: "You are my strong man 💪.", img: "images/pic9.jpg" }
];

const secretMessage = "I made this because you are important to me.";

// click sound
const clickSound = document.getElementById("clickSound");

function playClick(){
    clickSound.currentTime = 0;
    clickSound.play();
}

// random message function
function randomMessage() {
    const random = Math.floor(Math.random() * moments.length);
    document.getElementById("message").innerText = moments[random].text;
    document.getElementById("photo").src = moments[random].img;
}

// page load
window.addEventListener("DOMContentLoaded", randomMessage);

// click sound for all buttons
document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", playClick);
});

// button actions
document.getElementById("newBtn").addEventListener("click", randomMessage);

document.getElementById("secretBtn").addEventListener("click", function() {
    document.getElementById("message").innerText = secretMessage;
    document.getElementById("photo").src = "images/pic1.jpg";
});

// music button
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
let playing = false;

musicBtn.addEventListener("click", function() {
    if(!playing){
        music.play();
        musicBtn.innerText = "Pause Music";
        playing = true;
    } else {
        music.pause();
        musicBtn.innerText = "Play Music";
        playing = false;
    }
});




