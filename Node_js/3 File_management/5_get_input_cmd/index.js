

/*
var fs = require('fs');
//var data = fs.writeFileSync('dummyfile.txt', 'writecode');
const input=process.argv;
                      //  0        1      2     3                4
if(input[2]=='add')  // nodemon index.js add fruits.txt "apple mango banana"
{
	fs.writeFileSync(input[3],input[4]);
}
else if(input[2]=='read')  // nodemon index.js read fruits.txt
{
	fs.readFile(input[3],'utf8',(err,data)=>{
		console.log(data);
	})
}
else if(input[2]=='remove') // nodemon index.js remove fruits.txt
{
	fs.unlinkSync(input[3]);
}
else
{
	console.log('Invalid input');
}
//cmd : node index.js add myfile.txt  'hi hello'  // add file
//cmd : node index.js read myfile.txt		      // read file
//cmd : node index.js remove myfile.txt  		  // remove file

*/

const yargs = require('yargs/yargs');
const { hideBin } = require('yargs/helpers');
const fs = require('fs');

yargs(hideBin(process.argv))
    .command({
        command: 'add',
        describe: 'File Add & Write',

        builder: {
            file_name: {
                describe: 'Add file Name',
                demandOption: true,
                type: 'string'
            },
            content: {
                describe: 'Add file Content',
                demandOption: true,
                type: 'string'
            }
        },

        handler(argv) {
            fs.writeFileSync(argv.file_name, argv.content);
            console.log('File created successfully!');
        }
    })
    .help()
    .parse();