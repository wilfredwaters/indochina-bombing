// The tour of "Indochina Bombing": one step per control, in the order a reader
// meets them. Engine: tour.js, the same file in every GIS for Equity app. Steps
// set their own scene through window.APP, so Back and Next work in any order.
(function(){
'use strict';

var STEPS = [
  {at:'#map', say:'Laos, Cambodia and Vietnam. Each red circle is an area about 11 km across, sized by how many US bombing records it has this month. This is January 1970, one of the heaviest months.',
    act:function(){ APP.month(1970, 0); }},
  {at:'#map', say:'Earlier months stay as a faint red haze, so you can see where the bombing has been without it hiding this month.'},
  {at:'#play', say:'Play runs month by month, October 1965 to December 1973. Months with no records go by twice as fast.'},
  {at:'#speed', say:'Change the speed: 1, 2, 4 or half speed.'},
  {at:'#slider', say:'Drag to any month.'},
  {at:'#count', say:'Records this month, and the total since October 1965.'},
  {at:'#chart', say:'Records per month. Click or drag on it to go to a month.'},
  {at:'#details', say:'Point at a circle to see that area\'s records, month by month, newest first. Click to keep them here while you read. This one, near the Mu Gia Pass on the Ho Chi Minh Trail, has the most records of all.',
    act:function(){ APP.cell('172,1061'); }},
  {at:'.lay', say:'The layer list: switch the bombing records off, or hide this month or earlier months.'},
  {at:'.me-btn', say:'Show where you are on the map.'},
  {at:'.dock-tab', say:'Hide either side panel to give the map more room.',
    act:function(){ APP.reset(); }}
];

function start(){ Tour.start(STEPS, {seen:'indochina-tour-seen', done:function(){ APP.reset(); }}); }
document.getElementById('tourBtn').addEventListener('click', start);
})();
