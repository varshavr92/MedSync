const bcrypt = require("bcryptjs");

const password = "admedsync1234"; // your plain password

bcrypt.hash(password, 10, (err, hash) => {
  if (err) throw err;
  console.log("Hashed password:", hash);
});
