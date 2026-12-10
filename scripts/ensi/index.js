import { init, generate } from "./chat.js";
import chatData from "./data.json" with { type: "json" }

const EVAL_PREFIX = "/eval";

init({
  words: chatData.words,
  verbs: chatData.verbs
});
console.log(generate());

ensicord.ensi.setAvatarModel("https://raw.githubusercontent.com/aliernfrog/ensicord-addons/refs/heads/main/static/icons/ensi.png");

ensicord.addEventListener("MessageSent", (message) => {
  if (message.author.bot) return;

  if (message.content.startsWith(EVAL_PREFIX + " ")) {
    const code = message.content.trim().replace(EVAL_PREFIX + " ", "");
    const result = eval(code);
    return message.channel.sendMessage(`Eval result: ${result.toString()}`);
  }
  
  message.channel.sendMessage(generate());
});