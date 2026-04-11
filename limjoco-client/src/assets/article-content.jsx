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
    name: "react-hooks-explained",
    title: "React Hooks Explained",
    image: "https://images.unsplash.com/photo-1581276879432-15e50529f34b?w=600&auto=format&fit=crop",
    content: [
      "Hooks are functions that let you use state and other React features in functional components without writing a class.",
      "The useState hook lets you add state to a functional component with a simple getter and setter pattern.",
      "Example:\nconst [count, setCount] = useState(0);\nreturn <button onClick={() => setCount(count + 1)}>{count}</button>;",
      "The useEffect hook lets you perform side effects like fetching data or updating the DOM after render.",
      "Custom hooks let you extract and reuse stateful logic across multiple components cleanly."
    ]
  },
  {
    name: "css-flexbox-guide",
    title: "CSS Flexbox: A Visual Guide",
    image: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=600&auto=format&fit=crop",
    content: [
      "Flexbox is a CSS layout model that makes it easy to align and distribute space among items in a container.",
      "Set display: flex on a parent to activate flexbox. Children become flex items automatically.",
      "Example:\n.container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}",
      "Use flex-direction to control whether items flow in a row or column.",
      "Flexbox is perfect for navigation bars, card grids, and centering elements both horizontally and vertically."
    ]
  },
  {
    name: "git-for-beginners",
    title: "Git for Beginners",
    image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=600&auto=format&fit=crop",
    content: [
      "Git is a version control system that tracks changes in your code and lets you collaborate with others.",
      "Start by initializing a repository with git init, then stage changes with git add and save them with git commit.",
      "Example:\ngit init\ngit add .\ngit commit -m 'Initial commit'",
      "Branches let you work on features independently without affecting the main codebase.",
      "Push your code to GitHub with git push origin main to share it or deploy it online."
    ]
  },
  {
    name: "vite-vs-create-react-app",
    title: "Vite vs Create React App",
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&auto=format&fit=crop",
    content: [
      "Vite and Create React App are both tools for bootstrapping React projects, but they differ significantly in speed and approach.",
      "Create React App uses Webpack under the hood, which can be slow to start and build for large projects.",
      "Vite uses native ES modules and esbuild for near-instant dev server startup and fast hot module replacement.",
      "Example:\nnpm create vite@latest my-app -- --template react\ncd my-app\nnpm install\nnpm run dev",
      "For most new projects today, Vite is the recommended choice due to its speed and modern architecture."
    ]
  },
  {
    name: "async-await-javascript",
    title: "Async/Await in JavaScript",
    image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=600&auto=format&fit=crop",
    content: [
      "Async/await is a modern JavaScript syntax that makes working with promises much cleaner and readable.",
      "Mark a function with the async keyword, then use await inside it to pause execution until a promise resolves.",
      "Example:\nasync function fetchData() {\n  const res = await fetch('https://api.example.com/data');\n  const data = await res.json();\n  return data;\n}",
      "Always wrap await calls in a try/catch block to handle errors gracefully.",
      "Async/await works great with React's useEffect for fetching data when a component mounts."
    ]
  },
  {
    name: "deploying-react-vercel",
    title: "Deploying React Apps on Vercel",
    image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=600&auto=format&fit=crop",
    content: [
      "Vercel is a cloud platform that makes deploying React and other frontend apps incredibly simple.",
      "Connect your GitHub repository to Vercel and it will automatically deploy every time you push to main.",
      "Example steps:\n1. Push your project to GitHub\n2. Go to vercel.com and import your repo\n3. Click Deploy — done!",
      "Vercel provides a free SSL certificate, CDN, and preview deployments for every pull request.",
      "You can configure environment variables, custom domains, and build settings directly from the Vercel dashboard."
    ]
  },
  {
    name: "responsive-design-tips",
    title: "Responsive Design Tips for Developers",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop",
    content: [
      "Responsive design ensures your website looks great on all screen sizes, from mobile phones to large desktops.",
      "Always start with a mobile-first approach — design for small screens first, then scale up with media queries.",
      "Example:\n.container {\n  width: 100%;\n  padding: 1rem;\n}\n@media (min-width: 768px) {\n  .container { max-width: 960px; }\n}",
      "Use relative units like %, rem, and em instead of fixed pixel values for more flexible layouts.",
      "Test your designs on real devices or using browser DevTools to simulate different screen sizes."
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