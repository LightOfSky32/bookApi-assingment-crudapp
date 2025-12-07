const express = require("express");
const morgan  = require("morgan");
const dotenv = require("dotenv");
dotenv.config();
const db = require("./app-config/database");
const app = express();
const bookRoutes = require("./routes/book-routes")

dotenv.config()
db()
const port = process.env.PORT || 4500 ;

app.use(express.json());
app.use(morgan("dev"));

app.use("/api/books", bookRoutes);

app.get("/", (req, res) => {
    res.send("Welcome!")
}) 

app.listen(port, () =>{
    console.log(`App listening at http://localhost:${port}`)
});

