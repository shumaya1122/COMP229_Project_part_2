# TaskMate API testing guide

1. Start MongoDB, backend (`npm run dev` in `source/server`) and Postman.
2. In Postman, choose **Import** and select `TaskMate_Postman_Collection.json`.
3. Set collection variable `baseUrl` to `http://localhost:5000/api` (default).
4. Run requests **01 through 15 in order**. Request 02 generates a new email and saves the JWT. Request 06 saves a task ID. Request 15 deletes the test account.
5. Record actual result, status, timestamp, and a screenshot for each in your report. Do not mark results PASS before you run them.
6. **Authorization / ownership isolation test:** Register User A, create Task A, copy its ID; register/login as User B to get Token B; make GET/PUT/DELETE calls using Task A ID and Token B. Each must return **404** because the task is not owned by B. Afterward, clean up both test accounts. Keep separate tokens in Postman variables.
7. **JWT negative test:** Remove `Authorization` from GET `/api/tasks` => 401; send invalid `Bearer nonsense` => 401.
8. **Duplicate user test:** Register twice with the same email => second response 409.
9. **Password confidentiality:** User profile responses must not expose `passwordHash`.

## Results log (fill in after actual execution)

| Test | Expected | Actual | PASS/FAIL | Screenshot |
|---|---|---|---|---|
| Health | 200 | | | |
| Register | 201 | | | |
| Login | 200 | | | |
| User Read/Update/Delete | 200 | | | |
| Task Create/Read/Update/Delete | 201/200 | | | |
| Auth missing | 401 | | | |
| Cross-user task access | 404 | | | |
| Invalid input | 400 | | | |

**Security:** Demo passwords only. Never include a real JWT or MongoDB URI in screenshots, GitHub or submission files.
