import fs from "node:fs";
import Readline from "node:readline";

const file = "text.txt";

const rl = Readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

if (!fs.existsSync(file)) {
  fs.writeFileSync(file, JSON.stringify([]));
}

const allData = () => {
  let filedata = fs.readFileSync(file, "utf8");
  return JSON.parse(filedata);
};

const saveData = (tasks) => {
  fs.writeFileSync(file, JSON.stringify(tasks, null, 2));
};

let showMenu = () => {
  console.log("\n<<<<<<<<<<<  To Do App   >>>>>>>>\n");
  console.log("1", "Add");
  console.log("2", "View");
  console.log("3", "delete");
  console.log("4", "exit");

  rl.question("\nEnter Your Choice :-", handleSubmit);
};

let handleSubmit = (option) => {
  switch (option.trim()) {
    case "1":
      console.log("Current Records", allData());
      rl.question("\nWhat is your name :- ", (input) => {
        let tasks = allData();
        tasks.push({ id: Date.now(), name: input });
        saveData(tasks);
        console.log("<<<task added successfully");
        showMenu();
      });
      break;
    case "2":
      let data = allData();
      if (!data.length) {
        console.log("<<< Data not found");
      } else {
        allData().forEach((item, index) =>
          console.log(`${index + 1}. ${item.id}, ${item.name}`),
        );
      }

      showMenu();
      break;
    case "3":
      let tasks = allData();
      if (tasks?.length) {
        console.log("Exicting Data");
        tasks.forEach((item, index) =>
          console.log(`${index + 1}. ${item.id}, ${item.name}`),
        );
        rl.question("\nEnter task id to delete: ", (id) => {
          const tasks = allData();
          const updated = tasks.filter((item) => item.id !== Number(id.trim()));
          if (updated.length === tasks.length) {
            console.log("<<< task not found");
          } else {
            saveData(updated);
            console.log("<<< task deleted successfully");
          }
          showMenu();
        });
      } else {
        console.log("No Data Found");
        showMenu();
      }
      break;
    case "4":
      console.log("Goodbye!");
      rl.close();
      break;
    default:
      showMenu();
  }
};
showMenu();
