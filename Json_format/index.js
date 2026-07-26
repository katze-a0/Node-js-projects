import { readFile } from "node:fs/promises";
import path from "node:path";

const inputPath = process.argv[2];
const resolvedPath = path.resolve(inputPath);

function ErrorHandler(msg) {
  console.error("error:", msg);
  process.exit(1);
}

function formattedJSON(content, resolvedPath) {
  let parsedData;
  try {
    parsedData = JSON.parse(content);
  } catch (err) {
    ErrorHandler("Invalid JSON format in file:" + resolvedPath);
  }
  return parsedData;
}

async function main() {
  if (!inputPath) {
    ErrorHandler("Please provide a file path as an argument.");
    return;
  }
  let text;
  try {
    text = await readFile(resolvedPath, "utf8");
  } catch (err) {
    ErrorHandler("Failed to read the file:" + inputPath);
    return;
  }

  const jsonData = formattedJSON(text, resolvedPath);
  if (jsonData === null) {
    return;
  }
  console.log(jsonData);
}

await main();
