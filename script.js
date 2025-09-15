const charactersUrl = "http://localhost:3000/characters";

const characterList = document.getElementById("character-names");
const animalImage = document.getElementById("animal-image");
const animalName = document.getElementById("animal-name");
const animalVotes = document.getElementById("animal-votes");
const voteForm = document.getElementById("vote-form");
const voteInput = document.getElementById("vote-count");

let currentVotes = 0;

function fetchCharacters() {
  fetch(charactersUrl)
    .then(res => res.json())
    .then(characters => {
      characters.forEach(character => {
        const li = document.createElement("li");
        li.textContent = character.name;
        li.addEventListener("click", () => showAnimalDetails(character));
        characterList.appendChild(li);
      });
    });
}

function showAnimalDetails(character) {
  animalImage.src = character.image;
  animalImage.hidden = false;
  animalName.textContent = character.name;
  currentVotes = character.votes;
  animalVotes.textContent = currentVotes;

  // Optional: Reset vote form input
  voteInput.value = '';
}

voteForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const newVotes = parseInt(voteInput.value);
  if (!isNaN(newVotes) && newVotes > 0) {
    currentVotes += newVotes;
    animalVotes.textContent = currentVotes;
    voteInput.value = '';
  } else {
    alert("Please enter a valid number of votes.");
  }
});

// Initialize
fetchCharacters();
