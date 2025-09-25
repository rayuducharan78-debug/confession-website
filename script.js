// Function to show the confession message
function showMessage() {
    document.getElementById("message").style.display = "block";
}

// Add an event listener to show the message after clicking a button
window.onload = function() {
    setTimeout(function() {
        const button = document.createElement("button");
        button.textContent = "Click to Reveal My Feelings";
        button.style.padding = "10px 20px";
        button.style.fontSize = "1.2em";
        button.style.backgroundColor = "#ff4081";
        button.style.color = "#fff";
        button.style.border = "none";
        button.style.borderRadius = "5px";
        button.style.cursor = "pointer";
        button.onclick = showMessage;
        document.body.appendChild(button);
    }, 1000); // Show button after 1 second
};
