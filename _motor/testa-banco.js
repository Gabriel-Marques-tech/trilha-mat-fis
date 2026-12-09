#!/usr/bin/env node
// Testa um banco de simulado: node _motor/testa-banco.js semNN-xxx/simulado-banco.js [--amostra]
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm');
const arq=process.argv[2],amostra=process.argv.includes('--amostra');
const ctx={window:{},Math,console};ctx.window.fmt=(v,d)=>{d=d==null?2:d;return (Math.abs(v)<.5*Math.pow(10,-d)?0:v).toFixed(d).replace(/\.?0+$/,m=>m.includes('.')&&/^\.0+$/.test(m)?'':m.replace(/0+$/,'')).replace('.',',')};
vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(__dirname,'banco-rt.js'),'utf8'),ctx);
ctx.Banco=ctx.window.Banco;vm.runInContext(fs.readFileSync(arq,'utf8'),ctx);
const qs=ctx.window.__bancos[0]||[];let erros=0;const porLic={};
const E=(i,s,m)=>{erros++;if(erros<40)console.log('ERRO gerador '+i+' semente '+s+': '+m)};
qs.forEach((q,i)=>{
  if(typeof q.lic!=='number'||typeof q.gera!=='function')return E(i,'-','precisa de {lic:número, gera:função}');
  porLic[q.lic]=(porLic[q.lic]||0)+1;const vistos=new Set();
  for(let s=1;s<=300;s++){let p;try{p=q.gera(ctx.window.RBanco(s*7919+i))}catch(e){E(i,s,'exceção '+e.message);break}
    if(!p||(p.tipo!=='numero'&&p.tipo!=='escolha')){E(i,s,'tipo deve ser numero ou escolha');break}
    for(const k of ['dado','fala','porque'])if(typeof p[k]!=='string'||!p[k].trim()){E(i,s,'falta '+k);break}
    const txt=JSON.stringify(p);if(/\\\;/.test(txt))E(i,s,'use \\\\quad, não \\\;');if(/NaN|undefined|Infinity/.test(txt))E(i,s,'texto com NaN/undefined/Infinity');
    if(p.guarda)E(i,s,'banco não usa guarda');
    if(p.tipo==='numero'){if(typeof p.resposta!=='number'||!isFinite(p.resposta))E(i,s,'resposta inválida');if(!p.un)E(i,s,'falta un');if(!p.conta)E(i,s,'falta conta');
      const tol=p.tol==null?.01:p.tol;if(Math.abs(p.resposta)>0&&tol>Math.abs(p.resposta)*.25)E(i,s,'tol grande demais ('+tol+' para '+p.resposta+')');
      const casas=(String(Math.abs(p.resposta)).split('.')[1]||'').length;if(casas>3&&tol<1e-3)E(i,s,'resposta '+p.resposta+' com muitas casas: arredonde os dados ou aumente tol')}
    else{if(!Array.isArray(p.opcoes)||p.opcoes.length<3)E(i,s,'escolha precisa de 3+ opções (veio '+(p.opcoes&&p.opcoes.length)+')');else{if(new Set(p.opcoes).size!==p.opcoes.length)E(i,s,'opções repetidas');if(!(p.certa>=0&&p.certa<p.opcoes.length))E(i,s,'certa fora do intervalo')}}
    vistos.add(p.dado+'|'+p.fala)}
  if(vistos.size<4)console.log('AVISO gerador '+i+': só '+vistos.size+' variação(ões) em 300 sementes');
  if(amostra)for(const s of [11,222]){const p=q.gera(ctx.window.RBanco(s));console.log('\n#'+i+' lic'+q.lic+' ['+p.tipo+'] '+p.dado+'\n  '+p.fala+'\n  => '+(p.tipo==='numero'?p.resposta+' '+p.un+' (tol '+(p.tol==null?.01:p.tol)+')':p.opcoes.map((o,k)=>(k===p.certa?'*':' ')+o).join(' | '))+'\n  conta: '+(p.conta||'-'))}
});
console.log('\n'+arq+': '+qs.length+' geradores, por lição '+JSON.stringify(porLic)+', '+erros+' erro(s)');process.exit(erros?1:0);
