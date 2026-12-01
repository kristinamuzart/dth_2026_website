
// Global variables

const articles = Array.from(document.getElementsByClassName("carouselArt"));
const btnLeft = document.getElementById("carouselBtnLeft");
const btnRight = document.getElementById("carouselBtnRight");

let artInFocus;

articles.forEach((art) => {
  if (!art.classList.contains("outOfFocusArt")) {
    artInFocus = art.dataset.artid;
  }
});

const featureArt = (i) => {
  const carousel = document.getElementById("carouselMain");
  const total = articles.length;

  const selectedIndex = articles.findIndex(
    (art) => art.dataset.artid == i
  );

  if (selectedIndex === -1) return;

  const leftArticle = articles[(selectedIndex - 1 + total) % total];
  const centerArticle = articles[selectedIndex];
  const rightArticle = articles[(selectedIndex + 1) % total];

  articles.forEach((art) => {
    art.style.display = "none";
    art.classList.add("outOfFocusArt");
    art.classList.remove("inFocusArt");
  });

  [leftArticle, centerArticle, rightArticle].forEach((art) => {
    art.style.display = "";
  });

  centerArticle.classList.remove("outOfFocusArt");
  centerArticle.classList.add("inFocusArt");

  carousel.append(leftArticle, centerArticle, rightArticle);
};

const moveCarousel = (e, direction) => {
  const currentIndex = articles.findIndex(
    (art) => art.dataset.artid == artInFocus
  );

  if (currentIndex === -1) return;

  let nextIndex;

  if (direction === "next") {
    nextIndex = (currentIndex + 1) % articles.length;
  } else {
    nextIndex = (currentIndex - 1 + articles.length) % articles.length;
  }

  artInFocus = articles[nextIndex].dataset.artid;
  featureArt(artInFocus);
};

if (btnLeft && btnRight) {
  btnLeft.addEventListener("click", (e) => moveCarousel(e, "prev"));
  btnRight.addEventListener("click", (e) => moveCarousel(e, "next"));
}

if (artInFocus !== undefined) {
  featureArt(artInFocus);
}
