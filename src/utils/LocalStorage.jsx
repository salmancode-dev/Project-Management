
const employees = [
  {
    id: 1,
    firstName: "Ali",
    email: "employee1@example.com",
    password: "123",

    taskNumbers: {
      total: 3,
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "UI Design",
        taskDescription: "Create dashboard UI in React",
        taskDate: "2026-03-01",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Fix Navbar Bug",
        taskDescription: "Resolve mobile responsiveness issue",
        taskDate: "2026-02-28",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "API Integration",
        taskDescription: "Connect frontend with backend API",
        taskDate: "2026-02-25",
        category: "Backend"
      }
    ]
  },

  {
    id: 2,
    firstName: "Usman",
    email: "employee2@example.com",
    password: "123",

    taskNumbers: {
      total: 3,
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Landing Page",
        taskDescription: "Build responsive landing page",
        taskDate: "2026-03-02",
        category: "Frontend"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Login Validation",
        taskDescription: "Implement form validation",
        taskDate: "2026-02-27",
        category: "Development"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Dark Mode",
        taskDescription: "Add dark/light theme toggle",
        taskDate: "2026-03-03",
        category: "Feature"
      }
    ]
  },

  {
    id: 3,
    firstName: "Ahmed",
    email: "employee3@example.com",
    password: "123",

    taskNumbers: {
      total: 3,
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Profile Page",
        taskDescription: "Create user profile layout",
        taskDate: "2026-03-01",
        category: "UI"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Bug Fix",
        taskDescription: "Fix sidebar alignment issue",
        taskDate: "2026-02-26",
        category: "Fixing"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Testing",
        taskDescription: "Test authentication flow",
        taskDate: "2026-02-24",
        category: "Testing"
      }
    ]
  },

  {
    id: 4,
    firstName: "Bilal",
    email: "employee4@example.com",
    password: "123",

    taskNumbers: {
      total: 3,
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Admin Panel",
        taskDescription: "Design admin dashboard",
        taskDate: "2026-03-04",
        category: "Admin"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Chart Integration",
        taskDescription: "Add analytics charts",
        taskDate: "2026-02-22",
        category: "Analytics"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Notification System",
        taskDescription: "Implement toast notifications",
        taskDate: "2026-03-03",
        category: "Feature"
      }
    ]
  },

  {
    id: 5,
    firstName: "Hassan",
    email: "employee5@example.com",
    password: "123",

    taskNumbers: {
      total: 3,
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Ecommerce Page",
        taskDescription: "Build product listing page",
        taskDate: "2026-03-01",
        category: "Ecommerce"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Cart Functionality",
        taskDescription: "Implement add to cart logic",
        taskDate: "2026-02-21",
        category: "Logic"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Payment Gateway",
        taskDescription: "Integrate payment API",
        taskDate: "2026-02-20",
        category: "Payment"
      }
    ]
  }
];

const admin = [
  {
    id: 1,
    email: "admin@example.com",
    password: "123"
  }
];

export const setLocatStorage = () => {
    localStorage.setItem('employees', JSON.stringify(employees))
    localStorage.setItem('admin', JSON.stringify(admin))
}

export const getLocalStorage = () => {
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))
    return{employees,admin}
}