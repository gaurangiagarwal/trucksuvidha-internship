const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-navigation");

if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("is-open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );
    });
}

const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}
// Enquiry form validation
const enquiryForm = document.querySelector("#enquiry-form");
const formMessage = document.querySelector("#form-message");

if (enquiryForm && formMessage) {
    enquiryForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.querySelector("#user-name").value.trim();
        const phone = document.querySelector("#user-phone").value.trim();
        const source = document.querySelector("#source-city").value.trim();
        const destination = document.querySelector("#destination-city").value.trim();
        const vehicle = document.querySelector("#vehicle-type").value;

        if (!name || !phone || !source || !destination || !vehicle) {
            formMessage.textContent = "Please fill all required fields.";
            formMessage.className = "form-message error";
            return;
        }

        if (phone.length < 10) {
            formMessage.textContent = "Please enter a valid phone number.";
            formMessage.className = "form-message error";
            return;
        }

        formMessage.textContent = "Thank you! Your enquiry has been submitted.";
        formMessage.className = "form-message success";

        enquiryForm.reset();
    });
}
// Route finder functionality
const routeFinderForm = document.querySelector("#route-finder-form");
const routeMessage = document.querySelector("#route-message");

const availableRoutes = {
    "mumbai-pune": "routes/mumbai-to-pune.html",
    "pune-mumbai": "routes/mumbai-to-pune.html",
    "ahmedabad-jaipur": "routes/ahmedabad-to-jaipur.html",
    "jaipur-ahmedabad": "routes/ahmedabad-to-jaipur.html",
    "pune-ahmedabad": "routes/pune-to-ahmedabad.html",
    "ahmedabad-pune": "routes/pune-to-ahmedabad.html",
    "mumbai-ahmedabad": "routes/mumbai-to-ahmedabad.html",
    "mumbai-nashik": "routes/mumbai-to-nashik.html"
};

if (routeFinderForm && routeMessage) {
    routeFinderForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const source = document.querySelector("#route-source").value;
        const destination = document.querySelector("#route-destination").value;

        if (!source || !destination) {
            routeMessage.textContent = "Please select both source and destination cities.";
            routeMessage.className = "route-message error";
            return;
        }

        if (source === destination) {
            routeMessage.textContent = "Source and destination cities cannot be the same.";
            routeMessage.className = "route-message error";
            return;
        }

        const routeKey = `${source}-${destination}`;
        const routeUrl = availableRoutes[routeKey];

        if (routeUrl) {
            window.location.href = routeUrl;
        } else {
            routeMessage.textContent =
                "This route page is not available yet. Please submit an enquiry.";
            routeMessage.className = "route-message error";
        }
    });
}
// Back to top button
const backToTopButton = document.querySelector("#back-to-top");

if (backToTopButton) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            backToTopButton.classList.add("is-visible");
        } else {
            backToTopButton.classList.remove("is-visible");
        }
    });

    backToTopButton.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}