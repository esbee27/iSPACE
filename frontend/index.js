const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");
const servicesBtn = document.getElementById("servicesBtn");
const servicesMenu = document.getElementById("servicesMenu");


hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});


servicesBtn.addEventListener("click", (e) => {
    e.preventDefault(); // stop link redirect
    servicesMenu.classList.toggle("active");
});



//Counter

const counters = document.querySelectorAll('.counter');

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = +counter.getAttribute('data-target');
            let count = 0;

            const increment = Math.ceil(target / 100);

            const interval = setInterval(() => {
                count += increment;
                counter.textContent = count;

                if (count >= target) {
                    counter.textContent = target;
                    clearInterval(interval);
                }
            }, 20);

            observer.unobserve(counter); // run only once
        }
    });
}, {
    threshold: 0.5
});

counters.forEach(counter => observer.observe(counter));
