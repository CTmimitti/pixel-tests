import fs from 'node:fs';import assert from 'node:assert';
const html=fs.readFileSync(new URL('./index.html',import.meta.url),'utf8');
const core=html.match(/<script id="core">([\s\S]*?)<\/script>/)[1];
const {snacks,types,result,toggle,shareLink,ranked}=new Function(core+';return{snacks,types,result,toggle,shareLink,ranked}')();
assert.equal(snacks.length,16);assert.equal(types.length,12);assert.equal(ranked.length,4368);
const ages={},kinds={};
for(const {mask} of ranked){const r=result([...Array(16).keys()].filter(i=>mask>>i&1));ages[r.age]=(ages[r.age]||0)+1;kinds[r.id]=(kinds[r.id]||0)+1}
assert(Math.min(...Object.keys(ages))>=13&&Math.max(...Object.keys(ages))<=79);
assert(Math.max(...Object.values(ages))<4368*.05,'한 나이에 몰리면 안 된다');
console.log(kinds);assert.equal(Object.keys(kinds).length,12,'성격 12종이 모두 나와야 한다');
assert(Math.max(...Object.values(kinds))<4368*.25);
let t=[];for(let i=0;i<7;i++)t=toggle(t,i)??t;assert(t.length<=5,'5개까지만 담긴다');
for(let i=0;i<12;i++)assert(/\?r=[a-z-]+$/.test(shareLink(i)));
assert(!/https?:\/\/(?!ctmimitti\.github\.io|twitter\.com)/.test(html),'바깥 주소가 있다');
console.log('통과');
