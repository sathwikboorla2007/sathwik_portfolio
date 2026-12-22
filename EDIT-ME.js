// EDIT HERE. Change the words inside quotes, save, then refresh index.html.
// Keep the quotes, commas and brackets. Use Live Server for the Framer animations.

window.portfolio = {
  // 1. PROFILE — used on Home and About
  name: "Sathwik Boorla",
  // Put your photo beside index.html. For example, change "" to "sathwik.jpg".
  // Leave it empty to display your initials in both circles.
  photo: "sathwik.jpg",
  college: "B.Tech CSE · KMIT",
  // Short description under your name on the first screen.
  headline: "I'm a Computer Science and Engineering student. I turn curious questions into working software, from forecasting demand to building a browser game.",
  // The two paragraphs in About Me.
  about: "Big problems rarely arrive with a neat starting point. I like finding the smaller question that makes one solvable, then following it from an idea to something that works. I study Computer Science and Engineering at Keshav Memorial Institute of Technology.",
  moreAbout: "From shaping interfaces with React to working with Node.js, Express, MySQL and MongoDB, I explore how the pieces of a web application work together. I also work with C, Python, Java and JavaScript and am exploring deep learning.",

  // 2. DEVELOPER STACK - updates the code beside your photo AND My Tech Stack.
  // Add a skill inside the brackets, e.g. ["C", "Python", "JavaScript", "Java"].
  // Only list tools you use. Keep each skill in its own pair of quotes.
  status: "learning",
  stack: {
    languages: ["C", "Python", "JavaScript","Java"],
    frontend: ["React", "HTML", "CSS"],
    backendAndDatabases: ["Node.js", "Express.js", "MySQL", "MongoDB"],
    tools: ["Git", "GitHub", "VS Code"],
  },

  // 3. EDUCATION AND ACHIEVEMENTS - the About numbers update too.
  cgpa: "9.0",
  graduationYear: "2029",
  studyYear: "Second year",
  leetcodeSolved: "100+",
  hackathonDescription: "Participated in hackathons",
  // Certificates: copy a row and change the title and URL for each new certificate.
  // Paste a public link, or copy a file into assets and use "assets/filename.pdf".
  certificates: [
    { title: "CampusCrew · Certificate of Excellence", url: "assets/campuscrew-certificate.png" },
    ],

  // Greeting displayed in the terminal at the bottom of the page.
  footerMessage: "Have a project in mind? Let’s talk about it on LinkedIn, or explore my code on GitHub.",
  footerQuote: "Every great engineer was once a beginner who kept debugging.",

  // 4. SOCIAL LINKS
  linkedin: "https://www.linkedin.com/in/sathwik-boorla/",
  github: "https://github.com/sathwikboorla2007/",
  instagram: "https://www.instagram.com/sathwiksathwik______007/",

  // 5. PROJECTS — one block per card, in display order.
  // description is the text below the title. technologies are the tags on this card only.
  // branch is the short label in the Git diagram beside your photo.
  // To add one, copy everything from { through }, and paste below the last card.
  // To remove one, delete that whole block. The About count updates automatically.
  // github: paste a repository URL, or leave empty to use your GitHub profile.
  // demo: paste a live URL, or leave empty for the Request demo button.
  // PROJECT PREVIEWS: choose one option per project.
  // 1. Screenshot: put the file in assets and set image: "assets/my-app.png".
  //    This wins over the illustration. Use a wide screenshot for the best fit.
  // 2. Preset: leave image empty and set illustration to "notes", "game", "chart" or "receipt".
  // 3. Automatic: use illustration: "auto" to match keywords in your title.
  //    Unmatched titles get a coloured tile with the project's initials.
  // 4. Personalised tile: use illustration: "custom", icon: "AI", caption: "Chat assistant".
  //    The icon and caption are optional. You can use an emoji for the icon.
  projects: [
    // PROJECT 1
    {
      branch: "forecast",
      title: "Retail Demand Forecasting",
      description: "Forecasts weekly demand and flags products likely to sell out before the next delivery.",
      technologies: ["Node.js", "Express.js", "Machine Learning"],
      github: "https://github.com/sathwikboorla2007/stockout-risk-prediction",
      demo: "https://stockout-risk-prediction-3.onrender.com/",
      image: "",
      illustration: "chart",
    },

    // PROJECT 2
    {
      branch: "game",
      title: "Rock Paper Scissors",
      description: "Play against the computer and track wins, losses and ties across rounds.",
      technologies: ["JavaScript", "HTML", "CSS"],
      github: "https://github.com/sathwikboorla2007/rock-paper-scissor",
      demo: "https://rock-paper-scissors-iota-pink.vercel.app/",
      image: "",
      illustration: "game",
    },

    // PROJECT 3
    {
      branch: "notes",
      title: "Notes App",
      description: "Create, edit and delete personal notes in a simple React app.",
      technologies: ["React", "JavaScript", "HTML", "CSS"],
      github: "https://github.com/sathwikboorla2007/notes-app",
      demo: "https://notes-app-8xpw.vercel.app/",
      image: "",
      illustration: "notes",
      caption: "Quick notes",
    },

    // PASTE A NEW PROJECT HERE. Copy the block below, including the final comma.
    /*
    {
      branch: "new-project",
      title: "My New Project",
      description: "What the project does.",
      technologies: ["React"],
      github: "",
      demo: "",
      image: "",
      illustration: "auto",
    },
    */
  ],
};
