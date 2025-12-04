// Function to be executed after the delay
function redirectToNewPage() {
	// Set the current page's URL to the new destination
	window.location.href = "welcome.html";
}

// Set a timeout of 5 seconds (3000 milliseconds)
setTimeout(redirectToNewPage, 3000);
