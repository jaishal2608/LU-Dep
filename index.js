const express = require("express");
const app = express();

app.get("/", (req,res)=>{
  res.send("Hello World");
});

app.get("/posts",(req,res)=>{
  res.json([
    { title: "Post 1", content: "Sample deployed API response"}
  ]); //changes made
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log(`Server running on ${PORT}`));
