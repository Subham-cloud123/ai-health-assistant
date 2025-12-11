const express = require('express');
const router = express.Router();
// Dummy health logs
router.get('/', (req, res) => {
  res.json([
    {date: '2025-12-11', calories: 2000, steps: 8000, water: 2},
    {date: '2025-12-10', calories: 1800, steps: 9000, water: 2.5}
  ]);
});
// Dummy AI suggestions
router.get('/ai', (req, res) => {
  res.json({suggestion: 'Drink more water and walk 2000 more steps today!'});
});
module.exports = router;