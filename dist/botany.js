const P='#FF48B0', T='#00838A';
function rng(seed) {
  return () => ((seed = Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296;
}
function botany(kind) {
  return '<span class="botanic" aria-hidden="true"><img alt="" draggable="false" class="ink-teal" src="plates/'+kind+'-teal.svg"><img alt="" draggable="false" class="ink-pink" src="plates/'+kind+'-pink.svg"></span>';
}
