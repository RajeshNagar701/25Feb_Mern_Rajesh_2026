
// conver json data to object

const fs = require("fs"); 
var http = require('http');  

http.createServer(function (req, res) {
 
  fs.readFile("tops.json", function(err, responseData){
	  
	res.writeHead(200, {'Content-Type': 'application/json'});  
	res.write(responseData);
	res.end();
	
  });
  
}).listen(8080);

