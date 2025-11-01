const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');


router.get('/dashboard', authenticate, authorize('Admin'), (req, res) => {
res.json({ message: 'Welcome to the Admin dashboard', user: req.user });
});


module.exports = router;