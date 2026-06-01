# express-mongoose-starter 🚀

A ready-to-use starter template for building REST APIs with
**Express.js + MongoDB (Mongoose)**.

---

## 📦 What's included

| Package | Purpose |
|---|---|
| `express` | Web framework & routing |
| `mongoose` | MongoDB ODM |
| `dotenv` | Environment variable management |
| `express-validator` | Request input validation |
| `nodemon` | Auto-restart server on file changes |

---

---

## ⚡ Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/Zephyrex21/express-mongoose-starter.git
cd express-mongoose-starter
```

### 2. Install dependencies
```bash
npm install
```

### 3. Setup environment variables
```bash
cp .env.example .env
```
Then open `.env` and fill in your MongoDB URL.

### 4. Start the server
```bash
npm run dev       # development (auto-restart)
npm start         # production
```

---

## 🏗️ How to build on top of this

**Step 1** — Create your Model in `/models`

**Step 2** — Create your Controller in `/controllers`

**Step 3** — Create your Routes in `/routes`

**Step 4** — Mount routes in `server.js`

Each example file has detailed comments explaining exactly how it works.

---

## 🔗 API Endpoints (Example)

| Method | URL | Description |
|---|---|---|
| POST | `/api/v1/examples` | Create |
| GET | `/api/v1/examples` | Get All |
| GET | `/api/v1/examples/:id` | Get One |
| PUT | `/api/v1/examples/:id` | Update |
| DELETE | `/api/v1/examples/:id` | Delete |

---

## 📚 Learn More

- [Express.js Docs](https://expressjs.com/)
- [Mongoose Docs](https://mongoosejs.com/)
- [express-validator Docs](https://express-validator.github.io/)