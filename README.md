# GLOWÉ – Beauty E-commerce

# About the Project

GLOWÉ is an individual web development project in which I am developing an e-commerce website focused on beauty products.

The purpose of the project is to create a user-friendly and functional online store where visitors can explore products, filter and sort the available items, and manage products in a shopping cart.

The project is part of my Fullstack Development education and gives me the opportunity to apply my knowledge of HTML, CSS, JavaScript, API communication, and version control.

Product information is retrieved from the DummyJSON API and displayed dynamically on the website.

## UI Design & Wireframes

Wireframes showing the desktop/mobile layout and error handling states can be found in the `img/` folder.

# Features

The website will allow users to retrieve and display products with images, names, categories, and prices from an external API. Users will be able to filter products by category, sort products by price and title, and add products to a shopping cart. In the shopping cart, users will be able to increase or decrease product quantities, remove products, and view an automatically updated total price. The website will also include a simulated checkout process where users can complete an order and receive an order confirmation. To improve the user experience, the website will handle loading states and potential errors that may occur.

# Technologies and Tools

The project is developed using HTML, CSS, and JavaScript. HTML is used to structure the website, while CSS is used for styling and layout. JavaScript is used to create functionality and interactivity. The Fetch API is used to retrieve product data from the DummyJSON API. Git and GitHub are used for version control and source code management throughout the development process.

# API and Data Management

The project uses the DummyJSON Products API to retrieve product information. Data is fetched using the Fetch API and handled with async/await. The API response is converted from JSON into JavaScript objects, which are then used to display and process products on the website.

# Technical Decisions

I have chosen to develop the website using HTML, CSS, and Vanilla JavaScript to work directly with the fundamental technologies of web development without using external JavaScript frameworks. Using Vanilla JavaScript allows me to work directly with DOM manipulation, event handling, arrays, objects, and asynchronous programming. This also helps me gain a clearer understanding of how different parts of a web application interact.

The Fetch API is used to separate the retrieval of product data from the presentation of products. Using async/await makes asynchronous operations easier to read and manage. Error handling will be implemented to manage situations where API requests fail or return unexpected results.

The JavaScript code will be organised into separate functions with clearly defined responsibilities. This makes the code easier to understand, simplifies debugging, and makes the project easier to maintain and develop further.

Git and GitHub are used throughout the development process for version control. By working with separate branches and clear commit messages, the development process is documented, allowing different features to be developed and tested step by step.