document.addEventListener("DOMContentLoaded", () => {
    console.log("Website loaded successfully!");

    const forms = document.querySelectorAll("form");
    forms.forEach(form => {
        form.addEventListener("submit", e => {
            e.preventDefault();
            alert("Form submitted!");
        });
    });
});