

//---------------API Open Project-----------//

const searchBtn = document.getElementById('button');

const resultsDiv = document.getElementById('results');


function searchArtworks() {
    const searchInput = document.getElementById('collectionSearch').value.trim();
    console.log(searchInput);
    if (!searchInput) {
        console.log("inputnotfound");
        return;
    }

    const query = (searchInput);
    if (!query) {
        alert('Please enter a search term.');
        return;
    }


    const searchUrl = `https://api.artic.edu/api/v1/artworks/search?q=${query}&limit=12`;
    fetch(searchUrl)
        .then((response) => {
            if (!response.ok) {
                throw new Error("Fail")
            }
            return response.json();
        })
        .then((data) => {
            const artworks = data.data;

            if (!artworks || artworks.length === 0) {
                resultsDiv.innerHTML = '<p>No results found.</p>';
                return;
            }

            const titleName = document.getElementById("titleSec");
            const titleList = titleName.querySelector("ul");
            console.log(titleList);
            console.log(titleName);
             titleList.innerHTML = '';

            for (let i = 0; i < artworks.length; i++) {
                const titleText = artworks[i].title;
                const titleTextt = document.createElement("li");
                titleTextt.innerText = titleText;
                titleList.appendChild(titleTextt);
                
            }


        })
        .catch(error => {
            console.error('Error fetching data:', error);
            resultsDiv.innerHTML = '<p>Error fetching data. Please try again later.</p>';
        });

    
}


searchBtn.addEventListener('click', searchArtworks);

// Clear button event
clearBtn.addEventListener('click', () => {
  document.getElementById('collectionSearch').value = ''; // clear input
  const titleName = document.getElementById('titleSec');
  const titleList = titleName.querySelector('ul');
  titleList.innerHTML = ''; // clear titles
  resultsDiv.innerHTML = ''; // clear other sections
  console.log('Cleared search');
});


//----------------------------Search Engine 2---------------------------------//


const searchBtnTwo = document.getElementById('buttonTwo');
const clearBtnTwo = document.getElementById('clearBtnTwo');
const outputElement = document.querySelector('#output');

function searchArtworksTwo() {
  const searchTerm = document.getElementById('catalogSearch').value.trim();
  if (!searchTerm) {
    alert('Please enter a search term.');
    return;
  }

  // Art Institute of Chicago API search endpoint
  const searchUrlTwo = `https://api.artic.edu/api/v1/artworks/search?q=${encodeURIComponent(searchTerm)}&query[term][is_public_domain]=true&fields=artist_title,date_display,image_id,thumbnail,title&limit=12`;

  // Clear old results
  outputElement.innerHTML = '<p>Loading...</p>';

  fetch(searchUrlTwo)
    .then(response => {
      if (!response.ok) throw new Error('Network response was not ok');
      return response.json();
    })
    .then(json => {
      const data = json.data; //Artwork array from API

      if (!data || data.length === 0) {
        outputElement.innerHTML = '<p>No results found.</p>';
        return;
      }

      //Clear the output before adding new results
      outputElement.innerHTML = '';

      //Loop through each artwork result
      for (let i = 0; i < data.length; i++) {
        const artwork = document.createElement('div');
        artwork.classList.add('artwork-card');

        const artworkTitle = document.createElement('h3');
        artworkTitle.textContent = data[i].title || 'Untitled';

        if (data[i].image_id) {
          const imageUrl = `https://www.artic.edu/iiif/2/${data[i].image_id}/full/843,/0/default.jpg`;
          const artworkImage = document.createElement('img');
          artworkImage.src = imageUrl;
          artworkImage.alt = data[i].title;
          artwork.appendChild(artworkImage);
        }

        const artistInfo = document.createElement('p');
        artistInfo.textContent = data[i].artist_title
          ? `Artist: ${data[i].artist_title}`
          : 'Artist: Unknown';

        artwork.appendChild(artworkTitle);
        artwork.appendChild(artistInfo);

        outputElement.appendChild(artwork);
      }
    })
    .catch(error => {
      console.error('Error fetching data:', error);
      outputElement.innerHTML = '<p>Error loading artworks. Please try again later.</p>';
    });
}

// Event listeners
searchBtnTwo.addEventListener('click', searchArtworksTwo);

clearBtnTwo.addEventListener('click', () => {
  document.getElementById('catalogSearch').value = '';
  outputElement.innerHTML = '';
});