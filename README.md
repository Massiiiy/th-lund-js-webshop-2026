# GLOWÉ – Beauty E-commerce

# About the Project

GLOWÉ is an individual web development project in which I developed a responsive e-commerce website focused on beauty products.

The purpose of the project is to create a user-friendly and functional online store where visitors can explore products, filter and sort the available items, and manage products in a shopping cart.

The project is part of my Fullstack Development education and gives me the opportunity to apply my knowledge of HTML, CSS, JavaScript, API communication, and version control.

Product information is retrieved from the DummyJSON API and displayed dynamically on the website.

## UI Design & Wireframes

Wireframes showing the desktop/mobile layout and error handling states can be found in the `img/` folder.

# Features

The website will allow users to retrieve and display products with images, names, categories, and prices from an external API. Users will be able to filter products by category, sort products by price and title, and add products to a shopping cart. In the shopping cart, users will be able to increase or decrease product quantities, remove products, and view an automatically updated total price. The website will also include a simulated checkout process where users can complete an order and receive an order confirmation. To improve the user experience, the website will handle loading states and potential errors that may occur.


# Project Structure

The application is built with three source files (no inline CSS or `<script>` blocks in `index.html`):


th-lund-js-webshop-2026/
├── index.html   # Semantic HTML structure
├── style.css    # Responsive design (CSS Grid & Flexbox)
├── app.js       # API fetching, state management, filtering, sorting & cart logic
└── README.md    # Project documentation and technical decisions
└── img/         # UI Design & Wireframes

# How to Run Locally

1. Clone the repository: git clone https://github.com/Massiiiy/th-lund-js-webshop-2026.git
2. Open the project folder in Visual Studio Code.
3. Start index.html using the Live Server extension (or open it directly in a browser).

# Technologies and Tools

The project is developed using HTML, CSS, and JavaScript. HTML is used to structure the website, while CSS is used for styling and layout. JavaScript is used to create functionality and interactivity. The Fetch API is used to retrieve product data from the DummyJSON API. Git and GitHub are used for version control and source code management throughout the development process.

# API and Data Management

The project uses the DummyJSON Products API to retrieve product information. Data is fetched using the Fetch API and handled with async/await. The API response is converted from JSON into JavaScript objects, which are then used to display and process products on the website.

# Technical Decisions

I have chosen to develop the website using HTML, CSS, and Vanilla JavaScript to work directly with the fundamental technologies of web development without using external JavaScript frameworks. Using Vanilla JavaScript allows me to work directly with DOM manipulation, event handling, arrays, objects, and asynchronous programming. This also helps me gain a clearer understanding of how different parts of a web application interact.

The Fetch API is used to separate the retrieval of product data from the presentation of products. Using async/await makes asynchronous operations easier to read and manage. Error handling is implemented to manage situations where API requests fail or return unexpected results.

The JavaScript code is organised into separate functions with clearly defined responsibilities. This makes the code easier to understand, simplifies debugging, and makes the project easier to maintain and develop further.

Git and GitHub are used throughout the development process for version control. By working with separate branches and clear commit messages, the development process is documented, allowing different features to be developed and tested step by step.

- **Non-mutating filtering & sorting:** Before applying filters and sorting, a shallow copy of the original product array is created (`[...products]`). This preserves the API data so filters can be reset without new network requests.
- **Modern array methods:** `.filter()` combines search and category filtering, `.find()` prevents duplicate items in the cart, and `.reduce()` calculates the total price in real time.
- **Event delegation (`data-id` / `data-action`):** Click listeners are attached to parent containers rather than individual buttons, improving performance and ensuring buttons keep working when the DOM re-renders.

# Use of AI Tools

AI tools have been used as a learning aid, code reviewer, and debugging assistant throughout this project. Instead of copying code uncritically, I used AI to break down JavaScript concepts line by line, troubleshoot bugs, and understand why specific patterns are used so that I can explain every part of the application independently.

Practical examples of how AI supported the project:

- **API fetching & asynchronous flow (`app.js`):** Breaking down how `fetch()`, `async/await`, and `response.json()` work together with `try/catch` and `response.ok` to load products from the DummyJSON API and display clear loading and error messages instead of letting the app crash.
- **Combining search, filter, and sort without mutation (`app.js`):** Understanding why sorting directly on the original API array causes bugs when resetting filters, and how creating a shallow copy (`[...products]`) together with `.filter()` keeps the original data intact.
- **Preventing duplicate cart items & calculating totals (`app.js`):** Learning how to use `.find()` with `productId` inside `addToCart()` to increase an item's `quantity` instead of pushing duplicates, and how `.reduce()` calculates the total price dynamically every time the cart updates.
- **Event delegation for dynamic buttons (`app.js`):** Understanding why attaching click listeners to parent containers (`#product-container` and `#cart-items`) using `data-id` and `data-action` attributes is more efficient than adding listeners to every individual button—and ensures buttons continue working after the DOM re-renders.
- **Rendering product objects to the DOM (`app.js`):** Clarifying how each product property (`id`, `title`, `category`, `price`, `thumbnail`) is mapped into HTML cards using template literals, `alt` attributes for accessibility, and `data-id` for user interaction.
- **Debugging CSS Grid & responsive layout (`style.css`):** Identifying why the shopping cart stacked at the bottom of the page by finding a missing `.shop-layout` grid rule (`grid-template-columns: 1fr 340px`), fixing a selector typo at the top of the file, and closing a truncated `@media` query for mobile screens.
- **Git workflow & documentation (`README.md`):** Getting step-by-step guidance on creating feature branches, staging only relevant files (`git add index.html style.css`), writing clear commit messages, merging Pull Requests on GitHub, and structuring this `README.md` to reflect the finished project.

All code in the repository has been reviewed, tested, and understood line by line.