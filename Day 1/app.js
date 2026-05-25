const express = require('express');
const app = express();

app.use(express.json());

let notes = [];
let idCounter = 1;

function validateNoteInput(title, body) {
	const errors = [];
	if (!title || title.trim() === '') {
		errors.push('Title must not be empty');
	}
	if (!body || body.length < 5) {
		errors.push('Body must be at least 5 characters long');
	}
	return errors;
}

app.get('/notes', (req, res) => {
	let { page = 1, limit = 10, sort = 'id', q } = req.query;
	page = parseInt(page);
	limit = parseInt(limit);

	let filtered = [...notes];
	if (q) {
		filtered = filtered.filter(
			(n) => n.title.includes(q) || n.body.includes(q)
		);
	}

	if (sort === 'title') {
		filtered.sort((a, b) => a.title.localeCompare(b.title));
	} else {
		filtered.sort((a, b) => a.id - b.id);
	}

	const start = (page - 1) * limit;
	const paginated = filtered.slice(start, start + limit);

	res.status(200).json({
		page,
		limit,
		total: filtered.length,
		data: paginated
	});
});

app.get('/notes/:id', (req, res) => {
	const note = notes.find((n) => n.id === parseInt(req.params.id));

	if (!note) {
		return res.status(404).json({
			error: 'Note not found'
		});
	}

	res.status(200).json(note);
});

app.post('/notes', (req, res) => {
	const { title, body } = req.body;
	const errors = validateNoteInput(title, body);
	if (errors.length > 0) {
		return res.status(422).json({ errors });
	}
	const note = { id: idCounter++, title, body };
	notes.push(note);
	res.status(201).json(note);
});

app.patch('/notes/:id', (req, res) => {
	const note = notes.find((n) => n.id === parseInt(req.params.id));
	if (!note) {
		return res.status(404).json({ error: 'Note not found' });
	}

	const { title, body } = req.body;
	const errors = validateNoteInput(
		title ?? note.title,
		body ?? note.body
	);
	if (errors.length > 0) {
		return res.status(422).json({ errors });
	}

	if (title) note.title = title;
	if (body) note.body = body;

	res.status(200).json(note);
});

app.delete('/notes/:id', (req, res) => {
	const index = notes.findIndex(
		(n) => n.id === parseInt(req.params.id)
	);
	if (index === -1) {
		return res.status(404).json({ error: 'Note not found' });
	}
	const deleted = notes.splice(index, 1);
	res.status(200).json({ message: 'Note deleted', note: deleted[0] });
});

app.use((err, req, res, next) => {
	console.error(err.stack);
	res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(3000, () => {
	console.log('Server is running on port 3000');
});
