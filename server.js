const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let planes = [
    { id: 1, name: 'Boeing 747', pilot: 'Adam' },
    { id: 2, name: 'Airbus A320', pilot: 'Eve' },
];

app.get('/', (req, res) => res.send('Привет, пилот! ✈️'));

app.get('/json', (req, res) => res.json({ message: 'Летим высоко!', planes: ['Boeing', 'Airbus', 'Cessna'] }));

app.get('/pilot/:name', (req, res) => res.send(`Профиль пилота ${req.params.name}`));

app.get('/planes', (req, res) => {
    const input = req.query.name || '';
    res.json({
        normal: input,
        shouty: input.toUpperCase(),
        charCount: input.length,
        backwards: input.split('').reverse().join(''),
    });
});

app.get('/planes/all', (req, res) => res.json(planes));

app.post('/planes/add', (req, res) => {
    const newPlane = req.body;
    newPlane.id = planes.length + 1;
    planes.push(newPlane);
    res.send('Самолёт добавлен');
});

app.put('/planes/update/:id', (req, res) => {
    const id = req.params.id;
    const index = planes.findIndex(p => p.id == id);
    if (index !== -1) {
        planes[index] = { id: parseInt(id), ...req.body };
        res.send('Самолёт обновлён');
    } else {
        res.status(404).send('Самолёт не найден');
    }
});

app.delete('/planes/delete/:id', (req, res) => {
    const id = req.params.id;
    const index = planes.findIndex(p => p.id == id);
    if (index !== -1) {
        planes.splice(index, 1);
        res.send('Самолёт удалён');
    } else {
        res.status(404).send('Самолёт не найден');
    }
});

app.listen(PORT, () => console.log(`Сервер работает: http://localhost:${PORT}`));
