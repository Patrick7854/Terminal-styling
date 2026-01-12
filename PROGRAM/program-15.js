// ========================================
// PROGRAM 15: Complete Logger Class
// ========================================
console.log("\n=== PROGRAM 15: Complete Logger Class ===\n");
function program15_completeLogger() {
class Logger {
static colors = {
reset: '\x1b[0m',
gray: '\x1b[90m',
red: '\x1b[31m',
green: '\x1b[32m',
yellow: '\x1b[33m',
blue: '\x1b[34m',
cyan: '\x1b[36m'
};
static timestamp() {
return new Date().toISOString().split('T')[1].split('.')[0];
}
static log(level, color, message) {
const time = `${this.colors.gray}[${this.timestamp()}]${this.colors.reset}`;
const tag = `${color}[${level}]${this.colors.reset}`;
console.log(`${time} ${tag} ${message}`);
}
static info(msg) {
this.log('INFO', this.colors.cyan, msg);
}
static success(msg) {
this.log('SUCCESS', this.colors.green, msg);
}
static warn(msg) {
this.log('WARN', this.colors.yellow, msg);
}
static error(msg) {
this.log('ERROR', this.colors.red, msg);
}
static debug(msg) {
this.log('DEBUG', this.colors.blue, msg);
}
}
// Usage example
Logger.info("Starting application");
Logger.debug("Loading configuration");
Logger.success("Configuration loaded");
Logger.warn("Using default settings");
Logger.error("Could not connect to external service");
}
program15_completeLogger();
console.log("\n\n" + "=".repeat(50));
console.log("All programs completed!");
console.log("=".repeat(50) + "\n");

// This program defines a complete Logger class with different log levels, colors, and timestamps
// As a student, I learned how to use classes with static methods and properties to organize code
// I also learned how to format console output with timestamps and ANSI colors for readability
// If there was an error (like colors not resetting or timestamp showing milliseconds), 
// I fixed it by adding `${reset}` at the end of each log and trimming the timestamp 
// using split('.') so it only shows hours, minutes, and seconds

/* 
Lesson I Learned
- Classes and static methods: I practiced how to group related functionality inside a class without needing to create objects.
- Reusable logging system: Instead of writing repetitive console.log, I can call Logger.info(), Logger.error(), etc.
- Timestamp formatting: Using Date().toISOString() and splitting strings gave me clean time output.
- Error fixing: If the console colors didn’t reset properly or the timestamp looked messy, I ensured every log ended with ${reset} and trimmed the timestamp to seconds.
*/