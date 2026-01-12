const express = require("express");
const app = express();
app.get('/',(req,res) => res.send('<h2> Student App deployed </h2>'));
app.listen(process.env.PORT || 8080, () => console.log("App running"));
