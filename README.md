# React Photo Gallery App

This project is a Photo Gallery Web Application built using React, Vite, and Tailwind CSS.

The app fetches photos from a public API, displays them in a responsive grid, allows users to search photos by author name, and lets users mark photos as favourites.

---

## Features

- Fetch photos from API
- Loading and error states
- Responsive grid layout
- Real-time search filter
- Favourite toggle using useReducer
- Favourites persisted using localStorage
- Custom hook for API fetching
- Performance optimization using useMemo and useCallback

---

## Tech Stack

- React
- Vite
- Tailwind CSS
- JavaScript

---

## API Used

https://picsum.photos/v2/list?limit=30

---

## Installation

Clone the repository:

git clone <your-repo-link>

Install dependencies:

npm install

Run the project:

npm run dev

---

## Folder Structure

src
 ├ components
 │   ├ Gallery.jsx
 │   ├ PhotoCard.jsx
 │   └ SearchBar.jsx
 │
 ├ hooks
 │   └ useFetchPhotos.js
 │
 ├ reducers
 │   └ favouritesReducer.js
 │
 ├ App.jsx
 └ main.jsx

---

##  Requirements Covered

- React + Vite setup
- Tailwind CSS styling
- Fetching photos from API
- Responsive grid display
- Real-time search filtering
- useReducer for favourites
- localStorage persistence
- Custom hook implementation
- useCallback and useMemo optimization