
/* =========================================
   AUTOHUB MOTORS - MAIN JAVASCRIPT
========================================= */


/* =========================================
   1. MOBILE NAVIGATION MENU
========================================= */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("nav ul");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

    });

    // Close menu after clicking a navigation link
    document.querySelectorAll("nav ul a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

        });

    });

}


/* =========================================
   2. AUTOMATIC FOOTER YEAR
========================================= */

const yearElement = document.querySelector("#current-year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


/* =========================================
   3. VEHICLE SEARCH AND FILTERING
========================================= */

const carSearch = document.getElementById("carSearch");
const brandFilter = document.getElementById("brandFilter");
const priceFilter = document.getElementById("priceFilter");
const sortCars = document.getElementById("sortCars");
const allCars = document.getElementById("allCars");
const noCars = document.getElementById("noCars");

if (
    allCars &&
    carSearch &&
    brandFilter &&
    priceFilter &&
    sortCars
) {

    function filterCars() {

        const searchValue = carSearch.value.toLowerCase().trim();
        const brandValue = brandFilter.value;
        const priceValue = Number(priceFilter.value);

        const cards = Array.from(
            allCars.querySelectorAll(".car-card")
        );

        // Preserve original vehicle order
        cards.forEach((card, index) => {

            if (card.dataset.originalOrder === undefined) {

                card.dataset.originalOrder = index;

            }

        });

        // Sort vehicles by price
        cards.sort((a, b) => {

            const priceA = Number(a.dataset.price);
            const priceB = Number(b.dataset.price);

            if (sortCars.value === "low") {

                return priceA - priceB;

            }

            if (sortCars.value === "high") {

                return priceB - priceA;

            }

            return Number(a.dataset.originalOrder) -
                   Number(b.dataset.originalOrder);

        });

        let visibleCount = 0;

        cards.forEach(card => {

            const name = (card.dataset.name || "").toLowerCase();
            const brand = card.dataset.brand;
            const price = Number(card.dataset.price);

            const matchesSearch =
                name.includes(searchValue);

            const matchesBrand =
                !brandValue || brand === brandValue;

            const matchesPrice =
                !priceValue || price <= priceValue;

            const visible =
                matchesSearch &&
                matchesBrand &&
                matchesPrice;

            card.style.display = visible ? "" : "none";

            if (visible) {

                visibleCount++;

            }

            allCars.appendChild(card);

        });

        // Show message when no vehicles match
        if (noCars) {

            noCars.hidden = visibleCount !== 0;

        }

    }

    carSearch.addEventListener("input", filterCars);

    brandFilter.addEventListener("change", filterCars);

    priceFilter.addEventListener("change", filterCars);

    sortCars.addEventListener("change", filterCars);

}


/* =========================================
   4. VEHICLE DETAILS DATABASE
========================================= */

const vehicleDetails = {

    harrier: {

        name: "Toyota Harrier",
        brand: "Toyota",
        price: "KSh 3,500,000",

        image: "images/car1.jpg",

        galleryImages: [
   	 "images/car1.jpg",
    	"images/harrier-front.jpg",
    	"images/harrier-rear.jpg",
    	"images/harrier-interior.jpg"

	],

        body: "Luxury SUV",
        transmission: "Automatic",
        fuel: "Confirm with dealer",

        description:
            "A stylish luxury SUV offering comfort, elegant design and practicality for everyday driving.",

        longDescription:
            "The Toyota Harrier combines elegant styling with a comfortable interior and versatile SUV performance. Contact AutoHub Motors to arrange an inspection and confirm vehicle specifications."

    },


    mercedes: {

        name: "Mercedes Benz C-Class",
        brand: "Mercedes",
        price: "KSh 4,200,000",

        image: "images/car2.jpg",

       galleryImages: [
    "images/car2.jpg",
    "images/mercedes-front.jpg",
    "images/mercedes-rear.jpg",
    "images/mercedes-interior.jpg"
],
        body: "Luxury Sedan",
        transmission: "Automatic",
        fuel: "Confirm with dealer",

        description:
            "A premium sedan combining luxury, comfort and sophisticated styling.",

        longDescription:
            "Enjoy a premium driving experience with the Mercedes Benz C-Class. Contact AutoHub Motors for more information and vehicle inspection arrangements."

    },


    landcruiser: {

        name: "Toyota Land Cruiser",
        brand: "Toyota",
        price: "KSh 6,800,000",

        image: "images/car3.jpg",

       galleryImages: [
    "images/car3.jpg",
    "images/landcruiser-front.jpg",
    "images/landcruiser-rear.jpg",
    "images/landcruiser-interior.jpg"
],
        body: "4x4 SUV",
        transmission: "Automatic",
        fuel: "Confirm with dealer",

        description:
            "A powerful SUV designed for comfort and demanding driving conditions.",

        longDescription:
            "The Toyota Land Cruiser offers a combination of capability, comfort and rugged styling. Contact our dealership to learn more."

    },


    bmw: {

        name: "BMW X5",
        brand: "BMW",
        price: "KSh 5,500,000",

        image: "images/car4.jpg",

        galleryImages: [
    "images/car4.jpg",
    "images/bmw-front.jpg",
    "images/bmw-rear.jpg",
    "images/bmw-interior.jpg"
],
        body: "Luxury SUV",
        transmission: "Automatic",
        fuel: "Confirm with dealer",

        description:
            "A premium SUV with sporty styling and luxurious comfort.",

        longDescription:
            "Explore the BMW X5 at AutoHub Motors. Contact our dealership for vehicle details and inspection arrangements."

    },


    nissan: {

        name: "Nissan X-Trail",
        brand: "Nissan",
        price: "KSh 2,800,000",

        image: "images/car5.jpg",

       galleryImages: [
    "images/car5.jpg",
    "images/nissan-front.jpg",
    "images/nissan-rear.jpg",
    "images/nissan-interior.jpg"
],      
	body: "Family SUV",
        transmission: "Automatic",
        fuel: "Confirm with dealer",

        description:
            "A practical family SUV offering space and everyday comfort.",

        longDescription:
            "The Nissan X-Trail is a practical choice for family journeys. Contact AutoHub Motors for more information."

    }

};


/* =========================================
   5. LOAD INDIVIDUAL VEHICLE DETAILS
========================================= */

const detailImage = document.getElementById("detailImage");

if (detailImage) {

    const params = new URLSearchParams(
        window.location.search
    );

    const vehicleId = params.get("id") || "harrier";

    const vehicle = vehicleDetails[vehicleId];


    if (vehicle) {

        // Display vehicle information

        document.getElementById("detailName").textContent =
            vehicle.name;

        document.getElementById("detailPrice").textContent =
            vehicle.price;

        document.getElementById("detailBrand").textContent =
            vehicle.brand;

        document.getElementById("detailBody").textContent =
            vehicle.body;

        document.getElementById("detailTransmission").textContent =
            vehicle.transmission;

        document.getElementById("detailFuel").textContent =
            vehicle.fuel;

        document.getElementById("detailDescription").textContent =
            vehicle.description;

        document.getElementById("longDescription").textContent =
            vehicle.longDescription;


        // Update page title

        document.title =
            vehicle.name + " | AutoHub Motors";

	
/* =================================
   6. VEHICLE IMAGE GALLERY
================================= */

const galleryImages =
    vehicle.galleryImages || [vehicle.image];

const galleryContainer =
    document.getElementById("galleryThumbnails");

// Display main vehicle image
detailImage.src = galleryImages[0];
detailImage.alt = vehicle.name;

let currentImageIndex = 0;

// Create gallery navigation controls
const galleryControls = document.createElement("div");
galleryControls.className = "gallery-controls";

const previousButton = document.createElement("button");
previousButton.type = "button";
previousButton.textContent = "❮ Previous";
previousButton.className = "gallery-nav-button";

const imageCounter = document.createElement("span");
imageCounter.className = "gallery-counter";

const nextButton = document.createElement("button");
nextButton.type = "button";
nextButton.textContent = "Next ❯";
nextButton.className = "gallery-nav-button";

// Add controls below main image
if (galleryContainer) {
    galleryContainer.parentNode.insertBefore(
        galleryControls,
        galleryContainer
    );
}

galleryControls.appendChild(previousButton);
galleryControls.appendChild(imageCounter);
galleryControls.appendChild(nextButton);

// Update displayed image
function showGalleryImage(index) {

    currentImageIndex =
        (index + galleryImages.length) % galleryImages.length;

    detailImage.src = galleryImages[currentImageIndex];

    detailImage.alt =
        vehicle.name + " view " + (currentImageIndex + 1);

    imageCounter.textContent =
        (currentImageIndex + 1) + " / " + galleryImages.length;

    if (galleryContainer) {

        const thumbnails =
            galleryContainer.querySelectorAll("img");

        thumbnails.forEach((thumbnail, thumbnailIndex) => {

            thumbnail.classList.toggle(
                "active",
                thumbnailIndex === currentImageIndex
            );

        });

    }

}

// Generate gallery thumbnails
if (galleryContainer) {

    galleryContainer.innerHTML = "";

    galleryImages.forEach((image, index) => {

        const thumbnail = document.createElement("img");

        thumbnail.src = image;

        thumbnail.alt =
            vehicle.name + " view " + (index + 1);

        thumbnail.classList.add("gallery-thumbnail");

        thumbnail.addEventListener("click", () => {
            showGalleryImage(index);
        });

        galleryContainer.appendChild(thumbnail);

    });

}

// Previous image
previousButton.addEventListener("click", () => {
    showGalleryImage(currentImageIndex - 1);
});

// Next image
nextButton.addEventListener("click", () => {
    showGalleryImage(currentImageIndex + 1);
});

// Display first image
showGalleryImage(0);


/* =================================
   FULL-SCREEN IMAGE VIEWER
================================= */

const lightbox =
    document.getElementById("imageLightbox");

const lightboxImage =
    document.getElementById("lightboxImage");

const lightboxClose =
    document.getElementById("lightboxClose");

const lightboxPrev =
    document.getElementById("lightboxPrev");

const lightboxNext =
    document.getElementById("lightboxNext");

const lightboxCounter =
    document.getElementById("lightboxCounter");

// Open full-screen viewer
detailImage.addEventListener("click", () => {

    if (!lightbox) return;

    lightbox.classList.add("active");

    showLightboxImage(currentImageIndex);

});

// Display selected full-screen image
function showLightboxImage(index) {

    currentImageIndex =
        (index + galleryImages.length) % galleryImages.length;

    lightboxImage.src = galleryImages[currentImageIndex];

    lightboxCounter.textContent =
        (currentImageIndex + 1) + " / " + galleryImages.length;

    showGalleryImage(currentImageIndex);

}

// Close viewer
function closeLightbox() {
    lightbox.classList.remove("active");
}

lightboxClose.addEventListener("click", closeLightbox);

// Previous image
lightboxPrev.addEventListener("click", () => {
    showLightboxImage(currentImageIndex - 1);
});

// Next image
lightboxNext.addEventListener("click", () => {
    showLightboxImage(currentImageIndex + 1);
});

// Close when clicking outside the image
lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});

// Close using Escape key
document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowRight") {
        showLightboxImage(currentImageIndex + 1);
    }

    if (event.key === "ArrowLeft") {
        showLightboxImage(currentImageIndex - 1);
    }

});


