//import "./style.css";
import OBR from "@owlbear-rodeo/sdk";
//import { canPopup } from "./bigSuck.js";

document.querySelector("#flip_tails").innerHTML = `
  <div>
    <video muted width="248" id="coinflip_tails" preload="auto">
      <source src="/coinflip-owlbear/coinflip-webms/tails.webm" type="video/webm" />
    </video>
    <audio id="coinflip_audio">
      <source src="/coinflip-owlbear/coinflip-audio/coinflip.wav" type="audio/wav">
    </audio>
  </div>
`;

const video = document.getElementById('coinflip_tails');
const audio = document.getElementById('coinflip_audio');
let suffering = Date.now();
let initialLoadTime = Date.now();

OBR.onReady(() => {video.play();
  OBR.broadcast.onMessage("coinflip.event", (event) => {
    if (event.data == "tails") {
      OBR.popover.setWidth("coinflip.event.tails",248);
      OBR.popover.setHeight("coinflip.event.tails",628);
      video.hidden = false;
      video.play();
      audio.currentTime = 0;
      audio.play();
      suffering = Date.now();
      console.log("baffling");

    }
  });
});

video.addEventListener('ended', () => {
  // abhorent
  if (Date.now()-suffering < 1000) {
    video.play();
    console.log("Ended early; replaying.");
    return;
  }
  video.hidden = true;
  OBR.popover.setWidth("coinflip.event.tails",0);
  OBR.popover.setHeight("coinflip.event.tails",0);
  if (Date.now() - initialLoadTime > 5000) {
    OBR.notification.show("Tails");
  }
});