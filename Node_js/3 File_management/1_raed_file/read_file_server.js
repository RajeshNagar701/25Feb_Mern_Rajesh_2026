
/*
Read HTML file on Server
Create a Node.js file that reads the HTML file, and return the content:


*/


var http = require('http');
var fs = require('fs');


http.createServer(function (req, resp) {
	
	fs.readFile('TextFile.txt','utf8', function (err, res) 
	{
		resp.writeHead(200, { 'Content-Type': 'text/html' });
		resp.write(`<h1> ${res} </h1>`);
	});
	
}).listen(3000);	


