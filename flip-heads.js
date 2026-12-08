//import "./style.css";
import OBR from "@owlbear-rodeo/sdk";
//import { canPopup } from "./bigSuck.js";

document.querySelector("#flip_heads").innerHTML = `
  <div>
    <video muted width="248" id="coinflip_heads" preload="auto">
      <source src="/coinflip-owlbear/coinflip-webms/heads.webm" type="video/webm">
    </video>
    <audio id="coinflip_audio">
      <source src="/coinflip-owlbear/coinflip-audio/coinflip.wav" type="audio/wav">
    </audio>
  </div>
`;

const video = document.getElementById('coinflip_heads');
const audio = document.getElementById('coinflip_audio');
let suffering = Date.now();
let initialLoadTime = Date.now();

OBR.onReady(() => {
  OBR.broadcast.onMessage("coinflip.event", (event) => {
    if (event.data == "heads") {
      OBR.popover.setWidth("coinflip.event.heads",248);
      OBR.popover.setHeight("coinflip.event.heads",628);
      video.hidden = false;
      video.play();
      audio.currentTime = 0;
      audio.play();
      suffering = Date.now();
      console.log("truly baffling");
    }
  });
});

video.addEventListener('ended', () => {
  // abhorent but works.
  if (Date.now()-suffering < 1000) {
    video.play();
    console.log("Ended early; replaying.");
    return;
  }
  video.hidden = true;
  OBR.popover.setWidth("coinflip.event.heads",0);
  OBR.popover.setHeight("coinflip.event.heads",0);
  if (Date.now() - initialLoadTime > 5000) {
    OBR.notification.show("Heads");
  }
});