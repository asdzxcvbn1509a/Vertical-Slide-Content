const slideContainer = document.querySelector(".slider-container");
const slideRight = document.querySelector(".right-content");
const slideLeft = document.querySelector(".left-content");
const upButton = document.querySelector(".up-button");
const downButton = document.querySelector(".down-button");

const slideLength = slideRight.querySelectorAll("div").length;

let activeIndex = 0;
let isTransitioning = false;
let touchStartY = 0;
let touchStartX = 0;

upButton.addEventListener("click", () => changeImage("up"));
downButton.addEventListener("click", () => changeImage("down"));

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp") changeImage("up");
  if (e.key === "ArrowDown") changeImage("down");
});

document.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    if (e.deltaY > 0) {
      changeImage("down");
    } else if (e.deltaY < 0) {
      changeImage("up");
    }
  },
  { passive: false },
);

slideContainer.addEventListener("touchstart", (e) => {
  touchStartY = e.touches[0].clientY;
  touchStartX = e.touches[0].clientX;
});

slideContainer.addEventListener("touchend", (e) => {
  const touchEndY = e.changedTouches[0].clientY;
  const touchEndX = e.changedTouches[0].clientX;
  const diffY = touchStartY - touchEndY;
  const diffX = touchStartX - touchEndX;

  if (Math.abs(diffY) > Math.abs(diffX) && Math.abs(diffY) > 50) {
    if (diffY > 0) {
      changeImage("down");
    } else {
      changeImage("up");
    }
  }
});

function changeImage(direction) {
  if (isTransitioning) return;

  isTransitioning = true;
  const slideHeight = slideContainer.clientHeight;

  if (direction === "down") {
    activeIndex++;
    if (activeIndex > slideLength - 1) {
      activeIndex = 0;
    }
  } else if (direction === "up") {
    activeIndex--;
    if (activeIndex < 0) {
      activeIndex = slideLength - 1;
    }
  }

  slideLeft.style.transform = `translateY(-${activeIndex * slideHeight}px)`;
  slideRight.style.transform = `translateY(-${activeIndex * slideHeight}px)`;

  setTimeout(() => {
    isTransitioning = false;
  }, 1000);
}

window.addEventListener("resize", () => {
  const slideHeight = slideContainer.clientHeight;
  slideLeft.style.transform = `translateY(-${activeIndex * slideHeight}px)`;
  slideRight.style.transform = `translateY(-${activeIndex * slideHeight}px)`;
});
