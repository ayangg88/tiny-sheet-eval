import fs from"node:fs";
const E=v=>v&&v.e,F=v=>({e:v}),G=v=>v===+v,H=v=>v===v+"",J=v=>v===!!v,A="#VALUE!",B="#DIV/0!",C="#NUM!",D="#N/A";
const K=v=>{if(G(v))return v;if(v===null)return 0;if(E(v))return v;if(J(v))return v?1:0;let m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v),n=m&&+m[1];return m?m[2]?n/100:n:F(A);};
const M=v=>H(v)?v:v===null?"":E(v)?v:J(v)?v?"TRUE":"FALSE":+v.toPrecision(15)+"";
const N=v=>J(v)||E(v)?v:v===null?false:G(v)?v!==0:{TRUE:true,FALSE:false}[v.toUpperCase()]??F(A);
const P=(x,y)=>{if(x===null)x=G(y)?0:H(y)?"":false;if(y===null)y=G(x)?0:H(x)?"":false;let a=G(x)?[0,x]:H(x)?[1,x.toLowerCase()]:[2,+x],b=G(y)?[0,y]:H(y)?[1,y.toLowerCase()]:[2,+y];return a[0]-b[0]||(a[1]<b[1]?-1:a[1]>b[1]);};
const Q=x=>Number.isFinite(x)?x:F(C),R=Math.floor,W=v=>E(v)?v:Math.trunc(v);
const S=(y,m,d)=>new Date(0).setUTCFullYear(y,m-1,d)/864e5+25569;
const T=z=>new Date(z*864e5).toISOString().split(/[-T]/);
const V=s=>s[0]=="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
function tk(s){
let t=[],i=0;
const Y=[[/^\d+(?:\.\d+)?/,m=>+m[0]],[/^"(([^"]|"")*)"/,m=>m[1].replaceAll('""','"')],[/^\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?(?![A-Za-z0-9_.(])/,m=>m[0].replaceAll("$","")],[/^[A-Za-z_][A-Za-z0-9_.]*/,m=>m[0].toUpperCase()],[/^(<>|<=|>=|[-+*/^&=<>%(),])/,m=>m[0]]];
for(;i<s.length;){
let u=s.slice(i),m;
if(s[i]<=" "){i++;continue;}
let k=Y.findIndex(y=>m=y[0].exec(u));
t.push([k,Y[k][1](m)]);i+=m[0].length;
}
return t;
}
const PR={"=":1,"<>":1,"<":1,">":1,"<=":1,">=":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5};
function ps(src){
let ts=tk(src),i=0;
const isO=v=>ts[i]&&ts[i][0]==4&&ts[i][1]==v;
const ex=p=>{
let x;
if(isO("-")||isO("+")){let o=ts[i++][1];x=[5,o,ex(6)];}
else x=pr();
while(isO("%")){i++;x=[6,x];}
while(ts[i]&&PR[ts[i][1]]>=p){let o=ts[i++][1];x=[7,o,x,ex(PR[o]+1)];}
return x;
};
const pr=()=>{
let t=ts[i++];
if(t[0]<2)return[0,t[1]];
if(t[0]==2){let p=t[1].split(":"),g=x=>[x.charCodeAt()&31,+x.slice(1)],a=g(p[0]),b=p[1]?g(p[1]):0;return b?[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:[1,a[0],a[1]];}
if(t[0]==3){
if(isO("(")){i++;let A=[];if(!isO(")")){A.push(ex(0));while(isO(",")){i++;A.push(ex(0));}}i++;return[3,t[1],A];}
if(t[1]=="TRUE"||t[1]=="FALSE")return[0,t[1]=="TRUE"];return[4,t[1]];
}
if(t[1]=="("){let e=ex(0);i++;return e;}
};
return ex(0);
}
function sv(text){
let cells=[],at=new Map();
for(let ln of text.split("\n")){
if(!ln)continue;
let[ref,cx]=ln.split("\t");
let cl={ref,c:ref.charCodeAt()&31,r:+ref.slice(1),f:cx[0]=="=",v:null};
if(cl.f)cl.a=ps(cx.slice(1));else cl.v=V(cx);
cells.push(cl);at.set(cl.r*32+cl.c,cl);
}
let fs=cells.filter(x=>x.f);
for(let x of fs){
let o=[];
const wk=n=>{
let k=n[0];
if(k==1){let g=at.get(n[2]*32+n[1]);if(g&&g.f)o.push(g);}
else if(k==2){for(let g of fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.push(g);}
else if(k==7){wk(n[2]);wk(n[3]);}
else if(k==5)wk(n[2]);
else if(k==6)wk(n[1]);
else if(k==3)for(let a of n[2])wk(a);
};
wk(x.a);
x.d=o;
}
let cc=new Set();
for(let x of fs){let s=new Set(),q=[x];while(q.length){let y=q.pop();for(let z of y.d)if(z===x){cc.add(x);q=[];break;}else if(!s.has(z)){s.add(z);q.push(z);}}}
const vl=(c,r)=>{let x=at.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(cc.has(x))return F("#CIRC!");return x.v??(x.v=ev(x.a)??0);};
const rc=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
const cs=(q,f)=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[f?1:3];c++)o.push(vl(c,r));return o;};
const same=(a,b)=>a!==null&&b!==null&&typeof a===typeof b;
const lk=(v,ls,t)=>{let f=-1,k=0;for(let x of ls){if(!same(x,v)){k++;continue;}let o=P(x,v);if(t===0){if(!o)return k;}else if(t===1?o<=0:o>=0)f=k;else break;k++;}return f;};
const ck=(a,l,h)=>a.length>=l&&a.length<=h;
const ns=a=>{let o=[];for(let g of a){let q=rc(g);for(let v of q?cs(q):[ev(g)]){if(E(v))return v;let n=q?v:K(v);if(E(n))return n;if(G(n))o.push(n);}}return o;};
const ag=(a,f)=>{let x=ns(a);return E(x)?x:f(x);};
const wn=a=>W(K(ev(a)));
function ev(n){
let k=n[0];
if(k==0)return n[1];
if(k==1)return vl(n[1],n[2]);
if(k==2)return F(A);
if(k==4)return F("#NAME?");
if(k==5){let v=ev(n[2]);if(n[1]=="+")return v;let x=K(v);return E(x)?x:-x;}
if(k==6){let x=K(ev(n[1]));return E(x)?x:x/100;}
if(k==3){let g=Object.hasOwn(FN,n[1])?FN[n[1]]:0;return g?g(n[2]):F("#NAME?");}
let op=n[1],a=ev(n[2]),b=ev(n[3]);
if(op=="&"){let s=M(a);if(E(s))return s;let t=M(b);return E(t)?t:s+t;}
if("<=>".includes(op[0])){if(E(a))return a;if(E(b))return b;let o=P(a,b);return{"=":o==0,"<>":o!=0,"<":o<0,">":o>0,"<=":o<=0,">=":o>=0}[op];}
let x=K(a);if(E(x))return x;
let y=K(b);if(E(y))return y;
if(op=="^"){if(x==0)return y==0?F(C):y<0?F(B):0;let p=Math.pow(x,y);return Number.isNaN(p)?F(C):Q(p);}
return op=="/"?y==0?F(B):Q(x/y):Q(op=="+"?x+y:op=="-"?x-y:x*y);
}
const FN={
SUM:a=>ag(a,x=>Q(x.reduce((p,q)=>p+q,0))),
AVERAGE:a=>ag(a,x=>x.length?Q(x.reduce((p,q)=>p+q,0)/x.length):F(B)),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT(a){let n=0;for(let g of a){let q=rc(g);for(let v of q?cs(q):[ev(g)]){if(G(v))n++;else if(!q&&(J(v)||H(v)&&!E(K(v))))n++;}}return n;},
IF(a){if(!ck(a,2,3))return F(A);let c=N(ev(a[0]));if(E(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP(a){if(!ck(a,3,4))return F(A);let v=ev(a[0]);if(E(v))return v;let q=rc(a[1]);if(!q)return F(A);let col=wn(a[2]);if(E(col))return col;let ap=a.length==4?N(ev(a[3])):true;if(E(ap))return ap;if(col<1||col>q[3]-q[1]+1)return F(col<1?A:"#REF!");let k=lk(v,cs(q,1),ap?1:0);if(k<0)return F(D);return vl(q[1]+col-1,q[2]+k);},
INDEX(a){if(!ck(a,2,3))return F(A);let q=rc(a[0]);if(!q)return F(A);let p=[wn(a[1]),a.length==3?wn(a[2]):1],e=p.find(E);if(e)return e;if(a.length<3&&q[2]==q[4]&&q[3]>q[1]){p[1]=p[0];p[0]=1;}if(p[0]<1||p[1]<1)return F(A);if(p[0]>q[4]-q[2]+1||p[1]>q[3]-q[1]+1)return F("#REF!");return vl(q[1]+p[1]-1,q[2]+p[0]-1);},
MATCH(a){if(!ck(a,2,3))return F(A);let v=ev(a[0]);if(E(v))return v;let q=rc(a[1]);if(!q)return F(A);let t=a.length==3?wn(a[2]):1;if(E(t))return t;t=Math.sign(t);if(q[2]!=q[4]&&q[1]!=q[3])return F(D);let k=lk(v,cs(q),t);return k<0?F(D):k+1;},
CONCAT(a){let s="";for(let g of a){let q=rc(g);for(let v of q?cs(q):[ev(g)]){let t=M(v);if(E(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN(a){if(!ck(a,1,1))return F(A);let t=M(ev(a[0]));return E(t)?t:t.length;},
DATE(a){if(!ck(a,3,3))return F(A);let p=a.map(wn),e=p.find(E);if(e)return e;if(p[0]<1900||p[0]>9999)return F(C);let mo=p[0]*12+p[1]-1,yy=R(mo/12);let s=S(yy,mo-yy*12+1,1)+(p[2]-1);if(s!==s||s<61||s>2958465)return F(C);return s;},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)
};
function sd(a,l){
if(!ck(a,1,2))return F(A);
let t=M(ev(a[0]));if(E(t))return t;
let n=a.length==2?wn(a[1]):1;if(E(n))return n;
if(n<0)return F(A);
return l?t.slice(0,n):n==0?"":t.slice(-n);
}
function pt(a,k){
if(!ck(a,1,1))return F(A);
let n=K(ev(a[0]));if(E(n))return n;
n=R(n);
if(n<61||n>2958465)return F(C);
return+T(n-25569)[k];
}
let o="";
for(let x of cells)if(x.f)o+=x.ref+"\t"+fm(vl(x.c,x.r))+"\n";
return o;
}
const fm=v=>E(v)?v.e:J(v)?v?"TRUE":"FALSE":H(v)?JSON.stringify(v):v+"";
for(let id of fs.readdirSync("/input").filter(x=>x[0]=="i")){
let o=sv(fs.readFileSync("/input/"+id+"/workbook.txt","utf8")),p="/output/"+id;
fs.mkdirSync(p,{recursive:true});
fs.writeFileSync(p+"/values.txt",o);
}
