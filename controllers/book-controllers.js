//contains the crud logic

const bookLib = require("../models/bookSchema");

//added duplicate catching here after noticing my database allows creation of duplicate book logs(which i do not think is neccesary)
const createBooks = async (req, res) => {
    try{
        const {title, author, year, genre} = req.body;
        const exists = await bookLib.findOne({title, author, year, genre});

        if (exists){
            return res.status(409).json({
                message: "A book already exists with exact same info"
            });
        }

        const book = await bookLib.create(req.body);
        res.status(201).json(book);
    } 
    catch(error){
        console.log(error);
        return res.status(400).json({
            message: "Server error"
        });
    }
};


const getBooks = async (req, res) => {
    try{
        const book = await bookLib.find();
        res.json(book);
    } 
    catch(error){
        console.log(error);
        return res.status(500).json({
            message: "Server error"
        });
    }
};


const getSingleBook = async (req, res) => {
    try{
        const {id} = req.params;
        const book = await bookLib.findById(id);
        if (!book){
            return res.status(404).json({
                message: "Book not found."
            });
        }
        res.status(200).json(book);
    }
    catch(error){
        console.log(error)
        return res.status(500).json({
            message: "Server error"
        });
    }
};

//because this is a book api, i want to make it so searches for search by title and genre will be case insenstitive (ie. see A and a as the same). i'll add regex and i

const searchByTitle = async (req, res) => {
    try{
        const {title} = req.query;
        if (!title){
            return res.status(404).json({
                message: "Book with that title not found."
            });
        }
        const books = await bookLib.find({title: {$regex: title, $options: "i"}});
        res.status(200).json(books);
    }
    catch (error){
        console.log(error);
        return res.status(500).json({
            message: "Server error"
        });
    }
};

const searchByGenre = async (req, res) => {
    try{
        const {genre} = req.query;
        if (!genre){
            return res.status(404).json({
                message: "Books in that genre not found."
            });
        }
        const books = await bookLib.find({genre: {$regex: genre, $options: "i"}});
        res.status(200).json(books);
    }
    catch (error){
        console.log(error);
        return res.status(500).json({
            message: "Server error"
        });
    }
};

const searchByAuthor = async (req, res) => {
    try{
        const {author} = req.query;
        if (!author){
            return res.status(404).json({
                message: "Books with author name not found."
            });
        }
        const books = await bookLib.find({author: {$regex: author, $options: "i"}});
        res.status(200).json(books);
    }
    catch (error){
        console.log(error)
        return res.status(500).json({
            message: "Server error"
        });
    }
};

const updateBook = async (req, res) => {
    try{
        const book = await bookLib.findByIdAndUpdate(req.params.id, req.body, {new: true, runValidators: true});
        if (!book){
            return res.status(404).json({
                message: "book not found"
            });
        }
        res.json(book);
    }
    catch(error){
        console.log(error);
        return res.status(500).json({
             message: "Server error"
        });
    }
};



const deleteBook = async (req, res) => {
    try{
        const book = await bookLib.findByIdAndDelete(req.params.id);
        if (!book){
            return res.status(404).json({
                message: "book not found"
            });
        }
        res.json({message: "Book succesfully deleted"});
    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            error: error.message
        });
    }
};

module.exports = {
    createBooks,
    updateBook,
    deleteBook,
    getSingleBook,
    getBooks,
    searchByTitle,
    searchByGenre,
    searchByAuthor
};
