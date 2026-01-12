// ========================================
// PROGRAM 11: Loading Animation
// ========================================
console.log("\n=== PROGRAM 11: Loading Animation ===\n");
async function program11_loadingAnimation() {
  const cyan = '\x1b[36m';
  const reset = '\x1b[0m';
  // Fixed: replaced the blank frame with a proper spinner symbol
  const frames = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];

  let i = 0;
  console.log("Loading animation demo:");
  const interval = setInterval(() => {
    process.stdout.write(`\r${cyan}${frames[i]}${reset} Loading...`);
    i = (i + 1) % frames.length;
  }, 100);

  setTimeout(() => {
    clearInterval(interval);
    process.stdout.write('\r✓ Complete! \n');
  }, 3000);
}
// Uncomment to run (it has a 3-second animation):
// program11_loadingAnimation();

/*
The lesson i learned during handling this code.
- Arrays must contain valid values: Even a small mistake like leaving an empty string or newline in the array can break the intended output.
- Debugging step: I checked the frames array and realized the first element was not a spinner symbol but just blank space.
- Fix applied: I replaced the empty element with the correct spinner character (⠋).
*/

/*
How I Fixed the Error
- Inspected the frames array carefully.
- Noticed the first element was invalid ('\n\n').
- Replaced it with a proper spinner symbol (⠋).
- Tested again — the animation now cycles smoothly through all spinner frames.
*/
