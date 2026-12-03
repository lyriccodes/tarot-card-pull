const drawButton = document.querySelector("#draw-card");
const cardResult = document.querySelector("#card-result");

drawButton.addEventListener("click", () => {
  const cardName = document.createElement("h2");
  cardName.textContent = "The Star";

  const meaning = document.createElement("p");
  meaning.textContent = "What feels possible again? Give yourself a little room to hope.";

  cardResult.replaceChildren(cardName, meaning);
});

drawButton.disabled = false;
