// This file injects the header into index.html

/**
 * Sets the item with an id="header" to the header file which is fetched
 * the await word can only be used in async functions
 */
async function setHeader() {
    // Send a GET request to the HTML file to retrieve its contents
    // We have to await it because it returns a promise which says I will have the value, but you don't need to wait on me
    // We say to await it because we do not want to keep going to the next few lines until this promise has resolved(completed successfully)
    const response = await fetch("header.html");

    // The GET request failed somehow
    // Print the response
    // An OK response is in the 200-299 range, learn your error codes
    if (!response.ok) {
        return;
    }

    // Set the header element's to the text of the get request
    // This also returns a promise which we want to await
    document.getElementById("header").innerHTML = await response.text();
}

// Once the page loads we add the header
setHeader().then(() => {console.log("Done pasting header")});

console.log("End of File");