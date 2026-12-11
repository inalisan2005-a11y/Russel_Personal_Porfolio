
console.log("George Baterbonia Portfolio is ready!");

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("You visited: " + link.textContent);
    });
});

window.addEventListener("load", function() {
    console.log("Portfolio website loaded successfully.");
});
