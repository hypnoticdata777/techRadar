const ringDistance = { Adopt: 60, Trial: 135, Assess: 200, Hold: 255 };
const quadrantStart = { "Platforms": 0, "Techniques": 90, "Languages & Frameworks": 180, "Tools": 270 };
async function showEntries() {
    const response = await fetch("data/radar.json"); //runs once and brings the whole file, whether it has 23 cards or 24
    const cards = await response.json(); // Turns the text in to objects 
    const list = document.querySelector("#entries");  // find the element with that id , querySelector("#entries") finds your empty <ul id="entries">(index.html) in it, and list is your handle to it. 
  // The loop below drops each item in there.
    const radar = document.querySelector("#radar");

    for (const card of cards) { // Loop, we will do this once per card. // The loop is what makes the code inside run once per card.
                
        const item = document.createElement("li"); // Make a list item,
        item.textContent = card.name; //  put the name in it,
        list.appendChild(item); // add it to the page 
        
        const ring = card.moves.at(-1).ring;
        const distance = ringDistance[ring];
        //cards.filter(...)	Keep only the cards that pass a test, like WHERE in SQL === and &&	"Is exactly equal to" and "and". Same quadrant and same ring
        const pile = cards.filter(other => other.quadrant === card.quadrant && other.moves.at(-1).ring === ring); //other => ...	A small function: for each card, call it other and check it
        const position = pile.indexOf(card) + 1; //This card's place in the pile. Lists start at 0, so we add 1
        const degrees = quadrantStart[card.quadrant] + 90 * position / (pile.length + 1);
        const angle = degrees * Math.PI / 180;

        const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        dot.setAttribute("cx", 300 + distance * Math.cos(angle));
        dot.setAttribute("cy", 300 + distance * Math.sin(angle));
        dot.setAttribute("r", 6);
        radar.appendChild(dot);
    }
}

showEntries(); // Run it
// I fetch the file once, find the empty list on the page, then loop over the cards and add one item for each.