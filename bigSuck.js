import OBR from "@owlbear-rodeo/sdk";
var canPopup = true;
export function setupBigSuck() {
  console.log("so it has popped up");
  OBR.popover.open({
    id: "coinflip.event.heads",
    url: "/coinflip-owlbear/flip-heads/",
    height: 0,
    width: 0,
    anchorOrigin: {horizontal: "LEFT", vertical: "BOTTOM"},
    transformOrigin: {horizontal: "LEFT", vertical: "BOTTOM"},
    disableClickAway: true,
    hidePaper: true,
  });
  OBR.popover.open({
    id: "coinflip.event.tails",
    url: "/coinflip-owlbear/flip-tails/",
    height: 0,
    width: 0,
    anchorOrigin: {horizontal: "LEFT", vertical: "BOTTOM"},
    transformOrigin: {horizontal: "LEFT", vertical: "BOTTOM"},
    disableClickAway: true,
    hidePaper: true,
  });    
}
/*
OBR.broadcast.onMessage("coinflip.event", (event) => {

});

*/