/* ==============================
   Back To Top Button
============================== */

const backToTopBtn = document.getElementById("backToTop");

if (backToTopBtn) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 300) {
            backToTopBtn.classList.add("show");
        } else {
            backToTopBtn.classList.remove("show");
        }

    });

    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

}


/* ==============================
   Contact Form Success Message
============================== */

const contactForm = document.querySelector(".contact-form");
const formSuccessMessage = document.getElementById("formSuccessMessage");

if (contactForm && formSuccessMessage) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        formSuccessMessage.classList.add("show");

        contactForm.reset();

    });

}