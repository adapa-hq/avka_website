
document.addEventListener("DOMContentLoaded", function () {

    /* =================================
       MOBILE NAVIGATION
    ================================= */

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    menuToggle.addEventListener("click", function () {

        const isOpen = navMenu.classList.toggle("show");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

    });


    // Close menu when a navigation link is selected

    const navLinks = navMenu.querySelectorAll("a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navMenu.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.innerHTML =
                '<i class="fa-solid fa-bars"></i>';

        });

    });


    /* =================================
       FORM ELEMENTS
    ================================= */

    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");


    /* =================================
       ERROR HANDLING
    ================================= */

    function showError(fieldId, errorId, message) {

        const field = document.getElementById(fieldId);
        const error = document.getElementById(errorId);

        error.textContent = message;

        field.closest(".form-group").classList.toggle(
            "has-error",
            Boolean(message)
        );

        field.setAttribute(
            "aria-invalid",
            String(Boolean(message))
        );

    }


    function clearErrors() {

        const errors = document.querySelectorAll(".error-message");

        errors.forEach(function (error) {
            error.textContent = "";
        });

        const groups = document.querySelectorAll(".form-group");

        groups.forEach(function (group) {
            group.classList.remove("has-error");
        });

        const fields = contactForm.querySelectorAll(
            "input, select, textarea"
        );

        fields.forEach(function (field) {
            field.removeAttribute("aria-invalid");
        });

        formMessage.textContent = "";
        formMessage.className = "";

    }


    /* =================================
       FORM SUBMISSION VALIDATION
    ================================= */

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        clearErrors();

        let isValid = true;


        // Get values

        const fullName =
            document.getElementById("fullName").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const phone =
            document.getElementById("phone").value.trim();

        const company =
            document.getElementById("company").value.trim();

        const service =
            document.getElementById("service").value;

        const description =
            document.getElementById("description").value.trim();


        // Full Name

        if (fullName.length < 2) {

            showError(
                "fullName",
                "nameError",
                "Please enter your full name."
            );

            isValid = false;

        }


        // Email

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            showError(
                "email",
                "emailError",
                "Please enter a valid email address."
            );

            isValid = false;

        }


        // Phone

        const phoneDigits = phone.replace(/\D/g, "");

        if (
            phoneDigits.length < 10 ||
            phoneDigits.length > 15
        ) {

            showError(
                "phone",
                "phoneError",
                "Please enter a valid phone number."
            );

            isValid = false;

        }


        // Company

        if (company.length < 2) {

            showError(
                "company",
                "companyError",
                "Please enter your company name."
            );

            isValid = false;

        }


        // Service

        if (!service) {

            showError(
                "service",
                "serviceError",
                "Please select a service."
            );

            isValid = false;

        }


        // Description

        if (description.length < 10) {

            showError(
                "description",
                "descriptionError",
                "Please describe your project in at least 10 characters."
            );

            isValid = false;

        }


        // Display validation result

        if (!isValid) {

            formMessage.textContent =
                "Please check the highlighted fields and try again.";

            formMessage.className = "error";

            const firstError = contactForm.querySelector(
                '[aria-invalid="true"]'
            );

            if (firstError) {
                firstError.focus();
            }

            return;

        }


        /* =================================
           VALID FORM DATA
        ================================= */

        const enquiryData = {
            fullName: fullName,
            email: email,
            phone: phone,
            company: company,
            service: service,
            description: description
        };

        console.log("Project enquiry:", enquiryData);

        formMessage.textContent =
            "Your details have been validated. Please connect a submission service to send this enquiry.";

        formMessage.className = "success";

    });


    /* =================================
       CLEAR ERRORS WHILE TYPING
    ================================= */

    const formFields = contactForm.querySelectorAll(
        "input, select, textarea"
    );

    formFields.forEach(function (field) {

        function clearFieldError() {

            const group = field.closest(".form-group");

            group.classList.remove("has-error");

            const error = group.querySelector(".error-message");

            if (error) {
                error.textContent = "";
            }

            field.removeAttribute("aria-invalid");

        }

        field.addEventListener("input", clearFieldError);
        field.addEventListener("change", clearFieldError);

    });

});
