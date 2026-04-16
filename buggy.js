const express = require('express');
const app = express();

const users = [
  { id: 1, name: 'Adam', email: 'adam@gmail.com' },
  { id: 2, name: 'John', email: 'john@gmail.com' }
];

app.get('/users', (req, res) => {
  try {
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).send('Error fetching users');
  }
});

app.get('/user/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      res.status(400).send('Invalid user ID');
      return;
    }
    const user = users.find(u => u.id === id);
    if (!user) {
      res.status(404).send('User not found');
      return;
    }
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).send('Error fetching user');
  }
});

const port = 3000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
