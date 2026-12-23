const fs = require('fs');

//path Module
const path = require('path');  // folder module
const dirpath=path.join(__dirname,'public/demo')

//create file in crud folder

const arr=["Mamta","Addeba","Abbass"];

for(value of arr)
{
	fs.writeFileSync(`${dirpath}/${value}.txt`,`Hi....${value} welcome to tops technologies`);
}

