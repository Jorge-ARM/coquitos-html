# 📽️ Movie Tracker

The **Movie Tracker** is a web application that helps you keep track of movies you want to watch and movies you've already watched.

## 🌱 Purpose

This project was created to:

* Practice fetching data from external APIs and handling JSON responses.
* Learn about browser localStorage for persisting user data.
* Experiment with dynamic DOM manipulation.

## 🧩 Structure

The project consists of the following files:

* `index.html`: The main HTML file that structures the application.
* `style.css`: The CSS file that styles the application with a modern dark theme.
* `script.js`: The JavaScript file that handles API calls, localStorage management, and DOM updates.

## 🛠️ How It Works

1. The user enters a movie title in the search bar.
2. When the "Search" button is clicked, the `script.js` file fetches movie data from the [OMDb API](https://www.omdbapi.com/).
3. The movie information (title, year, director) is displayed as a card in the Results section.
4. The user can add the movie to either:
   - **Want To Watch**: Movies they plan to watch.
   - **Already Watched**: Movies they've already seen.
5. Movies are saved to the browser's localStorage, so they persist even after refreshing the page.
6. The user can remove movies from a list by clicking the button of the list the movie is in.
7. A movie can only exist in one list at a time. Moving it to another list removes it from the previous one.

## 💬 Notes

This is a fun and lighthearted project meant for learning and experimentation. Feel free to explore, modify and improve it!