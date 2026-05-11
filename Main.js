const express = require("express");
const app = express();
app.set("view engine","pug")
app.set("views","./views")
app.get("/",(reg , res) =>{
    res.render("index",{title: "Привет, Pug"})
})
app.listen(3000,() =>{
    console.log("Сервер запущен на http://localhost:3000");
});