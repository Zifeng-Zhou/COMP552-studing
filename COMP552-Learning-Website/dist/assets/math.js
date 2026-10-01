/* Pure educational kernels. No network, no external packages. */
(function(root){
'use strict';
const softmax=theta=>{const max=Math.max(...theta),e=theta.map(x=>Math.exp(x-max)),sum=e.reduce((a,b)=>a+b,0);return e.map(x=>x/sum)};
const gradientStep=(theta,action,reward,baseline,alpha)=>{const p=softmax(theta),delta=p.map((x,i)=>alpha*(reward-baseline)*((i===action?1:0)-x));return {p,delta,theta:theta.map((x,i)=>x+delta[i]),next:softmax(theta.map((x,i)=>x+delta[i]))}};
const epsilonPolicy=(q,epsilon)=>{const max=Math.max(...q),ties=q.filter(v=>Math.abs(v-max)<1e-12).length;return q.map(v=>epsilon/q.length+(Math.abs(v-max)<1e-12?(1-epsilon)/ties:0))};
const returnValue=(rewards,gamma)=>rewards.reduce((s,r,i)=>s+Math.pow(gamma,i)*r,0);
function random(seed=552){return()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}}
function choose(values,rng){const best=Math.max(...values),ties=values.flatMap((v,i)=>Math.abs(v-best)<1e-12?[i]:[]);return ties[Math.floor(rng()*ties.length)]}
function bandit(seed=552){return {q:[0,0,0],n:[0,0,0],means:[.75,.5,.25],t:0,total:0,regret:0,history:[],rng:random(seed),last:null}}
function banditStep(state,method,epsilon,c){let a;if(method==='ucb'){a=state.n.indexOf(0);if(a<0)a=choose(state.q.map((q,i)=>q+c*Math.sqrt(Math.log(state.t+1)/state.n[i])),state.rng)}else if(state.rng()<epsilon){a=Math.floor(state.rng()*3)}else{a=choose(state.q,state.rng)}const r=state.rng()<state.means[a]?1:0;state.t++;state.n[a]++;state.q[a]+=(r-state.q[a])/state.n[a];state.total+=r;state.regret+=.75-state.means[a];state.history.push(state.total/state.t);state.last={action:a,reward:r};return state}
function lineQ(v,s,a,gamma){if(s===0||s===4)return 0;const next=s+(a===0?-1:1);return .9*((next===0||next===4?1:-1)+gamma*v[next])+.1*(-1+gamma*v[s])}
function lineSweep(v,gamma,policy=null){return v.map((_,s)=>s===0||s===4?0:policy?policy[s]*lineQ(v,s,0,gamma)+(1-policy[s])*lineQ(v,s,1,gamma):Math.max(lineQ(v,s,0,gamma),lineQ(v,s,1,gamma)))}
function lineImprove(v,gamma,old=[.5,.5,.5,.5,.5]){return old.map((x,s)=>{if(s===0||s===4)return x;const l=lineQ(v,s,0,gamma),r=lineQ(v,s,1,gamma);return Math.abs(l-r)<1e-10?x:l>r?1:0})}
const api={softmax,gradientStep,epsilonPolicy,returnValue,random,bandit,banditStep,lineQ,lineSweep,lineImprove};
root.RLMath=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
