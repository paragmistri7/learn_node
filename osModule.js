const os = require("os");

console.log("<<<arch", os.arch());
console.log("<<<type", os.type());
console.log("<<<platform", os.platform());
console.log("<<<machine", os.machine());
console.log("<<<release", os.release());
console.log("<<<version", os.version());
console.log("<<<hostname", os.hostname());
console.log("<<<userInfo", os.userInfo());
console.log("<<<home dir", os.homedir());
// console.log("<<<temp dir", os.tempdir());
console.log("<<<free mem", os.freemem());
console.log("<<<totalmem", os.totalmem());
console.log("<<<uptime", os.uptime());
console.log("<<<load avg", os.loadavg());
console.log("<<<cpu", os.cpus());

//Memoru cal  =   memory found on bytes
const freeMem = os.freemem();
const totalMem = os.totalmem();

console.log("Free Memory:");
console.log("KB:", (freeMem / 1024).toFixed(2));
console.log("MB:", (freeMem / 1024 ** 2).toFixed(2));
console.log("GB:", (freeMem / 1024 ** 3).toFixed(2));

console.log("Total Memory:");
console.log("GB:", (totalMem / 1024 ** 3).toFixed(2));

//os.uptime() returns seconds.
// all number is seconds

const uptime = os.uptime();

const days = Math.floor(uptime / 86400);
const hours = Math.floor((uptime % 86400) / 3600);
const minutes = Math.floor((uptime % 3600) / 60);
const seconds = Math.floor(uptime % 60);

console.log(
  `${days} Days ${hours} Hours ${minutes} Minutes ${seconds} Seconds`,
);

// os.machine()	    x86_64	Machine architecture
// os.platform()	win32	Operating system platform
// os.arch()	    x64	    Node.js process architecture
