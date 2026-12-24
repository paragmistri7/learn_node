const EventEmitter = require("events");
const event = new EventEmitter();

event.on("greet", (prop) => {
  console.log("<<< ~ eventEmitter.js:8 ~ prop : ", prop);

  console.log("<<<", `my name is ${prop.name} and ${prop.age} yers old`);
});

event.emit("greet", { name: "vijay", age: 35 });
