const simpleGit = require('simple-git');
const path = require('path');
const fs = require('fs');

const REPOS_DIR = path.join(__dirname, '../../repos');

if (!fs.existsSync(REPOS_DIR)) {
    fs.mkdirSync(REPOS_DIR, { recursive: true });
}

exports.cloneOrFetchRepo = async (repoUrl) => {
    // Basic sanitization to get repo name
    const parts = repoUrl.split('/');
    let repoName = parts[parts.length - 1];
    if (repoName.endsWith('.git')) {
        repoName = repoName.slice(0, -4);
    }
    const repoOwner = parts[parts.length - 2];
    const fullRepoName = `${repoOwner}_${repoName}`;
    
    const repoPath = path.join(REPOS_DIR, fullRepoName);
    
    if (fs.existsSync(repoPath)) {
        // Fetch if it already exists
        const git = simpleGit(repoPath);
        await git.fetch();
        return repoPath;
    } else {
        // Clone
        const git = simpleGit();
        await git.clone(repoUrl, repoPath);
        return repoPath;
    }
};

exports.getCommits = async (repoPath) => {
    const git = simpleGit(repoPath);
    const logResult = await git.log({ '--stat': null, maxCount: 500 }); // Limit to last 500 for performance in demo
    return logResult.all;
};
