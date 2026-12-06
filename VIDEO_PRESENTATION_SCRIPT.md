# TaskMate - two-person short video demo script (simple English)

**Use the matching two slides in `slides/TaskMate_Two_Slide_Presentation.pptx`.** No exact video duration or slide contents were provided in the shared excerpt; adapt this draft if your professor specifies details elsewhere. Replace all brackets with true details and only claim functionality you have actually tested.

### Slide 1 - Introduction (Member 1)
"Hello Professor. We are Team TaskMate. My name is [Name 1], and my partner is [Name 2]. Our web application is TaskMate, a simple task management system built with the MERN stack. It helps students create, organize and complete tasks. The landing page shows our site name and team logo. This is our first project release, focused on the database, backend, authentication and API testing."

**Show:** Slide 1, then TaskMate landing page/logo and the login screen.

### Slide 2 - Database, API, demo (Member 2)
"We use MongoDB collections for users and tasks. Our Node.js and Express backend follows the MVC structure. We created APIs to register, log in, manage a user profile and perform CRUD operations on tasks. We use password hashing and JWT authentication. Authorization ensures that users can work only with their own tasks."

**Show:** Slide 2, VS Code backend `models/`, `controllers/`, `routes/`; show MongoDB database collections; demonstrate **actual** Postman GET/POST/PUT/DELETE and 401 response; show a real task being added or updated in the running React dashboard.

### Ending (Both)
"We use GitHub to track contributions from both members and Trello to manage our product backlog and tasks. Thank you for watching our TaskMate Part 1 demonstration."

**Show:** Your real GitHub commits from both students and your real Trello backlog/task board. Finally, copy and submit the correct video URL.

## Before recording
- Check the server and MongoDB are connected.
- Show only demo information. Hide MongoDB connection strings, passwords, JWT tokens and browser secrets.
- Use your real tested features. If a feature isn't working yet, describe it as planned rather than finished.
- Ensure both members contribute meaningfully to the demonstration.
