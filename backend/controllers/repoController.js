const gitService = require('../services/gitService');
const analyticsService = require('../services/analyticsService');

// In-memory store for demo/hackathon purposes (since we need to return specific data in subsequent GET calls)
// In a real app, this would be stored in MongoDB and associated with a project ID.
let currentProjectData = null;

exports.analyzeRepo = async (req, res, next) => {
    try {
        const { repoUrl } = req.body;
        if (!repoUrl || !repoUrl.includes('github.com')) {
            return res.status(400).json({ error: 'Invalid GitHub repository URL' });
        }

        // Fetch git history
        const repoPath = await gitService.cloneOrFetchRepo(repoUrl);
        const commits = await gitService.getCommits(repoPath);
        
        // Process analytics
        const analytics = analyticsService.processAnalytics(commits);
        currentProjectData = analytics;

        // Optionally, save summary to DB here if required
        
        res.json({
            message: 'Repository analyzed successfully',
            summary: analytics.summary
        });
    } catch (err) {
        next(err);
    }
};

exports.getContributors = (req, res) => {
    if (!currentProjectData) return res.status(404).json({ error: 'No project analyzed yet' });
    res.json(currentProjectData.contributors);
};

exports.getTimeline = (req, res) => {
    if (!currentProjectData) return res.status(404).json({ error: 'No project analyzed yet' });
    res.json(currentProjectData.timeline);
};

exports.getHotspots = (req, res) => {
    if (!currentProjectData) return res.status(404).json({ error: 'No project analyzed yet' });
    res.json(currentProjectData.hotspots);
};

exports.getInsights = (req, res) => {
    if (!currentProjectData) return res.status(404).json({ error: 'No project analyzed yet' });
    res.json(currentProjectData.insights);
};

exports.getSummary = (req, res) => {
    if (!currentProjectData) return res.status(404).json({ error: 'No project analyzed yet' });
    res.json(currentProjectData.summary);
};
