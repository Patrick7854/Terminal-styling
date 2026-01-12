// ========================================
// PROGRAM 14: Box Messages
// ========================================
console.log("\n=== PROGRAM 14: Box Messages ===\n");
function program14_boxMessages() {
const cyan = '\x1b[36m';
const bold = '\x1b[1m';
const reset = '\x1b[0m';
function box(message, color = cyan) {
const line = '─'.repeat(message.length + 2);
console.log(`${color}${bold}┌${line}┐${reset}`);
console.log(`${color}${bold}│${reset} ${message} ${color}${bold}│${reset}`);
console.log(`${color}${bold}└${line}┘${reset}`);
}
box("Welcome to the Application!");
console.log();
box("Successfully saved!", '\x1b[32m');
}
program14_boxMessages();

// This program prints messages inside a styled box with colors for better visibility
// As a student, I learned how to calculate box width dynamically using string length and repeat()
// I also learned how to use default parameters in functions (color = cyan) 
// and how ANSI codes can be combined with text formatting (bold + color) to make console output look neat
// If there was an error (like misaligned box borders), I fixed it by adjusting the repeat() length 
// so the top and bottom lines match the message width correctly
