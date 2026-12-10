import { randomize, randomNum } from "./utils.js";

const ops = {
  "+": (n1, n2) => n1+n2,
  "-": (n1, n2) => n1-n2,
  "x": (n1, n2) => n1*n2,
  "÷": (n1, n2) => n1/n2
}

ensicord.addEventListener("MessageSent", (message) => {
  if (message.author.bot) return;
  
  const n1 = randomNum(0, 150);
  const n2 = randomNum(0, 150);
  const op = randomize(Object.keys(ops));

  message.channel.sendMessage(
    `${n1} ${op} ${n2} = ${(ops[op])(n1, n2)}`
  );
});