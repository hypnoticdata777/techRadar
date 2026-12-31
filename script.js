async function showEntries() {
    const response = await fetch("data/radar.json");
    const cards = await response.json(); // Turns the text in to objects 
    const list = document.querySelector("#entries");  // find the element with that id 

    for (const card of cards) { // Loop, we will do this once per card 
        const item = document.createElement("li"); // Make a list item,
        item.textContent = card.name; //  put the name in it,
        list.appendChild(item); // add it to the page 
    }
}

showEntries(); // Run it