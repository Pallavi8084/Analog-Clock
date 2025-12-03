let hour=document.getElementById("hour");   
let minute=document.getElementById("minute");   
let second=document.getElementById("second");
let tick = document.getElementById("tickSound");
let lastSecond = -1;

function display(time){
    let date=new Date();
    let hr=date.getHours();
    let min=date.getMinutes();
    let sec=date.getSeconds();
    let ms = date.getMilliseconds();

    let hrotation=30*hr + min/2 + sec/120 ;
    let mrotation=6*min + sec/10 ;
    let srotation=6*sec ;

    hour.style.transform=`rotate(${hrotation}deg)`;
    minute.style.transform=`rotate(${mrotation}deg)`;
    second.style.transform=`rotate(${srotation}deg)`;

    if (sec !== lastSecond) {
        tick.currentTime = 0;
        tick.play();
        lastSecond = sec;
    }
    
}
setInterval(display,1000);

// NIGHT MODE TOGGLE
let toggleBtn = document.getElementById("modeToggle");
let isNight = false;

toggleBtn.addEventListener("click", () => {
    isNight = !isNight;

    if (isNight) {
        document.body.classList.add("night");
        document.querySelector(".container").classList.add("night");
        document.querySelector(".clock").classList.add("night");

        document.querySelectorAll(".hand").forEach(h => h.classList.add("night"));

        toggleBtn.textContent = "☀️ Day Mode";
    } else {
        document.body.classList.remove("night");
        document.querySelector(".container").classList.remove("night");
        document.querySelector(".clock").classList.remove("night");

        document.querySelectorAll(".hand").forEach(h => h.classList.remove("night"));

        toggleBtn.textContent = "🌙 Night Mode";
    }
});
