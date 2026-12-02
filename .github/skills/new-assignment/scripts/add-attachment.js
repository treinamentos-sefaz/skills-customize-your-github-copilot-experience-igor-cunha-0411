const fs = require("fs");
const path = require("path");

const [assignmentId, displayName, filename, type] = process.argv.slice(2);

if (
  !assignmentId ||
  !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(assignmentId) ||
  !displayName?.trim() ||
  !filename ||
  path.basename(filename) !== filename ||
  !type?.trim()
) {
  console.error(
    'Usage: node .github/skills/new-assignment/scripts/add-attachment.js <assignment-id> "<display-name>" <filename> <type>',
  );
  process.exit(1);
}

const repoRoot = path.resolve(__dirname, "../../../../");
const configPath = path.join(repoRoot, "config.json");
const assignmentDirectory = path.join(repoRoot, "assignments", assignmentId);
const filePath = path.join(assignmentDirectory, filename);
const config = JSON.parse(fs.readFileSync(configPath, "utf8"));
const assignment = config.assignments.find((entry) => entry.id === assignmentId);

if (!assignment) {
  console.error(`Error: Assignment "${assignmentId}" not found in config.json`);
  console.error("Available IDs:", config.assignments.map((entry) => entry.id).join(", "));
  process.exit(1);
}

if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
  console.error(`Error: File not found: assignments/${assignmentId}/${filename}`);
  process.exit(1);
}

assignment.attachments ??= [];
if (assignment.attachments.some((attachment) => attachment.file === filename)) {
  console.log(`Skipped: "${filename}" is already attached to "${assignmentId}"`);
  process.exit(0);
}

assignment.attachments.push({
  name: displayName.trim(),
  file: filename,
  type: type.trim(),
});

fs.writeFileSync(configPath, `${JSON.stringify(config, null, 2)}\n`);
console.log(`Added "${displayName.trim()}" (${filename}) to assignment "${assignmentId}"`);
