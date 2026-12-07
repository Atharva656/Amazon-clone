# Amazon Clone

A multi-page Amazon.in clone built with HTML, CSS and JavaScript. Product data is loaded dynamically from a JSON Server REST API.

## Pages

- Home
- Product listing
- Product detail
- Cart
- Login

## How to run this project

The product data comes from JSON Server, so you need to install the dependencies and start the server first, otherwise no data will show.

1. Install [Node.js](https://nodejs.org) if you don't have it
2. Clone this repository:
   ```
   git clone https://github.com/Atharva656/Amazon-clone.git
   ```
3. Open the project folder in a terminal and install the dependencies:
   ```
   npm install
   ```
4. Start JSON Server and keep this terminal open:
   ```
   npx json-server db.json
   ```
5. Open `index.html` with the Live Server extension in VS Code

## Tech

HTML, CSS, JavaScript, Fetch API, JSON Server
