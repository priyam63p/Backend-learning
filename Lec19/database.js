const mongoose = require('mongoose');

async function main() {
   
  await mongoose.connect("mongodb+srv://patrapriyom_db_user:<db_password>@firstdb.8tmibf1.mongodb.net/Instagram");
  
}


module.exports = main;
