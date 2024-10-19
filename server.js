const express = require('express');
const path = require('path');
const sqlite3 = require('sqlite3');
const { open } = require('sqlite');

PORT=8080;

/////////////////////////////////////////////
// connect to db

let db;
(async () => {
	db = await open({
		filename: 'quotes.sqlite',
		driver: sqlite3.Database
	});
})();

/////////////////////////////////////////////
// express and middleware setup

app = express();

// encoding for form POSTs
app.use(express.urlencoded({extended: false}));

// serve static files
app.use(express.static(path.join(__dirname, 'static')));
app.use(express.json());

/////////////////////////////////////////////
// routes
app.get('/quotes', async (req, res) => {
    const quotes = await db.all('SELECT text FROM quotes');
    res.json(quotes);
});

app.post('/quote_search', async (req, res) => {
    const searchString = req.body.query;
    const words = searchString.split(' ');

    const whereClauses = [];
    const params = [];

    for (const word of words) {
        whereClauses.push('text LIKE ?');
        params.push(`%${word}%`);
    }

    const whereStatement = whereClauses.join(' OR ');
    const query = `SELECT * FROM quotes WHERE ${whereStatement}`;

    const quotes = await db.all(query, params);
    res.json(quotes);
});


app.post('/addQuote', async (req, res) => {
	console.log("stuff");
	console.log(req.body);

	db.run('INSERT INTO quotes (source, speaker, text) VALUES (?,?,?)',
			[req.body.source, req.body.speaker, req.body.text]);

	res.json({status: 'ok'});
});


/////////////////////////////////////////////
// start up server

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
