export const resources = [
  {
    id: 1,
    title: "Data Structures and Algorithms - Complete Notes",
    description: "Comprehensive notes covering all major data structures including arrays, linked lists, trees, graphs, and algorithms like sorting and searching.",
    type: "Notes",
    subject: "Data Structures",
    semester: 3,
    uploadedBy: "John Doe",
    uploadDate: "2024-03-15",
    downloads: 234,
    saves: 89,
    fileSize: "2.4 MB",
    tags: ["DSA", "Algorithms", "Programming"],
    thumbnail: "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=400"
  },
  {
    id: 2,
    title: "Database Management Systems - SQL Cheat Sheet",
    description: "Quick reference guide for SQL queries, joins, transactions, and database normalization techniques.",
    type: "Cheat Sheet",
    subject: "DBMS",
    semester: 4,
    uploadedBy: "Sarah Johnson",
    uploadDate: "2024-03-14",
    downloads: 456,
    saves: 178,
    fileSize: "1.2 MB",
    tags: ["SQL", "Database", "DBMS"],
    thumbnail: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=400"
  },
  {
    id: 3,
    title: "Operating Systems - Process Scheduling",
    description: "Detailed explanation of CPU scheduling algorithms including FCFS, SJF, Round Robin, and Priority Scheduling with examples.",
    type: "Notes",
    subject: "Operating Systems",
    semester: 5,
    uploadedBy: "Mike Chen",
    uploadDate: "2024-03-13",
    downloads: 189,
    saves: 67,
    fileSize: "3.1 MB",
    tags: ["OS", "Scheduling", "CPU"],
    thumbnail: "https://images.pexels.com/photos/1089438/pexels-photo-1089438.jpeg?auto=compress&cs=tinysrgb&w=400"
  },
  {
    id: 4,
    title: "Computer Networks - Previous Year Questions",
    description: "Collection of previous year exam questions with detailed solutions for Computer Networks.",
    type: "Previous Papers",
    subject: "Computer Networks",
    semester: 5,
    uploadedBy: "Emily Davis",
    uploadDate: "2024-03-12",
    downloads: 567,
    saves: 234,
    fileSize: "4.5 MB",
    tags: ["Networks", "Exams", "PYQ"],
    thumbnail: "https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=400"
  },
  {
    id: 5,
    title: "Web Development - React Tutorial",
    description: "Complete React tutorial covering components, hooks, state management, and routing.",
    type: "Tutorial",
    subject: "Web Development",
    semester: 6,
    uploadedBy: "Alex Turner",
    uploadDate: "2024-03-11",
    downloads: 789,
    saves: 312,
    fileSize: "5.8 MB",
    tags: ["React", "JavaScript", "Web Dev"],
    thumbnail: "https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=400"
  },
  {
    id: 6,
    title: "Machine Learning - Linear Regression Notes",
    description: "Detailed notes on linear regression, gradient descent, and cost functions with Python implementations.",
    type: "Notes",
    subject: "Machine Learning",
    semester: 7,
    uploadedBy: "Priya Sharma",
    uploadDate: "2024-03-10",
    downloads: 345,
    saves: 156,
    fileSize: "3.7 MB",
    tags: ["ML", "Python", "Regression"],
    thumbnail: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=400"
  },
  {
    id: 7,
    title: "Software Engineering - Design Patterns",
    description: "Comprehensive guide to software design patterns including Singleton, Factory, Observer, and MVC.",
    type: "Notes",
    subject: "Software Engineering",
    semester: 6,
    uploadedBy: "David Wilson",
    uploadDate: "2024-03-09",
    downloads: 234,
    saves: 98,
    fileSize: "2.9 MB",
    tags: ["Design Patterns", "Software", "OOP"],
    thumbnail: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=400"
  },
  {
    id: 8,
    title: "Mathematics - Probability and Statistics",
    description: "Complete notes on probability distributions, hypothesis testing, and statistical inference.",
    type: "Notes",
    subject: "Mathematics",
    semester: 3,
    uploadedBy: "Lisa Anderson",
    uploadDate: "2024-03-08",
    downloads: 456,
    saves: 189,
    fileSize: "4.2 MB",
    tags: ["Math", "Statistics", "Probability"],
    thumbnail: "https://images.pexels.com/photos/3729557/pexels-photo-3729557.jpeg?auto=compress&cs=tinysrgb&w=400"
  }
];

export const announcements = [
  {
    id: 1,
    title: "Mid-Semester Examinations Schedule Released",
    content: "The mid-semester examination schedule for all semesters has been released. Please check the academic calendar for detailed timings.",
    date: "2024-03-15",
    type: "Exam",
    priority: "high",
    postedBy: "Admin"
  },
  {
    id: 2,
    title: "New Study Materials Available",
    content: "Fresh study materials for Computer Networks and Operating Systems are now available in the Resources section.",
    date: "2024-03-14",
    type: "Resources",
    priority: "medium",
    postedBy: "Admin"
  },
  {
    id: 3,
    title: "Workshop on Machine Learning - Registration Open",
    content: "A 3-day workshop on Machine Learning fundamentals will be conducted next week. Limited seats available. Register now!",
    date: "2024-03-13",
    type: "Event",
    priority: "high",
    postedBy: "Admin"
  },
  {
    id: 4,
    title: "Library Hours Extended During Exam Week",
    content: "The library will remain open until 10 PM during the examination week to facilitate students.",
    date: "2024-03-12",
    type: "General",
    priority: "medium",
    postedBy: "Admin"
  },
  {
    id: 5,
    title: "System Maintenance Scheduled",
    content: "The platform will undergo maintenance on Sunday, 3 AM to 6 AM. Services may be temporarily unavailable.",
    date: "2024-03-11",
    type: "System",
    priority: "low",
    postedBy: "Admin"
  }
];

export const users = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@student.edu",
    role: "student",
    semester: 5,
    branch: "Computer Science",
    joinDate: "2022-08-15",
    uploadsCount: 12,
    downloadsCount: 45,
    savedResources: [1, 3, 5],
    avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200"
  },
  {
    id: 2,
    name: "Admin User",
    email: "admin@college.edu",
    role: "admin",
    semester: null,
    branch: "Administration",
    joinDate: "2020-01-01",
    uploadsCount: 0,
    downloadsCount: 0,
    savedResources: [],
    avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200"
  }
];

export const stats = {
  student: {
    totalDownloads: 45,
    totalUploads: 12,
    savedResources: 8,
    contributionPoints: 240
  },
  admin: {
    totalUsers: 1250,
    totalResources: 3456,
    totalDownloads: 45678,
    activeToday: 342,
    recentUploads: 23,
    pendingApprovals: 5
  }
};

export const subjects = [
  "All Subjects",
  "Data Structures",
  "DBMS",
  "Operating Systems",
  "Computer Networks",
  "Web Development",
  "Machine Learning",
  "Software Engineering",
  "Mathematics",
  "Digital Electronics"
];

export const resourceTypes = [
  "All Types",
  "Notes",
  "Cheat Sheet",
  "Previous Papers",
  "Tutorial",
  "Lab Manual"
];

export const semesters = [
  "All Semesters",
  "Semester 1",
  "Semester 2",
  "Semester 3",
  "Semester 4",
  "Semester 5",
  "Semester 6",
  "Semester 7",
  "Semester 8"
];
