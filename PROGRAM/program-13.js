// ========================================
// PROGRAM 13: Colored JSON
// ========================================
console.log("\n=== PROGRAM 13: Colored JSON ===\n");
function program13_coloredJSON() {
const blue = '\x1b[34m';
const green = '\x1b[32m';
const yellow = '\x1b[33m';
const reset = '\x1b[0m';
const data = {
name: "John Doe",
age: 30,
isActive: true
};


console.log("{");
console.log(` ${blue}"name"${reset}: ${green}"${data.name}"${reset},`);
console.log(` ${blue}"age"${reset}: ${yellow}${data.age}${reset},`);
console.log(` ${blue}"isActive"${reset}: ${yellow}${data.isActive}${reset}`);
console.log("}");
}
program13_coloredJSON();

// This program prints a JSON object with colored keys and values for better readability
// As a student, I learned how to format JSON data manually in the console
// I also learned how to apply different ANSI colors to distinguish strings, numbers, and booleans
// If there was an error (like missing reset codes or wrong color assignment), I fixed it by ensuring
// each console.log ends with `${reset}` so the colors don’t “bleed” into the next line
