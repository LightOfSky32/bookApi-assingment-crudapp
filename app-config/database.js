// setting/ db connection to mongo db.

const mongoose = require("mongoose");

const connectDB = async () => {
    try{ await mongoose.connect(process.env.mongoDatabase);
        console.log("Connected To Database");
    }
    catch(error){
        console.error(error);
    }
}

module.exports = connectDB;