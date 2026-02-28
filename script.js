
let images = [
    "images/image.png",
    "images/image1.png",
    "images/image2.png",
    "images/image3.png",
    "images/image4.png"
];

let currentIndex = 0;
let sliderImage = document.getElementById("slider-image");
function showImage(index) {
    sliderImage.src = images[index];
}

showImage(currentIndex);

function nextImage() {
    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    showImage(currentIndex);
}

function prevImage() {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    showImage(currentIndex);
}

setInterval(function () {
    nextImage();
}, 3000);
