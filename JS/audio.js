const startSound = new Audio("assets/AUDIO/LegoBlue.mp3");
startSound.volume = 0.6;

startBtn.addEventListener("click", () => {

    startSound.currentTime = 0;
    startSound.play();

    // resto del código...

});