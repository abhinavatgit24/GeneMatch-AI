const express = require('express');
const router = express.Router();
const { getAllDiseases, DISEASE_DATABASE } = require('../data/diseaseDatabase');

router.get('/', (req, res) => {
  res.json({ success: true, count: DISEASE_DATABASE.length, diseases: getAllDiseases() });
});

router.get('/:id', (req, res) => {
  const disease = DISEASE_DATABASE.find(d => d.id === req.params.id);
  if (!disease) return res.status(404).json({ success: false, message: 'Disease not found' });
  res.json({ success: true, disease });
});

module.exports = router;
