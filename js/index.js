const burger = document.querySelector('.burger');
const menu = document.querySelector('.menu');
burger?.addEventListener('click', () => {
    const open = getComputedStyle(menu).display !== 'none';
    if (open) { menu.style.display = 'none'; }
    else { menu.style.display = 'flex'; menu.style.flexDirection = 'column'; menu.style.gap = '18px'; }
});

const countEl = document.querySelector('.count');
const target = 3240;
let current = 2960;
const step = () => {
    current += Math.ceil((target - current) / 10);
    countEl.textContent = current.toLocaleString();
    if (current < target) requestAnimationFrame(step);
};
requestAnimationFrame(step);
document.querySelectorAll('.career-card').forEach(card => {
    card.addEventListener('click', () => {
        alert(`You selected: ${card.querySelector('h3').innerText}`);
    });
});

document.querySelector(".view-btn").addEventListener("click", () => {
    alert("Redirecting to all jobs page...");
});

const filterButtons = document.querySelectorAll('.filter-buttons button');
const companyCards = document.querySelectorAll('.company-card');

// Filtering Logic
const filterBtns = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".company-card");

filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        // Remove active from others
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const category = btn.dataset.filter;

        cards.forEach(card => {
            if (category === "all" || card.classList.contains(category)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
});
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const filter = button.dataset.filter;
        companyCards.forEach(card => {
            if (filter === 'all' || card.classList.contains(filter)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

function uploadCV() {
    alert("Upload CV button clicked! (Here you can add file upload functionality)");
}

document.querySelector('.upload-cv-btn').addEventListener('click', uploadCV);

document.addEventListener("DOMContentLoaded", () => {
    const liveBadges = document.querySelectorAll(".status.live");
    liveBadges.forEach(badge => {
        badge.style.animation = "blink 1s infinite";
    });
});

