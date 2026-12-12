const mongoose = require("mongoose");
// Please create an. env file in the root directory and use your own mondo db account and password
const uri = process.env.DB_URI;
function connect() {
  mongoose.connect(uri).then(
    () => {
      console.log("Database connection established!");
    },
    (err) => {
      console.log("Error connecting Database instance due to: ", err);
    }
  );
}
module.exports = connect;