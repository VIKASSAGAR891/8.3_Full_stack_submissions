require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');


const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admin');
const moderatorRoutes = require('./routes/moderator');
const userRoutes = require('./routes/user');


const app = express();
app.use(cors());
app.use(bodyParser.json());


app.use('/api', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/moderator', moderatorRoutes);
app.use('/api/user', userRoutes);


app.get('/', (req, res) => res.json({ message: 'RBAC server running' }));


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));