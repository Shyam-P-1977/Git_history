const express = require('express');
const router = express.Router();
const repoController = require('../controllers/repoController');

router.post('/analyze', repoController.analyzeRepo);
router.get('/contributors', repoController.getContributors);
router.get('/timeline', repoController.getTimeline);
router.get('/hotspots', repoController.getHotspots);
router.get('/insights', repoController.getInsights);
router.get('/summary', repoController.getSummary);

module.exports = router;
