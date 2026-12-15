// 1. Automatic Slideshow
let slideIndex = 0;
showSlides();

function showSlides() {
    const slides = document.getElementsByClassName("mySlides");
    const dots = document.getElementsByClassName("dot");

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    for (let i = 0; i < dots.length; i++) {
        dots[i].classList.remove("active-dot");
    }

    slides[slideIndex - 1].style.display = "block";
    dots[slideIndex - 1].classList.add("active-dot");

    // Tukar gambar setiap 3.5 saat
    setTimeout(showSlides, 3500);
}

// 2. Collapsible Section (FAQ Accordion)
const collapsibles = document.getElementsByClassName("collapsible");

for (let i = 0; i < collapsibles.length; i++) {
    collapsibles[i].addEventListener("click", function () {
        this.classList.toggle("active");
        const content = this.nextElementSibling;

        if (content.style.maxHeight) {
            content.style.maxHeight = null;
        } else {
            content.style.maxHeight = content.scrollHeight + "px";
        }
    });
}

// 3. Progress Bar (Animasi Scroll & Bucket List Goals)
window.addEventListener("scroll", () => {
    // Bar kemajuan skrol halaman di bahagian atas
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById("scrollProgressBar").style.width = scrolled + "%";
});

// Jalankan animasi bar kemajuan matlamat apabila halaman dimuatkan
window.addEventListener("DOMContentLoaded", () => {
    const progressFills = document.querySelectorAll(".progress-fill");
    progressFills.forEach(bar => {
        const targetWidth = bar.getAttribute("data-width");
        setTimeout(() => {
            bar.style.width = targetWidth;
        }, 300);
    });
});

// 4. Form Submission Feedback
document.getElementById("signupForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("fullname").value;
    const feedback = document.getElementById("formMessage");
    feedback.textContent = `Welcome aboard, ${name}! You have successfully joined the Travel Club.`;
    this.reset();
});