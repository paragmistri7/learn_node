import Readline from "readline";
import fs from "fs";

const rl = Readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let questions = JSON.parse(fs.readFileSync("./questions.json", "utf8"));

console.log("<<< ~ quize.js:11 ~ questions : ", questions);

let index = 0;

let score = 0;

let next = () => {
  const current = questions[index];
  console.log(`\nQ${index + 1}: ${current.question}`);
  current.options.forEach((opt, i) => {
    console.log(`  ${i + 1}. ${opt}`);
  });

  rl.question("\nYour answer (1-4) :- ", (answer) => {
    const choice = Number(answer.trim());
    if (
      !Number.isInteger(choice) ||
      choice < 1 ||
      choice > current.options.length
    ) {
      console.log(
        "\n====>  Wrong input! Please enter a number between 1 and 4.",
      );
      return next();
    }

    if (Number(current.answer) === choice) {
      score++;
    }

    index++;
    if (index < questions.length) {
      next();
    } else {
      console.log(`\n=====> Your Score is ${score}/${questions.length}\n`);
      rl.close();
    }
  });
};

next();
