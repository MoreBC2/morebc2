import test from 'node:test';
import assert from 'node:assert/strict';
import plugin from './rehype-accessible-docs.mjs';
const element = (tagName, properties={}, children=[]) => ({type:'element',tagName,properties,children});
const text = value => ({type:'text',value});
test('responsive tables are keyboard focusable and retain table semantics',()=>{
 const table=element('table',{},[element('tbody')]);
 plugin()({type:'root',children:[table]});
 assert.equal(table.properties.tabIndex,0);
 assert.equal(table.tagName,'table');
});
test('static task checkboxes are named with visible task text; nested tasks have their own name',()=>{
 const box=element('input',{type:'checkbox',disabled:true});
 const nested=element('input',{type:'checkbox',disabled:true});
 const li=element('li',{},[box,text(' Review '),element('strong',{},[text('release')]),element('ul',{},[element('li',{},[nested,text('Check hash')])])]);
 plugin()({type:'root',children:[li]});
 assert.equal(box.properties.ariaLabel,'Review release');
 assert.equal(nested.properties.ariaLabel,'Check hash');
});
