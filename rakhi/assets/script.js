/* =========================================================
   BROTHER RAKSHA BANDHAN WEBSITE - PHOTO SETTINGS
   =========================================================
   Put your 11 photos in:

   assets/photos/

   Rename them exactly:

   image1.jpg  -> Opening page / Gift 1 photo
   image2.jpg  -> Gift 2 memory 1
   image3.jpg  -> Gift 2 memory 2
   image4.jpg  -> Gift 2 memory 3
   image5.jpg  -> Gift 2 memory 4
   image6.jpg  -> Gift 2 memory 5
   image7.jpg  -> Gift 2 memory 6
   image8.jpg  -> Gift 2 memory 7
   image9.jpg  -> Gift 2 memory 8
   image10.jpg -> Gift 2 memory 9
   image11.jpg -> Gift 2 memory 10

   You can use PNG instead, but then change .jpg below to .png.
   ========================================================= */

const GIFT1_PHOTO = "assets/photos/image1.jpg";

const MEMORY_PHOTOS = [
  "assets/photos/image2.jpg",
  "assets/photos/image3.jpg",
  "assets/photos/image4.jpg",
  "assets/photos/image5.jpg",
  "assets/photos/image6.jpg",
  "assets/photos/image7.jpg",
  "assets/photos/image8.jpg",
  "assets/photos/image9.jpg",
  "assets/photos/image10.jpg",
  "assets/photos/image11.jpg"
];

const PLACEHOLDER_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300">
  <rect width="300" height="300" fill="#F6D5C9"/>
  <text x="50%" y="44%" font-family="Poppins, sans-serif"
    font-size="42" fill="#5C1F16" text-anchor="middle">📷</text>
  <text x="50%" y="60%" font-family="Poppins, sans-serif"
    font-size="15" fill="#5C1F16" text-anchor="middle">Add image</text>
</svg>`;

const PLACEHOLDER_IMG =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(PLACEHOLDER_SVG);

const gift1Photo = document.getElementById("gift1Photo");
const grid = document.getElementById("memoryGrid");
const pins = ["📌", "🧷", "📎"];

// ---------------------------------------------------------
// GIFT 1: image1.jpg
// ---------------------------------------------------------
gift1Photo.src = GIFT1_PHOTO;

gift1Photo.onerror = function () {
  this.src = PLACEHOLDER_IMG;
};

// ---------------------------------------------------------
// GIFT 2: image2.jpg through image11.jpg
// ---------------------------------------------------------
MEMORY_PHOTOS.forEach((src, index) => {
  const frame = document.createElement("div");
  frame.className = "memory-frame";

  const pin = document.createElement("span");
  pin.className = "pin";
  pin.textContent = pins[index % pins.length];

  const img = document.createElement("img");
  img.src = src;
  img.alt = `Memory ${index + 1}`;

  img.onerror = function () {
    this.src = PLACEHOLDER_IMG;
  };

  frame.appendChild(pin);
  frame.appendChild(img);
  grid.appendChild(frame);
});

// ---------------------------------------------------------
// NAVIGATION
// ---------------------------------------------------------
function goTo(id) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  const target = document.getElementById(id);

  if (target) {
    target.classList.add("active");
  }

  const backBtn = document.getElementById("backBtn");

  const showBack = [
    "screen-gift1",
    "screen-gift2",
    "screen-gift3",
    "screen-gifts"
  ].includes(id);

  backBtn.classList.toggle("show", showBack);

  if (id === "screen-gifts") {
    backBtn.classList.remove("show");
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// ---------------------------------------------------------
// GIFT OPENING ANIMATION
// ---------------------------------------------------------
function openGift(el, targetId) {
  el.classList.add("opened");
  el.disabled = true;

  setTimeout(() => {
    goTo(targetId);
    el.disabled = false;
    el.classList.remove("opened");
  }, 420);
}
