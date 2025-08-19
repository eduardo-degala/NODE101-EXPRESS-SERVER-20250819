//SERVER
//APP.JS

// import files and packages up here
const path = require("path");                                       //loads Node.js path module, create file paths, including to static folder public/ (housing frontend files)
const express = require("express");                                 //import express framework, terminal npm install, then index.js import express module to server file, check package.json "devDependencies"
const morgan = require("morgan");                                   //import morgan middleware, terminal npm install morgan, then index.js import morgan module, check package.json "dependencies" , logger HTTP requests to console
const data = require("./data.json");                                //required to import module to access the data, loads data.json file and JSON data served via /data route

// create your express server below
const app = express();                                              //create an app instance, initialize express application, app obj defines routes middleware settings for server

// add your routes and middleware below
app.use(morgan("dev"));                                             //morgan before route handlers, middleware execs in order defined, w/predefined format str (dev, combined, tiny, short, common), log requests / log all incoming requests
app.use(express.static(path.join(__dirname, "public")));            //express serves static files from folder, public/ folder created to house index.html, main.js, style.css for frontend files, --dirname=current directory, path.join()=path works all OS
app.get("/data", (req, res) => {                                    //set up GET routes for /data, define routes to handle different HTTP requests,
    res.json(data);                                                 //GET /data and return response JSON data from data.json, frontend call via fetch("/data")
});                                                                 //fetch("/data") update required for frontened to new backend, for res.json(data) aka data.json

// finally export the express application
module.exports = app;                                               //exported express app to be used in index.js or test files




/* NOTES
NODE101:  EXPRESS SERVER
//TERMINAL:  npm install, node -v v22.18.0, npm -v 10.9.3, npm list express express@4.15.3, npm test, npm start

REQUIREMENTS
00. create new file, index.js
A. create a new server using Express framework
    log all incoming requests with morgan logging library
        morgan, http request logger middleware for Node.js applications
        log each request to console (server-side)
    serve top spots project from web server
        serve top spots data from the web server
        update your top spots frontedn with new backend
B. build a web server
    respond to requests for http://localhost:3000/
        return our application's resources
    respond GET requests at http://localhost:3000/data
        return with data from data.json
c. test
    1) GET / responds with a 200 response code, included with res.json(data), 
       express.static() test server sends GET request and Express finds it and 
       responds with status code 200
    2) GET /data responds with all top spots



//APP.JS define & export the app

const path = require("path");                                       //loads Node.js path module, create file paths, including to static folder public/ (housing frontend files)
const express = require("express");                                 //import express framework, terminal npm install, then index.js import express module to server file, check package.json "devDependencies"
const morgan = require("morgan");                                   //import morgan middleware, terminal npm install morgan, then index.js import morgan module, check package.json "dependencies" , logger HTTP requests to console
const data = require("./data.json");                                //required to import module to access the data, loads data.json file and JSON data served via /data route
const app = express();                                              //create an app instance, initialize express application, app obj defines routes middleware settings for server
//const PORT = 3000;                                                  //define PORT, port number for server, sets 3000 as constant port number, server listens for HTTP requests to 3000
  

app.use(morgan("dev"));                                             //morgan before route handlers, middleware execs in order defined, w/predefined format str (dev, combined, tiny, short, common), log requests / log all incoming requests

app.use(express.static(path.join(__dirname, "public")));            //express serves static files from folder, public/ folder created to house index.html, main.js, style.css for frontend files, --dirname=current directory, path.join()=path works all OS

app.get("/data", (req, res) => {                                    //set up GET routes for /data, define routes to handle different HTTP requests,
    res.json(data);                                                 //GET /data and return response JSON data from data.json, frontend call via fetch("/data")
});                                                                 //fetch("/data") update required for frontened to new backend, for res.json(data) aka data.json

module.exports = app;                                               //npm test requirement, test file expects module.exports=app || module.exports=server & exports the app

//app.listen(PORT, () => {                                            //start server, express app, listens for incoming requests at PORT, must be final line & server will not work without it
//    console.log (`Server running at http://localhost:${PORT}`);     //console logs message
//});
*/




/* STRUCTURE
    index.js is for Node.js Express
    index.js = entry point & rendering logic
    app.js = root component & application logic
    index.js, per instruction 00

    project-root/
        index.js        (main server file)
        data.json       (JSON data)
        package.json
        public/         (frontend files)
            index.html
            script.js
            styles.css
*/




/* TERMINAL - EXPRESS&MORGAN
TERMINAL, npm install & npm install morgan (express & morgan), npm list

eduardo_degala@Mac node101-express-server % npm list
express-server@1.0.0 /Users/eduardo_degala/project/node101-express-server
├── chai-http@3.0.0
├── chai@4.0.2
├── express@4.15.3
├── mocha@3.5.3
└── morgan@1.10.1
*/




/* START INFO
GIVEN FROM BEGINNING STARTING CLUES...


// import files and packages up here


// create your express server below
var app;

// add your routes and middleware below

// finally export the express application
module.exports = app;
*/