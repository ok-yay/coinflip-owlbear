import OBR from "@owlbear-rodeo/sdk";

const ID = "com.bigsuck.howthiswork";

export async function setupContextMenu() {
  OBR.contextMenu.create({
    id: `${ID}/context-menu`,
    icons: [
      {
        icon: "/icon.svg",
        label: "big suck",
        filter: {
          every: [{ key: "layer", value: "CHARACTER" }],
        },
      },
    ],
    onClick() {
      if (Math.random() > 0.5) {
        OBR.broadcast.sendMessage("coinflip.event", "heads", { destination: "ALL"});
      } else {
        OBR.broadcast.sendMessage("coinflip.event", "tails", { destination: "ALL"});
      }
    },
  });
}