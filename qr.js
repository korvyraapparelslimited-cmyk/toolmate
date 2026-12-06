/* Small QR Code generator: byte mode, error correction M, versions 1-10 (up to 213 bytes). No dependencies. */
(function(g){
var EXP=[],LOG=[],x=1,i;
for(i=0;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x&256)x^=0x11d}
for(i=255;i<512;i++)EXP[i]=EXP[i-255];
function mul(a,b){return a&&b?EXP[LOG[a]+LOG[b]]:0}
function gen(n){var p=[1],i,j;for(i=0;i<n;i++){var q=[];for(j=0;j<=p.length;j++)q[j]=0;for(j=0;j<p.length;j++){q[j]^=p[j];q[j+1]^=mul(p[j],EXP[i])}p=q}return p}
function rs(d,n){var G=gen(n),r=[],i;for(i=0;i<n;i++)r[i]=0;
d.forEach(function(b){var f=b^r.shift();r.push(0);for(var k=0;k<n;k++)r[k]^=mul(G[k+1],f)});return r}
// [ecc per block, group1 blocks, group1 data, group2 blocks, group2 data]
var BL=[0,[10,1,16,0,0],[16,1,28,0,0],[26,1,44,0,0],[18,2,32,0,0],[24,2,43,0,0],[16,4,27,0,0],[18,4,31,0,0],[22,2,38,2,39],[22,3,36,2,37],[26,4,43,1,44]];
var AL=[0,[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50]];
function bit(v,i){return (v>>>i)&1}
function make(text){
var data=Array.prototype.slice.call(new TextEncoder().encode(text)),v,B,dcw;
for(v=1;v<=10;v++){B=BL[v];dcw=B[1]*B[2]+B[3]*B[4];if(4+(v<10?8:16)+8*data.length<=dcw*8)break}
if(v>10)throw new Error("too long");
var bits=[];function put(val,n){for(var i=n-1;i>=0;i--)bits.push((val>>i)&1)}
put(4,4);put(data.length,v<10?8:16);data.forEach(function(b){put(b,8)});
put(0,Math.min(4,dcw*8-bits.length));while(bits.length%8)bits.push(0);
for(var pad=0xEC;bits.length<dcw*8;pad^=0xFD)put(pad,8);
var cw=[],k;for(k=0;k<bits.length;k+=8){var by=0;for(var j=0;j<8;j++)by=(by<<1)|bits[k+j];cw.push(by)}
var blocks=[],pos=0,nb=B[1]+B[3];
for(k=0;k<nb;k++){var len=k<B[1]?B[2]:B[4],d=cw.slice(pos,pos+len);pos+=len;blocks.push({d:d,e:rs(d,B[0])})}
var out=[],mx=Math.max(B[2],B[4]);
for(k=0;k<mx;k++)blocks.forEach(function(b){if(k<b.d.length)out.push(b.d[k])});
for(k=0;k<B[0];k++)blocks.forEach(function(b){out.push(b.e[k])});
var n=17+4*v,M=[],F=[],y,xx;
for(y=0;y<n;y++){M[y]=[];F[y]=[];for(xx=0;xx<n;xx++){M[y][xx]=false;F[y][xx]=false}}
function fn(x,y,d){M[y][x]=!!d;F[y][x]=true}
for(k=0;k<n;k++){fn(6,k,k%2===0);fn(k,6,k%2===0)}
[[3,3],[n-4,3],[3,n-4]].forEach(function(c){for(var dy=-4;dy<=4;dy++)for(var dx=-4;dx<=4;dx++){var X=c[0]+dx,Y=c[1]+dy;if(X>=0&&X<n&&Y>=0&&Y<n){var D=Math.max(Math.abs(dx),Math.abs(dy));fn(X,Y,D!==2&&D!==4)}}});
var ap=AL[v],na=ap.length;
for(var a=0;a<na;a++)for(var b2=0;b2<na;b2++){if((a===0&&b2===0)||(a===0&&b2===na-1)||(a===na-1&&b2===0))continue;
for(var dy=-2;dy<=2;dy++)for(var dx=-2;dx<=2;dx++)fn(ap[a]+dx,ap[b2]+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1)}
function fmt(mask){var d=mask,r=d,i;for(i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);var bt=((d<<10)|r)^0x5412;
for(i=0;i<=5;i++)fn(8,i,bit(bt,i));fn(8,7,bit(bt,6));fn(8,8,bit(bt,7));fn(7,8,bit(bt,8));
for(i=9;i<15;i++)fn(14-i,8,bit(bt,i));
for(i=0;i<8;i++)fn(n-1-i,8,bit(bt,i));for(i=8;i<15;i++)fn(8,n-15+i,bit(bt,i));fn(8,n-8,true)}
fmt(0);
if(v>=7){var r2=v,i2;for(i2=0;i2<12;i2++)r2=(r2<<1)^((r2>>>11)*0x1F25);var vb=(v<<12)|r2;
for(i2=0;i2<18;i2++){var A=n-11+i2%3,Bb=Math.floor(i2/3);fn(A,Bb,bit(vb,i2));fn(Bb,A,bit(vb,i2))}}
var i3=0,right,vert,j2;
for(right=n-1;right>=1;right-=2){if(right===6)right=5;
for(vert=0;vert<n;vert++)for(j2=0;j2<2;j2++){var X=right-j2,up=((right+1)&2)===0,Y=up?n-1-vert:vert;
if(!F[Y][X]&&i3<out.length*8){M[Y][X]=!!bit(out[i3>>>3],7-(i3&7));i3++}}}
var base=M.map(function(r){return r.slice()});
function applyMask(m){var R=base.map(function(r){return r.slice()});
for(var y=0;y<n;y++)for(var x=0;x<n;x++){if(F[y][x])continue;var inv;
switch(m){case 0:inv=(x+y)%2===0;break;case 1:inv=y%2===0;break;case 2:inv=x%3===0;break;case 3:inv=(x+y)%3===0;break;
case 4:inv=(Math.floor(x/3)+Math.floor(y/2))%2===0;break;case 5:inv=x*y%2+x*y%3===0;break;
case 6:inv=(x*y%2+x*y%3)%2===0;break;default:inv=((x+y)%2+x*y%3)%2===0}
if(inv)R[y][x]=!R[y][x]}return R}
var P1=[1,0,1,1,1,0,1,0,0,0,0],P2=P1.slice().reverse();
function pen(m){var s=0,i,j,t,dark=0;
for(t=0;t<2;t++)for(i=0;i<n;i++){var run=1;for(j=1;j<n;j++){var p=t?m[j][i]:m[i][j],q=t?m[j-1][i]:m[i][j-1];if(p===q){run++;if(run===5)s+=3;else if(run>5)s++}else run=1}}
for(i=0;i<n-1;i++)for(j=0;j<n-1;j++){var c=m[i][j];if(c===m[i][j+1]&&c===m[i+1][j]&&c===m[i+1][j+1])s+=3}
for(t=0;t<2;t++)for(i=0;i<n;i++)for(j=0;j<=n-11;j++){var a1=true,a2=true;
for(var q=0;q<11;q++){var vv=(t?m[j+q][i]:m[i][j+q])?1:0;if(vv!==P1[q])a1=false;if(vv!==P2[q])a2=false}if(a1||a2)s+=40}
for(i=0;i<n;i++)for(j=0;j<n;j++)if(m[i][j])dark++;
var kk=Math.ceil(Math.abs(dark*20-n*n*10)/(n*n))-1;if(kk>0)s+=kk*10;return s}
var best=null,bs=1e9,bm=0;
for(var m=0;m<8;m++){var R=applyMask(m);var s=pen(R);if(s<bs){bs=s;best=R;bm=m}}
M=best;fmt(bm);
return{size:n,version:v,mask:bm,modules:M}}
g.QR={make:make}})(window);
