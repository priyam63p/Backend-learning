const mongoose = require('mongoose');

async function main() {
   
  await mongoose.connect("mongodb+srv://patrapriyom_db_user:m4SR4aNR230G2FLL@firstdb.8tmibf1.mongodb.net/Instagram");
  
}


module.exports = main;