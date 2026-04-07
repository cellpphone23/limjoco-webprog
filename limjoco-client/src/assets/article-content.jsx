const articles = [
  {
    name: "getting-started-with-react",
    title: "Getting Started with React",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&auto=format&fit=crop",
    content: [
      "React is a JavaScript library for building user interfaces. It lets you compose complex UIs from small, isolated pieces of code called components.",
      "To create a new React project with Vite, run: npm create vite@latest my-app -- --template react",
      "Example:\nfunction App() {\n  return <h1>Hello, World!</h1>;\n}\n\nexport default App;",
      "React uses a virtual DOM to efficiently update and render components when your data changes.",
      "Once you understand components and props, you'll be able to build powerful and reusable UI elements."
    ]
  },
  {
    name: "tailwind-css-tips",
    title: "Tailwind CSS Tips & Tricks",
    image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=600&auto=format&fit=crop",
    content: [
      "Tailwind CSS is a utility-first CSS framework that lets you build modern designs directly in your markup.",
      "Instead of writing custom CSS, you compose styles using utility classes like flex, pt-4, text-center, and rotate-90.",
      "Example:\n<button className=\"bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded\">\n  Click Me\n</button>",
      "Use the @apply directive in your CSS file to extract repeated utility patterns into reusable classes.",
      "Tailwind's responsive prefixes (sm:, md:, lg:, xl:) make it easy to build fully responsive layouts without writing media queries."
    ]
  },
  {
    name: "react-router-guide",
    title: "React Router: A Complete Guide",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&auto=format&fit=crop",
    content: [
      "React Router is the standard routing library for React. It enables navigation between views without a full page reload.",
      "With createBrowserRouter, you can define your routes as a plain JavaScript array, making them easier to manage.",
      "Example:\nconst routes = [{\n  path: '/',\n  element: <Layout />,\n  children: [\n    { path: '/', element: <HomePage /> },\n    { path: '/about', element: <AboutPage /> }\n  ]\n}]",
      "Use the useParams hook to access dynamic route parameters, such as an article name or product ID.",
      "The Link component replaces anchor tags for in-app navigation, preventing unnecessary page reloads."
    ]
  },
  {
    name: "javascript-es6-features",
    title: "JavaScript ES6 Features You Should Know",
    image: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=600&auto=format&fit=crop",
    content: [
      "ES6 (ECMAScript 2015) introduced many powerful features that make JavaScript code cleaner and more expressive.",
      "Arrow functions provide a shorter syntax for writing functions and lexically bind the 'this' keyword.",
      "Example:\nconst add = (a, b) => a + b;\nconsole.log(add(2, 3)); // 5",
      "Destructuring allows you to extract values from arrays or properties from objects into distinct variables.",
      "Template literals make string interpolation easy:\nconst name = 'John';\nconsole.log(`Hello, ${name}!`);"
    ]
  },
  {
    name: "this-article-does-not-exist",
    title: "How I Built My Portfolio Website",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&auto=format&fit=crop",
    content: [
      "Building a personal portfolio is one of the best ways to showcase your skills and attract potential clients or employers.",
      "I chose React with Vite for fast development, Tailwind CSS for styling, and React Router for navigation.",
      "The homepage features a hero section, stats, and a projects grid — all built with reusable components.",
      "I used inline styles alongside Tailwind to maintain a consistent dark theme using colors like #0d1117 and #161b22.",
      "Deploying on Vercel made it simple to go live — just connect your GitHub repo and it auto-deploys on every push."
    ]
  }
];

export default articles;