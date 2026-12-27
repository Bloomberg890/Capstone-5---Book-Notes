import express from "express"
import pg from "pg"

const db = new pg.Client({
    user : "postgres",
    host : "localhost",
    database : "world",
    password : "shini",
    port : 5432
})
db.connect();

const app = express();
const port = 3000;

// const books = ["9780141439518", "9780451524935", "9780547928227", "9780316769488", "9780735211292"]
// const books = [
//     {   isbn : "9780141439518",
//         title : "Pride and Prejudice", 
//         notes : "Hheheheh",
//         date : new Date(), 
//         rating : 5
//     },

//     {   isbn : "9780451524935",
//         title : "1984", 
//         notes : "Hheheheh",
//         date : new Date(), 
//         rating : 5
//     },

//     {   isbn : "9780547928227",
//         title : "The Hobbit", 
//         notes : "Hheheheh",
//         date : new Date(), 
//         rating : 5
//     },

//     {   isbn : "9780316769488",
//         title : "The Catcher in the Rye", 
//         notes : "Hheheheh",
//         date : new Date(), 
//         rating : 5
//     },

//     {   isbn : "9780735211292",
//         title : "Atomic Habits", 
//         notes : "Hheheheh",
//         date : new Date(), 
//         rating : 5
//     },

// ]
// Philosopher's Stone	9780747532699
// Chamber of Secrets	9780747538493
// Prisoner of Azkaban	9780747542155
// Goblet of Fire	9780747546245
// Order of the Phoenix	9780747551003
// Half-Blood Prince	9780747581086
// Deathly Hallows	9780747591054

app.use(express.static("public"));
app.use(express.urlencoded({extended : true}));

app.get("/", async (req, res) => {
    const r = await db.query("SELECT * from books");
    res.render("index.ejs", { books : r.rows});
})

app.post("/", (req, res) => {

    const r = {
        isbn : req.body.isbn,
        title : req.body.title,
        notes : req.body.notes,
        date : req.body.date,
        rating : req.body.rating  
    }
    
    db.query("INSERT INTO books (isbn, title, notes, rating, date) VALUES ($1, $2, $3, $4, $5)", [req.body.isbn, req.body.title, req.body.notes, req.body.rating, req.body.date])

    res.redirect("/");
})

app.get("/book/:isbn", async (req, res) => {

    const book = await db.query("SELECT * FROM books WHERE isbn = $1", [req.params.isbn]);
    console.log(book);
    res.render("book.ejs", { id: req.params.isbn, book : book.rows[0]});
})

app.listen(port, (req, res) => {
    console.log("Server started on", port);
})