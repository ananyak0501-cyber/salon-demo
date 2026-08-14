document.addEventListener("DOMContentLoaded", () => {

    /* ================= MOBILE MENU ================= */

    const menuBtn = document.getElementById("menuBtn");
    const mobileMenu = document.getElementById("mobileMenu");

    if (menuBtn && mobileMenu) {

        menuBtn.addEventListener("click", () => {

            const isOpen =
                mobileMenu.classList.toggle("open");

            menuBtn.setAttribute(
                "aria-expanded",
                isOpen
            );

            const icon = menuBtn.querySelector("i");

            if (isOpen) {

                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");

            } else {

                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");

            }

        });


        /* Close menu after clicking */

        mobileMenu
            .querySelectorAll("a")
            .forEach(link => {

                link.addEventListener("click", () => {

                    mobileMenu.classList.remove("open");

                    menuBtn.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                    const icon =
                        menuBtn.querySelector("i");

                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");

                });

            });

    }



    /* ================= BOOK THIS SERVICE ================= */

    const serviceButtons =
        document.querySelectorAll(".book-service");

    const serviceSelect =
        document.getElementById("service");

    serviceButtons.forEach(button => {

        button.addEventListener("click", () => {

            const service =
                button.dataset.service;

            if (serviceSelect) {

                serviceSelect.value = service;

            }

            document
                .getElementById("contact")
                .scrollIntoView({
                    behavior: "smooth"
                });

        });

    });



    /* ================= MINIMUM DATE ================= */

    const dateInput =
        document.getElementById("date");

    if (dateInput) {

        const today =
            new Date()
                .toISOString()
                .split("T")[0];

        dateInput.min = today;

    }



    /* ================= FORM ================= */

    const form =
        document.getElementById("bookingForm");

    const message =
        document.getElementById("formMessage");

    const submitBtn =
        document.getElementById("submitBtn");


    function showMessage(text, type) {

        message.textContent = text;

        message.className =
            `form-message ${type}`;

    }


    if (form) {

        form.addEventListener(
            "submit",
            async event => {

                event.preventDefault();


                if (!form.checkValidity()) {

                    form.reportValidity();

                    return;

                }


                const phone =
                    document
                        .getElementById("phone")
                        .value
                        .trim();


                const phoneRegex =
                    /^[0-9+\-\s]{10,15}$/;


                if (!phoneRegex.test(phone)) {

                    showMessage(
                        "Please enter a valid phone number.",
                        "error"
                    );

                    return;

                }


                const originalText =
                    submitBtn.innerHTML;


                submitBtn.disabled = true;

                submitBtn.innerHTML = `
                    Sending...
                    <i class="fa-solid fa-spinner fa-spin"></i>
                `;


                try {

                    const formData =
                        new FormData(form);


                    const response =
                        await fetch(
                            form.action,
                            {
                                method: "POST",
                                body: formData,
                                headers: {
                                    Accept:
                                        "application/json"
                                }
                            }
                        );


                    const result =
                        await response.json();


                    if (
                        response.ok &&
                        result.success
                    ) {

                        showMessage(
                            "Thank you! Your appointment request has been sent. The Glow team will contact you shortly.",
                            "success"
                        );

                        form.reset();

                        dateInput.min =
                            new Date()
                                .toISOString()
                                .split("T")[0];

                    } else {

                        throw new Error(
                            result.message ||
                            "Form submission failed."
                        );

                    }


                } catch (error) {

                    console.error(error);

                    showMessage(
                        "Something went wrong. Please try again or contact us on WhatsApp.",
                        "error"
                    );

                } finally {

                    submitBtn.disabled = false;

                    submitBtn.innerHTML =
                        originalText;

                }

            }
        );

    }



    /* ================= TIME VALIDATION ================= */

    const timeInput =
        document.getElementById("time");


    if (timeInput && dateInput) {

        timeInput.addEventListener(
            "change",
            () => {

                if (!dateInput.value) {
                    return;
                }


                const selectedDate =
                    new Date(
                        `${dateInput.value}T00:00:00`
                    );


                const day =
                    selectedDate.getDay();


                const [
                    hours,
                    minutes
                ] =
                    timeInput.value
                        .split(":")
                        .map(Number);


                const selectedMinutes =
                    hours * 60 + minutes;


                let opening;
                let closing;


                /* Sunday */

                if (day === 0) {

                    opening = 11 * 60;
                    closing = 18 * 60;

                }

                /* Monday - Saturday */

                else {

                    opening = 10 * 60;
                    closing = 20 * 60 + 30;

                }


                if (
                    selectedMinutes < opening ||
                    selectedMinutes > closing
                ) {

                    showMessage(
                        day === 0
                            ? "Sunday hours are 11:00 AM – 6:00 PM."
                            : "Monday–Saturday hours are 10:00 AM – 8:30 PM.",
                        "error"
                    );

                    timeInput.value = "";

                }

            }
        );

    }



    /* ================= SCROLL REVEAL ================= */

    const revealElements =
        document.querySelectorAll(".reveal");


    if (
        "IntersectionObserver"
        in window
    ) {

        const observer =
            new IntersectionObserver(
                entries => {

                    entries.forEach(entry => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target
                                .classList
                                .add("visible");

                            observer.unobserve(
                                entry.target
                            );

                        }

                    });

                },
                {
                    threshold: 0.12
                }
            );


        revealElements.forEach(element => {

            observer.observe(element);

        });

    } else {

        revealElements.forEach(element => {

            element.classList.add("visible");

        });

    }

});