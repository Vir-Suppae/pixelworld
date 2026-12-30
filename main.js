import kaplay from "https://unpkg.com/kaplay@3001.0.19/dist/kaplay.mjs";

kaplay({
  width: 128,
  height: 96,
  letterbox: true,
  background: "#8888cc",
  buttons: {
    jump: {
      keyboard: ["space", "up", "w"],
    },
    left: {
      keyboard: ["left", "a"],
    },
    right: {
      keyboard: ["right", "d"],
    },
  },
});
setGravity(16);

scene("game", () => {
  addLevel([
    "                ",
    "                ",
    "                ",
    "                ",
    "                ",
    "      $ $ $     ",
    "                ",
    "      #####     ",
    "p              @",
    "##  #xxxxxxx####",
    "##  ############",
    "##  ############",
  ], {
    tileWidth: 8,
    tileHeight: 8,
    tiles: {
      "#": () => [
        rect(8,8),
        color("#44cc44"),
        area(),
        body({isStatic: true,}),
      ],
      "x": () => [
        rect(8,7),
        pos(0,1),
        color("#fb0046"),
        area(),
        "kill",
      ],
      "$": () => [
        rect(8,8),
        color("#ddbb22"),
        area(),
        "coin",
      ],
      "@": () => [
        rect(8,8),
        color("#88ffcc"),
        area(),
        "warp",
      ],
      "p": () => [
        rect(8,8),
        color("#cccccc"),
        area(),
        body({jumpForce: 24}),
        "player",
      ],
    },
  });

  let player = get("player", {recursive: true})[0];

  onUpdate(() => {
    isButtonDown("jump") && player.isGrounded() && player.jump();

    let direction = 0;
    if (isButtonDown("left"))  --direction;
    if (isButtonDown("right")) ++direction;

    player.vel.x = direction * 32;
  });

  onCollide("player", "kill", () => {
    go("game");
  });

  onCollide("player", "coin", (p, c) => {
    c.destroy();
  });

  onCollide("player", "warp", () => {
    document.body.innerHTML = "<h1 style=\"color:white;\">YOU WIN!!</h1>";
  });
});
go("game");
