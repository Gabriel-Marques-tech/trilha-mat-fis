// Runtime do banco de questões de simulado. Banco([{lic, gera(R)}]) registra os geradores de uma semana.
// R = gerador pseudoaleatório com semente: int(a,b), de(lista), emb(lista), alt(certa, erradas), fmt(v,d).
(function(){
window.__bancos=window.__bancos||[];
window.Banco=function(qs){window.__bancos.push(qs)};
window.RBanco=function(seed){
  var a=seed>>>0;
  function rnd(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
  var R={rnd:rnd,
    int:function(lo,hi){return lo+Math.floor(rnd()*(hi-lo+1))},
    de:function(l){return l[Math.floor(rnd()*l.length)]},
    emb:function(l){l=l.slice();for(var j=l.length-1;j>0;j--){var r=Math.floor(rnd()*(j+1)),t=l[j];l[j]=l[r];l[r]=t}return l},
    fmt:function(v,d){d=d==null?2:d;var s=(Math.abs(v)<.5*Math.pow(10,-d)?0:v).toFixed(d);if(s.indexOf('.')>=0)s=s.replace(/0+$/,'').replace(/\.$/,'');return s.replace('.',',')},
    alt:function(certa,erradas){var v={},l=[];v[certa]=1;erradas.forEach(function(e){if(!v[e]){v[e]=1;l.push(e)}});
      var ops=R.emb([certa].concat(l.slice(0,3)));return{opcoes:ops,certa:ops.indexOf(certa)}}};
  return R};
})();
