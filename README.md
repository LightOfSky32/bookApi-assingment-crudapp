# Book Library Api: a Backend project

This project was something I choose because I read books and comics pretty often so technically, i could create functionality that I think would be necessary. It was created to demonstrate basic CRUD operations using Node.js, Express.js and MongoDB as well as morgan and nodemon.


## The features of this api:
  
  The features include the ability to: 

- Add a book (or multiple books but only as an array of objects, it will fail if even one book is not unique...but i will work on it later)
- View all books
- View a single book by id
- update a book 
- delete a book
- search books by title
- search books by genre
- search books by author

## my folder structure
```
Book-api
|
|___app-config/
|   |__database.js
|___controllers/
|   |___books-controllers/
|___models/
|   |__bookSchema.js
|___routes/
|   |__book-routes.js
|___node_modules/     (not included in commit)
|   |__(a lot of files)
|___.env(not included in commit)
|___package.json
|___package-lock.json
|___server.js
|___README.md

```

i chose this structure because... it was used by the person teaching. Plus it makes things easier to raed and debug compared to what i used to write.

## How to run the project

### A. download the project file or clone it:

to clone use 

```
   git clone <insert this repoistory-link>
```

### B. install the dependencies:

just open a terminal and run 

``` 
npm install 
```

### C. create a .env file in the main folder:
it should look something like. 
```
   mongoDatabase = mongodb://localhost:27017
```
please use the exact same name or it won't connect

### D. start the server 

use 

```
  npm run dev

```

### to close the server

use ctrl + C


## Testing the server's functionality

using thunder client, you can try this

### To create a book

- POST/api/books
you can test this example:

```
 {
    "title": "Beginning After The End volume 1",
    "author": "TurtleMe",
    "year": 2017,
    "genre": "Fantasy"
 }

```

or 

```

[
  {
    "title": "Dune",
    "author": "Frank Herbert",
    "year": 1965,
    "genre": "Sci-Fi"
  },
  {
    "title": "Foundation",
    "author": "Isaac Asimov",
    "year": 1951,
    "genre": "Sci-Fi"
  },
  {
    "title": "Neuromancer",
    "author": "William Gibson",
    "year": 1984,
    "genre": "Cyberpunk"
  }
]
```

when doing this, make sure each book entry is unique otherwise there will be an error

### Get all books

```
 GET /api/books
```
### Get a book by id

```
 GET /api/books/<insert bookid>
```
### To update a book

```
PUT /api/books/<insert bookid>
```
### To delete a book
```
DELETE /api/books/<insert bookid>
```
### Search by title
```
GET /api/books/search/title?title=<insert-title>
```
### Search by genre
```
GET /api/books/search/genre?genre=<insert-genre>
```
### Search by author
```
GET /api/books/search/author?author=<insert-author>
```


## Assumptions (stuff i believe anyone who opens this knows/ has)

- first of all, an understanding of javaScript and a code editor if you plan to download this
- Node.js and npm already installed
- Mongod community server (not atlas unless you know how to format it yourself) & mongoDB Compass, both installed and working well
- you will be creating an env. with the correct name being "mongoDatabase"
- that can test this with Thunder Client extension.
- i assume (and hope) that you will only be creating one book at a time...or as an array of objects.

## Bugs i worked on:

- i had one big problem connecting mongodb to the local network. 
it took me days to fix but i worked out after some help from people and a lot of trials and errors.

- i had an Error with my routes.
here,  i made active mistakes with my, paths, making them have a ""rather than making the put, get (for one book) and the delete also take an id. this led to issues. the others are okay. i fixed though by basically, i added the :id to the url routes for put(update book), get one book and delete functions.

- i mistakenly added a semi colon to the error message blocks (it caused some errors)
- skipped adding the () to my express.routes call but it is fixed now.
- i had exact duplicate issues when creating books.
it is not a big bug but...i think it is problematic especially for books...so to fix it i added type checking.

there are like 2 or three others but i think this is good.

## extra info / late night adds

The search by name and genre and author and everything about it infact. i think it is useful, especially when it comes to books. i am try to picture an api that works for webnovel applications or manga applications but for now i'm keeping it in the form of a book log(because i am lacking in knowledge).

The type insenstitivity i added to those functions come in handy when trying to search up names, titles and so on because it doesn't matter if it is typed in capital or small letters, making thing easier.


## finally
this a beginner approach, something i hope i will get better at doing with time. 
there are a few more code debugs that could be mentioned but this here is it. 
i made it, i know it can be improved but i hope this is okay.

this here is the product of youtube tutorials, personal knowledge, sleepless nights and everything else but i am happy with how it is.

                       