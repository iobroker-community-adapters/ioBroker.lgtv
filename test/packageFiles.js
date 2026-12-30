const assert = require('node:assert/strict');
const path = require('node:path');
const { tests } = require('@iobroker/testing');

// Validate the package files
tests.packageFiles(path.join(__dirname, '..'));


describe('Information and remote control object hierarchy', () => {
    for (const id of ['info', 'remote']) {
        it(`defines the ${id} channel before its child states`, () => {
            const { instanceObjects } = require('../io-package.json');
            const parentIndex = instanceObjects.findIndex(object => object._id === id);
            assert.ok(parentIndex >= 0, `Missing ${id} channel`);
            assert.equal(instanceObjects[parentIndex].type, 'channel');
            const children = instanceObjects.filter(object => object._id.startsWith(`${id}.`));
            assert.ok(children.length > 0);
            assert.ok(children.every(object => object.type === 'state' && instanceObjects.indexOf(object) > parentIndex));
        });
    }
});
