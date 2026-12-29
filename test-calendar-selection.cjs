const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync('dist/connections.js','utf8');
const connectSource=source.slice(source.indexOf('async function connectGoogle()'),source.indexOf('function bounds()'));
const selectionSource=source.slice(source.indexOf('function calendarSelectionChanged()'),source.indexOf('calendar.onchange=calendarSelectionChanged;')+'calendar.onchange=calendarSelectionChanged;day.onchange=calendarSelectionChanged;'.length);
assert(connectSource.startsWith('async function connectGoogle()'));assert(selectionSource.startsWith('function calendarSelectionChanged()'));
let eventReads=0,listReads=0,clears=0,invalidations=0;
const calendar={options:[],replaceChildren(){this.options=[];},add(option){this.options.push(option);}};
const state={root:{google:{accounts:{oauth2:{}}},WamLifeSources:{clearCalendar(){clears++;}}},G:{authorize:async()=>{},calendars:async()=>{listReads++;return [{id:'primary',title:'Private primary',primary:true},{id:'demo',title:'Demo calendar'}];}},client:{value:'123-example.apps.googleusercontent.com'},connect:{},configStatus:{},setup:{},stale:false,events:[],detail:{},metrics:{replaceChildren(){}},list:{replaceChildren(){}},sourceDraft:null,request:0,calendar,day:{},chosen:{},disconnect:{},authStatus(message){state.status=message;},refreshEvents:async()=>{eventReads++;},Option:function(title,id){this.textContent=title;this.value=id;},loadedAt:null,selectedCalendar:null,suggestions:{invalidate(){invalidations++;}}};
vm.createContext(state);vm.runInContext(connectSource+'\n'+selectionSource,state);
(async()=>{
 await state.connectGoogle();assert.equal(listReads,1);assert.equal(eventReads,0,'Consent must not trigger an event read before selection and Refresh');assert.equal(state.chosen.hidden,false);assert.match(state.status,/(?:click|press) Refresh/);
 state.events=[{title:'Previously loaded private event'}];state.loadedAt='2026-11-28';state.selectedCalendar={ids:['primary']};state.sourceDraft={title:'Old context'};
 state.calendar.onchange();assert.equal(eventReads,0);assert.equal(state.events.length,0);assert.equal(state.loadedAt,null);assert.equal(state.selectedCalendar,null);assert.equal(state.sourceDraft,null);assert.equal(clears,1);assert.equal(invalidations,1);assert.match(state.status,/Click Refresh/);
 state.day.onchange();assert.equal(eventReads,0);assert.equal(clears,2);
 console.log('Calendar selection passed: connecting only lists calendars, selection/date edits invalidate old data, and events wait for explicit Refresh.');
})().catch(e=>{console.error(e);process.exitCode=1;});
