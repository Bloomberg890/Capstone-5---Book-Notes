# 📚 Book Notes

A cozy personal reading journal. Save the books you’ve read, rate them, write notes and browse their covers on a virtual bookshelf.

## Features

- Bookshelf view of all your books, with covers from [Open Library](https://openlibrary.org/dev/docs/api/covers)
- Add a book with its ISBN, title, notes, date read and rating
- A journal-style page for each book

## Screenshots

### Bookshelf

<img width="1091" height="895" alt="image" src="https://github.com/user-attachments/assets/9119ab9e-82da-4ff0-83af-61aad0298cd6" />

### Add a book

<img width="1021" height="435" alt="image" src="https://github.com/user-attachments/assets/fd742229-1a7d-480e-af5c-302b7651a10f" />

### Book journal

<img width="1127" height="857" alt="image" src="https://github.com/user-attachments/assets/a2addc08-c3e2-4f6a-971b-5bfe84bf6f2f" />

## Tech stack

- Node.js and Express
- EJS templates
- PostgreSQL (using `pg`)
- CSS

## Project structure

```
.
├── index.js
├── package.json
├── public/
│   └── index.css
└── views/
    ├── index.ejs
    └── book.ejs
```

## Getting started

### 1. Prerequisites

- [Node.js](https://nodejs.org/)
- [PostgreSQL](https://www.postgresql.org/)

### 2. Install dependencies

```bash
npm install express pg ejs
```

The code uses `import` syntax, so `package.json` needs this line:

```json
"type": "module"
```

### 3. Set up the database

The app connects to a database named `world`. Create it if you don’t have it, then run:

```sql
CREATE TABLE books (
    id     SERIAL PRIMARY KEY,
    isbn   VARCHAR(20),
    title  TEXT,
    notes  TEXT,
    rating INT,
    date   DATE
);
```

### 4. Configure the connection

In `index.js`, set your own PostgreSQL credentials:

```js
const db = new pg.Client({
    user: "postgres",
    host: "localhost",
    database: "world",
    password: "your_password",
    port: 5432
});
```

### 5. Run the app

```bash
node index.js
```

Open <http://localhost:3000>.

## Routes

| Method | Path          | Description             |
|--------|---------------|-------------------------|
| GET    | `/`           | Show the bookshelf      |
| POST   | `/`           | Add a new book          |
| GET    | `/book/:isbn` | Show one book and notes |

## Sample ISBNs

| Title               | ISBN          |
|---------------------|---------------|
| Pride and Prejudice | 9780141439518 |
| 1984                | 9780451524935 |
| The Hobbit          | 9780547928227 |
| Atomic Habits       | 9780735211292 |

## Possible improvements

- Edit and delete books
- Validate form input and handle database errors

## Credits

- Book covers are provided by the Open Library Covers API, a project of the Internet Archive.
- UI styling designed with help from Claude by Anthropic.
