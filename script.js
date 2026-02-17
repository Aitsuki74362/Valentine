const yesBtn = document.getElementById("yes-button");
const noBtn = document.getElementById("no-button");
const finalText = document.querySelector('.text-1');
const boyImg = document.getElementById('boy-gif');

const screen1 = document.getElementById('screen1');
const screen2 = document.getElementById('screen2');
const screen3 = document.getElementById('screen3');
const seeBtn = document.getElementById('see-something');
const coupleImg = document.getElementById('couple');
const nextBtn = document.getElementById('next-couple');
const audio = document.getElementById('myAudio')

const images = [
    "gifs/image1.jpg",
    "gifs/image2.jpg",
    "gifs/image3.jpg",
    "gifs/image4.jpg",
    "gifs/image5.jpg",
    "gifs/image6.jpg",
    "gifs/image7.jpg",
    "gifs/image8.jpg",
    "gifs/image9.jpg",
    "gifs/image10.jpg",
    "gifs/image11.jpg",
    "gifs/image12.jpg",
    "gifs/image13.jpg",
    "gifs/image14.jpg",
    "gifs/image15.jpg",

];
let index = 0;

// NO button jumps randomly
noBtn.addEventListener("click", () => {
  const min = 100;
  const max = 300;
  const distance = Math.random() * (max - min) + min;
  const angle = Math.random() * Math.PI * 2;
  const moveX = Math.cos(angle) * distance;
  const moveY = Math.sin(angle) * distance;

  noBtn.style.position = "absolute";
  noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
  noBtn.style.transition = "transform 0.3s ease";
  audio.src = 'gifs/no.wav'
  audio.play();
});

// YES button click
yesBtn.addEventListener("click", () => {
  finalText.textContent = "Yay! 💖";
  boyImg.src = "gifs/yay.jpg";
  audio.src = 'gifs/retro_sound.wav'
  audio.currentTime = 0;
  audio.play();

  // Move to next screen after short delay
    screen1.style.display = "none";
    screen2.style.display = "block";
});

// See something button
seeBtn.addEventListener("click", () => {
  screen2.style.display = "none";
  screen3.style.display = "block";
  audio.src = 'gifs/retro_sound.wav'
  audio.currentTime = 0;
  audio.play();
});

// Next couple button
nextBtn.addEventListener("click", () => {
  index++;
  if (index >= images.length) index = 0;
  coupleImg.src = images[index];
  audio.currentTime = 0;
  audio.play();
});
