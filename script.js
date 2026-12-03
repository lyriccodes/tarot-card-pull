const deck = [
  {
    name: "The Fool",
    meaning: "You can start before you have it all figured out. \n\nWhere are you waiting to feel ready before you begin?"
  },
  {
    name: "The Magician",
    meaning: "You may already have what you need to begin. \n\nWhat could you make with what's available today?"
  },
  {
    name: "The High Priestess",
    meaning: "Get quiet enough to hear your own opinion. \n\nWhat do you suspect is true?"
  },
  {
    name: "The Empress",
    meaning: "Give something you care about the time and attention it needs. \n\nWhat would help it grow?"
  },
  {
    name: "The Emperor",
    meaning: "A little structure can make the day easier. \n\nWhere would a clear boundary help?"
  },
  {
    name: "The Hierophant",
    meaning: "Someone else may have worked through this before. \n\nWhat could you learn from their approach?"
  },
  {
    name: "The Lovers",
    meaning: "Consider what matters to you before you choose. \n\nWhich option feels more like you?"
  },
  {
    name: "The Chariot",
    meaning: "Pick a direction and give it your attention. \n\nWhat's one distraction you can set aside?"
  },
  {
    name: "Strength",
    meaning: "You can be patient with yourself and still keep going. \n\nWhere could you be more gentle with yourself?"
  },
  {
    name: "The Hermit",
    meaning: "Take a moment away from everyone else's input. \n\nWhat becomes clearer when you're alone?"
  },
  {
    name: "Wheel of Fortune",
    meaning: "Things shift, sometimes without warning. \n\nWhat can you adjust as circumstances change?"
  },
  {
    name: "The Hanged Man",
    meaning: "Give yourself permission to pause. \n\nHow might this look from someone else's point of view?"
  },
  {
    name: "Death",
    meaning: "Something may have run its course. \n\nWhat are you ready to let end?"
  },
  {
    name: "Temperance",
    meaning: "Make room for two needs at once. \n\nWhat would a workable middle ground look like?"
  },
  {
    name: "The Devil",
    meaning: "Notice what you keep returning to out of habit. \n\nHow do you feel afterward?"
  },
  {
    name: "The Tower",
    meaning: "When plans fall apart, start with what still holds. \n\nWhat would you build differently this time?"
  },
  {
    name: "The Star",
    meaning: "Give yourself a little room to hope. \n\nWhat feels possible again?"
  },
  {
    name: "The Moon",
    meaning: "Things can look different in the dark, and you don't have to make sense of everything tonight. \n\nWhat can wait until morning?"
  },
  {
    name: "The Sun",
    meaning: "Let yourself enjoy what's going well. \n\nWhat would feel good to celebrate today?"
  },
  {
    name: "Judgement",
    meaning: "You've learned a few things since you last faced this choice. \n\nWhat would you do differently now?"
  },
  {
    name: "The World",
    meaning: "Take a moment to recognize what you've finished. \n\nWhat are you proud to have seen through?"
  }
];

const drawButton = document.querySelector("#draw-card");
const cardResult = document.querySelector("#card-result");

drawButton.addEventListener("click", () => {
  const randIndex = Math.floor(Math.random() * deck.length);
  const card = deck[randIndex];

  const cardName = document.createElement("h2");
  cardName.textContent = card.name;

  const meaning = document.createElement("p");
  meaning.textContent = card.meaning;

  cardResult.replaceChildren(cardName, meaning);
});

drawButton.disabled = false;
