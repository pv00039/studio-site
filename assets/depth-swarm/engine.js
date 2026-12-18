var Rt=u=>{let t=u>>>0;return()=>{t=t+1831565813>>>0;let s=t;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296}};var Q=(u,t,s,e,r)=>{let n=new Float32Array(u.length),h=new Float32Array(u.length);for(let a=0;a<s;a++)for(let o=0;o<t;o++){let i=u[a*t+o];for(let c=Math.max(0,o-e);c<=Math.min(t-1,o+e);c++){let l=u[a*t+c];(r?l>i:l<i)&&(i=l)}n[a*t+o]=i}for(let a=0;a<s;a++)for(let o=0;o<t;o++){let i=n[a*t+o];for(let c=Math.max(0,a-e);c<=Math.min(s-1,a+e);c++){let l=n[c*t+o];(r?l>i:l<i)&&(i=l)}h[a*t+o]=i}return h},ct=(u,t,s,e)=>{let r=new Float32Array(u.length),n=new Float32Array(u.length);for(let o=0;o<s;o++){let i=o*t;for(let c=0;c<t;c++){let l=u[i+c],f=l,d=Math.min(t-1,c+e);for(let m=Math.max(0,c-e);m<=d;m++){let p=u[i+m];p<l?l=p:p>f&&(f=p)}r[i+c]=l,n[i+c]=f}}let h=new Float32Array(u.length),a=new Float32Array(u.length);for(let o=0;o<s;o++){let i=Math.max(0,o-e),c=Math.min(s-1,o+e);for(let l=0;l<t;l++){let f=r[o*t+l],d=n[o*t+l];for(let m=i;m<=c;m++){let p=r[m*t+l],b=n[m*t+l];p<f&&(f=p),b>d&&(d=b)}h[o*t+l]=f,a[o*t+l]=d}}return[h,a]},Z=(u,t,s,e,r)=>{if(s<=1&&e<=1)return;let n=Math.max(1,Math.ceil(s/2)),h=Math.max(1,Math.ceil(e/2)),a=new Float32Array(n*h*r),o=new Float32Array(n*h);for(let i=0;i<e;i++)for(let c=0;c<s;c++){let l=i*s+c,f=(i>>1)*n+(c>>1),d=t[l];if(!(d<=0)){o[f]+=d;for(let m=0;m<r;m++)a[f*r+m]+=u[l*r+m]*d}}for(let i=0;i<n*h;i++){if(o[i]>0)for(let c=0;c<r;c++)a[i*r+c]/=o[i];o[i]=Math.min(1,o[i])}Z(a,o,n,h,r);for(let i=0;i<e;i++){let c=Math.min(h-1,Math.max(0,(i+.5)/2-.5)),l=Math.floor(c),f=Math.min(h-1,l+1),d=c-l;for(let m=0;m<s;m++){let p=i*s+m,b=t[p];if(b>=1)continue;let g=Math.min(n-1,Math.max(0,(m+.5)/2-.5)),M=Math.floor(g),E=Math.min(n-1,M+1),A=g-M;for(let T=0;T<r;T++){let D=a[(l*n+M)*r+T]*(1-A)+a[(l*n+E)*r+T]*A,C=a[(f*n+M)*r+T]*(1-A)+a[(f*n+E)*r+T]*A;u[p*r+T]=u[p*r+T]*b+(D*(1-d)+C*d)*(1-b)}}}},ut=(u,t,s,e,r)=>u[Math.min(s-1,Math.max(0,Math.floor(r*s)))*t+Math.min(t-1,Math.max(0,Math.floor(e*t)))],tt=(u,t,s,e,r)=>{let n=Math.min(t-1,Math.max(0,e*(t-1))),h=Math.min(s-1,Math.max(0,r*(s-1))),a=Math.floor(n),o=Math.floor(h),i=Math.min(t-1,a+1),c=Math.min(s-1,o+1),l=n-a,f=h-o,d=u[o*t+a]*(1-l)+u[o*t+i]*l,m=u[c*t+a]*(1-l)+u[c*t+i]*l;return d*(1-f)+m*f},Ct=(u,t)=>{let{width:s,height:e,data:r}=t,n=Math.max(1,Math.round(Math.max(s,e)/160)),[h,a]=ct(r,s,e,n),o=64/Math.max(u.width,u.height),i=Math.max(2,Math.round(u.width*o)),c=Math.max(2,Math.round(u.height*o)),l=i*c,f=new Float32Array(l),d=new Float32Array(l*3),m=u.data,p=u.width,b=u.height;for(let v=0;v<c;v++)for(let P=0;P<i;P++){let F=v*i+P;f[F]=tt(r,s,e,(P+.5)/i,(v+.5)/c);let L=Math.floor(P/i*p),_=Math.floor(v/c*b),x=Math.max(L+1,Math.floor((P+1)/i*p)),G=Math.max(_+1,Math.floor((v+1)/c*b)),k=0,I=0,B=0,N=0;for(let X=_;X<G;X+=2)for(let S=L;S<x;S+=2){let O=(X*p+S)*4;k+=m[O],I+=m[O+1],B+=m[O+2],N++}d[F*3]=k/N,d[F*3+1]=I/N,d[F*3+2]=B/N}let g=Math.max(2,Math.round(64*.3)),M=Q(f,i,c,g,!1),[E,A]=ct(f,i,c,1),T=new Float32Array(l);for(let v=0;v<l;v++)T[v]=A[v]-E[v]>.06?1:0;let D=Q(T,i,c,g,!0),C=Q(T,i,c,2,!0),U=new Float32Array(l),z=new Float32Array(l);for(let v=0;v<l;v++)U[v]=D[v]>.5?Math.min(1,Math.max(0,(f[v]-M[v]-.06)/.2)):0,z[v]=U[v]>0||C[v]>.5?0:1;let y=new Float32Array(f),R=new Float32Array(d);return Z(y,new Float32Array(z),i,c,1),Z(R,z,i,c,3),{lo:h,hi:a,gw:i,gh:c,band:U,fillDepth:y,fillColour:R}},et=(u,t,s,e,r)=>{let n=u.width/u.height,h=n>=1?1:n,a=n>=1?1/n:1,o=Rt(e),i=Ct(u,t),c=0;for(let y=0;y<i.band.length;y++)c+=i.band[y];let l=r!==void 0?Math.max(0,Math.min(s-1,Math.round(r))):Math.min(Math.round(s*.22),Math.round(s*c/i.band.length)),f=s-l,d=Math.max(1,Math.round(Math.sqrt(f*n))),m=Math.max(1,Math.ceil(f/d)),p=d*m,b=new Uint32Array(p);for(let y=0;y<p;y++)b[y]=y;let g=Math.min(f,p);for(let y=0;y<g;y++){let R=y+Math.floor(o()*(p-y)),v=b[y];b[y]=b[R],b[R]=v}let M=new Float32Array(s*3),E=new Uint8Array(s*4),A=u.data,T=u.width,D=u.height,{width:C,height:U,data:z}=t;for(let y=0;y<f;y++){let R=b[y%g],v=R%d,P=Math.floor(R/d),F=(v+.5+(o()-.5)*.45)/d,L=(P+.5+(o()-.5)*.45)/m,_=Math.min(T-1,Math.floor(v/d*T)),x=Math.min(D-1,Math.floor(P/m*D)),G=Math.max(_+1,Math.min(T,Math.ceil((v+1)/d*T))),k=Math.max(x+1,Math.min(D,Math.ceil((P+1)/m*D))),I=0,B=0,N=0,X=0;for(let W=x;W<k;W++)for(let $=_;$<G;$++){let Y=(W*T+$)*4;I+=A[Y],B+=A[Y+1],N+=A[Y+2],X+=A[Y+3]}let S=(G-_)*(k-x),O=tt(z,C,U,F,L),V=ut(i.lo,C,U,F,L),J=ut(i.hi,C,U,F,L),K=!1;if(J-V>.08&&(K=O-V<J-O,O=K?V:J),M[y*3]=(F*2-1)*h,M[y*3+1]=(1-L*2)*a,M[y*3+2]=O-.5,K){let W=Math.min(i.gh-1,Math.floor(L*i.gh))*i.gw+Math.min(i.gw-1,Math.floor(F*i.gw));I=i.fillColour[W*3]*S,B=i.fillColour[W*3+1]*S,N=i.fillColour[W*3+2]*S}E[y*4]=Math.round(I/S),E[y*4+1]=Math.round(B/S),E[y*4+2]=Math.round(N/S),E[y*4+3]=128+Math.round(X/S*.4980392156862745)}if(l>0){let y=c>0?l/c:0,R=0,v=f;for(let x=0;x<i.band.length&&v<s;x++){if(i.band[x]<=0)continue;R+=y*i.band[x];let G=x%i.gw,k=Math.floor(x/i.gw);for(;R>=1&&v<s;R--,v++){let I=(G+o())/i.gw,B=(k+o())/i.gh;M[v*3]=(I*2-1)*h,M[v*3+1]=(1-B*2)*a,M[v*3+2]=Math.min(i.fillDepth[x],tt(z,C,U,I,B))-.5,E[v*4]=Math.round(i.fillColour[x*3]),E[v*4+1]=Math.round(i.fillColour[x*3+1]),E[v*4+2]=Math.round(i.fillColour[x*3+2]),E[v*4+3]=127}}for(;v<s;v++){let x=Math.floor(o()*f);M.copyWithin(v*3,x*3,x*3+3),E.copyWithin(v*4,x*4,x*4+4)}let P=new Float32Array(s*3),F=new Uint8Array(s*4),L=0,_=f;for(let x=0;x<s;x++){let k=_<s&&Math.floor((_-f+.5)*s/l)<=x?_++:L++;P[x*3]=M[k*3],P[x*3+1]=M[k*3+1],P[x*3+2]=M[k*3+2],F[x*4]=E[k*4],F[x*4+1]=E[k*4+1],F[x*4+2]=E[k*4+2],F[x*4+3]=E[k*4+3]}return{count:s,halfW:h,halfH:a,cell:2*h/d,positions:P,colors:F,back:l}}return{count:s,halfW:h,halfH:a,cell:2*h/d,positions:M,colors:E,back:0}};var st={repo:"onnx-community/depth-anything-v2-small",revision:"4472b7362082ad9968fee890ca0f1e5aca36b93d",file:"onnx/model_quantized.onnx",bytes:27258801},Kt=`https://huggingface.co/${st.repo}/resolve/${st.revision}/${st.file}`,St=392,it=14;var mt=(u,t)=>{let s=St/Math.max(u,t),e=r=>Math.max(it,Math.round(r*s/it)*it);return{width:e(u),height:e(t)}};var dt=(u,t)=>{let s=Math.max(1,Math.floor(u.length/2e4)),e=[];for(let a=0;a<u.length;a+=s)(!t||t[a])&&e.push(u[a]);if(e.length<2){u.fill(.5);return}e.sort((a,o)=>a-o);let r=e[Math.floor(e.length*.01)],n=e[Math.floor(e.length*.99)],h=n-r>1e-6?n-r:1;for(let a=0;a<u.length;a++){let o=(u[a]-r)/h;u[a]=o<0?0:o>1?1:o}};var ft=(u,t,s,e)=>{let r=new Float32Array(u.length),n=new Float32Array(u.length);for(let h=0;h<s;h++)for(let a=0;a<t;a++){let o=0,i=0;for(let c=-e;c<=e;c++){let l=a+c;l<0||l>=t||(o+=u[h*t+l],i++)}r[h*t+a]=o/i}for(let h=0;h<s;h++)for(let a=0;a<t;a++){let o=0,i=0;for(let c=-e;c<=e;c++){let l=h+c;l<0||l>=s||(o+=r[l*t+a],i++)}n[h*t+a]=o/i}return n},pt=u=>{let{width:t,height:s,data:e}=u,r=new Float32Array(t*s),n=new Uint8Array(t*s);for(let i=0;i<t*s;i++){let c=e[i*4+3]/255;r[i]=(.2126*e[i*4]+.7152*e[i*4+1]+.0722*e[i*4+2])/255*c,n[i]=c>.5?1:0}let h=Math.max(1,Math.round(Math.max(t,s)/90)),a=ft(ft(r,t,s,h),t,s,h);dt(a,n);let o=new Float32Array(t*s);for(let i=0;i<s;i++)for(let c=0;c<t;c++){let l=i*t+c,f=c/(t-1)*2-1,d=i/(s-1)*2-1,m=Math.max(0,1-(f*f+d*d)*.5);o[l]=n[l]?.65*a[l]+.35*m:0}return dt(o,n),{width:t,height:s,data:o}};var j=class{worker=null;broken=!1;nextId=1;pending=new Map;onProgress=null;estimate(t){let s=this.ensureWorker();if(!s)return Promise.reject(new Error("The depth worker isn't available."));let e=this.nextId++;return new Promise((r,n)=>{this.pending.set(e,{resolve:r,reject:n});let h={id:e,image:t};s.postMessage(h)})}destroy(){this.worker?.terminate(),this.worker=null,this.failAll("destroyed")}ensureWorker(){if(this.worker)return this.worker;if(this.broken||typeof Worker>"u")return null;try{let t=new Worker(new URL("./depth.worker.js",import.meta.url),{type:"module"});return t.onmessage=s=>this.onMessage(s.data),t.onerror=()=>{this.broken=!0,t.terminate(),this.worker===t&&(this.worker=null),this.failAll("The depth worker failed to start.")},this.worker=t,t}catch{return this.broken=!0,null}}onMessage(t){if(t.type==="progress"){this.onProgress?.(t.loaded,t.total);return}let s=this.pending.get(t.id);s&&(this.pending.delete(t.id),t.type==="result"?s.resolve(t.depth):s.reject(new Error(t.message)))}failAll(t){for(let s of this.pending.values())s.reject(new Error(t));this.pending.clear()}};var bt=`
float rnd(uint x) {
  x ^= x >> 16u;
  x *= 0x7feb352du;
  x ^= x >> 15u;
  x *= 0x846ca68bu;
  x ^= x >> 16u;
  return float(x) / 4294967295.0;
}

// 1 for the points that stay on the picture when focused, 0 for the share
// (highest r.x) that Gather lets go: 1 \u2212 gather, a quarter of it at full focus.
float heldBy(float rx, float gather, float focus) {
  float lw = max((1.0 - gather) * (1.0 - 0.75 * focus), 0.002);
  return 1.0 - smoothstep(1.0 - lw, 1.0 - lw * 0.5, rx);
}

vec3 restOffset(vec3 p, float t, vec3 r, float drift, float gather, float focus) {
  float ph = 1.0 - focus;
  vec3 d = vec3(
    sin(p.y * 3.1 + t * 0.71 + r.x * 6.2832 * ph),
    sin(p.x * 2.7 - t * 0.63 + r.y * 4.17 * ph),
    sin((p.x + p.y) * 2.3 + t * 0.52 + r.z * 5.03 * ph)
  ) * (0.045 * drift * (1.0 - 0.6 * focus));
  float loose = 1.0 - gather;
  float hold = focus * heldBy(r.x, gather, focus);
  vec3 scatter = (r - 0.5) * (0.9 * r.x * r.x * loose * (1.0 - hold));
  float tail = pow(r.y, 6.0) * loose * (1.0 - hold) * 2.2 * fract(r.z + t * 0.035);
  return d + scatter + vec3(tail, tail * 0.12 * (r.x - 0.5), 0.0);
}
`,rt=u=>{let t=u>>>0;return t^=t>>>16,t=Math.imul(t,2146121005)>>>0,t^=t>>>15,t=Math.imul(t,2221713035)>>>0,t^=t>>>16,(t>>>0)/4294967295},Lt=u=>u-Math.floor(u),_t=(u,t,s)=>{let e=Math.min(1,Math.max(0,(s-u)/(t-u)));return e*e*(3-2*e)},It=(u,t,s)=>{let e=Math.max((1-t)*(1-.75*s),.002);return 1-_t(1-e,1-e*.5,u)},ot=(u,t,s,e,r,n,h,a)=>{let o=rt(s*3),i=rt(s*3+1),c=rt(s*3+2),l=.045*r*(1-.6*h),f=1-h,d=1-n,m=h*It(o,n,h),p=.9*o*o*d*(1-m),b=Math.pow(i,6)*d*(1-m)*2.2*Lt(c+e*.035);a[0]=Math.sin(t*3.1+e*.71+o*6.2832*f)*l+(o-.5)*p+b,a[1]=Math.sin(u*2.7-e*.63+i*4.17*f)*l+(i-.5)*p+b*.12*(o-.5),a[2]=Math.sin((u+t)*2.3+e*.52+c*5.03*f)*l+(c-.5)*p};var gt=`#version 300 es
precision highp float;
precision highp int;

layout(location = 0) in vec3 aPosA;
layout(location = 1) in vec4 aColA;
layout(location = 2) in vec3 aPosB;
layout(location = 3) in vec4 aColB;

uniform mat4 uViewProj;
uniform float uTime;
uniform float uT;
uniform float uDur;
uniform int uTravel;
uniform float uScatterA;
uniform float uDepth;
uniform float uDrift;
uniform float uGather;
uniform float uPointSize;
uniform vec4 uPointer;
uniform vec2 uPointerLag;
uniform float uSplash;
uniform int uColorMode;
uniform vec3 uLight;
uniform float uLightAmt;
uniform float uScan;
uniform float uMarks;
uniform float uFocus;
uniform float uCellPx;
uniform highp float uDepthPass;

out vec4 vColor;
out float vMark;
out float vCover;
out float vEdge;
out float vFocus;

${bt}

float decodeAlpha(float a, float back) {
  return clamp(back > 0.5 ? a * (255.0 / 127.0) : (a - 128.0 / 255.0) * (255.0 / 127.0), 0.0, 1.0);
}

void main() {
  uint id = uint(gl_VertexID);
  vec3 r = vec3(rnd(id * 3u), rnd(id * 3u + 1u), rnd(id * 3u + 2u));

  vec3 b = vec3(aPosB.xy, aPosB.z * uDepth);
  vec3 a = vec3(aPosA.xy, aPosA.z * uDepth);
  // Alpha byte: 128\u2025255 the picture, 0\u2025127 the backfill (cloud.ts).
  float bkA = step(aColA.a, 0.499);
  float bkB = step(aColB.a, 0.499);
  vec4 colA = vec4(aColA.rgb, decodeAlpha(aColA.a, bkA));
  vec4 colB = vec4(aColB.rgb, decodeAlpha(aColB.a, bkB));
  if (uScatterA > 0.5) {
    vec3 dir = normalize(r * 2.0 - 1.0 + 1e-4);
    a = dir * (0.8 + 2.2 * r.y) + vec3(0.0, 0.0, -0.6);
    colA = vec4(colB.rgb, 0.0);
    bkA = bkB;
  }
  float bk;

  vec3 p;
  vec4 col;
  float t = clamp(uT, 0.0, 1.0);
  if (uTravel == 1) {
    // Melt: the old picture drips away bottom-first, the new one rises.
    if (t < 0.5) {
      float k = clamp(t * 2.8 - (0.25 * (a.y * 0.5 + 0.5) + r.x * 0.15), 0.0, 1.0);
      p = a;
      p.y -= k * k * 2.6;
      p.x += sin(a.y * 9.0 + r.y * 6.2832) * k * 0.05;
      p.z -= k * 0.2;
      col = colA;
      col.a *= 1.0 - smoothstep(0.5, 1.0, k);
      bk = bkA;
    } else {
      float k = clamp((1.0 - t) * 2.8 - (0.25 * (0.5 - b.y * 0.5) + r.x * 0.15), 0.0, 1.0);
      p = b;
      p.y -= k * k * 2.6;
      p.x += sin(b.y * 9.0 + r.y * 6.2832) * k * 0.05;
      p.z -= k * 0.2;
      col = colB;
      col.a *= 1.0 - smoothstep(0.5, 1.0, k);
      bk = bkB;
    }
  } else if (uTravel == 2) {
    float e = smoothstep(0.0, 1.0, t);
    if (max(bkA, bkB) > 0.5) {
      // A backfill slot on either side: no shared spot to slide between.
      float side = step(0.5, e);
      p = mix(a, b, side);
      col = mix(colA, colB, side);
      col.a *= smoothstep(0.0, 0.35, abs(e - 0.5));
      bk = mix(bkA, bkB, side);
    } else {
      p = mix(a, b, e);
      col = mix(colA, colB, e);
      bk = 0.0;
    }
  } else if (uTravel == 3) {
    // Intro: out of the depth, centre first. A point's start waits on its
    // distance from the middle (and a little on chance), then a critically
    // damped spring, x(s) = 1 - (1 + ws) e^(-ws), carries it home.
    float wait = length(b.xy) * 0.55 + r.x * 0.3;
    float s = max(0.0, t * uDur - wait);
    float e = 1.0 - (1.0 + 5.2 * s) * exp(-5.2 * s);
    vec3 start = vec3(b.xy * (0.35 + 0.3 * r.z), b.z - 2.4 - 2.6 * r.y);
    p = mix(start, b, e);
    float ang = (1.0 - e) * (1.0 - e) * (1.4 + 0.8 * r.z);
    float cs = cos(ang);
    float sn = sin(ang);
    p.xy = vec2(p.x * cs - p.y * sn, p.x * sn + p.y * cs);
    col = colB;
    // A faint far kernel from the first frame, full colour as it lands.
    col.a *= (0.3 + 0.7 * smoothstep(0.0, 0.6, e)) * smoothstep(0.0, 0.08, t);
    bk = bkB;
  } else {
    // Swarm: staggered, bowed through a swirl.
    float e = clamp((t - r.x * 0.35) / 0.65, 0.0, 1.0);
    e = e * e * (3.0 - 2.0 * e);
    float arc = sin(3.14159265 * e);
    p = mix(a, b, e);
    vec3 swirl = (r - 0.5) * 1.6 + vec3(0.0, 0.0, 0.6 * (r.z - 0.3));
    float ang = arc * (r.y - 0.5) * 2.4;
    float cs = cos(ang);
    float sn = sin(ang);
    p = vec3(p.x * cs - p.z * sn, p.y, p.x * sn + p.z * cs) + swirl * arc;
    col = mix(colA, colB, e);
    bk = mix(bkA, bkB, e);
  }

  p += restOffset(b, uTime, r, uDrift, uGather, uFocus);
  // Focus applies to the points that stay on the picture; the few Gather
  // lets go stay small glowing dust around it.
  float held = heldBy(r.x, uGather, uFocus);
  float focus = uFocus * held;

  // Scan: a band sweeping down the picture lights and lifts the points in it.
  float band = uScan > -8.0 ? exp(-pow((b.y - uScan) / 0.022, 2.0)) : 0.0;
  p.z += band * 0.06;

  // Splash: a soft lens that trails the cursor. The engine springs two
  // followers after it (uPointer.xy leads, uPointerLag lags) and the field's
  // strength (uPointer.z) eases in and lets go slowly; each point answers
  // to its own blend of the two, so the cloud parts like a wake, not all at
  // once. The push is dd \xB7 gaussian \u2014 nothing under the cursor's centre,
  // most a ring out, nothing far off \u2014 so it never flips direction.
  vec4 clip = uViewProj * vec4(p, 1.0);
  float amp = uPointer.z * uSplash;
  if (amp > 0.001) {
    vec2 ndc = clip.xy / clip.w;
    vec2 at = mix(uPointer.xy, uPointerLag, r.z);
    vec2 dd = (ndc - at) * vec2(uPointer.w, 1.0);
    float g = exp(-dot(dd, dd) / 0.05);
    p.xy += dd * g * amp * (1.2 + 0.9 * r.y);
    p.z += g * amp * (0.16 + 0.24 * r.z);
    clip = uViewProj * vec4(p, 1.0);
  }
  gl_Position = clip;
  // The backfill shows only once the cloud has landed (and never in flight).
  float showBack = smoothstep(0.45, 0.9, focus);

  vec3 c = col.rgb;
  if (uColorMode == 1) c = 1.0 - c;
  float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
  // The light: brightness carried in the light colour. Black stays (near)
  // black, so a tinted look keeps a dark backdrop dark instead of lifting it
  // to a flat slab of the tint.
  c = mix(c, uLight * (0.03 + lum * 1.5), uLightAmt);
  float alpha = col.a;
  if (uColorMode == 2) {
    // On white: ink, normal blending (full strength once focused).
    c *= mix(0.82, 1.0, focus);
    alpha *= mix(0.78, 1.0, focus);
    vCover = 1.0;
  } else {
    // On dark: light that adds up \u2014 until focus makes it an opaque dot.
    alpha *= mix(0.9, 1.0, focus);
    vCover = focus;
  }
  c += band * 0.6;
  vEdge = mix(0.45, 0.94, focus);
  vFocus = focus;

  float size = uPointSize * (3.2 / clip.w);
  size = mix(size, max(size, uCellPx * 2.3 / clip.w), focus) * (1.0 + band * 1.4);
  // The backfill is sparser than the picture (\u2264 22 % of the points): bigger dots close it up.
  size *= 1.0 + 0.4 * bk;
  vMark = 0.0;
  if (uMarks > 0.5 && id % 499u == 0u) {
    // A sparse "+" on the picture's content (faint where it is dark).
    vMark = 1.0;
    size = uPointSize * 4.5;
    c = uColorMode == 2 ? vec3(0.08) : mix(vec3(1.0), uLight, 0.5);
    alpha = col.a * clamp(0.15 + lum * 1.2, 0.0, 0.9);
  }
  gl_PointSize = clamp(size, 1.0, 64.0);
  alpha *= mix(1.0, showBack, bk);
  vColor = vec4(c, alpha);
  if (uDepthPass > 0.5) {
    // The depth pre-pass: this point's depth, eased toward the far plane
    // by (1 \u2212 focus) so occlusion grows with the focus, plus a small bias so
    // a point never hides itself or its neighbours on the same surface.
    // Loose points hide nothing (moved outside the clip volume).
    float z = min(0.9999, mix(0.9999, gl_Position.z / gl_Position.w, focus) + 3e-4);
    gl_Position = held > 0.5 && bk < 0.5 ? vec4(gl_Position.xy, z * gl_Position.w, gl_Position.w) : vec4(0.0, 0.0, 2.0, 1.0);
  } else if (bk > 0.5) {
    // The backfill tests against the pre-pass on the same eased scale (a
    // shade farther), so whatever stands in front of it always wins.
    float z = min(0.99995, mix(0.9999, gl_Position.z / gl_Position.w, focus) + 6e-4);
    gl_Position.z = z * gl_Position.w;
  }
}
`,vt=`#version 300 es
precision mediump float;

in vec4 vColor;
in float vMark;
in float vCover;
in float vEdge;
in float vFocus;
uniform highp float uDepthPass;
out vec4 outColor;

void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  if (vMark > 0.5) {
    if (uDepthPass > 0.5) discard;
    vec2 m = abs(q);
    if (min(m.x, m.y) > 0.11 || max(m.x, m.y) > 0.95) discard;
    outColor = vec4(vColor.rgb * vColor.a, vColor.a * vCover);
    return;
  }
  // A disc in flight, a squircle once focused: a few-px disc on a jittered
  // grid leaves pinholes between the dots, the rounder square closes them.
  vec2 q2 = q * q;
  float d = mix(dot(q, q), sqrt(q2.x * q2.x + q2.y * q2.y), vFocus);
  if (d > 1.0) discard;
  // Depth pre-pass: only the opaque core of a point hides what is behind it.
  if (uDepthPass > 0.5 && d > vEdge) discard;
  float a = vColor.a * (1.0 - smoothstep(vEdge, 1.0, d));
  // Premultiplied; alpha \xD7 vCover: 0 adds light, 1 covers what is behind.
  outColor = vec4(vColor.rgb * a, a * vCover);
}
`,nt=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`,Tt=`#version 300 es
precision mediump float;
uniform vec3 uColor;
uniform float uAlpha;
out vec4 outColor;
void main() {
  outColor = vec4(uColor * uAlpha, uAlpha);
}
`,Mt=`#version 300 es
precision mediump float;
uniform sampler2D uScene;
out vec4 outColor;
void main() {
  outColor = vec4(texelFetch(uScene, ivec2(gl_FragCoord.xy), 0).rgb, 1.0);
}
`;var Bt=()=>{if(typeof window>"u")return 131072;let u=typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,t=Math.min(window.screen.width,window.screen.height)<700;return u||t?4e4:(navigator.hardwareConcurrency||4)<=4?8e4:131072},Ut=720,q=35*Math.PI/180,xt=2.4,yt=.55,Nt=1.4,Ot=.14,Gt=2.5,Et=1,wt=.86,w={leadX:0,leadY:1,lagX:2,lagY:3,field:4,parX:5,parY:6},Wt=7,At=10,Ft=4.2,Ht=4.8,zt=2.1,Pt=2.4,H=(u,t,s,e,r)=>{let n=u[t*2]-s,h=u[t*2+1],a=h+e*n,o=Math.exp(-e*r);u[t*2]=s+(n+a*r)*o,u[t*2+1]=(h-a*e*r)*o},Xt={swarm:0,melt:1,settle:2,intro:3},Yt=()=>typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,kt=(u,t)=>{let s=parseInt(u.slice(1,7),16);t[0]=(s>>16&255)/255,t[1]=(s>>8&255)/255,t[2]=(s&255)/255},jt=u=>new Promise((t,s)=>{let e=new Image;e.crossOrigin="anonymous",e.decoding="async",e.onload=()=>t(e),e.onerror=()=>s(new Error(`Couldn't load ${u}`)),e.src=u}),at=(u,t,s,e,r)=>{let n=document.createElement("canvas");n.width=e,n.height=r;let h=n.getContext("2d",{willReadFrequently:!0});if(!h)throw new Error("2D canvas unavailable");h.drawImage(u,0,0,t,s,0,0,e,r);let{data:a}=h.getImageData(0,0,e,r);return{width:e,height:r,data:a}},ht=(u,t,s)=>{let e=(a,o)=>{let i=u.createShader(a);if(!i)throw new Error("createShader failed");if(u.shaderSource(i,o),u.compileShader(i),!u.getShaderParameter(i,u.COMPILE_STATUS)&&!u.isContextLost())throw new Error(u.getShaderInfoLog(i)??"shader compile failed");return i},r=u.createProgram();if(!r)throw new Error("createProgram failed");let n=e(u.VERTEX_SHADER,t),h=e(u.FRAGMENT_SHADER,s);if(u.attachShader(r,n),u.attachShader(r,h),u.linkProgram(r),u.deleteShader(n),u.deleteShader(h),!u.getProgramParameter(r,u.LINK_STATUS)&&!u.isContextLost())throw new Error(u.getProgramInfoLog(r)??"program link failed");return r},qt=["uViewProj","uTime","uT","uDur","uTravel","uScatterA","uDepth","uDrift","uGather","uPointSize","uPointer","uPointerLag","uSplash","uColorMode","uLight","uLightAmt","uScan","uMarks","uFocus","uCellPx","uDepthPass"],Dt=(u,t)=>{let s=t.length;if(s===0)return 0;let e=0,r=Math.max(1,Math.floor(u.count/(s*40)));for(let n=7;n<u.count&&e<s;n+=r){if(u.colors[n*4+3]<228)continue;let h=u.positions[n*3],a=u.positions[n*3+1];if(Math.abs(h)>u.halfW*.85||Math.abs(a)>u.halfH*.85)continue;let o=!1;for(let i=0;i<e;i++){let c=t[i],l=u.positions[c*3]-h,f=u.positions[c*3+1]-a;if(l*l+f*f<.06){o=!0;break}}o||(t[e++]=n)}for(let n=e;n<s;n++)t[n]=t[0]??0;return e},lt=class{box;opts;canvas;hud;hudCtx;gl;count;settings;prog=null;gpu=new WeakMap;gpuAll=new Set;sceneTex=null;sceneFbo=null;sceneDepth=null;halfFloat=!1;cache=new Map;pictures=[];index=0;loadToken=0;estimator=null;downloadProgress=0;modelMessage=null;from=null;to=null;travel="swarm";travelT=1;travelDur=1;idleFor=0;rest=0;time=0;last=0;raf=0;camDist=3;camTarget=3;pointerX=0;pointerY=0;hovering=!1;moved=0;speed=0;boost=0;springs=new Float32Array(Wt*2);hudAlpha=0;frameNo=0;cleared=!1;cssW=1;cssH=1;dpr=1;visible=!0;reduced=!1;lost=!1;destroyed=!1;recording=null;viewProj=new Float32Array(16);bg=new Float32Array(3);light=new Float32Array(3);tmp=new Float32Array(3);trackerIdx=new Int32Array(0);trackerScreen=new Float32Array(0);trackerLabels=[];hudColor="#ffffff";thumbJobs=[];thumbSize={width:256,height:160};onThumb=null;thumbCache=new Map;thumbTarget=null;thumbPending=null;thumbEncoding=!1;thumbTimer=null;thumbCanvas=null;resizeObserver=null;intersectionObserver=null;cleanups=[];constructor(t,s){this.box=t,this.opts=s,this.settings=s.settings,this.count=Math.max(1e3,Math.round(s.points??Bt())),this.reduced=s.reducedMotion??Yt(),this.canvas=document.createElement("canvas"),s.canvasClassName&&(this.canvas.className=s.canvasClassName),Object.assign(this.canvas.style,{position:"absolute",inset:"0",width:"100%",height:"100%"});let e=this.canvas.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!1});if(!e)throw new Error("WebGL2 isn't available in this browser.");this.gl=e,this.hud=document.createElement("canvas"),Object.assign(this.hud.style,{position:"absolute",inset:"0",width:"100%",height:"100%",pointerEvents:"none"});let r=this.hud.getContext("2d");if(!r)throw new Error("2D canvas unavailable");this.hudCtx=r,this.initGL(),this.applyColours(),t.appendChild(this.canvas),t.appendChild(this.hud);let n=o=>{o.preventDefault(),this.lost=!0,cancelAnimationFrame(this.raf),this.raf=0,this.thumbPending=null,this.thumbTarget=null},h=()=>{this.destroyed||(this.lost=!1,this.initGL(),this.wake(),this.scheduleThumbs())};this.canvas.addEventListener("webglcontextlost",n),this.canvas.addEventListener("webglcontextrestored",h),this.cleanups.push(()=>{this.canvas.removeEventListener("webglcontextlost",n),this.canvas.removeEventListener("webglcontextrestored",h)}),this.resizeObserver=new ResizeObserver(()=>{this.layout(),this.wake()}),this.resizeObserver.observe(t),this.layout(),this.intersectionObserver=new IntersectionObserver(o=>{this.visible=o.some(i=>i.isIntersecting),this.wake()},{rootMargin:"64px"}),this.intersectionObserver.observe(t);let a=()=>this.wake();if(document.addEventListener("visibilitychange",a),this.cleanups.push(()=>document.removeEventListener("visibilitychange",a)),s.reducedMotion===void 0&&typeof window.matchMedia=="function"){let o=window.matchMedia("(prefers-reduced-motion: reduce)"),i=()=>{this.reduced=o.matches,this.reduced&&this.finishTravel(),this.wake()};o.addEventListener("change",i),this.cleanups.push(()=>o.removeEventListener("change",i))}s.interactive!==!1&&this.bindPointer()}getCanvas(){return this.canvas}getPointCount(){return this.count}getIndex(){return this.index}getStatus(){let t=this.pictures[this.index];return this.settings.depthSource==="luma"||!t?{depth:"luma",progress:0,message:null}:t.model?{depth:"model",progress:1,message:null}:t.modelState==="failed"?{depth:"fallback",progress:0,message:this.modelMessage}:this.downloadProgress<1?{depth:"downloading",progress:this.downloadProgress,message:null}:{depth:"estimating",progress:1,message:null}}setSettings(t){let s=this.settings;this.settings=t,this.applyColours(),t.trackers!==s.trackers&&this.pickTrackers(),t.depthSource!==s.depthSource&&(this.travelT>=1&&this.settleToDepth(),this.queueModel(),this.emitStatus()),this.wake()}async setPictures(t){let s=++this.loadToken,e=[],r=await Promise.all(t.map(async(i,c)=>{let l=this.cache.get(i);if(l)return l;try{let f=await this.preparePicture(i,c+1);return this.cache.set(i,f),f}catch{return e.push(i),null}}));if(s!==this.loadToken||this.destroyed)return e;let n=r.filter(i=>i!==null);for(let[i,c]of this.cache)n.includes(c)||(this.freeCloud(c.luma),c.model&&this.freeCloud(c.model),this.cache.delete(i),this.thumbCache.delete(c));if(n.length===0)return this.pictures=[],e;let h=this.pictures[this.index],a=this.to===null;this.pictures=n;let o=h?n.indexOf(h):-1;if(o>=0)this.index=o;else{this.index=0;let i=this.cloudOf(n[0]);a?(this.from=this.opts.intro===!1?i:null,this.to=i,this.travel="intro",this.travelDur=xt,this.travelT=this.opts.intro===!1||this.reduced?1:0,this.travelT>=1&&(this.from=i),this.onTargetChanged(),this.travelT<1&&(this.camDist=this.camTarget+yt)):this.travelTo(i,this.settings.travel,this.settings.travelTime),this.opts.onPicture?.(this.index,n.length)}return this.queueModel(),this.emitStatus(),this.wake(),this.refreshThumbs(),e}next(){this.pictures.length!==0&&this.goTo((this.index+1)%this.pictures.length)}goTo(t){let s=this.pictures[t];s&&(this.index=t,this.travelTo(this.cloudOf(s),this.settings.travel,this.settings.travelTime),this.opts.onPicture?.(t,this.pictures.length),this.emitStatus(),this.refreshThumbs())}replayIntro(){!this.to||this.reduced||(this.from=null,this.travel="intro",this.travelDur=xt,this.travelT=0,this.camDist=this.camTarget+yt,this.wake())}setRecording(t){if(!t)return this.recording=null,null;let s=document.createElement("canvas");return s.width=this.canvas.width,s.height=this.canvas.height,this.recording=s,this.wake(),s}capture(t=2){if(this.lost||!this.prog||!this.to)return null;let s=this.gl,e=Math.min(s.getParameter(s.MAX_RENDERBUFFER_SIZE),4096),r=Math.min(t,e/Math.max(this.cssW,this.cssH)),n=Math.max(1,Math.round(this.cssW*r)),h=Math.max(1,Math.round(this.cssH*r)),a=this.canvas.width,o=this.canvas.height;this.allocate(n,h),this.render(r,!0);let i=document.createElement("canvas");i.width=n,i.height=h;let c=i.getContext("2d");if(!c)return null;c.drawImage(this.canvas,0,0),this.hudAlpha>.01&&c.drawImage(this.hud,0,0);let l=i.toDataURL("image/png");return this.allocate(a,o),this.render(this.dpr,!0),l}destroy(){this.destroyed=!0,cancelAnimationFrame(this.raf),this.raf=0,this.thumbTimer?.(),this.thumbTimer=null,this.onThumb=null,this.thumbCache.clear(),this.resizeObserver?.disconnect(),this.intersectionObserver?.disconnect();for(let t of this.cleanups)t();if(this.estimator?.destroy(),this.estimator=null,!this.lost&&!this.gl.isContextLost()){for(let t of this.gpuAll)this.gl.deleteBuffer(t.pos),this.gl.deleteBuffer(t.col);this.gl.getExtension("WEBGL_lose_context")?.loseContext()}this.gpuAll.clear(),this.canvas.remove(),this.hud.remove()}setThumbnails(t,s,e){this.thumbJobs=t,this.thumbSize={width:Math.max(16,Math.round(s.width)),height:Math.max(16,Math.round(s.height))},this.onThumb=e,this.refreshThumbs()}thumbCloud(t,s){return s.depthSource==="model"&&t.model?t.model:t.luma}freshThumb(t,s){let e=this.thumbCache.get(t)?.get(s.id);return!e||e.settings!==s.settings||e.cloud!==this.thumbCloud(t,s.settings)?null:e}refreshThumbs(){let t=this.pictures[this.index],s=this.onThumb;if(!(!t||!s)){for(let e of this.thumbJobs){let r=this.thumbCache.get(t)?.get(e.id);s(e.id,r&&r.settings===e.settings?r.image:null)}this.scheduleThumbs()}}nextThumb(){let t=this.pictures[this.index];if(!t)return null;let s=this.thumbJobs.find(e=>!this.freshThumb(t,e));if(s)return{pic:t,job:s};for(let e of this.pictures){if(e===t)continue;let r=this.thumbJobs.find(n=>!this.freshThumb(e,n)&&!(n.settings.depthSource==="model"&&e.modelState==="pending"));if(r)return{pic:e,job:r}}return null}scheduleThumbs(t=0){if(this.thumbTimer||this.destroyed||!this.onThumb)return;if(t>0){let e=window.setTimeout(()=>{this.thumbTimer=null,this.scheduleThumbs()},t);this.thumbTimer=()=>window.clearTimeout(e);return}let s=e=>{this.thumbTimer=null,this.pumpThumbs(e)};if(typeof window.requestIdleCallback=="function"){let e=window.requestIdleCallback(s,{timeout:1e3});this.thumbTimer=()=>window.cancelIdleCallback(e)}else{let e=window.setTimeout(()=>s(),50);this.thumbTimer=()=>window.clearTimeout(e)}}pumpThumbs(t){if(this.destroyed||this.lost||!this.onThumb||this.thumbEncoding)return;let s=this.gl,e=this.thumbPending;if(e){let n=s.clientWaitSync(e.sync,0,0);if(n===s.TIMEOUT_EXPIRED){this.scheduleThumbs(16);return}s.deleteSync(e.sync),this.thumbPending=null;let h=this.thumbTarget;if(n===s.WAIT_FAILED||!h||h.w!==e.w||h.h!==e.h){this.scheduleThumbs();return}let a=new Uint8Array(e.w*e.h*4);s.bindBuffer(s.PIXEL_PACK_BUFFER,h.pbo),s.getBufferSubData(s.PIXEL_PACK_BUFFER,0,a),s.bindBuffer(s.PIXEL_PACK_BUFFER,null),this.finishThumb(e,a);return}if(!this.to||!this.prog)return;let r=this.nextThumb();if(r){if(this.travelT<1||this.rest<.9){this.scheduleThumbs(250);return}if(t&&!t.didTimeout&&t.timeRemaining()<4){this.scheduleThumbs();return}this.drawThumb(r.pic,r.job),this.scheduleThumbs()}}thumbTargetOf(t,s){let e=this.thumbTarget;if(e&&e.w===t&&e.h===s)return e;let r=this.gl;e&&(r.deleteFramebuffer(e.fbo),r.deleteTexture(e.tex),r.deleteRenderbuffer(e.depth),r.deleteBuffer(e.pbo),this.thumbTarget=null);let n=r.createFramebuffer(),h=r.createTexture(),a=r.createRenderbuffer(),o=r.createBuffer();return!n||!h||!a||!o?null:(r.bindTexture(r.TEXTURE_2D,h),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.NEAREST),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,t,s,0,r.RGBA,r.UNSIGNED_BYTE,null),r.bindRenderbuffer(r.RENDERBUFFER,a),r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_COMPONENT24,t,s),r.bindRenderbuffer(r.RENDERBUFFER,null),r.bindFramebuffer(r.FRAMEBUFFER,n),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,h,0),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,a),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindBuffer(r.PIXEL_PACK_BUFFER,o),r.bufferData(r.PIXEL_PACK_BUFFER,t*s*4,r.STREAM_READ),r.bindBuffer(r.PIXEL_PACK_BUFFER,null),this.thumbTarget={fbo:n,tex:h,depth:a,pbo:o,w:t,h:s},this.thumbTarget)}drawThumb(t,s){let{width:e,height:r}=this.thumbSize,n=this.thumbTargetOf(e,r);if(!n)return;let h=this.gl,a=this.thumbCloud(t,s.settings),o={settings:this.settings,from:this.from,to:this.to,travel:this.travel,travelT:this.travelT,rest:this.rest,time:this.time,camDist:this.camDist,cssW:this.cssW,cssH:this.cssH,springs:this.springs.slice()};try{let i={...s.settings,trails:!1};this.settings=i,this.applyColours();let c=this.hudColor;this.from=a,this.to=a,this.travel="settle",this.travelT=1,this.rest=1,this.time=Gt,this.springs.fill(0),this.cssW=e,this.cssH=r;let l=Math.tan(q/2);this.camDist=Math.max(a.halfH/(l*Et),a.halfW/(l*(e/r)*Et))+.15;let f=r/this.camDist/(Math.max(1,this.canvas.height)/Math.max(.1,this.camTarget)),d=this.dpr*f,m=this.count*Math.max(.01,i.density),p=i.pointSize*d*(3.2/this.camDist),b=m*Math.min(1,3*p*p),g=Math.min(m,e*r*.7),M=Math.min(1,Math.max(0,i.sharpness)),E=Math.round(b+(g-b)*M*M);if(!this.drawScene(n.fbo,e,r,d,!1,Math.max(1e3,E)))return;let A=i.track||i.links?this.thumbHud(a,e,r):null;h.bindFramebuffer(h.READ_FRAMEBUFFER,n.fbo),h.bindBuffer(h.PIXEL_PACK_BUFFER,n.pbo),h.readPixels(0,0,e,r,h.RGBA,h.UNSIGNED_BYTE,0),h.bindBuffer(h.PIXEL_PACK_BUFFER,null),h.bindFramebuffer(h.FRAMEBUFFER,null);let T=h.fenceSync(h.SYNC_GPU_COMMANDS_COMPLETE,0);if(!T)return;h.flush(),this.thumbPending={pic:t,job:s,cloud:a,sync:T,w:e,h:r,hud:A,hudColor:c}}finally{this.settings=o.settings,this.from=o.from,this.to=o.to,this.travel=o.travel,this.travelT=o.travelT,this.rest=o.rest,this.time=o.time,this.camDist=o.camDist,this.cssW=o.cssW,this.cssH=o.cssH,this.springs.set(o.springs),this.applyColours()}}thumbHud(t,s,e){let r=this.settings,n=new Int32Array(Math.max(0,Math.round(r.trackers))),h=Dt(t,n);if(h===0)return null;let a=this.viewProj,o=new Float32Array(3),i=new Float32Array(h*2);for(let c=0;c<h;c++){let l=n[c],f=t.positions[l*3],d=t.positions[l*3+1],m=t.positions[l*3+2]*r.depth;ot(f,d,l,this.time,this.reduced?0:r.drift,r.gather,this.focus(),o);let p=f+o[0],b=d+o[1],g=m+o[2],M=a[3]*p+a[7]*b+a[11]*g+a[15];if(M<=.01){i[c*2]=NaN;continue}i[c*2]=(a[0]*p+a[4]*b+a[8]*g+a[12])/M*.5*s+.5*s,i[c*2+1]=(.5-(a[1]*p+a[5]*b+a[9]*g+a[13])/M*.5)*e}return i}async finishThumb(t,s){this.thumbEncoding=!0;try{let{w:e,h:r}=t,n=new Uint8ClampedArray(e*r*4),h=e*4;for(let f=0;f<r;f++)n.set(s.subarray((r-1-f)*h,(r-f)*h),f*h);let a=this.thumbCanvas??document.createElement("canvas");this.thumbCanvas=a,a.width!==e&&(a.width=e),a.height!==r&&(a.height=r);let o=a.getContext("2d");if(!o)return;o.putImageData(new ImageData(n,e,r),0,0);let i=t.hud;if(i){let f=t.job.settings,d=i.length/2;if(o.save(),o.strokeStyle=t.hudColor,o.lineWidth=1,f.links){o.globalAlpha=.35,o.beginPath();for(let m=0;m<d;m++){let p=(m+1)%d;Number.isNaN(i[m*2])||Number.isNaN(i[p*2])||(o.moveTo(i[m*2],i[m*2+1]),o.lineTo(i[p*2],i[p*2+1]))}o.stroke()}if(f.track){o.globalAlpha=.85,o.beginPath();for(let b=0;b<d;b++){let g=i[b*2],M=i[b*2+1];Number.isNaN(g)||(o.moveTo(g-4,M-4+2),o.lineTo(g-4,M-4),o.lineTo(g-4+2,M-4),o.moveTo(g+4-2,M+4),o.lineTo(g+4,M+4),o.lineTo(g+4,M+4-2))}o.stroke()}o.restore()}let c=await createImageBitmap(a);if(this.destroyed||!this.pictures.includes(t.pic))return;let l=this.thumbCache.get(t.pic);l||(l=new Map,this.thumbCache.set(t.pic,l)),l.set(t.job.id,{cloud:t.cloud,settings:t.job.settings,image:c}),this.pictures[this.index]===t.pic&&this.onThumb?.(t.job.id,c)}catch{}finally{this.thumbEncoding=!1,this.scheduleThumbs()}}async preparePicture(t,s){let e=await jt(t),r=e.naturalWidth,n=e.naturalHeight;if(!r||!n)throw new Error("empty image");let h=Math.min(1,Ut/Math.max(r,n)),a=at(e,r,n,Math.max(1,Math.round(r*h)),Math.max(1,Math.round(n*h))),o=mt(r,n),i=at(e,r,n,o.width,o.height),c=160/Math.max(r,n),l=at(e,r,n,Math.max(2,Math.round(r*c)),Math.max(2,Math.round(n*c))),f=et(a,pt(l),this.count,s);return{src:t,seed:s,colour:a,modelInput:i,luma:f,model:null,modelState:"none"}}cloudOf(t){return this.settings.depthSource==="model"&&t.model?t.model:t.luma}queueModel(){if(this.settings.depthSource!=="model"||this.destroyed)return;let t=[...this.pictures.slice(this.index),...this.pictures.slice(0,this.index)];for(let s of t)s.modelState==="none"&&(s.modelState="pending",this.estimator||(this.estimator=new j,this.estimator.onProgress=(e,r)=>{this.downloadProgress=r>0?Math.min(1,e/r):0,this.emitStatus()}),this.estimator.estimate(s.modelInput).then(e=>this.onModelDepth(s,e),e=>{s.modelState="failed",this.modelMessage=e instanceof Error?e.message:"The depth model failed.",this.emitStatus()}))}onModelDepth(t,s){this.destroyed||(this.downloadProgress=1,t.model=et(t.colour,s,this.count,t.seed,t.luma.back),t.modelState="done",this.travelT>=1&&this.settleToDepth(),this.refreshThumbs(),this.emitStatus())}settleToDepth(){let t=this.pictures[this.index];if(!t||!this.to)return;let s=this.cloudOf(t);s===this.to||s!==t.luma&&s!==t.model||this.to!==t.luma&&this.to!==t.model||this.travelTo(s,"settle",Nt)}emitStatus(){this.opts.onStatus?.(this.getStatus())}travelTo(t,s,e){this.from=this.to??t,this.to=t,this.travel=s,this.travelDur=Math.max(.05,e),this.travelT=this.reduced?1:0,this.travelT>=1&&(this.from=t),this.idleFor=0,this.onTargetChanged(),this.wake()}finishTravel(){this.travelT=1,this.to&&(this.from=this.to)}onTargetChanged(){let t=this.to;if(!t)return;let s=Math.tan(q/2),e=this.cssW/Math.max(1,this.cssH),r=t.halfH/(s*wt),n=t.halfW/(s*e*wt);this.camTarget=Math.max(r,n)+.3,(this.travelT>=1||this.from===null)&&(this.camDist=this.camTarget),this.pickTrackers()}pickTrackers(){let t=this.to,s=t?Math.max(0,Math.round(this.settings.trackers)):0;this.trackerIdx.length!==s&&(this.trackerIdx=new Int32Array(s),this.trackerScreen=new Float32Array(s*3),this.trackerLabels=new Array(s).fill("")),!(!t||s===0)&&(Dt(t,this.trackerIdx),this.trackerLabels.fill(""))}initGL(){let t=this.gl,s=ht(t,gt,vt),e=ht(t,nt,Tt),r=ht(t,nt,Mt),n={};for(let h of qt)n[h]=t.getUniformLocation(s,h);n.fadeColor=t.getUniformLocation(e,"uColor"),n.fadeAlpha=t.getUniformLocation(e,"uAlpha"),n.copyScene=t.getUniformLocation(r,"uScene"),this.prog={points:s,fade:e,copy:r,u:n},this.gpu=new WeakMap,this.gpuAll.clear(),this.halfFloat=t.getExtension("EXT_color_buffer_float")!==null,this.sceneTex=null,this.sceneFbo=null,this.sceneDepth=null,this.thumbTarget=null,this.thumbPending=null,this.allocate(this.canvas.width||1,this.canvas.height||1)}gpuOf(t){let s=this.gpu.get(t);if(s)return s;let e=this.gl,r=e.createBuffer(),n=e.createBuffer();if(!r||!n)return null;e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,t.positions,e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,t.colors,e.STATIC_DRAW);let h={pos:r,col:n};return this.gpu.set(t,h),this.gpuAll.add(h),h}freeCloud(t){let s=this.gpu.get(t);s&&(this.gpu.delete(t),this.gpuAll.delete(s),this.lost||(this.gl.deleteBuffer(s.pos),this.gl.deleteBuffer(s.col)))}allocate(t,s){let e=this.gl;if(this.canvas.width=t,this.canvas.height=s,this.hud.width=t,this.hud.height=s,this.lost)return;this.sceneTex&&e.deleteTexture(this.sceneTex),this.sceneFbo&&e.deleteFramebuffer(this.sceneFbo),this.sceneDepth&&e.deleteRenderbuffer(this.sceneDepth);let r=e.createTexture(),n=e.createFramebuffer();e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.halfFloat?e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,t,s,0,e.RGBA,e.HALF_FLOAT,null):e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,t,s,0,e.RGBA,e.UNSIGNED_BYTE,null),e.bindFramebuffer(e.FRAMEBUFFER,n),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE&&this.halfFloat&&(this.halfFloat=!1,e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,t,s,0,e.RGBA,e.UNSIGNED_BYTE,null));let h=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,h),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,t,s),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,h),e.bindRenderbuffer(e.RENDERBUFFER,null),e.bindFramebuffer(e.FRAMEBUFFER,null),this.sceneTex=r,this.sceneFbo=n,this.sceneDepth=h,this.cleared=!1}layout(){let t=this.box.getBoundingClientRect();this.cssW=Math.max(1,t.width),this.cssH=Math.max(1,t.height),this.dpr=Math.min(window.devicePixelRatio||1,this.opts.maxDpr??2);let s=Math.max(1,Math.round(this.cssW*this.dpr)),e=Math.max(1,Math.round(this.cssH*this.dpr));(s!==this.canvas.width||e!==this.canvas.height)&&this.allocate(s,e),this.recording&&(this.recording.width=s,this.recording.height=e),this.onTargetChanged()}applyColours(){let t=this.settings;kt(t.background,this.bg),kt(t.light,this.light),this.hudColor=t.colorMode==="white"?"#18181b":t.light}bindPointer(){let t=this.box,s=0,e=0,r=!1,n=c=>{let l=this.canvas.getBoundingClientRect();return[(c.clientX-l.left)/l.width*2-1,1-(c.clientY-l.top)/l.height*2]},h=(c,l)=>{let f=this.springs;for(let[d,m]of[[w.leadX,c],[w.leadY,l],[w.lagX,c],[w.lagY,l]])f[d*2]=m,f[d*2+1]=0},a=c=>{if(this.reduced)return;let[l,f]=n(c);r?this.moved+=Math.hypot(l-s,f-e):this.springs[w.field*2]<.02&&h(l,f),r=!0,this.hovering=!0,s=l,e=f,this.pointerX=l,this.pointerY=f,this.wake()},o=c=>{if(this.reduced)return;let[l,f]=n(c);!r&&this.springs[w.field*2]<.02&&h(l,f),r=!0,this.hovering=!0,s=l,e=f,this.pointerX=l,this.pointerY=f,this.boost=1,this.wake()},i=()=>{r=!1,this.hovering=!1,this.wake()};t.addEventListener("pointermove",a,{passive:!0}),t.addEventListener("pointerdown",o,{passive:!0}),t.addEventListener("pointerleave",i,{passive:!0}),t.addEventListener("pointercancel",i,{passive:!0}),this.cleanups.push(()=>{t.removeEventListener("pointermove",a),t.removeEventListener("pointerdown",o),t.removeEventListener("pointerleave",i),t.removeEventListener("pointercancel",i)})}canRun(){return!this.destroyed&&!this.lost&&this.visible&&!document.hidden&&this.to!==null}wake(){this.raf||!this.canRun()||(this.last=performance.now(),this.raf=requestAnimationFrame(this.frame))}busy(){return this.reduced?this.travelT<1||Math.abs(this.camDist-this.camTarget)>.001:!0}frame=t=>{if(this.raf=0,!this.canRun())return;let s=Math.min(.05,Math.max(0,(t-this.last)/1e3));if(this.last=t,this.step(s),this.render(this.dpr,!1),this.recording){let e=this.recording.getContext("2d");e&&(e.drawImage(this.canvas,0,0),this.hudAlpha>.01&&e.drawImage(this.hud,0,0))}(this.busy()||this.recording)&&(this.raf=requestAnimationFrame(this.frame))};step(t){let s=this.settings;this.reduced||(this.time+=t),this.travelT<1?(this.travelT=Math.min(1,this.travelT+t/this.travelDur),this.travelT>=1&&(this.finishTravel(),this.settleToDepth())):s.autoplay&&this.pictures.length>1&&!this.reduced&&(this.idleFor+=t,this.idleFor>=s.hold&&this.next());let e=this.travel==="settle"?1:this.travel==="intro"?Math.min(1,Math.max(0,(this.travelT-.45)/.45)):Math.min(1,Math.max(0,(this.travelT-.75)/.25)),r=e>this.rest?2.5:6;this.rest+=(e-this.rest)*(this.reduced?1:1-Math.exp(-t*r));let n=1-Math.exp(-t*2.2);this.camDist+=(this.camTarget-this.camDist)*(this.reduced?1:n),this.stepPointer(t);let h=(s.track||s.links)&&(this.travelT>=1||this.travel==="settle"),a=1-Math.exp(-t*5);this.hudAlpha+=((h?1:0)-this.hudAlpha)*(this.reduced?1:a),this.frameNo++}stepPointer(t){let s=this.springs,e=t>0?this.moved/t:0;this.moved=0,this.speed+=(Math.min(e,6)-this.speed)*(1-Math.exp(-t*6)),this.boost*=Math.exp(-t*2.2);let r=this.hovering&&!this.reduced,n=r?Math.min(1.25,.35+.7*Math.min(1,this.speed/2.5)+.6*this.boost):0,h=s[w.field*2];H(s,w.field,n,n>h?Ht:zt,t),s[w.field*2]<0&&(s[w.field*2]=0),H(s,w.leadX,this.pointerX,At,t),H(s,w.leadY,this.pointerY,At,t),H(s,w.lagX,s[w.leadX*2],Ft,t),H(s,w.lagY,s[w.leadY*2],Ft,t),H(s,w.parX,r?this.pointerX:0,Pt,t),H(s,w.parY,r?this.pointerY:0,Pt,t)}focus(){return Math.min(1,Math.max(0,this.settings.sharpness))*this.rest}updateViewProj(){let t=this.settings,s=this.reduced?0:1,e=this.time,r=this.springs[w.parX*2],n=this.springs[w.parY*2],h=s*(t.turn*.55*Math.sin(e*.21)+r*.16*(.3+t.turn)),a=s*(t.turn*.12*Math.sin(e*.13)-n*.1*(.3+t.turn)),o=Math.cos(h),i=Math.sin(h),c=Math.cos(a),l=Math.sin(a),f=this.cssW/Math.max(1,this.cssH),d=1/Math.tan(q/2),m=.05,p=40,b=1/(m-p),g=(p+m)*b,M=2*p*m*b,E=d/f,A=this.camDist,T=this.viewProj;T[0]=E*o,T[1]=d*l*i,T[2]=g*-c*i,T[3]=c*i,T[4]=0,T[5]=d*c,T[6]=g*l,T[7]=-l,T[8]=E*i,T[9]=d*-l*o,T[10]=g*c*o,T[11]=-c*o,T[12]=0,T[13]=0,T[14]=g*-A+M,T[15]=A}bindCloud(t,s,e){let r=this.gl;r.bindBuffer(r.ARRAY_BUFFER,t.pos),r.enableVertexAttribArray(s),r.vertexAttribPointer(s,3,r.FLOAT,!1,0,0),r.bindBuffer(r.ARRAY_BUFFER,t.col),r.enableVertexAttribArray(e),r.vertexAttribPointer(e,4,r.UNSIGNED_BYTE,!0,0,0)}render(t,s){let e=this.prog;if(!e||this.lost)return;let r=this.gl,n=this.canvas.width,h=this.canvas.height,a=this.settings.trails&&!this.reduced&&!s&&this.cleared;if(!this.drawScene(this.sceneFbo,n,h,t,a,this.count))return;this.cleared=!0,r.disable(r.BLEND),r.bindFramebuffer(r.FRAMEBUFFER,null),r.viewport(0,0,n,h),r.useProgram(e.copy),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,this.sceneTex),r.uniform1i(e.u.copyScene,0),r.drawArrays(r.TRIANGLES,0,3);let o=this.hudCtx;o.clearRect(0,0,n,h),this.hudAlpha>.01&&this.drawHud(o,n,h,t)}drawScene(t,s,e,r,n,h){let a=this.prog,o=this.to;if(!a||!o||this.lost)return!1;let i=this.gl,c=this.settings,l=a.u,f=this.gpuOf(o),d=this.from?this.gpuOf(this.from):f;if(!f||!d)return!1;this.updateViewProj(),i.bindFramebuffer(i.FRAMEBUFFER,t),i.viewport(0,0,s,e),i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE_MINUS_SRC_ALPHA),i.useProgram(a.fade),i.uniform3fv(l.fadeColor,this.bg),i.uniform1f(l.fadeAlpha,n?Ot:1),i.drawArrays(i.TRIANGLES,0,3),i.useProgram(a.points),this.bindCloud(d,0,1),this.bindCloud(f,2,3),i.uniformMatrix4fv(l.uViewProj,!1,this.viewProj),i.uniform1f(l.uTime,this.time),i.uniform1f(l.uT,this.travelT),i.uniform1f(l.uDur,this.travelDur),i.uniform1i(l.uTravel,Xt[this.travel]),i.uniform1f(l.uScatterA,this.from===null?1:0),i.uniform1f(l.uDepth,c.depth),i.uniform1f(l.uDrift,this.reduced?0:c.drift),i.uniform1f(l.uGather,c.gather),i.uniform1f(l.uPointSize,c.pointSize*r);let m=this.springs;i.uniform4f(l.uPointer,m[w.leadX*2],m[w.leadY*2],this.reduced?0:Math.max(0,m[w.field*2]),this.cssW/this.cssH),i.uniform2f(l.uPointerLag,m[w.lagX*2],m[w.lagY*2]),i.uniform1f(l.uSplash,c.splash),i.uniform1i(l.uColorMode,c.colorMode==="negative"?1:c.colorMode==="white"?2:0),i.uniform3fv(l.uLight,this.light),i.uniform1f(l.uLightAmt,c.lightAmount),i.uniform1f(l.uScan,c.scan?this.scanY(o):-9),i.uniform1f(l.uMarks,c.marks?1:0);let p=this.focus();i.uniform1f(l.uFocus,p);let b=Math.max(.01,c.density),g=Math.max(1,Math.min(h,this.count,Math.round(this.count*b))),M=g/this.count*Math.max(.1,1-(1-c.gather)*(1-.75*p)*p);return i.uniform1f(l.uCellPx,o.cell/Math.sqrt(M)*(e/2)/Math.tan(q/2)),p>.001&&(i.clear(i.DEPTH_BUFFER_BIT),i.enable(i.DEPTH_TEST),i.depthFunc(i.LEQUAL),i.disable(i.BLEND),i.colorMask(!1,!1,!1,!1),i.depthMask(!0),i.uniform1f(l.uDepthPass,1),i.drawArrays(i.POINTS,0,g),i.colorMask(!0,!0,!0,!0),i.depthMask(!1),i.enable(i.BLEND)),i.blendFunc(i.ONE,i.ONE_MINUS_SRC_ALPHA),i.uniform1f(l.uDepthPass,0),i.drawArrays(i.POINTS,0,g),i.disable(i.DEPTH_TEST),i.depthMask(!0),i.disableVertexAttribArray(0),i.disableVertexAttribArray(1),i.disableVertexAttribArray(2),i.disableVertexAttribArray(3),i.disable(i.BLEND),!0}scanY(t){if(this.reduced)return 0;let s=this.time*.12%1;return t.halfH*1.1-s*t.halfH*2.2}drawHud(t,s,e,r){let n=this.to,h=this.settings,a=this.trackerIdx.length;if(!n||a===0)return;let o=this.viewProj,i=this.trackerScreen,c=this.tmp,l=this.frameNo%8===0||this.trackerLabels[0]==="",f=this.focus();for(let d=0;d<a;d++){let m=this.trackerIdx[d],p=n.positions[m*3],b=n.positions[m*3+1],g=n.positions[m*3+2]*h.depth;ot(p,b,m,this.time,this.reduced?0:h.drift,h.gather,f,c);let M=p+c[0],E=b+c[1],A=g+c[2],T=o[3]*M+o[7]*E+o[11]*A+o[15];if(T<=.01){i[d*3+2]=0;continue}if(i[d*3]=(o[0]*M+o[4]*E+o[8]*A+o[12])/T*.5*s+.5*s,i[d*3+1]=(.5-(o[1]*M+o[5]*E+o[9]*A+o[13])/T*.5)*e,i[d*3+2]=1,l){let D=C=>(C>=0?"+":"\u2212")+Math.abs(C).toFixed(2);this.trackerLabels[d]=`${String(d+1).padStart(2,"0")}  ${D(M)} ${D(E)} ${D(A)}`}}if(t.save(),t.strokeStyle=this.hudColor,t.fillStyle=this.hudColor,t.lineWidth=Math.max(1,r),h.links){t.globalAlpha=this.hudAlpha*.4,t.beginPath();for(let d=0;d<a;d++){let m=d,p=(d+1)%a,b=(d+3)%a;i[m*3+2]&&(i[p*3+2]&&(t.moveTo(i[m*3],i[m*3+1]),t.lineTo(i[p*3],i[p*3+1])),d%2===0&&i[b*3+2]&&(t.moveTo(i[m*3],i[m*3+1]),t.lineTo(i[b*3],i[b*3+1])))}t.stroke()}if(h.track){let d=8*r,m=4*r;t.globalAlpha=this.hudAlpha*.9,t.beginPath();for(let p=0;p<a;p++){if(!i[p*3+2])continue;let b=i[p*3],g=i[p*3+1];t.moveTo(b-d,g-d+m),t.lineTo(b-d,g-d),t.lineTo(b-d+m,g-d),t.moveTo(b+d-m,g-d),t.lineTo(b+d,g-d),t.lineTo(b+d,g-d+m),t.moveTo(b+d,g+d-m),t.lineTo(b+d,g+d),t.lineTo(b+d-m,g+d),t.moveTo(b-d+m,g+d),t.lineTo(b-d,g+d),t.lineTo(b-d,g+d-m)}t.stroke(),t.globalAlpha=this.hudAlpha*.75,t.font=`${Math.round(9.5*r)}px ui-monospace, SFMono-Regular, Menlo, monospace`,t.textBaseline="middle";for(let p=0;p<a;p++){if(!i[p*3+2])continue;let b=i[p*3]>s*.66;t.textAlign=b?"right":"left";let g=b?i[p*3]-d-4*r:i[p*3]+d+4*r;t.fillText(this.trackerLabels[p],g,i[p*3+1]-d)}}t.restore()}};var Vt={depthSource:"model",drift:.3,splash:.6,gather:.85,depth:1,pointSize:.5,density:1,sharpness:.85,track:!0,links:!0,scan:!0,trails:!1,marks:!1,trackers:6,travel:"melt",travelTime:2.8,autoplay:!1,hold:6,colorMode:"true",light:"#4be3c0",lightAmount:.9,background:"#050506",turn:.5};export{lt as DepthSwarmEngine,Vt as SETTINGS};
