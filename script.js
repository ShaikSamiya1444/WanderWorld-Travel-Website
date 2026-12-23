
// Book Now Button Functionality

const bookingButtons = document.querySelectorAll(".book-btn");

bookingButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const packageName = button.dataset.package;

        alert("Thank you for choosing " + packageName +
              "! Our travel team will contact you soon.");

    });

});


// Contact Form Functionality

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || phone === "" || message === "") {

        alert("Please fill in all the fields.");

        return;
    }

    const phonePattern = /^[0-9]{10}$/;

    if (!phonePattern.test(phone)) {

        alert("Please enter a valid 10-digit phone number.");

        return;
    }

    alert("Thank you, " + name + "! Your message has been received.");

    contactForm.reset();

});

// Destination Search Functionality

const searchInput = document.getElementById("destinationSearch");

const destinationCards = document.querySelectorAll(".destination-card");

searchInput.addEventListener("input", function() {

    const searchValue = searchInput.value.toLowerCase();

    destinationCards.forEach(function(card) {

        const destinationName = card.querySelector("h3").textContent.toLowerCase();

        if (destinationName.includes(searchValue)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});

// Travel Booking Form Functionality

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const email = document.getElementById("customerEmail").value.trim();
    const destination = document.getElementById("travelDestination").value;
    const date = document.getElementById("travelDate").value;
    const travellers = document.getElementById("travellers").value;

    if (!name || !email || !destination || !date || !travellers) {
        alert("Please fill in all booking details.");
        return;
    }

    const selectedDate = new Date(date + "T00:00:00");
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
        alert("Please select a future travel date.");
        return;
    }

    alert(
        "Thank you, " + name +
        "! Your booking request for " + destination +
        " has been received for " + travellers + " traveller(s)."
    );

    bookingForm.reset();

});