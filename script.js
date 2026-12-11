
const galleryItems = document.querySelectorAll(".gallery-item");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const caption = document.getElementById("caption");
const counter = document.getElementById("counter");

const closeBtn = document.getElementById("close");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

const filterButtons = document.querySelectorAll(".filter");

let visibleImages = [];
let currentIndex = 0;

// Get currently visible images

function updateVisibleImages() {
    visibleImages = Array.from(galleryItems).filter(
        item => !item.classList.contains("hide")
    );
}

// Open lightbox

function openLightbox(index) {
    updateVisibleImages();

    currentIndex = index;
    showImage();

    lightbox.classList.add("show");
}

// Display selected image

function showImage() {
    const item = visibleImages[currentIndex];

    const img = item.querySelector("img");
    const title = item.querySelector("h3");

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    caption.textContent = title.textContent;

    counter.textContent =
        `${currentIndex + 1} / ${visibleImages.length}`;
}

// Next image

function nextImage() {
    currentIndex++;

    if (currentIndex >= visibleImages.length) {
        currentIndex = 0;
    }

    showImage();
}

// Previous image

function prevImage() {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = visibleImages.length - 1;
    }

    showImage();
}

// Close lightbox

function closeLightbox() {
    lightbox.classList.remove("show");
}

// Gallery image click

galleryItems.forEach(item => {
    item.addEventListener("click", () => {
        updateVisibleImages();

        const index = visibleImages.indexOf(item);

        openLightbox(index);
    });
});

// Button events

nextBtn.addEventListener("click", nextImage);
prevBtn.addEventListener("click", prevImage);
closeBtn.addEventListener("click", closeLightbox);

// Click outside image to close

lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Keyboard navigation

document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("show")) return;

    if (e.key === "ArrowRight") nextImage();

    if (e.key === "ArrowLeft") prevImage();

    if (e.key === "Escape") closeLightbox();
});

// Category filters

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const category = button.dataset.category;

        galleryItems.forEach(item => {

            if (
                category === "all" ||
                item.dataset.category === category
            ) {
                item.classList.remove("hide");
            } else {
                item.classList.add("hide");
            }

        });

        updateVisibleImages();
    });
});

// Initial setup

updateVisibleImages();
