const fs = require('fs'); const vm = require('vm'); const assert = require('assert');
const source = fs.readFileSync(process.argv[2], 'utf8');
function run(translations) {
 const el = () => ({dataset:{}, hidden:false, textContent:'', attrs:{}, setAttribute(k,v){this.attrs[k]=v}, getAttribute(k){return this.attrs[k]}, addEventListener(k,f){this[k]=f}, focus(){}});
 const nodes = new Map(); const get = k => {if(!nodes.has(k)) nodes.set(k,el()); return nodes.get(k)};
 const context = {document:{querySelectorAll(){return []},querySelector:get,documentElement:el()},window:{matchMedia(){return {matches:false,addEventListener(){}}}},console};
 if(translations !== undefined) context.translations = translations;
 vm.createContext(context); vm.runInContext(source,context);
 const theme=get('.theme-toggle'); assert.equal(theme.textContent,'Light theme'); theme.click(); assert.equal(theme.textContent,'Dark theme'); theme.click(); assert.equal(theme.textContent,'Light theme');
 vm.runInContext("switchLanguage('ru')",context); assert.equal(get('#status').textContent,'Language could not be changed.');
 console.log('PASS: theme toggle and language error fallback with '+(translations===undefined?'missing translations object':'missing dictionary keys'));
}
run(undefined); run({en:{},ru:{}});
