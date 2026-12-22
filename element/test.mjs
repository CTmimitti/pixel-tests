import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {runInNewContext} from 'node:vm';

const html = readFileSync(new URL('./index.html', import.meta.url),'utf8');
const code = html.match(/<script id="bazi">([\s\S]*?)<\/script>/)[1];
const {chart,han} = runInNewContext(code+';({chart,han})');
const at = (y,m,d,min=null,zone=480) => chart(y,m,d,min,zone);
const text = c => Array.from(c.pillars,p=>p && han(p));

assert.equal(text(at(2000,1,1))[2],'戊午');
assert.equal(text(at(1949,10,1))[2],'甲子');
assert.deepEqual(text(at(2024,2,10)),['甲辰','丙寅','甲辰',null]);
assert.equal(text(at(1984,2,3))[0],'癸亥');
assert.equal(text(at(1984,2,5))[0],'甲子');
assert.equal(at(1984,2,4).boundary,true);
assert.equal(at(2024,2,10).boundary,false);
assert.deepEqual(text(at(2024,2,4,0)).slice(0,2),['癸卯','乙丑']);
assert.deepEqual(text(at(2024,2,4,1439)).slice(0,2),['甲辰','丙寅']);
// The same clock reading falls on opposite sides of Li Chun in these two zones.
assert.equal(text(at(2024,2,4,720,480))[0],'癸卯');
assert.equal(text(at(2024,2,4,720,0))[0],'甲辰');
assert.equal(at(2024,2,4,720).boundary,false);
assert.deepEqual(text(at(2024,2,10,0)).slice(2),['甲辰','甲子']);
assert.deepEqual(text(at(2024,2,10,1439)).slice(2),['甲辰','甲子']);
assert.deepEqual(text(at(2024,2,11,0)).slice(2),['乙巳','丙子']);
assert.equal(text(at(2024,2,10,60))[3],'乙丑');
assert.deepEqual([...at(2024,2,10).counts],[3,1,2,0,0]);
assert.throws(()=>at(2023,2,29),/Invalid date/);
console.log('Passed birth element checks');
