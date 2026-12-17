const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const sourcePath = path.join(__dirname, '..', 'function.js');
const context = {
  batimentsOGSpy: [null, [null, null, 1]],
};
vm.runInNewContext(readFileSync(sourcePath, 'utf8'), context, { filename: sourcePath });

test('upgrade_bat sums the cost of each level after the current one', () => {
  assert.equal(context.upgrade_bat('CES', 3, 'M', 1), 282);
});

test('format groups large values in thousands', () => {
  assert.equal(context.format(1234567), '1 234 567');
});

test('conv_temps keeps all four time units', () => {
  assert.equal(context.conv_temps(3661), '00J 01H 01min 01s');
});
