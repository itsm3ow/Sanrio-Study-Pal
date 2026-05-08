export type QuizQuestion = {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  category: string;
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Which programming language is most commonly used for Data Science and Machine Learning?",
    options: ["Java", "Python", "PHP", "Swift"],
    correctIndex: 1,
    explanation: "Python is the dominant language in data science and ML thanks to libraries like Pandas, NumPy, TensorFlow, and PyTorch!",
    category: "Programming Languages",
  },
  {
    id: 2,
    question: "What does 'HTML' stand for?",
    options: ["Hyper Text Markup Language", "High Tech Machine Learning", "Home Tool Markup Language", "Hyper Transfer Markup Link"],
    correctIndex: 0,
    explanation: "HTML stands for HyperText Markup Language — it's the standard language for creating web pages!",
    category: "Web Development",
  },
  {
    id: 3,
    question: "Which data structure works on the principle of 'Last In, First Out' (LIFO)?",
    options: ["Queue", "Array", "Stack", "Linked List"],
    correctIndex: 2,
    explanation: "A Stack follows LIFO — the last element added is the first one removed, like a stack of pancakes!",
    category: "Data Structures",
  },
  {
    id: 4,
    question: "What does 'SQL' stand for?",
    options: ["Structured Query Language", "Simple Query List", "Server Query Language", "Structured Question Logic"],
    correctIndex: 0,
    explanation: "SQL stands for Structured Query Language — it's used to communicate with and manage relational databases!",
    category: "Databases",
  },
  {
    id: 5,
    question: "Which company created the Kotlin programming language?",
    options: ["Google", "Apple", "JetBrains", "Microsoft"],
    correctIndex: 2,
    explanation: "Kotlin was created by JetBrains in 2011. Google later adopted it as an official language for Android development in 2017!",
    category: "Programming Languages",
  },
  {
    id: 6,
    question: "What is the purpose of a firewall in cybersecurity?",
    options: ["Speed up internet connection", "Monitor and control network traffic", "Store encrypted passwords", "Backup important files"],
    correctIndex: 1,
    explanation: "A firewall monitors and controls incoming and outgoing network traffic based on security rules — it's the gatekeeper of your network!",
    category: "Cybersecurity",
  },
  {
    id: 7,
    question: "Which protocol is used to transfer web pages on the internet?",
    options: ["FTP", "SMTP", "HTTP", "SSH"],
    correctIndex: 2,
    explanation: "HTTP (HyperText Transfer Protocol) and its secure version HTTPS are used to transfer web pages over the internet!",
    category: "Networking",
  },
  {
    id: 8,
    question: "What does 'RAM' stand for in computer architecture?",
    options: ["Read Access Memory", "Random Access Memory", "Rapid Application Module", "Random Allocated Memory"],
    correctIndex: 1,
    explanation: "RAM stands for Random Access Memory — it's your computer's short-term working memory where active programs and data are stored!",
    category: "Operating Systems",
  },
  {
    id: 9,
    question: "Which of these is NOT a cloud computing provider?",
    options: ["Amazon Web Services (AWS)", "Microsoft Azure", "Photoshop Cloud", "Google Cloud Platform (GCP)"],
    correctIndex: 2,
    explanation: "The three major cloud providers are AWS (Amazon), Azure (Microsoft), and GCP (Google). Photoshop Cloud is a feature of Adobe Creative Cloud, not a computing platform!",
    category: "Cloud Computing",
  },
  {
    id: 10,
    question: "In programming, what is a 'bug'?",
    options: ["A feature request", "An error or flaw in the code", "A type of variable", "A programming language"],
    correctIndex: 1,
    explanation: "A bug is an error, flaw, or fault in a program that causes it to behave unexpectedly. The term originated from an actual moth found in an early computer in 1947!",
    category: "General IT",
  },
];
