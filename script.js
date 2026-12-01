
const gallery = document.getElementById("gallery");
const filters = document.getElementById("filters");
const imageCount = document.getElementById("imageCount");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const imageTitle = document.getElementById("imageTitle");
const imagePosition = document.getElementById("imagePosition");

const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const images = [
    {
        src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000",
        title: "Mountain Escape",
        category: "mountains"
    },
    {
        src: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1000",
        title: "Golden Sunrise",
        category: "nature"
    },
    {
        src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1000",
        title: "Peaceful Lake",
        category: "nature"
    },
    {
        src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000",
        title: "Mountain Reflection",
        category: "mountains"
    },
    {
        src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1000",
        title: "Forest Journey",
        category: "nature"
    },
    {
        src: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1000",
        title: "Ocean Waves",
        category: "ocean"
    },
    {
        src: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1000",
        title: "Night Sky",
        category: "nature"
    },
    {
        src: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1000",
        title: "Modern Architecture",
        category: "architecture"
    },
    {
        src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1000",
        title: "Tropical Beach",
        category: "ocean"
    }
];

let currentIndex = 0;
let visibleImages = [...images];

function displayImages(category = "all") {
    gallery.innerHTML = "";

    visibleImages = images.filter((image) => {
        return category === "all" || image.category === category;
    });

    visibleImages.forEach((image, index) => {
        const card = document.createElement("div");
        card.className = "gallery-item";

        const img = document.createElement("img");
        img.src = image.src;
        img.alt = image.title;
        img.loading = "lazy";

        const overlay = document.createElement("div");
        overlay.className = "image-overlay";

        const title = document.createElement("h3");
        title.textContent = image.title;

        const categoryLabel = document.createElement("span");
        categoryLabel.textContent = image.category.toUpperCase();

        overlay.append(title, categoryLabel);
        card.append(img, overlay);

        card.addEventListener("click", () => {
            openLightbox(index);
        });

        gallery.appendChild(card);
    });

    imageCount.textContent =
        `${String(visibleImages.length).padStart(2, "0")} PHOTOGRAPHS`;
}

filters.addEventListener("click", (event) => {
    const button = event.target.closest(".filter-btn");

    if (!button) return;

    document.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    displayImages(button.dataset.filter);
});

function openLightbox(index) {
    currentIndex = index;
    updateLightbox();

    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    closeBtn.focus();
}

function updateLightbox() {
    const image = visibleImages[currentIndex];

    if (!image) return;

    lightboxImage.src = image.src;
    lightboxImage.alt = image.title;
    imageTitle.textContent = image.title;

    imagePosition.textContent =
        `${String(currentIndex + 1).padStart(2, "0")} / ${String(visibleImages.length).padStart(2, "0")}`;
}

function showNextImage() {
    currentIndex = (currentIndex + 1) % visibleImages.length;
    updateLightbox();
}

function showPreviousImage() {
    currentIndex =
        (currentIndex - 1 + visibleImages.length) % visibleImages.length;

    updateLightbox();
}

function closeLightbox() {
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

nextBtn.addEventListener("click", showNextImage);
prevBtn.addEventListener("click", showPreviousImage);
closeBtn.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("active")) return;

    if (event.key === "ArrowRight") {
        showNextImage();
    }

    if (event.key === "ArrowLeft") {
        showPreviousImage();
    }

    if (event.key === "Escape") {
        closeLightbox();
    }
});

displayImages();
