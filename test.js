// Xgo Design System Generator — jsdom tests
const fs=require('fs');const {JSDOM}=require('jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const errors=[];let pass=0,fail=0;function t(n,c){if(c){pass++;console.log('PASS',n)}else{fail++;console.log('FAIL',n)}}
const dom=new JSDOM(html,{runScripts:'dangerously',url:'http://localhost/',beforeParse(w){w.alert=()=>{};w.URL.createObjectURL=()=>'blob:x';w.HTMLAnchorElement.prototype.click=function(){};w.addEventListener('error',e=>errors.push(e.message||String(e)))}});
const w=dom.window,d=w.document;
t('loads without JS errors',errors.length===0);
t('generates 24 versions by default',d.querySelectorAll('.var').length===24);
t('version count label is 24',d.getElementById('varCount').textContent==='24');
t('preview renders selected version',d.getElementById('preview').textContent.includes('Coastal'));
t('count select 30 generates 30',(()=>{d.getElementById('count').value='30';w.generate();return d.querySelectorAll('.var').length===30})());
t('favourite toggles',(()=>{w.generate();w.select(0);w.toggleFav();return d.getElementById('favCount').textContent==='1'})());
t('show favourites filters',(()=>{w.showFavourites();return d.querySelectorAll('.var').length===1})());
t('export HTML produces standalone file',(()=>{w.showAll();w.select(0);w.exportHTML();const v=d.getElementById('exportOut').value;return v.startsWith('<!DOCTYPE html>')&&v.includes('Coastal')})());
t('layout chips switch layout',(()=>{d.querySelector('[data-layout="pricing"]').click();w.generate();return d.querySelector('.var .prev').textContent.includes('pricing')})());
console.log(`\n${pass} passed, ${fail} failed, ${errors.length} JS errors`);
process.exit(fail||errors.length?1:0);
