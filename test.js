const simpleGit = require('simple-git');
const path = require('path');

async function test() {
    const git = simpleGit(path.join(__dirname, 'backend'));
    const logResult = await git.log({ '--stat': null, '-n': 2 });
    console.log(JSON.stringify(logResult.all[0], null, 2));
}

test();
