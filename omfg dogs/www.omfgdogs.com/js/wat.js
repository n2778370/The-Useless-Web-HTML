const omfgaudio = document.getElementById("omfgaudio");
const KONAMI_CODE = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
let keyBuffer = [];
let videoActive = false;

function openVideo() {
  omfgaudio.pause();
  const videoWrapper = document.createElement("div");
  videoWrapper.id = "video-wrapper";
  videoWrapper.style.position = "fixed";
  videoWrapper.style.top = "40%";
  videoWrapper.style.left = "50%";
  videoWrapper.style.transform = "translate(-50%, -50%) scale(1.5)";
  videoWrapper.style.zIndex = "1000";
  
  const video = document.createElement("video");
  video.id = "stormvind";
  video.className = "centre";
  video.autoplay = true;
  video.controls = true;
  video.loop = true;
  
  const source = document.createElement("source");
  source.src = "stormvind.webm";
  source.type = "video/webm";
  video.appendChild(source);
  
  videoWrapper.appendChild(video);
  
  const closeButton = document.createElement("button");
  closeButton.id = "video-close";
  closeButton.textContent = "X";
  closeButton.style.position = "absolute";
  closeButton.style.top = "5px";
  closeButton.style.right = "5px";
  closeButton.style.fontSize = "16px";
  closeButton.style.backgroundColor = "rgba(0, 0, 0, 0.7)";
  closeButton.style.color = "#fff";
  closeButton.style.border = "none";
  closeButton.style.cursor = "pointer";
  closeButton.style.padding = "5px";
  closeButton.style.zIndex = "10";
  
  closeButton.addEventListener("click", closeVideo);
  
  videoWrapper.appendChild(closeButton);
  
  document.body.appendChild(videoWrapper);
  videoActive = true;
}

function closeVideo() {
  const videoWrapper = document.getElementById("video-wrapper");
  if (videoWrapper) {
    videoWrapper.remove();
  }
  omfgaudio.play();
  videoActive = false;
}

window.addEventListener("keydown", function(e) {
  keyBuffer.push(e.keyCode);
  if (keyBuffer.length > KONAMI_CODE.length) {
    keyBuffer.shift();
  }
  if (KONAMI_CODE.every((code, i) => keyBuffer[i] === code)) {
    if (!videoActive) {
      openVideo();
    } else {
      closeVideo();
    }
    keyBuffer = [];
  }
}, true);
