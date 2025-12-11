
        // Sample data for articles
        let articles = [
            {
                id: 1,
                title: "Getting Started with Tailwind CSS",
                excerpt: "Learn how to quickly build beautiful interfaces with Tailwind CSS, a utility-first CSS framework.",
                content: `# Getting Started with Tailwind CSS

Tailwind CSS is a utility-first CSS framework that allows you to build custom designs without ever leaving your HTML. Unlike other CSS frameworks like Bootstrap or Foundation, Tailwind doesn't come with predefined components. Instead, it provides low-level utility classes that let you build completely custom designs.

## Why Use Tailwind CSS?

1. **No more naming classes**: With Tailwind, you style elements by applying pre-existing classes directly in your HTML.
2. **Responsive by default**: Tailwind provides responsive variants for all its utility classes.
3. **Customizable**: You can customize everything from colors to spacing to breakpoints.
4. **Performance**: Tailwind automatically removes all unused CSS when building for production.

## Installation

To get started with Tailwind CSS, you can install it via npm:

\`\`\`bash
npm install -D tailwindcss
npx tailwindcss init
\`\`\`

Then add Tailwind to your CSS file:

\`\`\`css
@tailwind base;
@tailwind components;
@tailwind utilities;
\`\`\`

## Basic Usage

Here's a simple example of a button styled with Tailwind:

\`\`\`html
<button class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
  Click Me
</button>
\`\`\`

This button has:
- Padding on the x-axis of 1rem (px-4)
- Padding on the y-axis of 0.5rem (py-2)
- A blue background (bg-blue-600)
- White text (text-white)
- Rounded corners (rounded)
- A hover state that darkens the blue (hover:bg-blue-700)

## Responsive Design

Tailwind makes responsive design simple with responsive prefixes:

\`\`\`html
<div class="text-center sm:text-left md:text-center lg:text-right">
  Responsive text alignment
</div>
\`\`\`

In this example:
- Default (mobile): text is centered
- sm (≥640px): text aligns left
- md (≥768px): text centers again
- lg (≥1024px): text aligns right

## Conclusion

Tailwind CSS offers a unique approach to styling that can significantly speed up your development workflow while maintaining flexibility. It might take some time to get used to the utility-first approach, but once you do, you'll wonder how you ever worked without it.`,
                image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                date: "2023-06-15",
                author: "Jane Smith",
                likes: 42,
                comments: 8
            },
            {
                id: 2,
                title: "The Power of JavaScript ES6 Features",
                excerpt: "Explore the most useful features introduced in ECMAScript 6 (ES6) that every developer should know.",
                content: `# The Power of JavaScript ES6 Features

ECMAScript 2015, also known as ES6, was a major update to JavaScript that introduced many new features that have since become fundamental to modern JavaScript development. Let's explore some of the most powerful ones.

## Arrow Functions

Arrow functions provide a more concise syntax for writing function expressions. They also lexically bind the \`this\` value.

\`\`\`javascript
// Traditional function
function add(a, b) {
  return a + b;
}

// Arrow function
const add = (a, b) => a + b;
\`\`\`

## Template Literals

Template literals allow for string interpolation and multi-line strings:

\`\`\`javascript
const name = 'John';
console.log(\`Hello, \${name}!
How are you today?\`);
\`\`\`

## Destructuring Assignment

Destructuring makes it possible to unpack values from arrays or properties from objects into distinct variables:

\`\`\`javascript
// Array destructuring
const [first, second] = [1, 2];

// Object destructuring
const { name, age } = { name: 'Alice', age: 30 };
\`\`\`

## Default Parameters

Functions can now have default parameter values:

\`\`\`javascript
function greet(name = 'Guest') {
  return \`Hello, \${name}!\`;
}
\`\`\`

## Rest and Spread Operators

The rest operator (...) allows you to represent an indefinite number of arguments as an array:

\`\`\`javascript
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}
\`\`\`

The spread operator allows an iterable to be expanded in places where multiple arguments or elements are expected:

\`\`\`javascript
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5]; // [1, 2, 3, 4, 5]
\`\`\`

## Classes

ES6 introduced a cleaner syntax for creating objects and dealing with inheritance:

\`\`\`javascript
class Person {
  constructor(name) {
    this.name = name;
  }
  
  greet() {
    return \`Hello, my name is \${this.name}\`;
  }
}

class Developer extends Person {
  constructor(name, language) {
    super(name);
    this.language = language;
  }
  
  code() {
    return \`\${this.name} is coding in \${this.language}\`;
  }
}
\`\`\`

## Modules

ES6 introduced a native module system for JavaScript:

\`\`\`javascript
// math.js
export const add = (a, b) => a + b;
export const PI = 3.14159;

// app.js
import { add, PI } from './math.js';
\`\`\`

## Promises

Promises provide a cleaner way to handle asynchronous operations:

\`\`\`javascript
const fetchData = () => {
  return new Promise((resolve, reject) => {
    // Async operation
    if (success) {
      resolve(data);
    } else {
      reject(error);
    }
  });
};

fetchData()
  .then(data => console.log(data))
  .catch(error => console.error(error));
\`\`\`

## Conclusion

ES6 brought JavaScript into the modern age of programming languages. These features make JavaScript more expressive, more concise, and easier to work with. While there are many more features in ES6 and subsequent versions, these are some of the most impactful ones that every JavaScript developer should master.`,
                image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                date: "2023-05-22",
                author: "John Doe",
                likes: 87,
                comments: 15
            },
            {
                id: 3,
                title: "Responsive Web Design Principles",
                excerpt: "Learn the core principles of responsive web design to create websites that work on any device.",
                content: `# Responsive Web Design Principles

Responsive web design has become essential in a world where users access websites from devices of all sizes. Here are the core principles you need to know.

## 1. Fluid Grids

Traditional layouts used fixed-width measurements (pixels). Responsive design uses relative units like percentages or viewport units.

\`\`\`css
.container {
  width: 100%; /* Fluid width */
  max-width: 1200px; /* But never wider than this */
  margin: 0 auto;
}

.column {
  width: 50%; /* Half the container width */
  float: left;
}
\`\`\`

## 2. Flexible Images

Images should scale with their containers:

\`\`\`css
img {
  max-width: 100%;
  height: auto;
}
\`\`\`

## 3. Media Queries

Media queries allow you to apply CSS rules based on device characteristics:

\`\`\`css
/* Default styles for mobile */
body {
  font-size: 16px;
}

/* Tablet styles */
@media (min-width: 768px) {
  body {
    font-size: 18px;
  }
}

/* Desktop styles */
@media (min-width: 1024px) {
  body {
    font-size: 20px;
  }
}
\`\`\`

## 4. Mobile-First Approach

Start with styles for mobile devices, then enhance for larger screens:

1. Design for the smallest screen first
2. Add media queries to adjust for larger screens
3. This ensures a good experience on all devices

## 5. Responsive Typography

Use relative units for font sizes:

- **em**: Relative to parent element's font size
- **rem**: Relative to root (html) element's font size
- **vw/vh**: Relative to viewport width/height

\`\`\`css
html {
  font-size: 16px;
}

h1 {
  font-size: 2rem; /* 32px */
}

@media (min-width: 768px) {
  html {
    font-size: 18px;
  }
  /* h1 now becomes 36px */
}
\`\`\`

## 6. Responsive Navigation

Navigation needs special attention on small screens. Common patterns:

- **Hamburger menu**: Hidden menu that expands when clicked
- **Priority+ pattern**: Show important items, hide others behind "more"
- **Footer anchor**: Move navigation to the bottom on mobile

## 7. Performance Considerations

Responsive sites must also be performant:

- Optimize images (use srcset for responsive images)
- Minify CSS and JavaScript
- Implement lazy loading
- Consider critical CSS for above-the-fold content

## 8. Testing

Always test on real devices when possible. Emulators are helpful but not perfect.

Tools for testing:
- Chrome DevTools device mode
- BrowserStack
- Responsive Design Checker

## Conclusion

Responsive web design is no longer optional. By following these principles—fluid grids, flexible images, media queries, mobile-first approach, responsive typography, adaptive navigation, performance optimization, and thorough testing—you can create websites that provide an excellent user experience across all devices.`,
                image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1469&q=80",
                date: "2023-04-10",
                author: "Mike Johnson",
                likes: 56,
                comments: 12
            },
            {
                id: 4,
                title: "Introduction to React Hooks",
                excerpt: "Learn how React Hooks can simplify your components and make your code more reusable.",
                content: `# Introduction to React Hooks

React Hooks, introduced in React 16.8, allow you to use state and other React features without writing classes. They've revolutionized how we write React components.

## Why Hooks?

Before hooks, React had several pain points:
- Complex components became hard to understand
- Related logic was split across lifecycle methods
- Classes confused both people and machines
- Reusing stateful logic was difficult

Hooks solve these problems by letting you:
- Split one component into smaller functions based on what pieces are related
- Use more of React's features without classes
- Reuse stateful logic without changing your component hierarchy

## Basic Hooks

### useState

\`useState\` lets you add React state to function components:

\`\`\`javascript
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
\`\`\`

### useEffect

\`useEffect\` lets you perform side effects in function components:

\`\`\`javascript
import React, { useState, useEffect } from 'react';

function Example() {
  const [count, setCount] = useState(0);

  // Similar to componentDidMount and componentDidUpdate:
  useEffect(() => {
    document.title = \`You clicked \${count} times\`;
  });

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
\`\`\`

### useContext

\`useContext\` lets you subscribe to React context without introducing nesting:

\`\`\`javascript
const ThemeContext = React.createContext('light');

function ThemedButton() {
  const theme = useContext(ThemeContext);
  return <button className={theme}>I'm styled by theme!</button>;
}
\`\`\`

## Additional Hooks

### useReducer

\`useReducer\` is usually preferable to \`useState\` when you have complex state logic:

\`\`\`javascript
const initialState = {count: 0};

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return {count: state.count + 1};
    case 'decrement':
      return {count: state.count - 1};
    default:
      throw new Error();
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <>
      Count: {state.count}
      <button onClick={() => dispatch({type: 'decrement'})}>-</button>
      <button onClick={() => dispatch({type: 'increment'})}>+</button>
    </>
  );
}
\`\`\`

### useCallback

\`useCallback\` returns a memoized callback:

\`\`\`javascript
const memoizedCallback = useCallback(
  () => {
    doSomething(a, b);
  },
  [a, b],
);
\`\`\`

### useMemo

\`useMemo\` returns a memoized value:

\`\`\`javascript
const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);
\`\`\`

### useRef

\`useRef\` returns a mutable ref object:

\`\`\`javascript
function TextInputWithFocusButton() {
  const inputEl = useRef(null);
  const onButtonClick = () => {
    inputEl.current.focus();
  };
  return (
    <>
      <input ref={inputEl} type="text" />
      <button onClick={onButtonClick}>Focus the input</button>
    </>
  );
}
\`\`\`

## Custom Hooks

You can create your own hooks to reuse stateful behavior between components:

\`\`\`javascript
function useFriendStatus(friendID) {
  const [isOnline, setIsOnline] = useState(null);

  useEffect(() => {
    function handleStatusChange(status) {
      setIsOnline(status.isOnline);
    }

    ChatAPI.subscribeToFriendStatus(friendID, handleStatusChange);
    return () => {
      ChatAPI.unsubscribeFromFriendStatus(friendID, handleStatusChange);
    };
  }, [friendID]);

  return isOnline;
}
\`\`\`

## Rules of Hooks

1. Only call hooks at the top level (not inside loops, conditions, or nested functions)
2. Only call hooks from React function components or custom hooks

## Conclusion

React Hooks represent a significant shift in how we write React components. They provide a more direct API to the React concepts you already know: props, state, context, refs, and lifecycle. By adopting hooks, you can write cleaner, more maintainable React code with less boilerplate.`,
                image: "https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                date: "2023-03-18",
                author: "Sarah Williams",
                likes: 78,
                comments: 19
            },
            {
                id: 5,
                title: "CSS Grid vs Flexbox: When to Use Each",
                excerpt: "Understand the differences between CSS Grid and Flexbox and learn when to use each layout method.",
                content: `# CSS Grid vs Flexbox: When to Use Each

CSS Grid and Flexbox are both powerful layout systems in CSS, but they serve different purposes. Understanding when to use each is key to creating efficient, maintainable layouts.

## The Basics

### Flexbox
- **One-dimensional layout** (either row or column)
- Works from the content out
- Great for components and small-scale layouts
- Aligns items within a container

### CSS Grid
- **Two-dimensional layout** (rows and columns)
- Works from the layout in
- Great for page layouts and large-scale layouts
- Defines the relationship between rows and columns

## When to Use Flexbox

1. **For aligning content within a container**
   - Centering items vertically and horizontally
   - Distributing space between items

2. **For one-dimensional layouts**
   - Navigation bars
   - Form controls
   - Card components with variable height content

3. **When you need content to dictate the layout**
   - Items can grow or shrink based on their content
   - The container responds to its children

Example:
\`\`\`css
.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
\`\`\`

## When to Use CSS Grid

1. **For two-dimensional layouts**
   - Page layouts with header, footer, sidebar, and main content
   - Image galleries
   - Complex forms with sections

2. **When you need precise control over both rows and columns**
   - Explicitly defining grid tracks
   - Placing items in specific grid areas

3. **When the layout should dictate the content**
   - You want items to fit into a predefined grid
   - You need gaps between items (grid-gap)

Example:
\`\`\`css
.layout {
  display: grid;
  grid-template-columns: 200px 1fr;
  grid-template-areas: 
    "header header"
    "sidebar main"
    "footer footer";
  gap: 20px;
}
\`\`\`

## Can They Work Together?

Absolutely! Grid and Flexbox can complement each other:

- Use Grid for the overall page layout
- Use Flexbox for components within grid items

Example:
\`\`\`css
.page {
  display: grid;
  grid-template-columns: 250px 1fr;
}

.sidebar {
  display: flex;
  flex-direction: column;
}
\`\`\`

## Browser Support

Both have excellent modern browser support:
- Flexbox: Supported in all modern browsers (IE10+ with prefixes)
- Grid: Supported in all modern browsers (IE10/11 have an older spec)

## Performance Considerations

Both are optimized for performance, but:
- Flexbox might be slightly better for dynamic content
- Grid excels at defining overall page structure

## Common Mistakes

1. **Using Grid when you only need Flexbox**
   - Overcomplicating simple layouts

2. **Using Flexbox for two-dimensional layouts**
   - Leads to nested flex containers and complex code

3. **Not using named grid areas**
   - Makes the code more readable and maintainable

## Conclusion

- **Use Flexbox** when you need to align or distribute items in a single dimension
- **Use CSS Grid** when you need to control the layout in both dimensions
- **Combine them** when appropriate for powerful, flexible layouts

By understanding the strengths of each system, you can choose the right tool for each layout challenge in your projects.`,
                image: "https://images.unsplash.com/photo-1547658719-da2b51169166?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1528&q=80",
                date: "2023-02-05",
                author: "David Chen",
                likes: 64,
                comments: 7
            }
        ];
        
        // DOM Elements
        const mobileMenu = document.getElementById('mobile-menu');
        const themeToggle = document.getElementById('theme-toggle');
        const articleForm = document.getElementById('article-form');
        const articleContent = document.getElementById('article-content');
        
        // Current view state
        let currentView = 'home';
        let currentArticleId = null;
        
        // Initialize the app
        document.addEventListener('DOMContentLoaded', () => {
            // Load articles
            renderFeaturedArticles();
            renderAllArticles();
            
            // Set up event listeners
            themeToggle.addEventListener('click', toggleTheme);
            articleForm.addEventListener('submit', handleArticleSubmit);
            
            // Show home view by default
            showView('home');
            
            // Check for saved theme preference
            if (localStorage.getItem('theme') === 'dark' || 
                (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                document.documentElement.classList.add('dark');
            }
        });
        
        // Toggle mobile menu
        function toggleMobileMenu() {
            mobileMenu.classList.toggle('hidden');
        }
        
        // Toggle dark/light theme
        function toggleTheme() {
            document.documentElement.classList.toggle('dark');
            localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
        }
        
        // Show different views
        function showView(view) {
            // Hide all views
            document.querySelectorAll('[id$="-view"]').forEach(el => {
                el.classList.add('hidden');
            });
            
            // Show the selected view
            document.getElementById(`${view}-view`).classList.remove('hidden');
            
            // Close mobile menu if open
            mobileMenu.classList.add('hidden');
            
            // Update current view
            currentView = view;
            
            // Special cases
            if (view === 'articles') {
                renderAllArticles();
            } else if (view === 'home') {
                renderFeaturedArticles();
            }
        }
        
        // Show article detail view
        function showArticle(id) {
            currentArticleId = id;
            const article = articles.find(a => a.id === id);
            
            if (article) {
                const articleDetail = document.getElementById('article-detail');
                articleDetail.innerHTML = `
                    <article class="bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden">
                        ${article.image ? `
                        <div class="h-64 overflow-hidden">
                            <img src="${article.image}" alt="${article.title}" class="w-full h-full object-cover">
                        </div>
                        ` : ''}
                        
                        <div class="p-6">
                            <div class="flex justify-between items-center mb-4">
                                <span class="text-sm text-gray-500 dark:text-gray-400">${formatDate(article.date)}</span>
                                <div class="flex space-x-2">
                                    <button class="p-2 text-gray-500 hover:text-primary-600 dark:hover:text-primary-400 transition">
                                        <i class="far fa-heart"></i> ${article.likes}
                                    </button>
                                    <button class="p-2 text-gray-500 hover:text-primary-600 dark:hover:text-primary-400 transition">
                                        <i class="far fa-comment"></i> ${article.comments}
                                    </button>
                                </div>
                            </div>
                            
                            <h1 class="text-3xl font-bold mb-4">${article.title}</h1>
                            <p class="text-gray-600 dark:text-gray-300 mb-6">${article.excerpt}</p>
                            
                            <div class="flex items-center mb-6">
                                <div class="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center mr-3">
                                    <i class="fas fa-user text-gray-500"></i>
                                </div>
                                <div>
                                    <p class="font-medium">${article.author}</p>
                                    <p class="text-sm text-gray-500 dark:text-gray-400">Author</p>
                                </div>
                            </div>
                            
                            <div class="article-content prose dark:prose-invert max-w-none">
                                ${markdownToHtml(article.content)}
                            </div>
                        </div>
                    </article>
                    
                    <div class="mt-8 bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
                        <h3 class="text-xl font-bold mb-6">Comments (${article.comments})</h3>
                        
                        <div class="space-y-4 mb-6">
                            <div class="flex">
                                <div class="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 flex-shrink-0 mr-3"></div>
                                <div class="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg flex-grow">
                                    <p class="font-medium">John Doe</p>
                                    <p class="text-sm text-gray-500 dark:text-gray-400 mb-2">2 days ago</p>
                                    <p>Great article! Really helped me understand the differences between Grid and Flexbox.</p>
                                </div>
                            </div>
                            
                            <div class="flex">
                                <div class="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 flex-shrink-0 mr-3"></div>
                                <div class="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg flex-grow">
                                    <p class="font-medium">Jane Smith</p>
                                    <p class="text-sm text-gray-500 dark:text-gray-400 mb-2">1 week ago</p>
                                    <p>I've been using Flexbox for everything. Now I see where Grid would be more appropriate.</p>
                                </div>
                            </div>
                        </div>
                        
                        <form class="space-y-3">
                            <textarea placeholder="Add a comment..." rows="3" class="w-full px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500"></textarea>
                            <button type="submit" class="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition">Post Comment</button>
                        </form>
                    </div>
                `;
                
                showView('article');
            }
        }
        
        // Render featured articles on home page
        function renderFeaturedArticles() {
            const featuredContainer = document.getElementById('featured-articles');
            featuredContainer.innerHTML = '';
            
            // Get 3 most recent articles
            const featured = [...articles]
                .sort((a, b) => new Date(b.date) - new Date(a.date))
                .slice(0, 3);
                
            featured.forEach(article => {
                const articleEl = document.createElement('div');
                articleEl.className = 'bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden hover:shadow-md transition cursor-pointer';
                articleEl.innerHTML = `
                    ${article.image ? `
                    <div class="h-48 overflow-hidden">
                        <img src="${article.image}" alt="${article.title}" class="w-full h-full object-cover">
                    </div>
                    ` : ''}
                    
                    <div class="p-6">
                        <span class="text-sm text-gray-500 dark:text-gray-400">${formatDate(article.date)}</span>
                        <h3 class="text-xl font-bold my-2">${article.title}</h3>
                        <p class="text-gray-600 dark:text-gray-300 mb-4">${article.excerpt}</p>
                        
                        <div class="flex justify-between items-center">
                            <div class="flex items-center">
                                <div class="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center mr-2">
                                    <i class="fas fa-user text-xs text-gray-500"></i>
                                </div>
                                <span class="text-sm">${article.author}</span>
                            </div>
                            
                            <div class="flex space-x-2 text-sm text-gray-500 dark:text-gray-400">
                                <span><i class="far fa-heart mr-1"></i> ${article.likes}</span>
                                <span><i class="far fa-comment mr-1"></i> ${article.comments}</span>
                            </div>
                        </div>
                    </div>
                `;
                
                articleEl.addEventListener('click', () => showArticle(article.id));
                featuredContainer.appendChild(articleEl);
            });
        }
        
        // Render all articles in articles view
        function renderAllArticles() {
            const articlesContainer = document.getElementById('all-articles');
            articlesContainer.innerHTML = '';
            
            articles.forEach(article => {
                const articleEl = document.createElement('div');
                articleEl.className = 'bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden hover:shadow-md transition cursor-pointer';
                articleEl.innerHTML = `
                    ${article.image ? `
                    <div class="h-48 overflow-hidden">
                        <img src="${article.image}" alt="${article.title}" class="w-full h-full object-cover">
                    </div>
                    ` : ''}
                    
                    <div class="p-6">
                        <span class="text-sm text-gray-500 dark:text-gray-400">${formatDate(article.date)}</span>
                        <h3 class="text-xl font-bold my-2">${article.title}</h3>
                        <p class="text-gray-600 dark:text-gray-300 mb-4">${article.excerpt}</p>
                        
                        <div class="flex justify-between items-center">
                            <div class="flex items-center">
                                <div class="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center mr-2">
                                    <i class="fas fa-user text-xs text-gray-500"></i>
                                </div>
                                <span class="text-sm">${article.author}</span>
                            </div>
                            
                            <div class="flex space-x-2 text-sm text-gray-500 dark:text-gray-400">
                                <span><i class="far fa-heart mr-1"></i> ${article.likes}</span>
                                <span><i class="far fa-comment mr-1"></i> ${article.comments}</span>
                            </div>
                        </div>
                    </div>
                `;
                
                articleEl.addEventListener('click', () => showArticle(article.id));
                articlesContainer.appendChild(articleEl);
            });
        }
        
        // Handle article form submission
        function handleArticleSubmit(e) {
            e.preventDefault();
            
            const title = document.getElementById('article-title').value;
            const image = document.getElementById('article-image').value;
            const excerpt = document.getElementById('article-excerpt').value;
            const content = articleContent.innerHTML;
            
            // Create new article
            const newArticle = {
                id: articles.length + 1,
                title,
                excerpt,
                content,
                image,
                date: new Date().toISOString().split('T')[0],
                author: "You",
                likes: 0,
                comments: 0
            };
            
            // Add to articles array
            articles.unshift(newArticle);
            
            // Reset form
            articleForm.reset();
            articleContent.innerHTML = '';
            
            // Show the new article
            showArticle(newArticle.id);
        }
        
        // Format text in editor
        function formatText(type) {
            const selection = window.getSelection();
            if (!selection.rangeCount) return;
            
            const range = selection.getRangeAt(0);
            const selectedText = range.toString();
            
            if (!selectedText && type !== 'ul' && type !== 'ol') return;
            
            let formattedText = '';
            
            switch (type) {
                case 'bold':
                    formattedText = `**${selectedText}**`;
                    break;
                case 'italic':
                    formattedText = `*${selectedText}*`;
                    break;
                case 'heading':
                    formattedText = `## ${selectedText}`;
                    break;
                case 'quote':
                    formattedText = `> ${selectedText}`;
                    break;
                case 'link':
                    formattedText = `[${selectedText}](url)`;
                    break;
                case 'ul':
                    formattedText = `- List item`;
                    break;
                case 'ol':
                    formattedText = `1. List item`;
                    break;
            }
            
            // Replace selected text with formatted text
            range.deleteContents();
            range.insertNode(document.createTextNode(formattedText));
            
            // Focus back on the editor
            articleContent.focus();
        }
        
        // Helper function to format date
        function formatDate(dateString) {
            const options = { year: 'numeric', month: 'long', day: 'numeric' };
            return new Date(dateString).toLocaleDateString(undefined, options);
        }
        
        // Simple markdown to HTML converter
        function markdownToHtml(markdown) {
            // Headers
            markdown = markdown.replace(/^# (.*$)/gm, '<h1>$1</h1>');
            markdown = markdown.replace(/^## (.*$)/gm, '<h2>$1</h2>');
            markdown = markdown.replace(/^### (.*$)/gm, '<h3>$1</h3>');
            
            // Bold and italic
            markdown = markdown.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
            markdown = markdown.replace(/\*(.*?)\*/g, '<em>$1</em>');
            
            // Links
            markdown = markdown.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" class="text-primary-600 dark:text-primary-400 hover:underline">$1</a>');
            
            // Lists
            markdown = markdown.replace(/^\s*\n\*/gm, '<ul>\n*');
            markdown = markdown.replace(/^(\*.+)\s*\n([^*])/gm, '$1\n</ul>\n$2');
            markdown = markdown.replace(/^\* (.*$)/gm, '<li>$1</li>');
            
            markdown = markdown.replace(/^\s*\n\d\./gm, '<ol>\n1.');
            markdown = markdown.replace(/^(\d\..+)\s*\n([^\d\.])/gm, '$1\n</ol>\n$2');
            markdown = markdown.replace(/^\d\. (.*$)/gm, '<li>$1</li>');
            
            // Blockquotes
            markdown = markdown.replace(/^> (.*$)/gm, '<blockquote>$1</blockquote>');
            
            // Code blocks
            markdown = markdown.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>');
            markdown = markdown.replace(/`([^`]+)`/g, '<code>$1</code>');
            
            // Paragraphs
            markdown = markdown.replace(/^(?!<[a-z])(.*$)/gm, function(m) {
                return m.trim() ? '<p>' + m + '</p>' : '';
            });
            
            // Line breaks
            markdown = markdown.replace(/\n/g, '<br>');
            
            return markdown;
        }
