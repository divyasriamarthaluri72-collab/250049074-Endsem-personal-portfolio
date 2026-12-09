
let image = document.getElementById("profile");
let toggleBtn = document.getElementById("toggleBtn");
let clickBtn = document.getElementById("clickBtn");
let message = document.getElementById("message");

// Toggle Image Event
toggleBtn.addEventListener("click", function() {

    if (image.style.display === "none") {
        image.style.display = "block";
    } else {
        image.style.display = "none";
    }

});

// Button Click Event
let count = 0;

clickBtn.addEventListener("click", function() {

    count++;

    message.innerHTML = "Button clicked " + count + " times!";

});