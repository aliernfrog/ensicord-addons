import { init, generate } from "./chat.js";
import chatData from "./data.json" with { type: "json" }

init({
  words: chatData.words,
  verbs: chatData.verbs
});
console.log(generate());

ensicord.addEventListener("MessageSent", (message) => {
  if (message.author.bot) return;
  
  message.channel.sendMessage(generate());
});