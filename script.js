// Greeting function
function showGreeting() {
    var name = document.getElementById("nameInput").value;
    document.getElementById("greeting").innerHTML = "Hello, " + name + "!";
}

// Clock function
function updateClock() {
    var now = new Date();
    document.getElementById("clock").innerHTML = now.toLocaleTimeString();
}

// Update clock every second
setInterval(updateClock, 1000);

// Dark mode toggle
function toggleDarkMode() {
    document.body.classList.toggle("dark");
}