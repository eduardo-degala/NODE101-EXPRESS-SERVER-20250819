//SERVER
//INDEX.JS 

// here we're importing your express app
const server = require('./app');

// We're telling the app to listen for network requests on port 3000
server.listen(3000, function() {
  console.log('Server is listening on http://localhost:3000');
});




/* DRAFT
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

//INDEX.JS only start the server
const path = require("path");                                         //loads Node.js path module, create file paths, including to static folder public/ (housing frontend files)
const express = require("express");                                   //import express framework, terminal npm install, then index.js import express module to server file, check package.json "devDependencies"
const morgan = require("morgan");                                     //import morgan middleware, terminal npm install morgan, then index.js import morgan module, check package.json "dependencies" , logger HTTP requests to console

//const app = express();                                              //create an app instance, initialize express application, app obj defines routes middleware settings for server
const app = require("./app");                                         //
const PORT = 3000;                                                    //define PORT, port number for server, sets 3000 as constant port number, server listens for HTTP requests to 3000
//const data = require("./data.json");                                //required to import module to access the data, loads data.json file and JSON data served via /data route  

//app.use(morgan("dev"));                                             //morgan before route handlers, middleware execs in order defined, w/predefined format str (dev, combined, tiny, short, common), log requests / log all incoming requests

//app.use(express.static(path.join(__dirname, "public")));            //express serves static files from folder, public/ folder created to house index.html, main.js, style.css for frontend files, --dirname=current directory, path.join()=path works all OS

//app.get("/data", (req, res) => {                                    //set up GET routes for /data, define routes to handle different HTTP requests,
//    res.json(data);                                                 //GET /data and return response JSON data from data.json, frontend call via fetch("/data")
//});                                                                 //fetch("/data") update required for frontened to new backend, for res.json(data) aka data.json

//module.exports = app;                                               //npm test requirement, test file expects module.exports=app || module.exports=server

app.listen(PORT, () => {                                              //start server, express app, listens for incoming requests at PORT, must be final line & server will not work without it
    console.log (`Server running at http://localhost:${PORT}`);       //console logs message
});
*/




/*NPM TEST (EXPRESS)
> express-server@1.0.0 test
> mocha test --exit

  server module
    1) GET / responds with a 200 response code
    2) GET /data responds with all top spots


  0 passing (5ms)
  2 failing

TEST INFORMATION (EXPRESS)
server.spec.js

const chai = require('chai');
const chaiHttp = require('chai-http');
const topSpotsData = require('../server/data.json');
const app = require('../server/app');

const expect = chai.expect;
chai.use(chaiHttp);

describe("server module", function() {
  this.timeout(6500);
  it("GET / responds with a 200 response code", (done) => {
		chai.request(app)
  		.get('/')
  		.end((err, res) => {
  			expect(res).to.have.status(200);
  			expect(err).to.be.null;
  			expect(res).to.be.html;
  			done();
  		})
	});

  it("GET /data responds with all top spots", (done) => {
	  chai.request(app)
      .get('/data')
      .end((err, res) => {
        expect(res).to.have.status(200);
        expect(err).to.be.null;
        expect(res.body).to.deep.equal(topSpotsData);
        done();
    })
	});
});

*/




/*TERMINAL - EXPRESS&MORGAN
TERMINAL, npm install & npm install morgan (express & morgan), npm list

eduardo_degala@Mac node101-express-server % npm list
express-server@1.0.0 /Users/eduardo_degala/project/node101-express-server
├── chai-http@3.0.0
├── chai@4.0.2
├── express@4.15.3
├── mocha@3.5.3
└── morgan@1.10.1
*/




/*REFERENCE (HELLO HTTP SERVER)
PRIOR FROM HELLO HTTP SERVER
A. Update index.js
	1. Require the dependency (the http module from Node)
	2. Create a server object and make sure it can:
	        i.  send headers
	        ii. send body response
	3. Add a listener so that your server will have a way to handle incoming connections.
	4. Commonly developers use 3030, 3333, 8080, or 8000 as port numbers. Letting others 
        know (at the command line) what port your app requires is a common convention. When 
        the server starts: log a message so you will know where it is listening and the port 
        number.

B. Exit Criteria
	1. Server should respond to GET (browser url) requests to http://localhost:8080/ 
        with the text "Hello World"
	2. Server should respond with a status code of 200
	3. Server should log each request path (e.g. / or /test) at the standard out (console)
	4. Server should indicate when it is listening and on which port
	5. All tests should pass

const http = require("http");                                       //A1, const http, imports node.js http module
                                                                    //A1, require("http"), gives access to HTTP tools
const server = http.createServer((req, res) => {                    //A2, http module function, callback parameters req request obj(info client request & res response obj(send back data to client)
    console.log(`Received request for ${req.url}`);                 //B3, logs request paths at std out (console)

    res.statusCode = 200;                                           //B2, response obj status code set to 200, 200=okay
    res.setHeader("Content-Type", "text/plain");                    //A2i, response obj header, sends content & text
    res.end("Hello World");                                         //A2ii, response end, sends res/ends res, "Hello World"
});                                                                 //B1, respond GET request with "Hello World"

const PORT = 8080;                                                  //A4, std port numbers 3030, 3333, 8080, 8000, this is the listening port
server.listen(PORT, () => {                                         //A3, add listener, starts server, listens for requests on PORT, start runs function
    //console.log(`Server running at http://localhost:${PORT}`)     //B1 B3, respond GET requests from PORT & logs request at std out (console)
    console.log("Server running at http://localhost:8080/")         //B1, B3, identified for specific PORT 8080, localhost (own computer)
})                                                                  //A4 B4, logs server listening & which port
                                                                    //B5, TBD if all pass


var Nightmare = require('nightmare');
var expect = require('chai').expect;
var axios = require('axios');

var nightmare;
const url = 'http://localhost:8080';

describe('hello-express', function () {
  this.timeout(6500);
  this.slow(3000);
  
  beforeEach(()=> {
    nightmare = Nightmare();
  })
  
  it('should have the correct page title', () =>
    nightmare
      .goto(url)
      .evaluate(function () {
        return document.querySelector('body').innerText
      })
      .end()
      .then(function (text) {
        expect(text).to.equal('Hello World');
      })
  );
  
  it('returns the correct status code', () => axios.get('http://localhost:8080')
    .then((response) => {
        return expect(response.status === 200)
    })
  )
});

Tool	                        What it is	            Why it's used
axios	                        HTTP client	            Simulates API calls (like a browser making requests)
nightmare	                    Headless browser	    Simulates real browser behavior to test page content
main.spec.js or index.test.js	Test file	            Defines tests using Mocha/Chai to verify your app
mocha	                        Test runner	            Runs your test files
chai	                        Assertion library	    Provides readable test assertions like expect(...)

FAIL NOTES:  20250815
TEST1:  header currently set as "text/plain" & nightmare is expecting HTML text, possible error cause
TEST2:  axios.get() for http://localhost:8080 and 200, tbd error cause
SOLUTION:  ensure running in other terminal with "npm start" & then "npm test" for other terminal


*/