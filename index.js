import readline from "readline";
import { searchUsers } from "./search.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("Type name to search (type 'exit' to quit)");

async function loop() {
  rl.question("> ", async (input) => {
    if (input === "exit") {
      rl.close();
      process.exit(0);
    }

    if (input.length < 2) {
      return loop();
    }

    try {
      const users = await searchUsers(input);

      if (users.length === 0) {
        console.log("No matches.");
      } else {
        users.forEach(u =>
          console.log(`${u.id} | ${u.first_name} ${u.last_name}`)
        );
      }
    } catch (err) {
      console.error(err);
    }

    loop();
  });
}

loop();
