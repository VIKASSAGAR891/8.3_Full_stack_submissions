const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');


// allow Moderator and Admin
router.get('/panel', authenticate, authorize(['Moderator', 'Admin']), (req, res) => {
res.json({ message: 'Moderator tools', user: req.user });
});


module.exports = router;