// Hide navigation when there is only one image
if (galleryImages.length <= 1) {
    galleryControls.style.display = "none";
}

      

        /* =================================
           7. WHATSAPP ENQUIRY
        ================================= */

        const whatsappLink =
            document.getElementById("whatsappLink");

        if (whatsappLink) {

            const message = encodeURIComponent(

                "Hello AutoHub Motors, I am interested in the " +
                vehicle.name +
                " listed at " +
                vehicle.price +
                ". Please provide more information."

            );

            whatsappLink.href =
                "https://wa.me/?text=" + message;

        }

    } else {

        /* =================================
           8. INVALID VEHICLE HANDLING
        ================================= */

        document.getElementById("detailName").textContent =
            "Vehicle Not Found";

        document.getElementById("detailPrice").textContent =
            "Please select another vehicle";

        document.getElementById("detailDescription").textContent =
            "The requested vehicle could not be found.";

        detailImage.style.display = "none";


        const galleryContainer =
            document.getElementById("galleryThumbnails");

        if (galleryContainer) {

            galleryContainer.style.display = "none";

        }


        const whatsappLink =
            document.getElementById("whatsappLink");

        if (whatsappLink) {

            whatsappLink.style.display = "none";

        }

    }

}


/* =========================================
   END OF AUTOHUB MOTORS JAVASCRIPT
========================================= */
