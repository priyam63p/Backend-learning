const bcrypt = require("bcrypt");

const password = "Rohit@123";

async function Hashing() {
  const hashpass = await bcrypt.hash(password, 10);

  const ans = await bcrypt.compare("Rohit", hashpass);

  console.log(ans);
}

Hashing();
