// Données des syllabes par catégorie
const bookData = {
  "Livre de base": [
    "ma", "gra", "m", "mra", "mi", "maou", "meou", "ra", "wra", "waou", "iw", 
    "ou", "wraou", "iou", "rou", "ri", "mrr", "ow", " "
  ],
  "Shutdown": [
	"mi", "aw", "mr", "aw", "me", "ee", "ow", "pr", "rt", "rr", "row" , "mre", "oo", "mr", "aa", "ah", "eu", "ra", "re", "w", "ea", "rah", "ri", "uu", "ao", "pu", "ny", "ouh", "ow", "eh", "mro", "wh", " "
  ],
  "Nommage étendu": [
    "ma", "ui", "mi", "au", "me", "ow", "ew", "rr", "ur", "urr", "mu", "waa", "wa", "ne", "re", "le", "lu", "a", "ou", "ni", "mé", "vou", "ia", "nah", "vu", "pu", "tu", "ya", "on", "ow", "mrr", "mj", "av", "mä", "u", "au", "cou", "cour", "ri", "nau", "vi", "mi", "aw", "my", "aa", "ao", "o", "rou", "uo", "jà", "ya", "an", "na", "oo", "uw", "mn", "rou", "ij", "av", "ja", "ey", "y", "ngi", "gi", "m", "n", "gra", "mra", "maou", "meou", "ra", "wra", "au", "ron", "ny", "lou", "ng", "waou", "iw", "wraou", "mi", "aw", "mr", "aw", "me", "ee", "ow", "pr", "rt", "rr", "row" , "mre", "oo", "mr", "aa", "ah", "eu", "ra", "re", "w", "ea", "rah", "ri", "uu", "ao", "pu", "ny", "ouh", "ow", "eh", "mro", "wh", " "
  ]
};

// The Cat API configuration
const CAT_API_URL = "https://api.thecatapi.com/v1/images/search";
const API_KEY = "live_FCuq9ELeMjru5L77ruxDstUcOhHotH3SvVM9vrIKeqyQ6zmLj9Q8aI6Z6VKdL7Mj"; 

//  dropdown
const countrySelect = document.getElementById('country-select');
Object.keys(bookData).forEach(country => {
  const option = document.createElement('option');
  option.value = country;
  option.textContent = country;
  countrySelect.appendChild(option);
});

// Fetch a random cat from The Cat API
async function fetchRandomCat() {
  try {
    const response = await fetch(CAT_API_URL + "?has_breeds=1", {
      headers: { "x-api-key": API_KEY }
    });
    const data = await response.json();
    if (data.length > 0) {
      const cat = data[0];
      return {
        image: cat.url,
        breed: cat.breeds[0]?.name || "Unknown Breed"
      };
    } else {
      throw new Error("No cats found");
    }
  } catch (error) {
    console.error("Error fetching cat data:", error);
    return null;
  }
}

// Randomization
document.getElementById('randomize-btn').addEventListener('click', async () => {
  const value = parseInt(document.getElementById('value-input').value);
  const selectedCountry = countrySelect.value;


  if (!value || value < 1 || value > 9 || !selectedCountry) {
    alert('Please enter a valid value and select a country.');
    return;
  }

  const syllables = bookData[selectedCountry];
  const results = [];

  // number generate cat
  for (let i = 0; i < value; i++) {

    // Generate a random name
    const resultName = [];
    for (let j = 0; j < 2; j++) { // Adjust the number of syllables in each name 
      const randomIndex = Math.floor(Math.random() * syllables.length);

	  if(j === 0){
		resultName.push(syllables[randomIndex] + "' ");
	  }else{
		  resultName.push(syllables[randomIndex]);
	  }				
    }
	

    // Fetch random cat data
    const catData = await fetchRandomCat();
    if (catData) {
      results.push({
        name: resultName.join(''),
        image: catData.image,
        breed: catData.breed
      });
    }
  }

// Generate Age
function Age(){
	const minAge = 2;
	const maxAge = 12;
	return Math.floor(Math.random() * maxAge) + minAge;
}

  // Display all results
  const outputDiv = document.getElementById('output');
  outputDiv.innerHTML = ''; // Clear previous results
  results.forEach(result => {
    const resultHTML = `
      <div>
        <strong>Name:</strong> ${result.name.charAt(0).toUpperCase() + result.name.slice(1)}<br>
        <strong>Breed:</strong> ${result.breed}<br>
		<strong>Age:</strong> ${Age()} years old<br>
        <img src="${result.image}" alt="Random Cat">
      </div>
    `;
    outputDiv.innerHTML += resultHTML;
  });
});
