# Command book

Commands I've used in real work, and why.

## Load a JSON file (PowerShell)
```powershell
$cards = Get-Content data/radar.json -Raw | ConvertFrom-Json
```
- **What it does:** reads the file as one text, turns it into objects and saves them in `$cards`.
- **Why I used it:** to test my data before building on it.
- **What I saw:** nothing, which means the JSON loaded.
- **Pieces:** `$` marks a variable. `|` sends one command's output to the next.

## Count the entries
```powershell
$cards.Count
```
- **What it does:** counts the items in the list.
- **Why I used it:** to confirm I typed them all.
- **What I saw:** 23

## Check for duplicate ids
```powershell
($cards.id | Sort-Object -Unique).Count
```
- **What it does:** removes repeated ids, then counts.
- **Why I used it:** a total can look right with one missing and one repeated.
- **What I saw:** 23

## Count by quadrant
```powershell
$cards | Group-Object quadrant -CaseSensitive -NoElement
```
- **What it does:** groups the cards and counts each group, like SQL's GROUP BY.
- **Why I used it:** a typo shows up as an extra group.
- **What I saw:** 6, 9, 5, 3
- **Pieces:** `-CaseSensitive` separates "Tools" from "tools". `-NoElement` hides the card details.

## Count by current ring
```powershell
$cards | Group-Object { $_.moves[-1].ring } -CaseSensitive -NoElement
```
- **What it does:** groups by the ring in each card's latest move.
- **Why I used it:** the ring lives inside `moves`, not on the card.
- **What I saw:** 7 Adopt, 10 Trial, 6 Assess
- **Pieces:** `$_` is the current card. `[-1]` is the last item.

## Prove a file is ignored (Git)
```powershell
git check-ignore -v data/radar.private.json
```
- **What it does:** shows which rule hides the file.
- **Why I used it:** to be sure before my first commit.
- **What I saw:** `.gitignore:1`, so the rule is on line 1.

## Move a file (PowerShell)
```powershell
Move-Item docs/adr/COMMANDS.md docs/
```
- **What it does:** moves a file from the first path to the second.
- **Why I used it:** git add said "pathspec did not match any files" because my file was in the wrong folder.
- **What I saw:** nothing, which means it worked.

## Preview Markdown (VS Code)
Press `Ctrl+Shift+V` with a .md file open.
- **What it does:** shows the file formatted, close to how GitHub shows it.
- **Why I used it:** to check that my wins table worked.

## Compare two lists (PowerShell)
```powershell
Compare-Object $cards.id $private.id -CaseSensitive
```
- **What it does:** prints only the differences between two lists.
- **Why I used it:** to check that every public card has its private match.
- **What I saw:** nothing, which means they match.

## Create a file (PowerShell)
```powershell
ni script.js
```
- **What it does:** creates an empty file. `ni` is short for `New-Item`.
- **Why I used it:** to make my files without leaving the terminal.
- **What I saw:** the new file with a size of 0.

## Run a local web server (Node)
```powershell
npx serve
```
- **What it does:** serves my folder at http://localhost:3000. Ctrl+C stops it.
- **Why I used it:** browsers block fetch when I open the HTML file directly.
- **What I saw:** 200 for each file it found, 404 for the missing tab icon.