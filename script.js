let images = document.querySelectorAll(".gallery img");
let lightbox = document.getElementById("lightbox");
let lightboxImg = document.getElementById("lightbox-img");
let currentIndex = 0;


images.forEach((img, index) => {
  img.addEventListener("click", () => {
    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
    currentIndex = index;
  });
});


function closeLightbox() {
  lightbox.style.display = "none";
}


function changeSlide(n) {
 
  let visibleImages = Array.from(images).filter(img => img.parentElement.style.display !== "none");

  
  let currentVisibleIndex = visibleImages.indexOf(images[currentIndex]);

 
  currentVisibleIndex += n;
  if (currentVisibleIndex >= visibleImages.length) currentVisibleIndex = 0;
  if (currentVisibleIndex < 0) currentVisibleIndex = visibleImages.length - 1;

 
  currentIndex = Array.from(images).indexOf(visibleImages[currentVisibleIndex]);
  lightboxImg.src = images[currentIndex].src;
}


function filterSelection(category) {
  images.forEach(img => {
    if (category === "all" || img.parentElement.dataset.category === category) {
      img.parentElement.style.display = "inline-block";
    } else {
      img.parentElement.style.display = "none";
    }
  });
}
