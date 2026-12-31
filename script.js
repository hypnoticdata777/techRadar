async function showEntries() {
    const response = await fetch("data/radar.json"); //runs once and brings the whole file, whether it has 23 cards or 24
    const cards = await response.json(); // Turns the text in to objects 
    const list = document.querySelector("#entries");  // find the element with that id , querySelector("#entries") finds your empty <ul id="entries">(index.html) in it, and list is your handle to it. 
    // Line 9 then drops each item in there.

    for (const card of cards) { // Loop, we will do this once per card. The loop is what makes line 7 run once per card.
        const item = document.createElement("li"); // Make a list item,
        item.textContent = card.name; //  put the name in it,
        list.appendChild(item); // add it to the page 
    }
}

showEntries(); // Run it
// I fetch the file once, find the empty list on the page, then loop over the cards and add one item for each.