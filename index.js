//requiring express and calling it in a function -> app()
const express = require("express");
const app = express(); //server side web app

//listening a port or the request by server
let port = 3000;
app.listen(port, () => {
    console.log(`app listening on port ${port}`);
});

//use is a method for requesting and response

//app.use((req, res) => {
    //console.log(req);
    //console.log("new incoming request");
    
    //sending a response
    
    //res.send(" this is a basic response ");
    
    //sending object response -> parsing by express
    
    //res.send({
     //   name: "apple",
     //   color: "red",
    //});

    //sending html response

    //let code = "<h1>Fruits</h1> <ul><li>apple</li><li>mango</li></ul>";
    //res.send(code);

    //routing

    app.get("/", (req, res) => {
        res.send("you contacted root path");
        res.send("hello, i am root");
    });
    //app.get("/apple", (req, res) => {
     //   res.send("you contacted apple path ");
    //});
    //app.get("/orange", (req, res) => {
      //  res.send("you contacted a orange path");
    //});
    //app.get("*", (req, res) => {
    //    res.send("this path does not exist");
    //});
    
    //sending post req

    //app.post("/", (req, res) => {
    //  res.send("you sent a post req to root");
    //});

    //understanding path parameters
    app.get("/:username/:id", (req, res) => {
        let { username, id} = req.params;
        console.log(req.params);
        res.send(`welcome to the page of ${username}`);
    });

    //query string
    app.get("/search", (req, res) => {
        console.log(req.query);
        res.send("no results");
    });
//});