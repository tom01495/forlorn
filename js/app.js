// card canvas
const card = document.getElementById('card-canvas');
const ctx = card.getContext("2d");

// card controls
const card_controls = document.getElementById('card-controls');

// card input elements
const input_mapping = new Map();
input_mapping.set("image", document.getElementById('card-image'));
input_mapping.set("title", document.getElementById('card-title'));
input_mapping.set("half_action", document.getElementById('card-half-action'));
input_mapping.set("full_action", document.getElementById('card-full-action'));
input_mapping.set("attack", document.getElementById('card-attack'));
input_mapping.set("move", document.getElementById('card-move'));
input_mapping.set("hp", document.getElementById('card-hp'));

// card font
const card_font = new FontFace("card-font", 'url("/css/font/Norse.otf")');
const card_font_bold = new FontFace("card-font-bold", 'url("/css/font/Norse-Bold.otf")');
document.fonts.add(card_font);
document.fonts.add(card_font_bold);

// create card
async function createCard() {
  // create card
  ctx.reset();

  /* IMAGE MAIN */
  ctx.drawImage(await uploadImage(input_mapping.get("image"), "img/wolf_nobackground.png"), 100, 0, 400, 500);

  /* AREAS */
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, 100, 700);
  ctx.fillRect(0, 500, 500, 200);

  /* IMAGE SYMBOL */
  //ctx.drawImage(await setImage("img/heart.png"), 20, 20, 60, 60);

  /* AREAS BORDERS */
  ctx.fillStyle = "#FFF";
  ctx.strokeStyle = "#FFF";
  ctx.lineWidth = 2;

  ctx.fillRect(100, 500, 400, 2);
  ctx.fillRect(100, 0, 2, 700);
  ctx.fillRect(0, 0, 2, 700);

  /* SYMBOL HALF ACTION */
  ctx.beginPath();
  ctx.ellipse(50, 550, 20, 20, 0, 0, Math.PI);
  ctx.fill();

  /* SYMBOL FULL ACTION */
  ctx.beginPath();
  ctx.ellipse(50, 650, 20, 20, 0, 0, 2*Math.PI);
  ctx.fill();

  /* TEXT */
  document.fonts.ready.then(() => {
    ctx.fillStyle = "#FFF";
    ctx.textAlign = "center";

    /* TEXT LEFT */
    fillTextTopdown(ctx, {"hp":0, "attack":0, "move":0}, 50, 250, 80);

    /* TEXT TITLE */
    ctx.font = 50 + "px card-font-bold";
    ctx.rotate(-0.5*Math.PI);
    fillTextWrapped(ctx, input_mapping.get("title").value, -100, 70, 200, 100, 10);
    ctx.rotate(0.5*Math.PI);

    /* TEXT ACTIONS */
    ctx.font = 30 + "px card-font-bold";
    fillTextWrapped(ctx, input_mapping.get("half_action").value, 300, 560, 400, 50);
    ctx.fillRect(120, 600, 360, 1);
    fillTextWrapped(ctx, input_mapping.get("full_action").value, 300, 660, 400, 50);
  });
}

document.addEventListener('DOMContentLoaded', resetCard);
//document.querySelectorAll('#card-controls > * input').forEach((i) => i.addEventListener("change", createCard));
document.querySelectorAll('#card-controls > * input').forEach((i) => i.addEventListener("input", createCard));

/* ============================================================= */
/* BUTTONS */

function resetCard() {
  card_controls.reset();
  createCard();
}

function saveCard() {
  const link = document.createElement("a");
  link.href = card.toDataURL("image/png");
  link.download = "FORLORNcard_" + input_mapping.get("title").value.toLowerCase().replace(" ", "_") + ".png";
  link.click();
}

document.getElementById('card-reset').addEventListener('click', resetCard);
document.getElementById('card-save').addEventListener('click', saveCard);

/* ============================================================= */
/* ============================================================= */
/* HELPER FUNCTIONS */

// upload image - create the initial image
const image = new Image();
image.id = "dummy-image";
image.hidden = true;
document.body.appendChild(image);

// upload image
async function uploadImage(input_image, default_image_src) {
  const uploadImage = document.getElementById("dummy-image");
  const image_src = input_image.files.length === 0 ? default_image_src : URL.createObjectURL(input_image.files[0]);

  if(uploadImage.src == image_src) {
    return uploadImage;
  } else return new Promise((resolve, reject) => {
    uploadImage.onload = () => resolve(uploadImage);
    uploadImage.onerror = reject;
    uploadImage.src = image_src;
  });
}

// set image
async function setImage(image_src) {
  const setImage = document.getElementById("dummy-image");
  if(setImage.src == image_src) {
    return setImage;
  } else return new Promise((resolve, reject) => {
    setImage.onload = () => resolve(setImage);
    setImage.onerror = reject;
    setImage.src = image_src;
  });
}

// fill text wrapped
function fillTextWrapped(ctx, s, x, y, maxWidth, maxHeight, maxCharacters = 30) {
  const s_wrapped = s.replace(new RegExp(`(?![^\\n]{1,${maxCharacters}}$)([^\\n]{1,${maxCharacters}})\\s`, 'g'), '$1\n').split('\n');
  const half_maxHeight = maxHeight/2;
  var height = -half_maxHeight;

  for(const line of s_wrapped) {
    height += half_maxHeight/s_wrapped.length;
    ctx.fillText(line, x, y + height, maxWidth);
    height += half_maxHeight/s_wrapped.length;
  }
}

// fill text top down
function fillTextTopdown(ctx, list, x, y, maxWidth) {
  var left_y = 0;

  for(const type in list) if(input_mapping.get(type).value) {
    ctx.font = 30 + "px card-font-bold";
    ctx.fillText(type, x, y + left_y, maxWidth);

    ctx.font = 25 + "px card-font-bold";
    const rows = input_mapping.get(type).value.split("/");
    for(const row of rows) {
      ctx.fillText(row, x, y + 25 + left_y, maxWidth);
      left_y += 25;
    }

    left_y += 50;
  }
}
