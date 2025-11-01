const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');


// any authenticated role can access profile
router.get('/profile', authenticate, authorize(), (req, res) => {
res.json({ message: `Welcome to your profile, ${req.user.username}`, user: req.user });
});


module.exports = router;