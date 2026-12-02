import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs'
const T=/[A-Z]\d+(?::[A-Z]\d+)?(?![\w.(])|\d+(\.\d+)?|\w+|"([^"]|"")*"|<>|<=|>=|./g,
R=/^\s*([+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/,
L='=,<>,<,>,<=,>=|&|+,-|*,/|^'.split('|').map(s=>s.split(',')),P=L[0],
A=Array.isArray,z=e=>{throw e},cc=s=>[s.charCodeAt(0)-64,+s.slice(1)],
X=p=>{
if(p>4)return K()
let a=X(p+1)
while(L[p].includes(k[i]))a=`$.O("${k[i++]}",${a},${X(p+1)})`
return a},
K=()=>{let a=U();while(k[i]=='%')i++,a=`$.N(${a})/100`;return a},
U=()=>k[i]=='-'?(i++,`$.M(${U()})`):G(),
G=()=>{
const t=k[i++]
if(t=='(')return[X(0),i++][0]
if(t[0]=='"')return t
if(/^\d/.test(t))return t
if(k[i]=='('){
const a=[]
for(i++;k[i]!=')';)a.push(`()=>${X(0)}`),k[i]==','&&i++
i++
return`$.Z("${t}",[${a}])`}
if(/^[A-Z]\d+(:|$)/.test(t)){
const[u,w]=t.split(':'),[c,r]=cc(u),[d,s]=w?cc(w):[c,r]
return`[${[c<d?c:d,r<s?r:s,c>d?c:d,r>s?r:s]}${w?',1':''}]`}
return t=='TRUE'?'true':t=='FALSE'?'false':'$.Z(0,0)'},
Y=v=>v===null?3:v?.e?4:{number:0,string:1}[typeof v]??2,
D=v=>A(v)?v[4]?z(2):D(C(v[0],v[1])):v?.e?z(v.e):v,
N=v=>Y(v=D(v))==1?(v=R.exec(v))?v[5]?v[1]/100:+v[1]:z(2):+v,
BT=v=>v?'TRUE':'FALSE',
S=v=>{v=D(v);const y=Y(v);return y==1?v:y==3?'':y==2?BT(v):v?''+ +v.toPrecision(15):'0'},
B=v=>{v=D(v);const y=Y(v);return y==2?v:y==3?!1:!y?v!=0:(v=v.toUpperCase())=='TRUE'||v!='FALSE'&&z(2)},
Q=(a,b)=>{
if(a===null)a=[0,'',!1,!1][Y(b)]
if(b===null)b=[0,'',!1,!1][Y(a)]
const d=Y(a)-Y(b)
if(d)return d
if(Y(a)==1)a=a.toLowerCase(),b=b.toLowerCase()
return a<b?-1:a>b?1:0},
M=v=>(v=N(v))?-v:0,
I=x=>isFinite(x)?x:z(6),
O=(o,a,b)=>{
if(o=='&')return S(a)+S(b)
const j=P.indexOf(o)
if(j<0){
const x=N(a),y=N(b)
if(o=='/')return y?I(x/y):z(1)
if(o!='^')return I(o=='+'?x+y:o=='-'?x-y:x*y)
if(!x&&!y)z(6)
if(!x&&y<0)z(1)
const p=x**y
return p==p?I(p):z(6)}
const c=Q(D(a),D(b))
return[!c,!!c,c<0,c>0,c<=0,c>=0][j]},
C=(c,r)=>{
const x=m[c+r*32]
if(x&&x.g&&x.v===undefined){
if(x.p)z(7)
x.p=1
try{x.v=D(x.g())??0}catch(y){x.v={e:y}}}
return x?x.v:null},
H=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(C(c,r));return o},
J=(a,n)=>~~N(a[n]()),
NS=a=>{
const o=[]
for(const t of a){const v=t();if(A(v))for(const x of H(v))D(x),Y(x)||o.push(x);else o.push(N(v))}
return o},
SM=x=>x.reduce((s,y)=>s+y,0),
MM=(a,f)=>{const x=NS(a);return x.length?f(...x):0},
LK=(v,l,t)=>{
let f=-1,p=Y(v)
for(const[n,x]of l.entries()){
if(Y(x)!=p)continue
const o=Q(x,v)
if(t==0){if(!o)return n}
else if(t==1?o<=0:o>=0)f=n
else break}
return f},
SD=(a,g)=>{const t=S(a[0]()),n=a[1]?J(a,1):1;return n<0?z(2):g?t.slice(0,n):n?t.slice(-n):''},
DT=(a,n)=>{
const x=N(a[0]())
return x<61||x>=2958466?z(6):+new Date((x-25569)*864e5).toISOString().substr(n,n?2:4)},
FN={
SUM:a=>I(SM(NS(a))),
AVERAGE:a=>{const x=NS(a);return x.length?I(SM(x)/x.length):z(1)},
MIN:a=>MM(a,Math.min),
MAX:a=>MM(a,Math.max),
COUNT:a=>{
let n=0
for(const t of a)try{
const v=t()
if(A(v))for(const x of H(v))Y(x)||n++
else{const y=Y(v);y<3&&(y!=1||R.test(v))&&n++}}catch{}
return n},
IF:a=>B(a[0]())?a[1]():a[2]?a[2]():!1,
VLOOKUP:a=>{
const v=D(a[0]())
if(v===null)z(5)
const q=a[1]()
if(!A(q))z(2)
const c=J(a,2),p=a[3]?B(a[3]()):!0
if(c<1)z(2)
if(c>q[2]-q[0]+1)z(3)
const n=LK(v,H([q[0],q[1],q[0],q[3]]),p?1:0)
return n<0?z(5):C(q[0]+c-1,q[1]+n)},
INDEX:a=>{
const q=a[0]()
if(!A(q))z(2)
let r=J(a,1),c=1
if(a[2])c=J(a,2)
else if(q[1]==q[3]&&q[2]>q[0])c=r,r=1
if(r<1||c<1)z(2)
if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)z(3)
return C(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{
const v=D(a[0]())
if(v===null)z(5)
const q=a[1]()
if(!A(q))z(2)
const t=a[2]?Math.sign(J(a,2)):1
if(q[1]!=q[3]&&q[0]!=q[2])z(5)
const n=LK(v,H(q),t)
return n<0?z(5):n+1},
CONCAT:a=>{
let s=''
for(const t of a){const v=t();for(const x of A(v)?H(v):[v])s+=S(x)}
return s},
LEFT:a=>SD(a,1),
RIGHT:a=>SD(a,0),
LEN:a=>S(a[0]()).length,
DATE:a=>{
const y=J(a,0),o=J(a,1),d=J(a,2)
if(y<1900||y>9999)z(6)
const s=Date.UTC(y,o-1,d)/864e5+25569
return s<61||s>2958465?z(6):s},
YEAR:a=>DT(a,0),MONTH:a=>DT(a,5),DAY:a=>DT(a,8)},
Z=(n,a)=>FN[n]?FN[n](a):z(4),
E=' ,#DIV/0!,#VALUE!,#REF!,#NAME?,#N/A,#NUM!,#CIRC!'.split(','),
FM=v=>{const y=Y(v);return y==4?E[v.e]:y==2?BT(v):y==1?'"'+v+'"':''+(v||0)}
let k,i,m
globalThis.$={O,N,M,D,C,Z}
const{MAKEFUN_INPUT_DIR:ID='/input',MAKEFUN_OUTPUT_DIR:OD='/output'}=process.env
for(const id of readdirSync(ID)){
m={}
const F=[]
for(const l of readFileSync(ID+'/'+id+'/workbook.txt','utf8').split('\n')){
if(!l)continue
const j=l.indexOf('\t'),f=l.slice(0,j),s=l.slice(j+1),[c,r]=cc(f),x={c,r,f}
if(s[0]=='='){k=s.slice(1).replaceAll('$','').match(T);i=0;x.g=Function('return '+X(0));F.push(x)}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s
m[c+r*32]=x
}
mkdirSync(OD+'/'+id,{recursive:!0})
writeFileSync(OD+'/'+id+'/values.txt',F.map(x=>x.f+'\t'+FM(C(x.c,x.r))+'\n').join(''))
}
