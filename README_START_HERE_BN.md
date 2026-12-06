# TaskMate | COMP229 Project Part 1

**এটি একটি প্রস্তুত করা starter package; বাস্তবে চালানো, পরীক্ষা, নিজের টিমের তথ্য যোগ করা ও জমা দেওয়া এখনো বাকি।** Professor ২ জনের গ্রুপের অনুমতি দিয়েছেন বলে জানিয়েছ; Team Contract-এ এই exception স্পষ্ট করে রাখবে।

## ফোল্ডার কোথায় কী আছে

- `source/client/` – React + Vite landing page, register/login, task dashboard UI
- `source/server/` – Node/Express MVC, MongoDB Mongoose models, user CRUD, task CRUD, JWT authentication, ownership authorization
- `api_tests/` – import-ready Postman collection ও testing instructions
- `documents/` – Team Contract (editable DOCX & signable PDF), Team Logo PDF, External Design Document (DOCX & PDF)
- `slides/` – ঠিক ২-slide PowerPoint
- `project_management/` – Trello/Jira Product Backlog CSV ও Task Board guidance
- `evidence/` – wireframes and design mockups; **replace mockups with real runtime screenshots**
- `VIDEO_PRESENTATION_SCRIPT.md` – দুইজনের video demo-এর সহজ English speech
- `SUBMISSION_FINAL_CHECKLIST.md` – কী কী সত্যি complete করতে হবে

## ধাপে ধাপে কাজ শুরু করো

1. `documents/TaskMate_Team_Contract.docx` খুলে দুজনের আসল নাম, Student ID, college email, meeting time ও signature দাও। PDF-তে export করো। কোনো fake signature দেবে না।
2. Team Name `Team TaskMate` পছন্দ হলে রাখো, নইলে Code/document/Logo সবখানে পরিবর্তন করো।
3. MongoDB local server চালু রাখো অথবা Atlas connection string নাও। **Secrets GitHub-এ দেবে না।**
4. VS Code-এ `source/server` খুলে terminal-এ `npm install` চালাও। `.env.example` কপি করে `.env` বানাও; `MONGO_URI`, একটি নতুন 32+ character `JWT_SECRET`, `CLIENT_ORIGIN` ঠিক করো। `npm run dev`।
5. `source/client`-এ `npm install` চালাও। `.env.example` কপি করে `.env` বানাও; `npm run dev`। Browser-এ `http://localhost:5173` খুলো।
6. Register -> Add Task -> View/Edit/Delete -> Log Out/Login সব পরীক্ষা করো।
7. Postman-এ JSON Import করে requests 01–15 run করো এবং cross-user tests করো। Actual screenshot evidence রাখো।
8. GitHub repo বানিয়ে দুজন আলাদা account থেকে real commits করো; repo URL লিখে রাখো।
9. Trello/Jira board বানাও, task status update করো, screenshots নাও।
10. External Design Document-এ placeholders ও preview design images বদলে **actual app screenshots** দাও।
11. Slides-এর two names, GitHub URL, test results ঠিক করে দুজন মিলে video record করে streaming link দাও।
12. Professor-এর submission portal-এ PDFs, files ও required links নির্দেশনা অনুযায়ী জমা দাও।

## Common commands

```powershell
# Terminal 1
cd source/server
copy .env.example .env
npm install
npm run dev

# Terminal 2
cd source/client
copy .env.example .env
npm install
npm run dev
```

Run backend's lightweight route tests: `cd source/server && npm test`. These do **not** replace real MongoDB CRUD and Postman testing.

## শিক্ষার জন্য গুরুত্বপূর্ণ

এটি বুঝে নিজেরা কাজ করো: **Model = database schema, Controller = logic, Route = endpoint, Middleware = access check**। Project review-এ দুজনকেই registration/login, JWT, CRUD, MongoDB connection, API testing, GitHub ও Project planning ব্যাখ্যা করতে হতে পারে।

**Security note:** JWT in browser localStorage is suitable only for a learning prototype; production deployments should consider HTTP-only secure cookies, refresh/revocation, stricter rate limiting, audit logging and automated tests.
