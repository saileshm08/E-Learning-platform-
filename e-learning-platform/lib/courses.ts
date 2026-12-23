export interface QuizQuestion {
  question: string
  options: string[]
  correctAnswer: number
}

export interface Course {
  id: number
  title: string
  description: string
  duration: string
  domain: string
  videoUrl: string
  quiz: QuizQuestion[]
}

export const courses: Course[] = [
  {
    id: 1,
    title: "Introduction to React",
    description: "Learn the basics of React, components, state, and hooks.",
    duration: "4 weeks",
    domain: "Web Development",
    videoUrl: "https://www.youtube.com/watch?v=Tn6-PIqc4UM",
    quiz: [
      {
        question: "What is React?",
        options: ["A JavaScript library", "A programming language", "A database", "An operating system"],
        correctAnswer: 0,
      },
      {
        question: "What is JSX?",
        options: ["A JavaScript extension", "A React component", "A styling framework", "A build tool"],
        correctAnswer: 0,
      },
      {
        question: "What is a component in React?",
        options: ["A function or class that returns JSX", "A CSS file", "A database table", "A JavaScript variable"],
        correctAnswer: 0,
      },
      {
        question: "What is the virtual DOM?",
        options: [
          "A lightweight copy of the actual DOM",
          "A physical computer component",
          "A type of database",
          "A JavaScript function",
        ],
        correctAnswer: 0,
      },
      {
        question: "What is state in React?",
        options: ["An object that holds data", "A CSS property", "A type of component", "A build tool"],
        correctAnswer: 0,
      },
      {
        question: "What is a prop in React?",
        options: ["Data passed to a component", "A type of function", "A CSS framework", "A JavaScript library"],
        correctAnswer: 0,
      },
      {
        question: "What is the purpose of useEffect?",
        options: [
          "To perform side effects in components",
          "To style components",
          "To create new components",
          "To debug code",
        ],
        correctAnswer: 0,
      },
      {
        question: "What is React Router?",
        options: [
          "A library for handling routes in React",
          "A type of component",
          "A state management tool",
          "A testing framework",
        ],
        correctAnswer: 0,
      },
      {
        question: "What is the purpose of keys in React lists?",
        options: [
          "To help identify which items have changed",
          "To style list items",
          "To sort the list",
          "To filter the list",
        ],
        correctAnswer: 0,
      },
      {
        question: "What is the context API used for?",
        options: [
          "To pass data through the component tree without props",
          "To style components",
          "To handle routing",
          "To optimize performance",
        ],
        correctAnswer: 0,
      },
    ],
  },
  {
    id: 2,
    title: "Advanced JavaScript",
    description: "Master closures, prototypes, async patterns, and runtime internals.",
    duration: "6 weeks",
    domain: "Web Development",
    videoUrl: "https://youtu.be/R9I85RhI7Cg",
    quiz: [],
  },
  {
    id: 3,
    title: "CSS Flexbox and Grid",
    description: "Modern responsive layout techniques for crisp web interfaces.",
    duration: "3 weeks",
    domain: "Web Development",
    videoUrl: "https://youtu.be/9zA8cB-54SA",
    quiz: [],
  },
  {
    id: 4,
    title: "Node.js Fundamentals",
    description: "Server-side JavaScript, event loops, streams, and APIs.",
    duration: "5 weeks",
    domain: "Backend Development",
    videoUrl: "https://youtu.be/f2EqECiTBL8",
    quiz: [],
  },
  {
    id: 5,
    title: "Python for Data Science",
    description: "Exploratory data analysis, visualization, and notebooks with Python.",
    duration: "8 weeks",
    domain: "Data Science",
    videoUrl: "https://youtu.be/r-uOLxNrNk8",
    quiz: [],
  },
  {
    id: 6,
    title: "Machine Learning Basics",
    description: "Introduction to supervised and unsupervised ML algorithms.",
    duration: "10 weeks",
    domain: "Artificial Intelligence",
    videoUrl: "https://youtu.be/7eh4d6sabA0",
    quiz: [],
  },
  {
    id: 7,
    title: "iOS App Development",
    description: "Build native iOS applications using Swift and modern patterns.",
    duration: "12 weeks",
    domain: "Mobile Development",
    videoUrl: "https://youtu.be/09TeUXjzpKs",
    quiz: [],
  },
  {
    id: 8,
    title: "Android App Development",
    description: "Create responsive Android apps with Kotlin and Jetpack.",
    duration: "12 weeks",
    domain: "Mobile Development",
    videoUrl: "https://youtu.be/FjrKMcnKahY",
    quiz: [],
  },
  {
    id: 9,
    title: "Cloud Computing Fundamentals",
    description: "Learn core cloud architecture, services, and deployment.",
    duration: "6 weeks",
    domain: "Cloud Computing",
    videoUrl: "https://youtu.be/RWgW-CgdIk0",
    quiz: [],
  },
  {
    id: 10,
    title: "Cybersecurity Essentials",
    description: "Understand threat modeling, encryption, and security basics.",
    duration: "8 weeks",
    domain: "Cybersecurity",
    videoUrl: "https://youtu.be/YKW4ZgpqUho",
    quiz: [],
  },
]

export const courseDomains = Array.from(new Set(courses.map((course) => course.domain)))
