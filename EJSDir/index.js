//Undrstanding EJS (Embedded JavaScript) template engine in Express.js

const express =  require("express");
const app = express(); //server side web app
const path = require("path"); //path module is used to join the path of the views folder in the root directory
const port = 8080;

//serving static files
app.use(express.static(path.join(__dirname, "/public/js"))); //this line of code is used to serve static files like css, js, images etc. from the public folder in the root directory
app.use(express.static(path.join(__dirname, "/public/css"))); //this line of code is used to serve static files like css, js, images etc. from the public folder in the root directory

app.set("view engine", "ejs"); //setting view engine to ejs and this views engine helps to find the views folder and render the ejs files from it
app.set("views", path.join(__dirname, "/views")); //setting the views folder path to the views folder in the root directory

app.get("/", (req, res) => {
    res.render("home.ejs");
});

//Instagram activity
app.get("/ig/:username", (req, res) => {
    //for instagram page with ejs
    let {username} = req.params;
    const instaData= require("./data.json");
    const data= instaData[username];
    if(data){
        res.render("instagram.ejs", { data: instaData[username] });
    } else{
        res.render("error.ejs");
    } 
});

//app.get("/ig/:username", (req, res) => {
    //loops in ejs -> print the lsit of followers
    //const followers = ["adam", "bob", "steve"];
    //let {username} =req.params;
    //res.render("instagram.ejs",{ username, followers});
//});

app.get("/hello", (req, res) => {
    res.send("hello");
});

//Passing data to the ejs file from the server side using render method
app.get("/rolldice", (req, res) => {
    let diceVal= Math.floor(Math.random() * 6) + 1; //assuming that this data comes from database
    res.render("rolldice.ejs", { num : diceVal}); //passing a random number between 1 and 6 to the ejs file
});

app.listen(port, () => {
    console.log(`app listening on port ${port}`);
});

