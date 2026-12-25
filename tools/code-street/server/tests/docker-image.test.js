const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '../..');

// The API reads the market indexes from src/assets at run time; without that folder the image serves an empty list.
test('the final Docker image carries the folders the server reads', () => {
    const finalStage = fs.readFileSync(path.join(root, 'Dockerfile'), 'utf8').split(/^FROM /m).pop();
    const server = fs.readFileSync(path.join(root, 'server/index.js'), 'utf8');
    const folders = [...new Set([...server.matchAll(/__dirname, '\.\.\/([\w/]+)'/g)].map((m) => m[1]))];

    expect(folders).toContain('src/assets');
    folders.forEach((folder) => expect(finalStage).toContain(`/app/${folder} ./${folder}`));
});
