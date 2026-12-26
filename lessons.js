// Add a course or a lesson here. "right" is the position of the correct answer, counting from 0.
const COURSES = [
  {
    id: "git", title: "Git basics", about: "Save your work and never lose a version.", color: "#c2410c",
    lessons: [
      { title: "What a commit is", text: ["A commit is a saved picture of your project at one moment, with a short message that says what changed.", "You choose what goes in with git add, then save it with git commit."], code: "git add index.html\ngit commit -m \"Add the home page\"",
        ask: "What does git add do?", answers: ["Uploads the file", "Chooses what goes into the next commit", "Creates a new branch"], right: 1 },
      { title: "Branches", text: ["A branch lets you try something without touching the version that works.", "When you are happy with it, you merge it back."], code: "git switch -c new-menu\n# work and commit\ngit switch main\ngit merge new-menu",
        ask: "Why use a branch?", answers: ["To make the project smaller", "To delete old commits", "To try changes safely"], right: 2 },
      { title: "Push and pull", text: ["Your commits stay on your computer until you push them.", "Pull does the opposite: it brings in the commits other people have pushed."], code: "git pull\ngit push",
        ask: "Your teammate pushed a fix. How do you get it?", answers: ["git pull", "git push", "git commit"], right: 0 },
    ],
  },
  {
    id: "web", title: "How the web works", about: "What happens after you press Enter.", color: "#1746d1",
    lessons: [
      { title: "Finding the server", text: ["Computers find each other with IP addresses, not names.", "DNS is the phone book: it turns a name such as example.com into an address."], code: "nslookup example.com",
        ask: "What does DNS do?", answers: ["Encrypts the page", "Turns a name into an IP address", "Stores your password"], right: 1 },
      { title: "Request and response", text: ["The browser sends a request. The server sends back a response with a status code.", "200 means it worked. 404 means the page was not found. 500 means the server had a problem."], code: "GET /courses HTTP/1.1\nHost: example.com\n\nHTTP/1.1 200 OK",
        ask: "Which code means the page was not found?", answers: ["200", "404", "500"], right: 1 },
      { title: "HTML, CSS and JavaScript", text: ["HTML is the content, CSS is how it looks, and JavaScript is what it does.", "A page can work with HTML alone. The other two build on it."], code: "<button>Save</button>",
        ask: "Which one changes the colour of a button?", answers: ["HTML", "DNS", "CSS"], right: 2 },
    ],
  },
  {
    id: "sql", title: "First steps in SQL", about: "Ask a database a question.", color: "#0f766e",
    lessons: [
      { title: "Select", text: ["A table has rows and columns, like a spreadsheet.", "SELECT chooses the columns and FROM chooses the table."], code: "SELECT name, city\nFROM students;",
        ask: "What comes after SELECT?", answers: ["The columns you want", "The table name", "The database password"], right: 0 },
      { title: "Where", text: ["WHERE keeps only the rows that match a condition.", "Text values go inside single quotes."], code: "SELECT name\nFROM students\nWHERE city = 'Sfax';",
        ask: "What does WHERE do?", answers: ["Sorts the rows", "Filters the rows", "Renames the table"], right: 1 },
      { title: "Count and group", text: ["COUNT(*) counts rows. GROUP BY does it once for each group.", "This query gives one line per city, with its number of students."], code: "SELECT city, COUNT(*)\nFROM students\nGROUP BY city;",
        ask: "Students come from 4 cities. How many lines does the query return?", answers: ["1", "One per student", "4"], right: 2 },
    ],
  },
];
