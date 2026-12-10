import { randomize, randomNum, capitalizeFirstLetter } from "../utils.js";

const placeholders = {
  time: [
    "one day", "weeks ago", "yesterday", "years ago", "tomorrow"
  ],
  conc: [
    "and", "but", "when", "even though", "before", "after", "when", "while"
  ],
  other: [
    "unfortunately", "fortunately", "luckily", "finally", "thankfully", "at least",
    "weirdly", "in fact", "actually", "fr", "for real", "tho", "though"
  ],
  // Following must be supplied with init() function
  word: [],
  verb: [],
  // Following are filled automatically on init()
  verbPast: [],
  verbContinous: []
}

const templates = {
  normal: {
    commonness: 1,
    templates: [
      "%wordOrVerb%", "%countedWord%", "%wordOrVerb% was %wordOrVerb%",
      "%wordOrVerb% %verbPast%", "%verb% %word%"
    ]
  },
  question: {
    commonness: 0.5,
    templates: [
      "was %wordOrVerb% %wordOrVerb%?", "was %wordOrVerb% %verbContinous% %wordOrVerb%?",
      "was %wordOrVerb% %verbContinous% %countedWord%?","was %wordOrVerb% %countedWord%?"
    ]
  },
  starting: {
    commonness: 0,
    templates: [
      "%time%, ", "%time% %place%, ", "%place%, "
    ]
  },
  place: {
    commonness: 0,
    templates: [
      "at %word%", "in %word%", "on %word%", "under %word%", "behind %word%",
      "in front of %word%", "between %word% and %word%"
    ]
  }
}
const templateCategoryKeys = getKeysByCommonness(templates);

const casings = {
  raw: {
    commonness: 1,
    apply: (str) => str
  },
  formal: {
    commonness: 1,
    apply: (str) => capitalizeFirstLetter(str)
  },
  allCaps: {
    commonness: 0.5,
    apply: (str) => str.toUpperCase()
  },
  pascal: {
    commonness: 0.4,
    apply: (str) => str.split(" ").map(
      w => capitalizeFirstLetter(w)
    ).join(" ")
  },
  random: {
    commonness: 0.3,
    apply: (str) => str.split(" ").map(w => {
      const random = randomNum(1,5);
      return (random === 1) ? w.toUpperCase()
        : (random === 2) ? capitalizeFirstLetter(w)
        : w;
    }).join(" ")
  }
}
const casingKeys = getKeysByCommonness(casings);

let punctuations = ["..","...","!","!!","?","??","?!","!?"];
punctuations = punctuations.concat(Array(punctuations.length*2).fill("."));

export function init({ words, verbs }) {
  placeholders.word = words;
  placeholders.verb = verbs;
  placeholders.verbPast = verbs.filter(v => v.toLowerCase().endsWith("ed"));
  placeholders.verbContinous = verbs.filter(v => v.toLowerCase().endsWith("ing"));
  console.log("Initialized chat")
}

export function generate(opts = {}) {
  const options = {
    casings: casingKeys,
    templateCategories: templateCategoryKeys,
    sentenceCount: randomNum(1, 5),
    addStarting: randomNum(1, 20) === 1,
    addPunctuation: randomNum(1, 10) === 1,
    ...opts
  }
  return generateSentences(options);
}

function generateSentences(options) {
  const sentences = [];
  const casing = casings[randomize(options.casings)];
  for (let i = 0; i < options.sentenceCount; i++) {
    const templateCategory = randomize(options.templateCategories);
    let isQuestion = templateCategory === "question";
    const addSubSentence = randomNum(1, 5) === 1;
    let sentence = "";
    if (options.addStarting) sentence += randomize(templates.starting.templates);
    sentence += randomize(templates[templateCategory].templates);
    if (addSubSentence) {
      const subSentenceTemplateCategory = randomize(options.templateCategories);
      isQuestion = isQuestion || subSentenceTemplateCategory === "question";
      sentence += randomize(" ", ", ") + "%conc% " + randomize(
        templates[subSentenceTemplateCategory].templates
      );
    }
    if (options.addPunctuation && !isQuestion) sentence += randomize(punctuations);
    sentence = replacePlaceholders(sentence, options);
    sentence = casing.apply(sentence);
    sentences.push(sentence);
  }
  return sentences.join(" ");
}

function replacePlaceholders(str, _options) {
  str = str.replaceAll("%place%", () => randomize(templates.place.templates));
  Object.entries(placeholders).forEach(([key, value]) => {
    str = str.replaceAll(`%${key}%`, () => randomize(value))
  });
  return str
    .replaceAll("%wordOrVerb%", randomize(randomize([
      placeholders.word, placeholders.verb
    ])))
    .replaceAll("%countedWord%", () => {
      const words = [];
      const count = randomNum(1, 3);
      for (let i = 0; i < count; i++) {
        words.push(randomize(placeholders.word))
      }
      return (words.length === 1) ? words[0]
        : (words.length === 2) ? `${words[0]} and ${words[1]}`
        : `${words[0]}, ${words.slice(1, words.length-1).join(", ")} and ${words[words.length-1]}`;
    });
}

function getKeysByCommonness(obj) {
  let ret = [];
  Object.entries(obj).forEach(([key, value]) => {
    ret = ret.concat(Array(value.commonness*10).fill(key));
  });
  return ret;
}