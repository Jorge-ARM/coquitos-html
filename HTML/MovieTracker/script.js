const wantToWatchKey = 'wantToWatch';
const alreadyWatchedKey = 'alreadyWatched';

const wantToWatch = JSON.parse(localStorage.getItem(wantToWatchKey)) || [];
const alreadyWatched = JSON.parse(localStorage.getItem(alreadyWatchedKey)) || [];

showMovieContainer(wantToWatch, wantToWatchKey);
showMovieContainer(alreadyWatched, alreadyWatchedKey);

function searchMovies(event) {
    event.preventDefault();

    //const apiKey = "API_KEY_GOES_HERE";
    const title = document.querySelector('input[name="txtTitleSearch"').value;

    fetch(`https://www.omdbapi.com/?apikey=${apiKey}&t=${title}`)
        .then(response => response.json())
        .then(data => {
            const movie = {
                title: data.Title,
                year: data.Year,
                director: data.Director
            };

            showMovie(movie, '.moviesContainer');
        })
        .catch(error => console.error(error));
}

function saveMovie(movie, listType) {
    const otherListType = listType === wantToWatchKey ? alreadyWatchedKey : wantToWatchKey;
    let currentList = JSON.parse(localStorage.getItem(listType)) || [];
    let otherList = JSON.parse(localStorage.getItem(otherListType)) || [];

    // check if movie is in current list
    const movieInCurrentList = currentList.find(mov => mov.title === movie.title);
    if (movieInCurrentList) {
        currentList = currentList.filter(mov => mov.title !== movie.title);
        localStorage.setItem(listType, JSON.stringify(currentList));
        showMovieContainer(currentList, listType);
        return;
    }

    //check if the movie is in the other list
    const movieInOtherList = otherList.find(mov => mov.title === movie.title);
    if (movieInOtherList) {
        otherList = otherList.filter(mov => mov.title !== movie.title);
        localStorage.setItem(otherListType, JSON.stringify(otherList));
        showMovieContainer(otherList, otherListType);
    }

    currentList.push(movie);
    localStorage.setItem(listType, JSON.stringify(currentList));
    showMovieContainer(currentList, listType);
}

function showMovie(movie, container) {
    const moviesContainer = document.querySelector(container);
    const movieCard = document.createElement('div');
    movieCard.classList.add('movieCard');

    if (container == '.moviesContainer') {
        moviesContainer.innerHTML = ''
    }

    movieCard.innerHTML = `
        <h2>${movie.title}</h2>
        <p><strong>Year:</strong> ${movie.year}</p>
        <p><strong>Director:</strong> ${movie.director}</p>
        <div class="movieButtons">
            <button class="wantToWatch">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                    class="icon icon-tabler icons-tabler-outline icon-tabler-eye-plus">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
                    <path d="M12 18c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6" />
                    <path d="M16 19h6" />
                    <path d="M19 16v6" />
                </svg>
                Want To Watch
            </button>
            <button class="alreadyWatched">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                    class="icon icon-tabler icons-tabler-outline icon-tabler-eye-check">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
                    <path
                        d="M11.102 17.957c-3.204 -.307 -5.904 -2.294 -8.102 -5.957c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6a19.5 19.5 0 0 1 -.663 1.032" />
                    <path d="M15 19l2 2l4 -4" />
                </svg>
                Already Watched
            </button>
        </div>
    `;

    movieCard.querySelector('.wantToWatch').addEventListener('click', () => saveMovie(movie, 'wantToWatch'));

    movieCard.querySelector('.alreadyWatched').addEventListener('click', () => saveMovie(movie, 'alreadyWatched'));

    moviesContainer.appendChild(movieCard);
}


function showMovieContainer(movies, listType) {
    const containerSel = `#${listType}`;
    const containerElement = document.querySelector(containerSel);

    containerElement.innerHTML = '';
    movies.forEach(movie => {
        showMovie(movie, containerSel);
    });
}