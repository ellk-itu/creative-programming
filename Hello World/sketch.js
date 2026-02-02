/**
 * @typedef BrickVariation
 * @prop {number} minHeight the minimum height of the brick
 * @prop {number} minWidth the minimum width of the brick
 * @prop {number} maxHeight the maximum height of the brick
 * @prop {number} maxWidth the maximum width of the brick
 *
 * @typedef RotationVariation
 * @prop {number} min minimum rotation of the bricks
 * @prop {number} max maximum rotation of the bricks (in both directions)
 *
 * @typedef BrickOptions
 * @prop {BrickVariation} brickVariation The variation on the bricks size
 * @prop {RotationVariation} rotationVariation Variation of the rotation of the bricks
 * @prop {p5.Color} colorValue The color of the bricks
 * @prop {int} gap the gap between the bricks in pixels
 */

/**
 * Creates a brick image from options provided
 * @param {BrickOptions} options
 * @returns {p5.Graphics} Image buffer containing the brick drawing
 *
 * @example
 * const buffer = createBricks({colorValue: "#fff"});
 * image(buffer, 0, 0);
 */
const createBricks = (options) => {
  // Default options if none or partial options provided
  const DEFAULT_OPTIONS = {
    brickVariation: {
      minHeight: 100,
      minWidth: 150,
      maxHeight: 110,
      maxWidth: 200,
    },
    rotationVariation: {
      min: 0,
      max: 1,
    },
    colorValue: "#f7f5f3",
    gap: 20,
  };

  // Options concatted with default options
  const { brickVariation, rotationVariation, colorValue, gap } = Object.assign(
    {},
    DEFAULT_OPTIONS,
    options,
  );

  const canvasBuffer = createGraphics(windowWidth, windowHeight);

  // Set globals
  canvasBuffer.rectMode(CENTER);
  canvasBuffer.angleMode(DEGREES);

  let currentX = 0;
  let currentY = brickVariation.maxHeight / 2; // The middle of the max height
  let even = true;

  while (currentY < windowHeight + brickVariation.maxHeight / 2) {
    while (currentX < windowWidth) {
      let randomBrickSize = {
        height: random(brickVariation.minHeight, brickVariation.maxHeight),
        width: random(brickVariation.minWidth, brickVariation.maxWidth),
      };

      const rotationDir = random([-1, 1]);
      const randomRotation =
        random(rotationVariation.min, rotationVariation.max) * rotationDir;

      canvasBuffer.push();

      canvasBuffer.noStroke();
      canvasBuffer.color(colorValue);
      canvasBuffer.translate(currentX + randomBrickSize.width / 2, currentY);
      canvasBuffer.rotate(randomRotation);
      canvasBuffer.rect(0, 0, randomBrickSize.width, randomBrickSize.height);

      canvasBuffer.pop();

      currentX += JSON.parse(JSON.stringify(randomBrickSize.width)) + gap;
    }
    currentX = even ? 0 : -brickVariation.maxWidth / 2;
    currentY += brickVariation.maxHeight + gap;
    even = !even;
  }

  return canvasBuffer;
};

/**
 * Creates a styalized image frame with text underneath
 * @param {p5.Image} imageObject The actual image
 * @param {{x: number, y: number}} position Position of the image on the canvas
 * @param {String} imageText Text to put underneath
 * @returns {p5.Graphics} Image graphics object
 * 
 * @example 
 * loadImage("assets/me.jpg", (image) => {
    image.resize(200, 0);
    selfPortrait = framedImage(image, {
      x: windowWidth / 2,
      y: windowHeight / 2,
    }, "This is me");
  });
 */
const framedImage = (imageObject, position, imageText) => {
  const buffer = createGraphics(windowWidth, windowHeight);

  buffer.rectMode(CENTER);
  buffer.imageMode(CENTER);
  buffer.angleMode(DEGREES);
  buffer.noStroke();
  buffer.translate(position.x, position.y);
  buffer.push();
  buffer.rotate(random(-2, 2));
  buffer.fill("#56524c");
  buffer.rect(0, 0, imageObject.width + 40, imageObject.height + 40);
  buffer.image(imageObject, 0, 0);
  buffer.fill("#f34700");
  buffer.ellipseMode(CENTER);
  buffer.circle(0, -imageObject.height / 2 - 15, 20);
  buffer.pop();
  buffer.textAlign(CENTER);
  buffer.textSize(24);
  buffer.textFont(font);
  buffer.text(imageText, 0, imageObject.height / 2 + 50);

  return buffer;
};

let bricks;
let selfPortrait;
let parker;
let lila;
let font;

window.preload = () => {
  font = loadFont("assets/Pacifico-Regular.ttf");
};

// Explicitly defining the functions in global scope cause i've defined this to
// be a module file so i can do imports
window.setup = () => {
  createCanvas(windowWidth, windowHeight);

  pixelDensity();

  bricks = createBricks();
  loadImage("assets/me.jpg", (image) => {
    image.resize(200, 0);
    selfPortrait = framedImage(image, {
      x: windowWidth / 2,
      y: windowHeight / 2,
    });
  });
  loadImage("assets/parker.jpg", (image) => {
    image.resize(200, 0);
    parker = framedImage(image, { x: 800, y: 600 }, "Parker \n My boyfriend");
  });
  loadImage("assets/lila.jpg", (image) => {
    image.resize(200, 0);
    lila = framedImage(image, { x: 1700, y: 400 }, "Lila <3");
  });
};

window.draw = () => {
  background("#e2ddd9");

  image(bricks, 0, 0);

  if (selfPortrait) image(selfPortrait, 0, 0);
  if (parker) image(parker, 0, 0);
  if (lila) image(lila, 0, 0);

  push();
  textAlign(CENTER);
  textSize(100);
  textFont(font);
  text("This is me", windowWidth / 2, 500);
  pop();
};
