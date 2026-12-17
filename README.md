# Web Dev Lab 8 — Mini Twitter REST API

**Student:** Zeyad Magdy Mostafa · **ID:** 18P4163

Express REST API storing posts and comments in JavaScript arrays and objects. Data resets when the server restarts, as required by the lab.

Run `pnpm install`, then `pnpm start`. The server listens on port 3000. Run `pnpm test` for an API lifecycle check.

| Method | Path | Purpose |
|---|---|---|
| GET | `/posts` | List posts |
| POST | `/posts` | Create a post with `title` and `content` |
| GET | `/posts/:id` | Get one post |
| PUT / PATCH | `/posts/:id` | Update a post |
| DELETE | `/posts/:id` | Delete a post |
| GET / POST | `/posts/:id/comments` | List or create comments |
| DELETE | `/posts/:id/comments/:commentId` | Delete a comment |
| POST | `/posts/:id/like` | Increment likes |

Example:

```powershell
Invoke-RestMethod -Method Post -Uri http://localhost:3000/posts -ContentType 'application/json' -Body '{"title":"Hello","content":"My first post"}'
```
