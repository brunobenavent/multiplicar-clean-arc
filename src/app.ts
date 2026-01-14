import { yarg } from './config/plugins/args.plugin.js';



(async() => {
  await main();
})();


async function main() {
/**
 * Main function of the program.
 * Prints a message to the console indicating if the --b flag was passed.
 */
  console.log(yarg)
}

