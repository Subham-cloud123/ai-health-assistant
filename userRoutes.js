const express = require('express');
const router = express.Router();
// Dummy auth routes
router.post('/register', (req, res) => res.json({message: 'User registered (dummy)'}));
router.post('/login', (req, res) => res.json({message: 'User logged in (dummy)'}));
module.exports = router;