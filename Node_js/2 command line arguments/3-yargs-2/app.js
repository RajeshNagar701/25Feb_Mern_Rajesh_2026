/*


yargs.command({
    command: 'add',
	builder:{
		describe: 'Note title',
        demandOption: true,
        type: 'string'
	}
    handler: function () {
        console.log('Adding a new note!')
    }
})



*/


const yargs = require('yargs')
// Create add command  : nodemon index.js Heading --title="Diwali" --body="50% Diwali Sale "
yargs.command({
    command: 'Heading',
    describe: 'Add a new note',
    builder: {  // arguments 
        title: {
            describe: 'Note title',
            demandOption: true,
            type: 'string'
        },
        body: {
            describe: 'Note body',
            demandOption: true,
            type: 'string'
        }
    },
    handler: function (argv) {
        console.log('Title: ' + argv.title)
        console.log('Body: ' + argv.body)
    }
})



yargs.command({
    command: 'sum',
    describe: 'Add a new note',
    builder: {  // arguments 
        a: {
            describe: 'Note title',
            demandOption: true,
            type: 'number'
        },
        b: {
            describe: 'Note body',
            demandOption: true,
            type: 'number'
        }
    },
    handler: function (argv) {
        console.log('sum of a & b are : ' + (argv.a+argv.b));
    }
})


yargs.command({
    command: 'minus',
    describe: 'Add a new note',
    builder: {  // arguments 
        a: {
            describe: 'Note title',
            demandOption: true,
            type: 'number'
        },
        b: {
            describe: 'Note body',
            demandOption: true,
            type: 'number'
        }
    },
    handler: function (argv) {
        console.log('Substraction of a & b are : ' + (argv.a-argv.b));
    }
})

yargs.parse()