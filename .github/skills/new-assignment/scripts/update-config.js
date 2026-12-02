const fs = require("fs");
const path = require("path");

const [id, title, description] = process.argv.slice(2);
const configPath = path.resolve(__dirname, "../../../../config.json");

if (
  !id ||
  !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) ||
  !title?.trim() ||
  !description?.trim()
) {
  console.error(
    'Usage: node .github/skills/new-assignment/scripts/update-config.js <id> "<title>" "<description>"',
  );
  process.exit(1);
}

const config = JSON.parse(fs.readFileSync(configPath, "utf8"));
if (!Array.isArray(config.assignments)) {
  throw new Error("config.json must contain an assignments array");
}
if (config.assignments.some((assignment) => assignment.id === id)) {
  console.error(`Error: Assignment "${id}" already exists in config.json`);
  process.exit(1);
}

const dueDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  .toISOString()
  .split("T")[0];

config.assignments.push({
  id,
  title: title.trim(),
  description: description.trim(),
  path: `assignments/${id}`,
  dueDate,
});

fs.writeFileSync(configPath, `${JSON.stringify(config, null, 2)}\n`);
console.log(`Added "${title.trim()}" (due ${dueDate})`);
