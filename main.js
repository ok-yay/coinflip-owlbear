import "./style.css";
import OBR from "@owlbear-rodeo/sdk";
import { setupContextMenu } from "./contextMenu";
import { setupBigSuck } from "./bigSuck";

document.querySelector("#app").innerHTML = `
  <div>
    <button style="height: 50px; width: 200px;" id="flipthecoin">FLIP</button>
  </div>
`;
let time = Date.now();

OBR.onReady(() => {
  OBR.broadcast.onMessage("coinflip.event", (event) => {
    time = Date.now();
  });
  //setupContextMenu();
  time = Date.now();
  setupBigSuck();
  document.getElementById("flipthecoin").addEventListener("click", () => {
    if (Date.now() - time < 3500) {
      return;
    }
    time = Date.now();
    let widthOfHeads = 0;
    let widthOfTails = 0;
    /*
    OBR.popover.getWidth("coinflip.event.heads").then((data) => {
      widthOfHeads = data;
      console.log(data);
    })
    .catch((error) => {
      widthOfHeads = 1000;
    });

    OBR.popover.getWidth("coinflip.event.tails").then((data) => {
      widthOfTails = data;
      console.log(data);
    })
    .catch((error) => {
      widthOfTails = 1000;
    });
    console.log(widthOfHeads);
    console.log(widthOfTails);
    console.log(widthOfHeads > 0 || widthOfTails > 0);
    if (widthOfHeads > 0 || widthOfTails > 0) {
      console.log("goog");
      return;
    }
    */
    if (Math.random() > 0.5) {
      OBR.broadcast.sendMessage("coinflip.event", "heads", { destination: "ALL"});
    } else {
      OBR.broadcast.sendMessage("coinflip.event", "tails", { destination: "ALL"});
    }
  });
});