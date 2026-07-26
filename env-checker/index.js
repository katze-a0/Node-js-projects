//do check from windows command prompt
console.log(process.argv.slice(2));

console.log(process.env.PORT);
console.log(process.env.DB_HOST);
console.log(process.env.API_KEY);

const requiredEnv = process.argv.slice(2);
const availabeEnv = Object.keys(process.env);

function printError(msg) {
  console.error("Error:", msg);
  process.exit(1);
}

function main() {
  if (process.argv.length < 3) {
    printError("Enter any env variable");
  } else {
    requiredEnv.forEach((env) => {
      if (!availabeEnv.includes(env)) {
        printError(`Environment variable ${env} is not set`);
      }
      console.log(`${env} is set`);
    });
  }
  process.exit(0);
}
main();
