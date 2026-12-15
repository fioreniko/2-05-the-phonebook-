## React + Vite + JSON Server

## FullStackOpen – Part 2e – Adding styles to React app - Exercise 2.16 -2.17

Exercise description:
https://fullstackopen.com/en/part2/adding_styles_to_react_app#exercises-2-16-2-17

## Note: Local Backend and GitHub Pages
This project uses React, Axios and JSON Server to manage phonebook entries through a local backend.

The frontend fetches and modifies persons using the endpoint:
```
axios.get('http://localhost:3001/persons')
```

#### Running the project locally
Two servers are required:

1. Start the backend (JSON Server) on port 3001.
2. Start Vite with npm run dev. 

The frontend communicates with the backend through Axios requests (GET, POST, PUT and DELETE).

Note: GitHub Pages hosts only the frontend. The local backend is not available online, so the phoebooks cannot be loaded from the published site.