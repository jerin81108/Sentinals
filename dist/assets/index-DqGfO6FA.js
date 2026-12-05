var W0=Object.defineProperty;var X0=(s,e,t)=>e in s?W0(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var Ue=(s,e,t)=>X0(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();function er(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function Qm(s,e){s.prototype=Object.create(e.prototype),s.prototype.constructor=s,s.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var oi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Oa={duration:.5,overwrite:!1,delay:0},Cf,dn,Ft,yi=1e8,Pt=1/yi,oh=Math.PI*2,q0=oh/4,Y0=0,eg=Math.sqrt,$0=Math.cos,Z0=Math.sin,ln=function(e){return typeof e=="string"},Gt=function(e){return typeof e=="function"},dr=function(e){return typeof e=="number"},Rf=function(e){return typeof e>"u"},Xi=function(e){return typeof e=="object"},Hn=function(e){return e!==!1},Pf=function(){return typeof window<"u"},ja=function(e){return Gt(e)||ln(e)},tg=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Sn=Array.isArray,K0=/random\([^)]+\)/g,J0=/,\s*/g,Pd=/(?:-?\.?\d|\.)+/gi,ng=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ao=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,eu=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,ig=/[+-]=-?[.\d]+/,j0=/[^,'"\[\]\s]+/gi,Q0=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Bt,Ni,ah,Lf,li={},gc={},rg,sg=function(e){return(gc=Co(e,li))&&qn},Df=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Fa=function(e,t){return!t&&console.warn(e)},og=function(e,t){return e&&(li[e]=t)&&gc&&(gc[e]=t)||li},za=function(){return 0},ev={suppressEvents:!0,isStart:!0,kill:!1},Kl={suppressEvents:!0,kill:!1},tv={suppressEvents:!0},If={},Lr=[],lh={},ag,Qn={},tu={},Ld=30,Jl=[],Nf="",Uf=function(e){var t=e[0],n,i;if(Xi(t)||Gt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=Jl.length;i--&&!Jl[i].targetTest(t););n=Jl[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Rg(e[i],n)))||e.splice(i,1);return e},ds=function(e){return e._gsap||Uf(Si(e))[0]._gsap},lg=function(e,t,n){return(n=e[t])&&Gt(n)?e[t]():Rf(n)&&e.getAttribute&&e.getAttribute(t)||n},Vn=function(e,t){return(e=e.split(",")).forEach(t)||e},Wt=function(e){return Math.round(e*1e5)/1e5||0},zt=function(e){return Math.round(e*1e7)/1e7||0},mo=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},nv=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},_c=function(){var e=Lr.length,t=Lr.slice(0),n,i;for(lh={},Lr.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Of=function(e){return!!(e._initted||e._startAt||e.add)},cg=function(e,t,n,i){Lr.length&&!dn&&_c(),e.render(t,n,!!(dn&&t<0&&Of(e))),Lr.length&&!dn&&_c()},ug=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(j0).length<2?t:ln(e)?e.trim():e},hg=function(e){return e},ci=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},iv=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},Co=function(e,t){for(var n in t)e[n]=t[n];return e},Dd=function s(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Xi(t[n])?s(e[n]||(e[n]={}),t[n]):t[n]);return e},vc=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},ya=function(e){var t=e.parent||Bt,n=e.keyframes?iv(Sn(e.keyframes)):ci;if(Hn(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},rv=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},fg=function(e,t,n,i,r){var o=e[i],a;if(r)for(a=t[r];o&&o[r]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},Gc=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=t._prev,o=t._next;r?r._next=o:e[n]===t&&(e[n]=o),o?o._prev=r:e[i]===t&&(e[i]=r),t._next=t._prev=t.parent=null},Fr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},ps=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},sv=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},ch=function(e,t,n,i){return e._startAt&&(dn?e._startAt.revert(Kl):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},ov=function s(e){return!e||e._ts&&s(e.parent)},Id=function(e){return e._repeat?Ro(e._tTime,e=e.duration()+e._rDelay)*e:0},Ro=function(e,t){var n=Math.floor(e=zt(e/t));return e&&n===e?n-1:n},xc=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Wc=function(e){return e._end=zt(e._start+(e._tDur/Math.abs(e._ts||e._rts||Pt)||0))},Xc=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=zt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Wc(e),n._dirty||ps(n,e)),e},dg=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=xc(e.rawTime(),t),(!t._dur||Ka(0,t.totalDuration(),n)-t._tTime>Pt)&&t.render(n,!0)),ps(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Pt}},Fi=function(e,t,n,i){return t.parent&&Fr(t),t._start=zt((dr(n)?n:!n&&yc(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Bt?pi(e,n,t):e._time)+t._delay),t._end=zt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),fg(e,t,"_first","_last",e._sort?"_start":0),yc(t)||(e._recent=t),i||dg(e,t),e._ts<0&&Xc(e,e._tTime),e},pg=function(e,t){return(li.ScrollTrigger||Df("scrollTrigger",t))&&li.ScrollTrigger.create(t,e)},mg=function(e,t,n,i,r){if(zf(e,t,r),!e._initted)return 1;if(!n&&e._pt&&!dn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&ag!==ni.frame)return Lr.push(e),e._lazy=[r,i],1},av=function s(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||s(t))},yc=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},lv=function(e,t,n,i){var r=e.ratio,o=t<0||!t&&(!e._start&&av(e)&&!(!e._initted&&yc(e))||(e._ts<0||e._dp._ts<0)&&!yc(e))?0:1,a=e._rDelay,l=0,c,u,h;if(a&&e._repeat&&(l=Ka(0,e._tDur,t),u=Ro(l,a),e._yoyo&&u&1&&(o=1-o),u!==Ro(e._tTime,a)&&(r=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==r||dn||i||e._zTime===Pt||!t&&e._zTime){if(!e._initted&&mg(e,t,i,n,l))return;for(h=e._zTime,e._zTime=t||(n?Pt:0),n||(n=t&&!h),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&ch(e,t,n,!0),e._onUpdate&&!n&&ri(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&ri(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Fr(e,1),!n&&!dn&&(ri(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},cv=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},Po=function(e,t,n,i){var r=e._repeat,o=zt(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=r?r<0?1e10:zt(o*(r+1)+e._rDelay*r):o,a>0&&!i&&Xc(e,e._tTime=e._tDur*a),e.parent&&Wc(e),n||ps(e.parent,e),e},Nd=function(e){return e instanceof Bn?ps(e):Po(e,e._dur)},uv={_start:0,endTime:za,totalDuration:za},pi=function s(e,t,n){var i=e.labels,r=e._recent||uv,o=e.duration()>=yi?r.endTime(!1):e._dur,a,l,c;return ln(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?r:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(Sn(n)?n[0]:n).totalDuration()),a>1?s(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},Sa=function(e,t,n){var i=dr(t[1]),r=(i?2:1)+(e<2?0:1),o=t[r],a,l;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Hn(l.vars.inherit)&&l.parent;o.immediateRender=Hn(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[r-1]}return new Kt(t[0],o,t[r+1])},Gr=function(e,t){return e||e===0?t(e):t},Ka=function(e,t,n){return n<e?e:n>t?t:n},vn=function(e,t){return!ln(e)||!(t=Q0.exec(e))?"":t[1]},hv=function(e,t,n){return Gr(n,function(i){return Ka(e,t,i)})},uh=[].slice,gg=function(e,t){return e&&Xi(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Xi(e[0]))&&!e.nodeType&&e!==Ni},fv=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var r;return ln(i)&&!t||gg(i,1)?(r=n).push.apply(r,Si(i)):n.push(i)})||n},Si=function(e,t,n){return Ft&&!t&&Ft.selector?Ft.selector(e):ln(e)&&!n&&(ah||!Lo())?uh.call((t||Lf).querySelectorAll(e),0):Sn(e)?fv(e,n):gg(e)?uh.call(e,0):e?[e]:[]},hh=function(e){return e=Si(e)[0]||Fa("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Si(t,n.querySelectorAll?n:n===e?Fa("Invalid scope")||Lf.createElement("div"):e)}},_g=function(e){return e.sort(function(){return .5-Math.random()})},vg=function(e){if(Gt(e))return e;var t=Xi(e)?e:{each:e},n=ms(t.ease),i=t.from||0,r=parseFloat(t.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=t.axis,u=i,h=i;return ln(i)?u=h={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],h=i[1]),function(d,f,_){var p=(_||t).length,g=o[p],m,v,y,x,E,w,b,T,M;if(!g){if(M=t.grid==="auto"?0:(t.grid||[1,yi])[1],!M){for(b=-yi;b<(b=_[M++].getBoundingClientRect().left)&&M<p;);M<p&&M--}for(g=o[p]=[],m=l?Math.min(M,p)*u-.5:i%M,v=M===yi?0:l?p*h/M-.5:i/M|0,b=0,T=yi,w=0;w<p;w++)y=w%M-m,x=v-(w/M|0),g[w]=E=c?Math.abs(c==="y"?x:y):eg(y*y+x*x),E>b&&(b=E),E<T&&(T=E);i==="random"&&_g(g),g.max=b-T,g.min=T,g.v=p=(parseFloat(t.amount)||parseFloat(t.each)*(M>p?p-1:c?c==="y"?p/M:M:Math.max(M,p/M))||0)*(i==="edges"?-1:1),g.b=p<0?r-p:r,g.u=vn(t.amount||t.each)||0,n=n&&p<0?Ev(n):n}return p=(g[d]-g.min)/g.max||0,zt(g.b+(n?n(p):p)*g.v)+g.u}},fh=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=zt(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(dr(n)?0:vn(n))}},xg=function(e,t){var n=Sn(e),i,r;return!n&&Xi(e)&&(i=n=e.radius||yi,e.values?(e=Si(e.values),(r=!dr(e[0]))&&(i*=i)):e=fh(e.increment)),Gr(t,n?Gt(e)?function(o){return r=e(o),Math.abs(r-o)<=i?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=yi,u=0,h=e.length,d,f;h--;)r?(d=e[h].x-a,f=e[h].y-l,d=d*d+f*f):d=Math.abs(e[h]-a),d<c&&(c=d,u=h);return u=!i||c<=i?e[u]:o,r||u===o||dr(o)?u:u+vn(o)}:fh(e))},yg=function(e,t,n,i){return Gr(Sn(e)?!t:n===!0?!!(n=0):!i,function(){return Sn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},dv=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(r,o){return o(r)},i)}},pv=function(e,t){return function(n){return e(parseFloat(n))+(t||vn(n))}},mv=function(e,t,n){return Mg(e,t,0,1,n)},Sg=function(e,t,n){return Gr(n,function(i){return e[~~t(i)]})},gv=function s(e,t,n){var i=t-e;return Sn(e)?Sg(e,s(0,e.length),t):Gr(n,function(r){return(i+(r-e)%i)%i+e})},_v=function s(e,t,n){var i=t-e,r=i*2;return Sn(e)?Sg(e,s(0,e.length-1),t):Gr(n,function(o){return o=(r+(o-e)%r)%r||0,e+(o>i?r-o:o)})},Ba=function(e){return e.replace(K0,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(J0);return yg(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},Mg=function(e,t,n,i,r){var o=t-e,a=i-n;return Gr(r,function(l){return n+((l-e)/o*a||0)})},vv=function s(e,t,n,i){var r=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!r){var o=ln(e),a={},l,c,u,h,d;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(Sn(e)&&!Sn(t)){for(u=[],h=e.length,d=h-2,c=1;c<h;c++)u.push(s(e[c-1],e[c]));h--,r=function(_){_*=h;var p=Math.min(d,~~_);return u[p](_-p)},n=t}else i||(e=Co(Sn(e)?[]:{},e));if(!u){for(l in t)Ff.call(a,e,l,"get",t[l]);r=function(_){return Hf(_,a)||(o?e.p:e)}}}return Gr(n,r)},Ud=function(e,t,n){var i=e.labels,r=yi,o,a,l;for(o in i)a=i[o]-t,a<0==!!n&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},ri=function(e,t,n){var i=e.vars,r=i[t],o=Ft,a=e._ctx,l,c,u;if(r)return l=i[t+"Params"],c=i.callbackScope||e,n&&Lr.length&&_c(),a&&(Ft=a),u=l?r.apply(c,l):r.call(c),Ft=o,u},ua=function(e){return Fr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!dn),e.progress()<1&&ri(e,"onInterrupt"),e},lo,wg=[],bg=function(e){if(e)if(e=!e.name&&e.default||e,Pf()||e.headless){var t=e.name,n=Gt(e),i=t&&!n&&e.init?function(){this._props=[]}:e,r={init:za,render:Hf,add:Ff,kill:Uv,modifier:Nv,rawVars:0},o={targetTest:0,get:0,getSetter:kf,aliases:{},register:0};if(Lo(),e!==i){if(Qn[t])return;ci(i,ci(vc(e,r),o)),Co(i.prototype,Co(r,vc(e,o))),Qn[i.prop=t]=i,e.targetTest&&(Jl.push(i),If[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}og(t,i),e.register&&e.register(qn,i,Gn)}else wg.push(e)},Lt=255,ha={aqua:[0,Lt,Lt],lime:[0,Lt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Lt],navy:[0,0,128],white:[Lt,Lt,Lt],olive:[128,128,0],yellow:[Lt,Lt,0],orange:[Lt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Lt,0,0],pink:[Lt,192,203],cyan:[0,Lt,Lt],transparent:[Lt,Lt,Lt,0]},nu=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Lt+.5|0},Eg=function(e,t,n){var i=e?dr(e)?[e>>16,e>>8&Lt,e&Lt]:0:ha.black,r,o,a,l,c,u,h,d,f,_;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),ha[e])i=ha[e];else if(e.charAt(0)==="#"){if(e.length<6&&(r=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+r+r+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Lt,i&Lt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Lt,e&Lt]}else if(e.substr(0,3)==="hsl"){if(i=_=e.match(Pd),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,r=u*2-o,i.length>3&&(i[3]*=1),i[0]=nu(l+1/3,r,o),i[1]=nu(l,r,o),i[2]=nu(l-1/3,r,o);else if(~e.indexOf("="))return i=e.match(ng),n&&i.length<4&&(i[3]=1),i}else i=e.match(Pd)||ha.transparent;i=i.map(Number)}return t&&!_&&(r=i[0]/Lt,o=i[1]/Lt,a=i[2]/Lt,h=Math.max(r,o,a),d=Math.min(r,o,a),u=(h+d)/2,h===d?l=c=0:(f=h-d,c=u>.5?f/(2-h-d):f/(h+d),l=h===r?(o-a)/f+(o<a?6:0):h===o?(a-r)/f+2:(r-o)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},Tg=function(e){var t=[],n=[],i=-1;return e.split(Dr).forEach(function(r){var o=r.match(ao)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},Od=function(e,t,n){var i="",r=(e+i).match(Dr),o=t?"hsla(":"rgba(",a=0,l,c,u,h;if(!r)return e;if(r=r.map(function(d){return(d=Eg(d,t,1))&&o+(t?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(u=Tg(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(Dr,"1").split(ao),h=c.length-1;a<h;a++)i+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(u.length?u:r.length?r:n).shift());if(!c)for(c=e.split(Dr),h=c.length-1;a<h;a++)i+=c[a]+r[a];return i+c[h]},Dr=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in ha)s+="|"+e+"\\b";return new RegExp(s+")","gi")})(),xv=/hsl[a]?\(/,Ag=function(e){var t=e.join(" "),n;if(Dr.lastIndex=0,Dr.test(t))return n=xv.test(t),e[1]=Od(e[1],n),e[0]=Od(e[0],n,Tg(e[1])),!0},ka,ni=(function(){var s=Date.now,e=500,t=33,n=s(),i=n,r=1e3/240,o=r,a=[],l,c,u,h,d,f,_=function p(g){var m=s()-i,v=g===!0,y,x,E,w;if((m>e||m<0)&&(n+=m-t),i+=m,E=i-n,y=E-o,(y>0||v)&&(w=++h.frame,d=E-h.time*1e3,h.time=E=E/1e3,o+=y+(y>=r?0:r-y),x=1),v||(l=c(p)),x)for(f=0;f<a.length;f++)a[f](E,d,w,g)};return h={time:0,frame:0,tick:function(){_(!0)},deltaRatio:function(g){return d/(1e3/(g||60))},wake:function(){rg&&(!ah&&Pf()&&(Ni=ah=window,Lf=Ni.document||{},li.gsap=qn,(Ni.gsapVersions||(Ni.gsapVersions=[])).push(qn.version),sg(gc||Ni.GreenSockGlobals||!Ni.gsap&&Ni||{}),wg.forEach(bg)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=u||function(g){return setTimeout(g,o-h.time*1e3+1|0)},ka=1,_(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),ka=0,c=za},lagSmoothing:function(g,m){e=g||1/0,t=Math.min(m||33,e)},fps:function(g){r=1e3/(g||240),o=h.time*1e3+r},add:function(g,m,v){var y=m?function(x,E,w,b){g(x,E,w,b),h.remove(y)}:g;return h.remove(g),a[v?"unshift":"push"](y),Lo(),y},remove:function(g,m){~(m=a.indexOf(g))&&a.splice(m,1)&&f>=m&&f--},_listeners:a},h})(),Lo=function(){return!ka&&ni.wake()},pt={},yv=/^[\d.\-M][\d.\-,\s]/,Sv=/["']/g,Mv=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],r=1,o=n.length,a,l,c;r<o;r++)l=n[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[i]=isNaN(c)?c.replace(Sv,"").trim():+c,i=l.substr(a+1).trim();return t},wv=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},bv=function(e){var t=(e+"").split("("),n=pt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[Mv(t[1])]:wv(e).split(",").map(ug)):pt._CE&&yv.test(e)?pt._CE("",e):n},Ev=function(e){return function(t){return 1-e(1-t)}},ms=function(e,t){return e&&(Gt(e)?e:pt[e]||bv(e))||t},Rs=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var r={easeIn:t,easeOut:n,easeInOut:i},o;return Vn(e,function(a){pt[a]=li[a]=r,pt[o=a.toLowerCase()]=n;for(var l in r)pt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=pt[a+"."+l]=r[l]}),r},Cg=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},iu=function s(e,t,n){var i=t>=1?t:1,r=(n||(e?.3:.45))/(t<1?t:1),o=r/oh*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*Z0((u-o)*r)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:Cg(a);return r=oh/r,l.config=function(c,u){return s(e,c,u)},l},ru=function s(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(r){return 1-n(1-r)}:Cg(n);return i.config=function(r){return s(e,r)},i};Vn("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,e){var t=e<5?e+1:e;Rs(s+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});pt.Linear.easeNone=pt.none=pt.Linear.easeIn;Rs("Elastic",iu("in"),iu("out"),iu());(function(s,e){var t=1/e,n=2*t,i=2.5*t,r=function(a){return a<t?s*a*a:a<n?s*Math.pow(a-1.5/e,2)+.75:a<i?s*(a-=2.25/e)*a+.9375:s*Math.pow(a-2.625/e,2)+.984375};Rs("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);Rs("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});Rs("Circ",function(s){return-(eg(1-s*s)-1)});Rs("Sine",function(s){return s===1?1:-$0(s*q0)+1});Rs("Back",ru("in"),ru("out"),ru());pt.SteppedEase=pt.steps=li.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),r=t?1:0,o=1-Pt;return function(a){return((i*Ka(0,o,a)|0)+r)*n}}};Oa.ease=pt["quad.out"];Vn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return Nf+=s+","+s+"Params,"});var Rg=function(e,t){this.id=Y0++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:lg,this.set=t?t.getSetter:kf},Ha=(function(){function s(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Po(this,+t.duration,1,1),this.data=t.data,Ft&&(this._ctx=Ft,Ft.data.push(this)),ka||ni.wake()}var e=s.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,Po(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(Lo(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Xc(this,n),!r._dp||r.parent||dg(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Fi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Pt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),cg(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Id(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Id(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?Ro(this._tTime,r)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Pt?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?xc(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Pt?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(Ka(-Math.abs(this._delay),a,r),i!==!1),Wc(this),sv(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Lo(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==Pt,o;if(r)for(this._tTime-=Pt,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+Pt){r=!1;break}o=o._next}this.totalTime(i,r)}return this},e.startTime=function(n){if(arguments.length){this._start=zt(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Fi(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Hn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?xc(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=tv);var i=dn;return dn=n,Of(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),dn=i,this},e.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Nd(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Nd(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(pi(this,n),Hn(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Hn(i)),this._dur||(this._zTime=-Pt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Pt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Pt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-Pt)},e.eventCallback=function(n,i,r){var o=this.vars;return arguments.length>1?(i?(o[n]=i,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this,r=i._prom;return new Promise(function(o){var a=Gt(n)?n:hg,l=function(){var u=i.then;i.then=null,r&&r(),Gt(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=u),o(a),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){ua(this)},s})();ci(Ha.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Pt,_prom:0,_ps:!1,_rts:1});var Bn=(function(s){Qm(e,s);function e(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=Hn(n.sortChildren),Bt&&Fi(n.parent||Bt,er(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&pg(er(r),n.scrollTrigger),r}var t=e.prototype;return t.to=function(i,r,o){return Sa(0,arguments,this),this},t.from=function(i,r,o){return Sa(1,arguments,this),this},t.fromTo=function(i,r,o,a){return Sa(2,arguments,this),this},t.set=function(i,r,o){return r.duration=0,r.parent=this,ya(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Kt(i,r,pi(this,o),1),this},t.call=function(i,r,o){return Fi(this,Kt.delayedCall(0,i,r),o)},t.staggerTo=function(i,r,o,a,l,c,u){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new Kt(i,o,pi(this,l)),this},t.staggerFrom=function(i,r,o,a,l,c,u){return o.runBackwards=1,ya(o).immediateRender=Hn(o.immediateRender),this.staggerTo(i,r,o,a,l,c,u)},t.staggerFromTo=function(i,r,o,a,l,c,u,h){return a.startAt=o,ya(a).immediateRender=Hn(a.immediateRender),this.staggerTo(i,r,a,l,c,u,h)},t.render=function(i,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:zt(i),h=this._zTime<0!=i<0&&(this._initted||!c),d,f,_,p,g,m,v,y,x,E,w,b;if(this!==Bt&&u>l&&i>=0&&(u=l),u!==this._tTime||o||h){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),d=u,x=this._start,y=this._ts,m=!y,h&&(c||(a=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(w=this._yoyo,g=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(g*100+i,r,o);if(d=zt(u%g),u===l?(p=this._repeat,d=c):(E=zt(u/g),p=~~E,p&&p===E&&(d=c,p--),d>c&&(d=c)),E=Ro(this._tTime,g),!a&&this._tTime&&E!==p&&this._tTime-E*g-this._dur<=0&&(E=p),w&&p&1&&(d=c-d,b=1),p!==E&&!this._lock){var T=w&&E&1,M=T===(w&&p&1);if(p<E&&(T=!T),a=T?0:u%c?c:u,this._lock=1,this.render(a||(b?0:zt(p*g)),r,!c)._lock=0,this._tTime=u,!r&&this.parent&&ri(this,"onRepeat"),this.vars.repeatRefresh&&!b&&(this.invalidate()._lock=1,E=p),a&&a!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,M&&(this._lock=2,a=T?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!b&&this.invalidate()),this._lock=0,!this._ts&&!m)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=cv(this,zt(a),zt(d)),v&&(u-=d-(d=v._start))),this._tTime=u,this._time=d,this._act=!!y,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&c&&!r&&!E&&(ri(this,"onStart"),this._tTime!==u))return this;if(d>=a&&i>=0)for(f=this._first;f;){if(_=f._next,(f._act||d>=f._start)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,r,o);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,r,o),d!==this._time||!this._ts&&!m){v=0,_&&(u+=this._zTime=-Pt);break}}f=_}else{f=this._last;for(var S=i<0?i:d;f;){if(_=f._prev,(f._act||S<=f._end)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,r,o);if(f.render(f._ts>0?(S-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(S-f._start)*f._ts,r,o||dn&&Of(f)),d!==this._time||!this._ts&&!m){v=0,_&&(u+=this._zTime=S?-Pt:Pt);break}}f=_}}if(v&&!r&&(this.pause(),v.render(d>=a?0:-Pt)._zTime=d>=a?1:-1,this._ts))return this._start=x,Wc(this),this.render(i,r,o);this._onUpdate&&!r&&ri(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(x===this._start||Math.abs(y)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Fr(this,1),!r&&!(i<0&&!a)&&(u||a||!l)&&(ri(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,r){var o=this;if(dr(r)||(r=pi(this,r,i)),!(i instanceof Ha)){if(Sn(i))return i.forEach(function(a){return o.add(a,r)}),this;if(ln(i))return this.addLabel(i,r);if(Gt(i))i=Kt.delayedCall(0,i);else return this}return this!==i?Fi(this,i,r):this},t.getChildren=function(i,r,o,a){i===void 0&&(i=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-yi);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Kt?r&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},t.getById=function(i){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===i)return r[o]},t.remove=function(i){return ln(i)?this.removeLabel(i):Gt(i)?this.killTweensOf(i):(i.parent===this&&Gc(this,i),i===this._recent&&(this._recent=this._last),ps(this))},t.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=zt(ni.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},t.addLabel=function(i,r){return this.labels[i]=pi(this,r),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,r,o){var a=Kt.delayedCall(0,r||za,o);return a.data="isPause",this._hasPause=1,Fi(this,a,pi(this,i))},t.removePause=function(i){var r=this._first;for(i=pi(this,i);r;)r._start===i&&r.data==="isPause"&&Fr(r),r=r._next},t.killTweensOf=function(i,r,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)Tr!==a[l]&&a[l].kill(i,r);return this},t.getTweensOf=function(i,r){for(var o=[],a=Si(i),l=this._first,c=dr(r),u;l;)l instanceof Kt?nv(l._targets,a)&&(c?(!Tr||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(u=l.getTweensOf(a,r)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(i,r){r=r||{};var o=this,a=pi(o,i),l=r,c=l.startAt,u=l.onStart,h=l.onStartParams,d=l.immediateRender,f,_=Kt.to(o,ci({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Pt,onStart:function(){if(o.pause(),!f){var g=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());_._dur!==g&&Po(_,g,0,1).render(_._time,!0,!0),f=1}u&&u.apply(_,h||[])}},r));return d?_.render(0):_},t.tweenFromTo=function(i,r,o){return this.tweenTo(r,ci({startAt:{time:pi(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),Ud(this,pi(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),Ud(this,pi(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Pt)},t.shiftChildren=function(i,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=zt(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=i);return ps(this)},t.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),ps(this)},t.totalDuration=function(i){var r=0,o=this,a=o._last,l=yi,c,u,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(h=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Fi(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(r-=u,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=zt(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;Po(o,o===Bt&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(Bt._ts&&(cg(Bt,xc(i,Bt)),ag=ni.frame),ni.frame>=Ld){Ld+=oi.autoSleep||120;var r=Bt._first;if((!r||!r._ts)&&oi.autoSleep&&ni._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||ni.sleep()}}},e})(Ha);ci(Bn.prototype,{_lock:0,_hasPause:0,_forcing:0});var Tv=function(e,t,n,i,r,o,a){var l=new Gn(this._pt,e,t,0,1,Ng,null,r),c=0,u=0,h,d,f,_,p,g,m,v;for(l.b=n,l.e=i,n+="",i+="",(m=~i.indexOf("random("))&&(i=Ba(i)),o&&(v=[n,i],o(v,e,t),n=v[0],i=v[1]),d=n.match(eu)||[];h=eu.exec(i);)_=h[0],p=i.substring(c,h.index),f?f=(f+1)%5:p.substr(-5)==="rgba("&&(f=1),_!==d[u++]&&(g=parseFloat(d[u-1])||0,l._pt={_next:l._pt,p:p||u===1?p:",",s:g,c:_.charAt(1)==="="?mo(g,_)-g:parseFloat(_)-g,m:f&&f<4?Math.round:0},c=eu.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(ig.test(i)||m)&&(l.e=0),this._pt=l,l},Ff=function(e,t,n,i,r,o,a,l,c,u){Gt(i)&&(i=i(r||0,e,o));var h=e[t],d=n!=="get"?n:Gt(h)?c?e[t.indexOf("set")||!Gt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():h,f=Gt(h)?c?Lv:Dg:Bf,_;if(ln(i)&&(~i.indexOf("random(")&&(i=Ba(i)),i.charAt(1)==="="&&(_=mo(d,i)+(vn(d)||0),(_||_===0)&&(i=_))),!u||d!==i||dh)return!isNaN(d*i)&&i!==""?(_=new Gn(this._pt,e,t,+d||0,i-(d||0),typeof h=="boolean"?Iv:Ig,0,f),c&&(_.fp=c),a&&_.modifier(a,this,e),this._pt=_):(!h&&!(t in e)&&Df(t,i),Tv.call(this,e,t,d,i,f,l||oi.stringFilter,c))},Av=function(e,t,n,i,r){if(Gt(e)&&(e=Ma(e,r,t,n,i)),!Xi(e)||e.style&&e.nodeType||Sn(e)||tg(e))return ln(e)?Ma(e,r,t,n,i):e;var o={},a;for(a in e)o[a]=Ma(e[a],r,t,n,i);return o},Pg=function(e,t,n,i,r,o){var a,l,c,u;if(Qn[e]&&(a=new Qn[e]).init(r,a.rawVars?t[e]:Av(t[e],i,r,o,n),n,i,o)!==!1&&(n._pt=l=new Gn(n._pt,r,e,0,1,a.render,a,0,a.priority),n!==lo))for(c=n._ptLookup[n._targets.indexOf(r)],u=a._props.length;u--;)c[a._props[u]]=l;return a},Tr,dh,zf=function s(e,t,n){var i=e.vars,r=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,h=i.yoyoEase,d=i.keyframes,f=i.autoRevert,_=e._dur,p=e._startAt,g=e._targets,m=e.parent,v=m&&m.data==="nested"?m.vars.targets:g,y=e._overwrite==="auto"&&!Cf,x=e.timeline,E=i.easeReverse||h,w,b,T,M,S,C,P,U,O,F,z,W,D;if(x&&(!d||!r)&&(r="none"),e._ease=ms(r,Oa.ease),e._rEase=E&&(ms(E)||e._ease),e._from=!x&&!!i.runBackwards,e._from&&(e.ratio=1),!x||d&&!i.stagger){if(U=g[0]?ds(g[0]).harness:0,W=U&&i[U.prop],w=vc(i,If),p&&(p._zTime<0&&p.progress(1),t<0&&u&&a&&!f?p.render(-1,!0):p.revert(u&&_?Kl:ev),p._lazy=0),o){if(Fr(e._startAt=Kt.set(g,ci({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!p&&Hn(l),startAt:null,delay:0,onUpdate:c&&function(){return ri(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(dn||!a&&!f)&&e._startAt.revert(Kl),a&&_&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&_&&!p){if(t&&(a=!1),T=ci({overwrite:!1,data:"isFromStart",lazy:a&&!p&&Hn(l),immediateRender:a,stagger:0,parent:m},w),W&&(T[U.prop]=W),Fr(e._startAt=Kt.set(g,T)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(dn?e._startAt.revert(Kl):e._startAt.render(-1,!0)),e._zTime=t,!a)s(e._startAt,Pt,Pt);else if(!t)return}for(e._pt=e._ptCache=0,l=_&&Hn(l)||l&&!_,b=0;b<g.length;b++){if(S=g[b],P=S._gsap||Uf(g)[b]._gsap,e._ptLookup[b]=F={},lh[P.id]&&Lr.length&&_c(),z=v===g?b:v.indexOf(S),U&&(O=new U).init(S,W||w,e,z,v)!==!1&&(e._pt=M=new Gn(e._pt,S,O.name,0,1,O.render,O,0,O.priority),O._props.forEach(function(q){F[q]=M}),O.priority&&(C=1)),!U||W)for(T in w)Qn[T]&&(O=Pg(T,w,e,z,S,v))?O.priority&&(C=1):F[T]=M=Ff.call(e,S,T,"get",w[T],z,v,0,i.stringFilter);e._op&&e._op[b]&&e.kill(S,e._op[b]),y&&e._pt&&(Tr=e,Bt.killTweensOf(S,F,e.globalTime(t)),D=!e.parent,Tr=0),e._pt&&l&&(lh[P.id]=1)}C&&Ug(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!D,d&&t<=0&&x.render(yi,!0,!0)},Cv=function(e,t,n,i,r,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(u=d[f][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return dh=1,e.vars[t]="+=0",zf(e,a),dh=0,l?Fa(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(f=c.length;f--;)h=c[f],u=h._pt||h,u.s=(i||i===0)&&!r?i:u.s+(i||0)+o*u.c,u.c=n-u.s,h.e&&(h.e=Wt(n)+vn(h.e)),h.b&&(h.b=u.s+vn(h.b))},Rv=function(e,t){var n=e[0]?ds(e[0]).harness:0,i=n&&n.aliases,r,o,a,l;if(!i)return t;r=Co({},t);for(o in i)if(o in r)for(l=i[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},Pv=function(e,t,n,i){var r=t.ease||i||"power1.inOut",o,a;if(Sn(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:r})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:r})},Ma=function(e,t,n,i,r){return Gt(e)?e.call(t,n,i,r):ln(e)&&~e.indexOf("random(")?Ba(e):e},Sc=Nf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Lg={};Vn(Sc+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return Lg[s]=1});Sc=Sc.split(",");var Kt=(function(s){Qm(e,s);function e(n,i,r,o){var a;typeof i=="number"&&(r.duration=i,i=r,r=null),a=s.call(this,o?i:ya(i))||this;var l=a.vars,c=l.duration,u=l.delay,h=l.immediateRender,d=l.stagger,f=l.overwrite,_=l.keyframes,p=l.defaults,g=l.scrollTrigger,m=i.parent||Bt,v=(Sn(n)||tg(n)?dr(n[0]):"length"in i)?[n]:Si(n),y,x,E,w,b,T,M,S;if(a._targets=v.length?Uf(v):Fa("GSAP target "+n+" not found. https://gsap.com",!oi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,_||d||ja(c)||ja(u)){i=a.vars;var C=i.easeReverse||i.yoyoEase;if(y=a.timeline=new Bn({data:"nested",defaults:p||{},targets:m&&m.data==="nested"?m.vars.targets:v}),y.kill(),y.parent=y._dp=er(a),y._start=0,d||ja(c)||ja(u)){if(w=v.length,M=d&&vg(d),Xi(d))for(b in d)~Sc.indexOf(b)&&(S||(S={}),S[b]=d[b]);for(x=0;x<w;x++)E=vc(i,Lg),E.stagger=0,C&&(E.easeReverse=C),S&&Co(E,S),T=v[x],E.duration=+Ma(c,er(a),x,T,v),E.delay=(+Ma(u,er(a),x,T,v)||0)-a._delay,!d&&w===1&&E.delay&&(a._delay=u=E.delay,a._start+=u,E.delay=0),y.to(T,E,M?M(x,T,v):0),y._ease=pt.none;y.duration()?c=u=0:a.timeline=0}else if(_){ya(ci(y.vars.defaults,{ease:"none"})),y._ease=ms(_.ease||i.ease||"none");var P=0,U,O,F;if(Sn(_))_.forEach(function(z){return y.to(v,z,">")}),y.duration();else{E={};for(b in _)b==="ease"||b==="easeEach"||Pv(b,_[b],E,_.easeEach);for(b in E)for(U=E[b].sort(function(z,W){return z.t-W.t}),P=0,x=0;x<U.length;x++)O=U[x],F={ease:O.e,duration:(O.t-(x?U[x-1].t:0))/100*c},F[b]=O.v,y.to(v,F,P),P+=F.duration;y.duration()<c&&y.to({},{duration:c-y.duration()})}}c||a.duration(c=y.duration())}else a.timeline=0;return f===!0&&!Cf&&(Tr=er(a),Bt.killTweensOf(v),Tr=0),Fi(m,er(a),r),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(h||!c&&!_&&a._start===zt(m._time)&&Hn(h)&&ov(er(a))&&m.data!=="nested")&&(a._tTime=-Pt,a.render(Math.max(0,-u)||0)),g&&pg(er(a),g),a}var t=e.prototype;return t.render=function(i,r,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,h=i>l-Pt&&!u?l:i<Pt?0:i,d,f,_,p,g,m,v,y;if(!c)lv(this,i,r,o);else if(h!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(d=h,y=this.timeline,this._repeat){if(p=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(p*100+i,r,o);if(d=zt(h%p),h===l?(_=this._repeat,d=c):(g=zt(h/p),_=~~g,_&&_===g?(d=c,_--):d>c&&(d=c)),m=this._yoyo&&_&1,m&&(d=c-d),g=Ro(this._tTime,p),d===a&&!o&&this._initted&&_===g)return this._tTime=h,this;_!==g&&this.vars.repeatRefresh&&!m&&!this._lock&&d!==p&&this._initted&&(this._lock=o=1,this.render(zt(p*_),!0).invalidate()._lock=0)}if(!this._initted){if(mg(this,u?i:d,o,r,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&_!==g))return this;if(c!==this._dur)return this.render(i,r,o)}if(this._rEase){var x=d<a;if(x!==this._inv){var E=x?a:c-a;this._inv=x,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=E?(x?-1:1)/E:0,this._invScale=x?-this.ratio:1-this.ratio,this._invEase=x?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(d/c);if(this._from&&(this.ratio=v=1-v),this._tTime=h,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&h&&!r&&!g&&(ri(this,"onStart"),this._tTime!==h))return this;for(f=this._pt;f;)f.r(v,f.d),f=f._next;y&&y.render(i<0?i:y._dur*y._ease(d/this._dur),r,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(u&&ch(this,i,r,o),ri(this,"onUpdate")),this._repeat&&_!==g&&this.vars.onRepeat&&!r&&this.parent&&ri(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&ch(this,i,!0,!0),(i||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&Fr(this,1),!r&&!(u&&!a)&&(h||a||m)&&(ri(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},t.resetTo=function(i,r,o,a,l){ka||ni.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||zf(this,c),u=this._ease(c/this._dur),Cv(this,i,r,o,a,u,c,l)?this.resetTo(i,r,o,a,1):(Xc(this,0),this.parent||fg(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?ua(this):this.scrollTrigger&&this.scrollTrigger.kill(!!dn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Tr&&Tr.vars.overwrite!==!0)._first||ua(this),this.parent&&o!==this.timeline.totalDuration()&&Po(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Si(i):a,c=this._ptLookup,u=this._pt,h,d,f,_,p,g,m;if((!r||r==="all")&&rv(a,l))return r==="all"&&(this._pt=0),ua(this);for(h=this._op=this._op||[],r!=="all"&&(ln(r)&&(p={},Vn(r,function(v){return p[v]=1}),r=p),r=Rv(a,r)),m=a.length;m--;)if(~l.indexOf(a[m])){d=c[m],r==="all"?(h[m]=r,_=d,f={}):(f=h[m]=h[m]||{},_=r);for(p in _)g=d&&d[p],g&&((!("kill"in g.d)||g.d.kill(p)===!0)&&Gc(this,g,"_pt"),delete d[p]),f!=="all"&&(f[p]=1)}return this._initted&&!this._pt&&u&&ua(this),this},e.to=function(i,r){return new e(i,r,arguments[2])},e.from=function(i,r){return Sa(1,arguments)},e.delayedCall=function(i,r,o,a){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,r,o){return Sa(2,arguments)},e.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(i,r)},e.killTweensOf=function(i,r,o){return Bt.killTweensOf(i,r,o)},e})(Ha);ci(Kt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Vn("staggerTo,staggerFrom,staggerFromTo",function(s){Kt[s]=function(){var e=new Bn,t=uh.call(arguments,0);return t.splice(s==="staggerFromTo"?5:4,0,0),e[s].apply(e,t)}});var Bf=function(e,t,n){return e[t]=n},Dg=function(e,t,n){return e[t](n)},Lv=function(e,t,n,i){return e[t](i.fp,n)},Dv=function(e,t,n){return e.setAttribute(t,n)},kf=function(e,t){return Gt(e[t])?Dg:Rf(e[t])&&e.setAttribute?Dv:Bf},Ig=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Iv=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Ng=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},Hf=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},Nv=function(e,t,n,i){for(var r=this._pt,o;r;)o=r._next,r.p===i&&r.modifier(e,t,n),r=o},Uv=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?Gc(this,t,"_pt"):t.dep||(n=1),t=i;return!n},Ov=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},Ug=function(e){for(var t=e._pt,n,i,r,o;t;){for(n=t._next,i=r;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:r=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=r},Gn=(function(){function s(t,n,i,r,o,a,l,c,u){this.t=n,this.s=r,this.c=o,this.p=i,this.r=a||Ig,this.d=l||this,this.set=c||Bf,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=s.prototype;return e.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=Ov,this.m=n,this.mt=r,this.tween=i},s})();Vn(Nf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return If[s]=1});li.TweenMax=li.TweenLite=Kt;li.TimelineLite=li.TimelineMax=Bn;Bt=new Bn({sortChildren:!1,defaults:Oa,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});oi.stringFilter=Ag;var gs=[],jl={},Fv=[],Fd=0,zv=0,su=function(e){return(jl[e]||Fv).map(function(t){return t()})},Va=function(){var e=Date.now(),t=[];e-Fd>2&&(su("matchMediaInit"),gs.forEach(function(n){var i=n.queries,r=n.conditions,o,a,l,c;for(a in i)o=Ni.matchMedia(i[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),su("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Fd=e,su("matchMedia"))},Og=(function(){function s(t,n){this.selector=n&&hh(n),this.data=[],this._r=[],this.isReverted=!1,this.id=zv++,t&&this.add(t)}var e=s.prototype;return e.add=function(n,i,r){Gt(n)&&(r=i,i=n,n=Gt);var o=this,a=function(){var c=Ft,u=o.selector,h;return c&&c!==o&&c.data.push(o),r&&(o.selector=hh(r)),Ft=o,h=i.apply(o,arguments),Gt(h)&&o._r.push(h),Ft=c,o.selector=u,o.isReverted=!1,h};return o.last=a,n===Gt?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var i=Ft;Ft=null,n(this),Ft=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof Kt&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var r=this;if(n?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof Bn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Kt)&&c.revert&&c.revert(n);r._r.forEach(function(u){return u(n,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=gs.length;o--;)gs[o].id===this.id&&gs.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Va):a.removeEventListener("change",Va)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},s})(),Bv=(function(){function s(t){this.contexts=[],this.scope=t,Ft&&Ft.data.push(this)}var e=s.prototype;return e.add=function(n,i,r){Xi(n)||(n={matches:n});var o=new Og(0,r||this.scope),a=o.conditions={},l,c,u;Ft&&!o.selector&&(o.selector=Ft.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=Ni.matchMedia(n[c]),l&&(gs.indexOf(o)<0&&gs.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(Va):l.addEventListener("change",Va),(o._mqs||(o._mqs=[])).push(l)));return u&&i(o,function(h){return o.add(null,h)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),Mc={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return bg(i)})},timeline:function(e){return new Bn(e)},getTweensOf:function(e,t){return Bt.getTweensOf(e,t)},getProperty:function(e,t,n,i){ln(e)&&(e=Si(e)[0]);var r=ds(e||{}).get,o=n?hg:ug;return n==="native"&&(n=""),e&&(t?o((Qn[t]&&Qn[t].get||r)(e,t,n,i)):function(a,l,c){return o((Qn[a]&&Qn[a].get||r)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=Si(e),e.length>1){var i=e.map(function(u){return qn.quickSetter(u,t,n)}),r=i.length;return function(u){for(var h=r;h--;)i[h](u)}}e=e[0]||{};var o=Qn[t],a=ds(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var h=new o;lo._pt=0,h.init(e,n?u+n:u,lo,0,[e]),h.render(1,h),lo._pt&&Hf(1,lo)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var i,r=qn.to(e,ci((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,u){return r.resetTo(t,l,c,u)};return o.tween=r,o},isTweening:function(e){return Bt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=ms(e.ease,Oa.ease)),Dd(Oa,e||{})},config:function(e){return Dd(oi,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,r=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!Qn[a]&&!li[a]&&Fa(t+" effect requires "+a+" plugin.")}),tu[t]=function(a,l,c){return n(Si(a),ci(l||{},r),c)},o&&(Bn.prototype[t]=function(a,l,c){return this.add(tu[t](a,Xi(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){pt[e]=ms(t)},parseEase:function(e,t){return arguments.length?ms(e,t):pt},getById:function(e){return Bt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Bn(e),i,r;for(n.smoothChildTiming=Hn(e.smoothChildTiming),Bt.remove(n),n._dp=0,n._time=n._tTime=Bt._time,i=Bt._first;i;)r=i._next,(t||!(!i._dur&&i instanceof Kt&&i.vars.onComplete===i._targets[0]))&&Fi(n,i,i._start-i._delay),i=r;return Fi(Bt,n,0),n},context:function(e,t){return e?new Og(e,t):Ft},matchMedia:function(e){return new Bv(e)},matchMediaRefresh:function(){return gs.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||Va()},addEventListener:function(e,t){var n=jl[e]||(jl[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=jl[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:gv,wrapYoyo:_v,distribute:vg,random:yg,snap:xg,normalize:mv,getUnit:vn,clamp:hv,splitColor:Eg,toArray:Si,selector:hh,mapRange:Mg,pipe:dv,unitize:pv,interpolate:vv,shuffle:_g},install:sg,effects:tu,ticker:ni,updateRoot:Bn.updateRoot,plugins:Qn,globalTimeline:Bt,core:{PropTween:Gn,globals:og,Tween:Kt,Timeline:Bn,Animation:Ha,getCache:ds,_removeLinkedListItem:Gc,reverting:function(){return dn},context:function(e){return e&&Ft&&(Ft.data.push(e),e._ctx=Ft),Ft},suppressOverwrites:function(e){return Cf=e}}};Vn("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return Mc[s]=Kt[s]});ni.add(Bn.updateRoot);lo=Mc.to({},{duration:0});var kv=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},Hv=function(e,t){var n=e._targets,i,r,o;for(i in t)for(r=n.length;r--;)o=e._ptLookup[r][i],o&&(o=o.d)&&(o._pt&&(o=kv(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[r],i))},ou=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,r,o){o._onInit=function(a){var l,c;if(ln(r)&&(l={},Vn(r,function(u){return l[u]=1}),r=l),t){l={};for(c in r)l[c]=t(r[c]);r=l}Hv(a,r)}}}},qn=Mc.registerPlugin({name:"attr",init:function(e,t,n,i,r){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],i,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)dn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},ou("roundProps",fh),ou("modifiers"),ou("snap",xg))||Mc;Kt.version=Bn.version=qn.version="3.15.1";rg=1;Pf()&&Lo();pt.Power0;pt.Power1;pt.Power2;pt.Power3;pt.Power4;pt.Linear;pt.Quad;pt.Cubic;pt.Quart;pt.Quint;pt.Strong;pt.Elastic;pt.Back;pt.SteppedEase;pt.Bounce;pt.Sine;pt.Expo;pt.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var zd,Ar,go,Vf,cs,Bd,Gf,Vv=function(){return typeof window<"u"},pr={},ts=180/Math.PI,_o=Math.PI/180,Is=Math.atan2,kd=1e8,Wf=/([A-Z])/g,Gv=/(left|right|width|margin|padding|x)/i,Wv=/[\s,\(]\S/,Bi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},ph=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Xv=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},qv=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Yv=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},$v=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Fg=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},zg=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},Zv=function(e,t,n){return e.style[t]=n},Kv=function(e,t,n){return e.style.setProperty(t,n)},Jv=function(e,t,n){return e._gsap[t]=n},jv=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},Qv=function(e,t,n,i,r){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},ex=function(e,t,n,i,r){var o=e._gsap;o[t]=n,o.renderTransform(r,o)},kt="transform",Wn=kt+"Origin",tx=function s(e,t){var n=this,i=this.target,r=i.style,o=i._gsap;if(e in pr&&r){if(this.tfm=this.tfm||{},e!=="transform")e=Bi[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=tr(i,a)}):this.tfm[e]=o.x?o[e]:tr(i,e),e===Wn&&(this.tfm.zOrigin=o.zOrigin);else return Bi.transform.split(",").forEach(function(a){return s.call(n,a,t)});if(this.props.indexOf(kt)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Wn,t,"")),e=kt}(r||t)&&this.props.push(e,t,r[e])},Bg=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},nx=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,r,o;for(r=0;r<e.length;r+=3)e[r+1]?e[r+1]===2?t[e[r]](e[r+2]):t[e[r]]=e[r+2]:e[r+2]?n[e[r]]=e[r+2]:n.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(Wf,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),r=Gf(),(!r||!r.isStart)&&!n[kt]&&(Bg(n),i.zOrigin&&n[Wn]&&(n[Wn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},kg=function(e,t){var n={target:e,props:[],revert:nx,save:tx};return e._gsap||qn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},Hg,mh=function(e,t){var n=Ar.createElementNS?Ar.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Ar.createElement(e);return n&&n.style?n:Ar.createElement(e)},si=function s(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Wf,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&s(e,Do(t)||t,1)||""},Hd="O,Moz,ms,Ms,Webkit".split(","),Do=function(e,t,n){var i=t||cs,r=i.style,o=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(Hd[o]+e in r););return o<0?null:(o===3?"ms":o>=0?Hd[o]:"")+e},gh=function(){Vv()&&window.document&&(zd=window,Ar=zd.document,go=Ar.documentElement,cs=mh("div")||{style:{}},mh("div"),kt=Do(kt),Wn=kt+"Origin",cs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Hg=!!Do("perspective"),Gf=qn.core.reverting,Vf=1)},Vd=function(e){var t=e.ownerSVGElement,n=mh("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),r;i.style.display="block",n.appendChild(i),go.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),go.removeChild(n),r},Gd=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Vg=function(e){var t,n;try{t=e.getBBox()}catch{t=Vd(e),n=1}return t&&(t.width||t.height)||n||(t=Vd(e)),t&&!t.width&&!t.x&&!t.y?{x:+Gd(e,["x","cx","x1"])||0,y:+Gd(e,["y","cy","y1"])||0,width:0,height:0}:t},Gg=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Vg(e))},zr=function(e,t){if(t){var n=e.style,i;t in pr&&t!==Wn&&(t=kt),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Wf,"-$1").toLowerCase())):n.removeAttribute(t)}},Cr=function(e,t,n,i,r,o){var a=new Gn(e._pt,t,n,0,1,o?zg:Fg);return e._pt=a,a.b=i,a.e=r,e._props.push(n),a},Wd={deg:1,rad:1,turn:1},ix={grid:1,flex:1},Br=function s(e,t,n,i){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",a=cs.style,l=Gv.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),h=100,d=i==="px",f=i==="%",_,p,g,m;if(i===o||!r||Wd[i]||Wd[o])return r;if(o!=="px"&&!d&&(r=s(e,t,n,"px")),m=e.getCTM&&Gg(e),(f||o==="%")&&(pr[t]||~t.indexOf("adius")))return _=m?e.getBBox()[l?"width":"height"]:e[u],Wt(f?r/_*h:r/100*_);if(a[l?"width":"height"]=h+(d?o:i),p=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,m&&(p=(e.ownerSVGElement||{}).parentNode),(!p||p===Ar||!p.appendChild)&&(p=Ar.body),g=p._gsap,g&&f&&g.width&&l&&g.time===ni.time&&!g.uncache)return Wt(r/g.width*h);if(f&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=h+i,_=e[u],v?e.style[t]=v:zr(e,t)}else(f||o==="%")&&!ix[si(p,"display")]&&(a.position=si(e,"position")),p===e&&(a.position="static"),p.appendChild(cs),_=cs[u],p.removeChild(cs),a.position="absolute";return l&&f&&(g=ds(p),g.time=ni.time,g.width=p[u]),Wt(d?_*r/h:_&&r?h/_*r:0)},tr=function(e,t,n,i){var r;return Vf||gh(),t in Bi&&t!=="transform"&&(t=Bi[t],~t.indexOf(",")&&(t=t.split(",")[0])),pr[t]&&t!=="transform"?(r=Wa(e,i),r=t!=="transformOrigin"?r[t]:r.svg?r.origin:bc(si(e,Wn))+" "+r.zOrigin+"px"):(r=e.style[t],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=wc[t]&&wc[t](e,t,n)||si(e,t)||lg(e,t)||(t==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?Br(e,t,r,n)+n:r},rx=function(e,t,n,i){if(!n||n==="none"){var r=Do(t,e,1),o=r&&si(e,r,1);o&&o!==n?(t=r,n=o):t==="borderColor"&&(n=si(e,"borderTopColor"))}var a=new Gn(this._pt,e.style,t,0,1,Ng),l=0,c=0,u,h,d,f,_,p,g,m,v,y,x,E;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=si(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(p=e.style[t],e.style[t]=i,i=si(e,t)||i,p?e.style[t]=p:zr(e,t)),u=[n,i],Ag(u),n=u[0],i=u[1],d=n.match(ao)||[],E=i.match(ao)||[],E.length){for(;h=ao.exec(i);)g=h[0],v=i.substring(l,h.index),_?_=(_+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(_=1),g!==(p=d[c++]||"")&&(f=parseFloat(p)||0,x=p.substr((f+"").length),g.charAt(1)==="="&&(g=mo(f,g)+x),m=parseFloat(g),y=g.substr((m+"").length),l=ao.lastIndex-y.length,y||(y=y||oi.units[t]||x,l===i.length&&(i+=y,a.e+=y)),x!==y&&(f=Br(e,t,p,y)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:f,c:m-f,m:_&&_<4||t==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=t==="display"&&i==="none"?zg:Fg;return ig.test(i)&&(a.e=0),this._pt=a,a},Xd={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},sx=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=Xd[n]||n,t[1]=Xd[i]||i,t.join(" ")},ox=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,r=t.u,o=n._gsap,a,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],pr[a]&&(l=1,a=a==="transformOrigin"?Wn:kt),zr(n,a);l&&(zr(n,kt),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Wa(n,1),o.uncache=1,Bg(i)))}},wc={clearProps:function(e,t,n,i,r){if(r.data!=="isFromStart"){var o=e._pt=new Gn(e._pt,t,n,0,0,ox);return o.u=i,o.pr=-10,o.tween=r,e._props.push(n),1}}},Ga=[1,0,0,1,0,0],Wg={},Xg=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},qd=function(e){var t=si(e,kt);return Xg(t)?Ga:t.substr(7).match(ng).map(Wt)},Xf=function(e,t){var n=e._gsap||ds(e),i=e.style,r=qd(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Ga:r):(r===Ga&&!e.offsetParent&&e!==go&&!n.svg&&(l=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,go.appendChild(e)),r=qd(e),l?i.display=l:zr(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):go.removeChild(e))),t&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},_h=function(e,t,n,i,r,o){var a=e._gsap,l=r||Xf(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,h=a.xOffset||0,d=a.yOffset||0,f=l[0],_=l[1],p=l[2],g=l[3],m=l[4],v=l[5],y=t.split(" "),x=parseFloat(y[0])||0,E=parseFloat(y[1])||0,w,b,T,M;n?l!==Ga&&(b=f*g-_*p)&&(T=x*(g/b)+E*(-p/b)+(p*v-g*m)/b,M=x*(-_/b)+E*(f/b)-(f*v-_*m)/b,x=T,E=M):(w=Vg(e),x=w.x+(~y[0].indexOf("%")?x/100*w.width:x),E=w.y+(~(y[1]||y[0]).indexOf("%")?E/100*w.height:E)),i||i!==!1&&a.smooth?(m=x-c,v=E-u,a.xOffset=h+(m*f+v*p)-m,a.yOffset=d+(m*_+v*g)-v):a.xOffset=a.yOffset=0,a.xOrigin=x,a.yOrigin=E,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[Wn]="0px 0px",o&&(Cr(o,a,"xOrigin",c,x),Cr(o,a,"yOrigin",u,E),Cr(o,a,"xOffset",h,a.xOffset),Cr(o,a,"yOffset",d,a.yOffset)),e.setAttribute("data-svg-origin",x+" "+E)},Wa=function(e,t){var n=e._gsap||new Rg(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,r=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=si(e,Wn)||"0",u,h,d,f,_,p,g,m,v,y,x,E,w,b,T,M,S,C,P,U,O,F,z,W,D,q,I,ne,_e,Se,J,oe;return u=h=d=p=g=m=v=y=x=0,f=_=1,n.svg=!!(e.getCTM&&Gg(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[kt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[kt]!=="none"?l[kt]:"")),i.scale=i.rotate=i.translate="none"),b=Xf(e,n.svg),n.svg&&(n.uncache?(D=e.getBBox(),c=n.xOrigin-D.x+"px "+(n.yOrigin-D.y)+"px",W=""):W=!t&&e.getAttribute("data-svg-origin"),_h(e,W||c,!!W||n.originIsAbsolute,n.smooth!==!1,b)),E=n.xOrigin||0,w=n.yOrigin||0,b!==Ga&&(C=b[0],P=b[1],U=b[2],O=b[3],u=F=b[4],h=z=b[5],b.length===6?(f=Math.sqrt(C*C+P*P),_=Math.sqrt(O*O+U*U),p=C||P?Is(P,C)*ts:0,v=U||O?Is(U,O)*ts+p:0,v&&(_*=Math.abs(Math.cos(v*_o))),n.svg&&(u-=E-(E*C+w*U),h-=w-(E*P+w*O))):(oe=b[6],Se=b[7],I=b[8],ne=b[9],_e=b[10],J=b[11],u=b[12],h=b[13],d=b[14],T=Is(oe,_e),g=T*ts,T&&(M=Math.cos(-T),S=Math.sin(-T),W=F*M+I*S,D=z*M+ne*S,q=oe*M+_e*S,I=F*-S+I*M,ne=z*-S+ne*M,_e=oe*-S+_e*M,J=Se*-S+J*M,F=W,z=D,oe=q),T=Is(-U,_e),m=T*ts,T&&(M=Math.cos(-T),S=Math.sin(-T),W=C*M-I*S,D=P*M-ne*S,q=U*M-_e*S,J=O*S+J*M,C=W,P=D,U=q),T=Is(P,C),p=T*ts,T&&(M=Math.cos(T),S=Math.sin(T),W=C*M+P*S,D=F*M+z*S,P=P*M-C*S,z=z*M-F*S,C=W,F=D),g&&Math.abs(g)+Math.abs(p)>359.9&&(g=p=0,m=180-m),f=Wt(Math.sqrt(C*C+P*P+U*U)),_=Wt(Math.sqrt(z*z+oe*oe)),T=Is(F,z),v=Math.abs(T)>2e-4?T*ts:0,x=J?1/(J<0?-J:J):0),n.svg&&(W=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!Xg(si(e,kt)),W&&e.setAttribute("transform",W))),Math.abs(v)>90&&Math.abs(v)<270&&(r?(f*=-1,v+=p<=0?180:-180,p+=p<=0?180:-180):(_*=-1,v+=v<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=h-((n.yPercent=h&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=Wt(f),n.scaleY=Wt(_),n.rotation=Wt(p)+a,n.rotationX=Wt(g)+a,n.rotationY=Wt(m)+a,n.skewX=v+a,n.skewY=y+a,n.transformPerspective=x+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[Wn]=bc(c)),n.xOffset=n.yOffset=0,n.force3D=oi.force3D,n.renderTransform=n.svg?lx:Hg?qg:ax,n.uncache=0,n},bc=function(e){return(e=e.split(" "))[0]+" "+e[1]},au=function(e,t,n){var i=vn(t);return Wt(parseFloat(t)+parseFloat(Br(e,"x",n+"px",i)))+i},ax=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,qg(e,t)},qr="0deg",$o="0px",Yr=") ",qg=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,h=n.rotationX,d=n.skewX,f=n.skewY,_=n.scaleX,p=n.scaleY,g=n.transformPerspective,m=n.force3D,v=n.target,y=n.zOrigin,x="",E=m==="auto"&&e&&e!==1||m===!0;if(y&&(h!==qr||u!==qr)){var w=parseFloat(u)*_o,b=Math.sin(w),T=Math.cos(w),M;w=parseFloat(h)*_o,M=Math.cos(w),o=au(v,o,b*M*-y),a=au(v,a,-Math.sin(w)*-y),l=au(v,l,T*M*-y+y)}g!==$o&&(x+="perspective("+g+Yr),(i||r)&&(x+="translate("+i+"%, "+r+"%) "),(E||o!==$o||a!==$o||l!==$o)&&(x+=l!==$o||E?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Yr),c!==qr&&(x+="rotate("+c+Yr),u!==qr&&(x+="rotateY("+u+Yr),h!==qr&&(x+="rotateX("+h+Yr),(d!==qr||f!==qr)&&(x+="skew("+d+", "+f+Yr),(_!==1||p!==1)&&(x+="scale("+_+", "+p+Yr),v.style[kt]=x||"translate(0, 0)"},lx=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,h=n.scaleX,d=n.scaleY,f=n.target,_=n.xOrigin,p=n.yOrigin,g=n.xOffset,m=n.yOffset,v=n.forceCSS,y=parseFloat(o),x=parseFloat(a),E,w,b,T,M;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=_o,c*=_o,E=Math.cos(l)*h,w=Math.sin(l)*h,b=Math.sin(l-c)*-d,T=Math.cos(l-c)*d,c&&(u*=_o,M=Math.tan(c-u),M=Math.sqrt(1+M*M),b*=M,T*=M,u&&(M=Math.tan(u),M=Math.sqrt(1+M*M),E*=M,w*=M)),E=Wt(E),w=Wt(w),b=Wt(b),T=Wt(T)):(E=h,T=d,w=b=0),(y&&!~(o+"").indexOf("px")||x&&!~(a+"").indexOf("px"))&&(y=Br(f,"x",o,"px"),x=Br(f,"y",a,"px")),(_||p||g||m)&&(y=Wt(y+_-(_*E+p*b)+g),x=Wt(x+p-(_*w+p*T)+m)),(i||r)&&(M=f.getBBox(),y=Wt(y+i/100*M.width),x=Wt(x+r/100*M.height)),M="matrix("+E+","+w+","+b+","+T+","+y+","+x+")",f.setAttribute("transform",M),v&&(f.style[kt]=M)},cx=function(e,t,n,i,r){var o=360,a=ln(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?ts:1),c=l-i,u=i+c+"deg",h,d;return a&&(h=r.split("_")[1],h==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),h==="cw"&&c<0?c=(c+o*kd)%o-~~(c/o)*o:h==="ccw"&&c>0&&(c=(c-o*kd)%o-~~(c/o)*o)),e._pt=d=new Gn(e._pt,t,n,i,c,Xv),d.e=u,d.u="deg",e._props.push(n),d},Yd=function(e,t){for(var n in t)e[n]=t[n];return e},ux=function(e,t,n){var i=Yd({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,h,d,f,_;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[kt]=t,a=Wa(n,1),zr(n,kt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[kt],o[kt]=t,a=Wa(n,1),o[kt]=c);for(l in pr)c=i[l],u=a[l],c!==u&&r.indexOf(l)<0&&(f=vn(c),_=vn(u),h=f!==_?Br(n,l,c,_):parseFloat(c),d=parseFloat(u),e._pt=new Gn(e._pt,a,l,h,d-h,ph),e._pt.u=_||0,e._props.push(l));Yd(a,i)};Vn("padding,margin,Width,Radius",function(s,e){var t="Top",n="Right",i="Bottom",r="Left",o=(e<3?[t,n,i,r]:[t+r,t+n,i+n,i+r]).map(function(a){return e<2?s+a:"border"+a+s});wc[e>1?"border"+s:s]=function(a,l,c,u,h){var d,f;if(arguments.length<4)return d=o.map(function(_){return tr(a,_,c)}),f=d.join(" "),f.split(d[0]).length===5?d[0]:f;d=(u+"").split(" "),f={},o.forEach(function(_,p){return f[_]=d[p]=d[p]||d[(p-1)/2|0]}),a.init(l,f,h)}});var Yg={name:"css",register:gh,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,r){var o=this._props,a=e.style,l=n.vars.startAt,c,u,h,d,f,_,p,g,m,v,y,x,E,w,b,T,M;Vf||gh(),this.styles=this.styles||kg(e),T=this.styles.props,this.tween=n;for(p in t)if(p!=="autoRound"&&(u=t[p],!(Qn[p]&&Pg(p,t,n,i,e,r)))){if(f=typeof u,_=wc[p],f==="function"&&(u=u.call(n,i,e,r),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=Ba(u)),_)_(this,e,p,u,n)&&(b=1);else if(p.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(p)+"").trim(),u+="",Dr.lastIndex=0,Dr.test(c)||(g=vn(c),m=vn(u),m?g!==m&&(c=Br(e,p,c,m)+m):g&&(u+=g)),this.add(a,"setProperty",c,u,i,r,0,0,p),o.push(p),T.push(p,0,a[p]);else if(f!=="undefined"){if(l&&p in l?(c=typeof l[p]=="function"?l[p].call(n,i,e,r):l[p],ln(c)&&~c.indexOf("random(")&&(c=Ba(c)),vn(c+"")||c==="auto"||(c+=oi.units[p]||vn(tr(e,p))||""),(c+"").charAt(1)==="="&&(c=tr(e,p))):c=tr(e,p),d=parseFloat(c),v=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),h=parseFloat(u),p in Bi&&(p==="autoAlpha"&&(d===1&&tr(e,"visibility")==="hidden"&&h&&(d=0),T.push("visibility",0,a.visibility),Cr(this,a,"visibility",d?"inherit":"hidden",h?"inherit":"hidden",!h)),p!=="scale"&&p!=="transform"&&(p=Bi[p],~p.indexOf(",")&&(p=p.split(",")[0]))),y=p in pr,y){if(this.styles.save(p),M=u,f==="string"&&u.substring(0,6)==="var(--"){if(u=si(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var S=e.style.perspective;e.style.perspective=u,u=si(e,"perspective"),S?e.style.perspective=S:zr(e,"perspective")}h=parseFloat(u)}if(x||(E=e._gsap,E.renderTransform&&!t.parseTransform||Wa(e,t.parseTransform),w=t.smoothOrigin!==!1&&E.smooth,x=this._pt=new Gn(this._pt,a,kt,0,1,E.renderTransform,E,0,-1),x.dep=1),p==="scale")this._pt=new Gn(this._pt,E,"scaleY",E.scaleY,(v?mo(E.scaleY,v+h):h)-E.scaleY||0,ph),this._pt.u=0,o.push("scaleY",p),p+="X";else if(p==="transformOrigin"){T.push(Wn,0,a[Wn]),u=sx(u),E.svg?_h(e,u,0,w,0,this):(m=parseFloat(u.split(" ")[2])||0,m!==E.zOrigin&&Cr(this,E,"zOrigin",E.zOrigin,m),Cr(this,a,p,bc(c),bc(u)));continue}else if(p==="svgOrigin"){_h(e,u,1,w,0,this);continue}else if(p in Wg){cx(this,E,p,d,v?mo(d,v+u):u);continue}else if(p==="smoothOrigin"){Cr(this,E,"smooth",E.smooth,u);continue}else if(p==="force3D"){E[p]=u;continue}else if(p==="transform"){ux(this,u,e);continue}}else p in a||(p=Do(p)||p);if(y||(h||h===0)&&(d||d===0)&&!Wv.test(u)&&p in a)g=(c+"").substr((d+"").length),h||(h=0),m=vn(u)||(p in oi.units?oi.units[p]:g),g!==m&&(d=Br(e,p,c,m)),this._pt=new Gn(this._pt,y?E:a,p,d,(v?mo(d,v+h):h)-d,!y&&(m==="px"||p==="zIndex")&&t.autoRound!==!1?$v:ph),this._pt.u=m||0,y&&M!==u?(this._pt.b=c,this._pt.e=M,this._pt.r=Yv):g!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=qv);else if(p in a)rx.call(this,e,p,c,v?v+u:u);else if(p in e)this.add(e,p,c||e[p],v?v+u:u,i,r);else if(p!=="parseTransform"){Df(p,u);continue}y||(p in a?T.push(p,0,a[p]):typeof e[p]=="function"?T.push(p,2,e[p]()):T.push(p,1,c||e[p])),o.push(p)}}b&&Ug(this)},render:function(e,t){if(t.tween._time||!Gf())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:tr,aliases:Bi,getSetter:function(e,t,n){var i=Bi[t];return i&&i.indexOf(",")<0&&(t=i),t in pr&&t!==Wn&&(e._gsap.x||tr(e,"x"))?n&&Bd===n?t==="scale"?jv:Jv:(Bd=n||{})&&(t==="scale"?Qv:ex):e.style&&!Rf(e.style[t])?Zv:~t.indexOf("-")?Kv:kf(e,t)},core:{_removeProperty:zr,_getMatrix:Xf}};qn.utils.checkPrefix=Do;qn.core.getStyleSaver=kg;(function(s,e,t,n){var i=Vn(s+","+e+","+t,function(r){pr[r]=1});Vn(e,function(r){oi.units[r]="deg",Wg[r]=1}),Bi[i[13]]=s+","+e,Vn(n,function(r){var o=r.split(":");Bi[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Vn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){oi.units[s]="px"});qn.registerPlugin(Yg);var Et=qn.registerPlugin(Yg)||qn;Et.core.Tween;const Ql="/".replace(/\/+$/,"");function $d(s=window.location.pathname,e=window.location.hash){return e&&e.replace(/^#/,"").startsWith("/simulator")||(Ql&&s.startsWith(Ql)?s.slice(Ql.length):s).startsWith("/simulator")?"/simulator":"/"}function hx(s){return`${Ql}${s==="/simulator"?"/simulator":"/"}`||"/"}function fx(s){let e=$d();const t=()=>{const n=$d();if(n!==e){const i=e;e=n,s(n,i)}};return window.addEventListener("popstate",t),window.addEventListener("hashchange",t),{getCurrent:()=>e,navigate(n){const i=n==="/simulator"?"/simulator":"/";if(i===e)return;const r=e;e=i;const o=hx(i);try{window.history.pushState({route:i},"",o)}catch{window.location.hash=`#${i}`}s(i,r)},destroy(){window.removeEventListener("popstate",t),window.removeEventListener("hashchange",t)}}}function dx(s=!1){if(window.matchMedia("(hover: none), (pointer: coarse)").matches||s)return{refreshCards(){},destroy(){}};const t=document.querySelector(".cursor-dot"),n=document.querySelector(".cursor-ring"),i='.card, button, a, input, [role="tab"]';if(!t||!n)return{refreshCards(){},destroy(){}};let r=window.innerWidth/2,o=window.innerHeight/2,a=r,l=o,c=0,u=[];const h=p=>{var m,v;r=p.clientX,o=p.clientY,document.body.classList.add("has-cursor"),t.style.transform=`translate3d(${r}px, ${o}px, 0) translate(-50%, -50%)`;const g=!!((v=(m=p.target)==null?void 0:m.closest)!=null&&v.call(m,i));document.body.classList.toggle("cursor-hover",g)},d=()=>{document.body.classList.remove("has-cursor","cursor-hover")},f=()=>{a+=(r-a)*.16,l+=(o-l)*.16,n.style.transform=`translate3d(${a}px, ${l}px, 0) translate(-50%, -50%)`,c=requestAnimationFrame(f)};window.addEventListener("pointermove",h,{passive:!0}),document.addEventListener("mouseleave",d),f();const _=(p=document)=>{u.forEach(m=>m()),u=[],p.querySelectorAll(".glow-card").forEach(m=>{const v=x=>{const E=m.getBoundingClientRect();if(!E.width||!E.height)return;const w=(x.clientX-E.left)/E.width,b=(x.clientY-E.top)/E.height,T=(.5-b)*8,M=(w-.5)*8;m.style.setProperty("--mx",`${(w*100).toFixed(1)}%`),m.style.setProperty("--my",`${(b*100).toFixed(1)}%`),m.style.setProperty("--glow-opacity","1"),m.style.transform=`perspective(900px) rotateX(${T.toFixed(2)}deg) rotateY(${M.toFixed(2)}deg)`},y=()=>{m.style.setProperty("--glow-opacity","0"),m.style.transform=""};m.addEventListener("pointermove",v),m.addEventListener("pointerleave",y),u.push(()=>{m.removeEventListener("pointermove",v),m.removeEventListener("pointerleave",y)})})};return _(),{refreshCards:_,destroy(){cancelAnimationFrame(c),window.removeEventListener("pointermove",h),document.removeEventListener("mouseleave",d),u.forEach(p=>p()),u=[]}}}var Zd="1.3.30";function $g(s,e,t){return Math.max(s,Math.min(e,t))}function px(s,e,t){return(1-t)*s+t*e}function mx(s,e,t,n){return px(s,e,1-Math.exp(-t*n))}function gx(s,e){return(s%e+e)%e}const _x=.05;var vx=class{constructor(){Ue(this,"isRunning",!1);Ue(this,"value",0);Ue(this,"from",0);Ue(this,"to",0);Ue(this,"currentTime",0);Ue(this,"lerp");Ue(this,"duration");Ue(this,"easing");Ue(this,"onUpdate")}advance(s){var t;if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=s;const n=$g(0,this.currentTime/this.duration,1);e=n>=1;const i=e?1:this.easing(n);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=mx(this.value,this.to,this.lerp*60,s),Math.abs(this.to-this.value)<_x&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),(t=this.onUpdate)==null||t.call(this,this.value,e)}stop(){this.isRunning=!1}fromTo(s,e,{lerp:t,duration:n,easing:i,onStart:r,onUpdate:o}){this.from=this.value=s,this.to=e,this.lerp=t,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,r==null||r(),this.onUpdate=o}};function xx(s,e){let t;return function(...n){clearTimeout(t),t=setTimeout(()=>{t=void 0,s.apply(this,n)},e)}}var yx=class{constructor(s,e,{autoResize:t=!0,debounce:n=250}={}){Ue(this,"wrapper");Ue(this,"content");Ue(this,"width",0);Ue(this,"height",0);Ue(this,"scrollHeight",0);Ue(this,"scrollWidth",0);Ue(this,"debouncedResize");Ue(this,"wrapperResizeObserver");Ue(this,"contentResizeObserver");Ue(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Ue(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Ue(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=s,this.content=e,t&&(this.debouncedResize=xx(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var s,e;(s=this.wrapperResizeObserver)==null||s.disconnect(),(e=this.contentResizeObserver)==null||e.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Zg=class{constructor(){Ue(this,"events",{})}emit(s,...e){var n;const t=this.events[s]||[];for(let i=0,r=t.length;i<r;i++)(n=t[i])==null||n.call(t,...e)}on(s,e){return this.events[s]?this.events[s].push(e):this.events[s]=[e],()=>{var t;this.events[s]=(t=this.events[s])==null?void 0:t.filter(n=>e!==n)}}off(s,e){var t;this.events[s]=(t=this.events[s])==null?void 0:t.filter(n=>e!==n)}destroy(){this.events={}}};const Sx=100/6,gr={passive:!1};function Kd(s,e){return s===1?Sx:s===2?e:1}var Mx=class{constructor(s,e={wheelMultiplier:1,touchMultiplier:1}){Ue(this,"element");Ue(this,"options");Ue(this,"touchStart",{x:0,y:0});Ue(this,"lastDelta",{x:0,y:0});Ue(this,"window",{width:0,height:0});Ue(this,"emitter",new Zg);Ue(this,"onTouchStart",s=>{const{clientX:e,clientY:t}=s.targetTouches?s.targetTouches[0]:s;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:s})});Ue(this,"onTouchMove",s=>{const{clientX:e,clientY:t}=s.targetTouches?s.targetTouches[0]:s,n=-(e-this.touchStart.x)*this.options.touchMultiplier,i=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:s})});Ue(this,"onTouchEnd",s=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:s})});Ue(this,"onWheel",s=>{let{deltaX:e,deltaY:t,deltaMode:n}=s;const i=Kd(n,this.window.width),r=Kd(n,this.window.height);e*=i,t*=r,e*=this.options.wheelMultiplier,t*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:t,event:s})});Ue(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=s,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,gr),this.element.addEventListener("touchstart",this.onTouchStart,gr),this.element.addEventListener("touchmove",this.onTouchMove,gr),this.element.addEventListener("touchend",this.onTouchEnd,gr)}on(s,e){return this.emitter.on(s,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,gr),this.element.removeEventListener("touchstart",this.onTouchStart,gr),this.element.removeEventListener("touchmove",this.onTouchMove,gr),this.element.removeEventListener("touchend",this.onTouchEnd,gr)}};const Jd=s=>Math.min(1,1.001-2**(-10*s)),Zo=new WeakMap;var Kg=class Jg{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:i=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:u=.1,infinite:h=!1,orientation:d="vertical",gestureOrientation:f=d==="horizontal"?"both":"vertical",touchMultiplier:_=1,wheelMultiplier:p=1,autoResize:g=!0,prevent:m,virtualScroll:v,overscroll:y=!0,autoRaf:x=!1,anchors:E=!1,autoToggle:w=!1,allowNestedScroll:b=!1,__experimental__naiveDimensions:T=!1,naiveDimensions:M=T,stopInertiaOnNavigate:S=!1,respectReducedMotion:C=!0}={}){Ue(this,"_isScrolling",!1);Ue(this,"_isStopped",!1);Ue(this,"_isLocked",!1);Ue(this,"_isManuallyLocked",!1);Ue(this,"_preventNextNativeScrollEvent",!1);Ue(this,"_resetVelocityTimeout",null);Ue(this,"_rafId",null);Ue(this,"_isDraggingSelection",!1);Ue(this,"nestedInstances",new Set);Ue(this,"_nestedSweepFrame",0);Ue(this,"_adopter",null);Ue(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Ue(this,"isTouching");Ue(this,"isIos");Ue(this,"time",0);Ue(this,"userData",{});Ue(this,"lastVelocity",0);Ue(this,"velocity",0);Ue(this,"direction",0);Ue(this,"options");Ue(this,"targetScroll");Ue(this,"animatedScroll");Ue(this,"animate",new vx);Ue(this,"emitter",new Zg);Ue(this,"dimensions");Ue(this,"virtualScroll");Ue(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});Ue(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Ue(this,"onTransitionEnd",e=>{var t;(t=e.propertyName)!=null&&t.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});Ue(this,"onClick",e=>{const t=e.composedPath().filter(i=>i instanceof HTMLAnchorElement&&i.href).map(i=>new URL(i.href)),n=new URL(window.location.href);if(this.options.anchors){const i=t.find(r=>n.host===r.host&&n.pathname===r.pathname&&r.hash);if(i){const r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,o=decodeURIComponent(i.hash);this.scrollTo(o,r);return}}if(this.options.stopInertiaOnNavigate&&t.some(i=>n.host===i.host&&n.pathname!==i.pathname)){this.internalReset();return}});Ue(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});Ue(this,"onVirtualScroll",e=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;const{deltaX:t,deltaY:n,event:i}=e;if(this.emitter.emit("virtual-scroll",{deltaX:t,deltaY:n,event:i}),i.ctrlKey||i.lenisStopPropagation)return;const r=i.type.includes("touch"),o=i.type.includes("wheel");if(r&&this.isIos&&(i.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(i)),this._isDraggingSelection)){i.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=i.type==="touchstart"||i.type==="touchmove";const a=t===0&&n===0;if(this.options.syncTouch&&r&&i.type==="touchstart"&&a&&!this.isStopped&&!this.isLocked){this.internalReset();return}const l=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&t===0,c=this.options.allowNestedScroll==="smooth";if(a||l&&!c)return;const u=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&u!==(this.isHorizontal?"horizontal":"vertical"))return;let h=i.composedPath();h=h.slice(0,h.indexOf(this.rootElement));const d=this.options.prevent,f=x=>{var E,w,b,T,M;return typeof d=="function"&&(d==null?void 0:d(x))||((E=x.hasAttribute)==null?void 0:E.call(x,"data-lenis-prevent"))||u==="vertical"&&((w=x.hasAttribute)==null?void 0:w.call(x,"data-lenis-prevent-vertical"))||u==="horizontal"&&((b=x.hasAttribute)==null?void 0:b.call(x,"data-lenis-prevent-horizontal"))||r&&((T=x.hasAttribute)==null?void 0:T.call(x,"data-lenis-prevent-touch"))||o&&((M=x.hasAttribute)==null?void 0:M.call(x,"data-lenis-prevent-wheel"))},_=h.find(x=>x instanceof HTMLElement&&(f(x)||this.options.allowNestedScroll&&this.hasNestedScroll(x,{deltaX:t,deltaY:n})));if(_){c&&(o&&this.options.smoothWheel||r&&this.options.syncTouch)&&!h.slice(h.indexOf(_)).some(x=>x instanceof HTMLElement&&f(x))&&this.isNestedAdoptable(_)&&this.adoptNestedScroller(_,e);return}if(l)return;const p=this.options.syncTouch&&r||this.options.smoothWheel&&o,g=!p&&i.type==="touchmove"&&!i.cancelable;if(this.isStopped||this.isLocked&&!g){i.cancelable&&i.preventDefault();return}if(!p){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),i.lenisStopPropagation=!0;return}let m=n;this.options.gestureOrientation==="both"?m=Math.abs(n)>Math.abs(t)?n:t:this.options.gestureOrientation==="horizontal"&&(m=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?m:n)>0||this.animatedScroll===this.limit&&(this._adopter?m:n)<0))&&(i.lenisStopPropagation=!0),i.cancelable&&i.preventDefault();const v=r&&this.options.syncTouch,y=r&&i.type==="touchend";y&&(m=Math.sign(m)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+m,{programmatic:!1,...v?{lerp:y?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Ue(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Ue(this,"raf",e=>{const t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(const n of this.nestedInstances)n.time=t,n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=Zd,window.lenis||(window.lenis={}),window.lenis.version=Zd,d==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=Jd:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:i,syncTouch:r,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:u,infinite:h,gestureOrientation:f,orientation:d,touchMultiplier:_,wheelMultiplier:p,autoResize:g,prevent:m,virtualScroll:v,overscroll:y,autoRaf:x,anchors:E,autoToggle:w,allowNestedScroll:b,naiveDimensions:M,stopInertiaOnNavigate:S,respectReducedMotion:C},this.dimensions=new yx(e,t,{autoResize:g}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new Mx(n,{touchMultiplier:_,wheelMultiplier:p}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Zo.set(this.rootElement,this)}static get(e){return Zo.get(e)}destroy(){for(const e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),Zo.get(this.rootElement)===this&&Zo.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){const e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){const t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;const n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;const i=t.getRangeAt(0).getClientRects();if(i.length===0)return!1;const r=i[0],o=i[i.length-1],a=40,l=Math.hypot(n.clientX-r.left,n.clientY-r.top)<=a,c=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(const e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:n=!1,lock:i=!1,programmatic:r=!0,lerp:o=r?this.options.lerp:void 0,duration:a=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:u,force:h=!1,userData:d}={}){if(this.prefersReducedMotion&&(r?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!h)return;let f=e,_=t;if(typeof f=="string"&&["top","left","start","#"].includes(f))f=0;else if(typeof f=="string"&&["bottom","right","end"].includes(f))f=this.limit;else{let p=null;if(typeof f=="string"?(p=f.startsWith("#")?document.getElementById(f.slice(1)):document.querySelector(f),p||(f==="#top"?f=0:console.warn("Lenis: Target not found",f))):f instanceof Element&&(p=f),p){if(this.options.wrapper!==window){const E=this.rootElement.getBoundingClientRect();_-=this.isHorizontal?E.left:E.top}const g=p.getBoundingClientRect(),m=getComputedStyle(p),v=this.isHorizontal?Number.parseFloat(m.scrollMarginLeft):Number.parseFloat(m.scrollMarginTop),y=getComputedStyle(this.rootElement),x=this.isHorizontal?Number.parseFloat(y.scrollPaddingLeft):Number.parseFloat(y.scrollPaddingTop);f=(this.isHorizontal?g.left:g.top)+this.animatedScroll-(Number.isNaN(v)?0:v)-(Number.isNaN(x)?0:x)}}if(typeof f=="number"){if(f+=_,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;const p=f-this.animatedScroll;p>this.limit/2?f-=this.limit:p<-this.limit/2&&(f+=this.limit)}}else f=$g(0,f,this.limit);if(f===this.targetScroll){c==null||c(this),u==null||u(this);return}if(this.userData=d??{},n){this.animatedScroll=this.targetScroll=f,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),u==null||u(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=f),typeof a=="number"&&typeof l!="function"?l=Jd:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,f,{duration:a,easing:l,lerp:o,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",c==null||c(this)},onUpdate:(p,g)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=p-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=p,this.setScroll(this.scroll),r&&(this.targetScroll=p),g||this.emit(),g&&(this.internalReset(),this.emit(),u==null||u(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(Zo.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){var c;const n=getComputedStyle(e),i=["auto","overlay","scroll"].includes(n.overflowX)&&e.scrollWidth>e.clientWidth,r=["auto","overlay","scroll"].includes(n.overflowY)&&e.scrollHeight>e.clientHeight,o=i&&!r?"horizontal":"vertical",a=(c=window.lenis)==null?void 0:c.horizontal,l=new Jg({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:n}){const i=Date.now();e._lenis||(e._lenis={});const r=e._lenis;let o,a,l,c,u,h,d,f,_,p;if(i-(r.time??0)>2e3){r.time=Date.now();const b=window.getComputedStyle(e);if(r.computedStyle=b,o=["auto","overlay","scroll"].includes(b.overflowX),a=["auto","overlay","scroll"].includes(b.overflowY),u=["auto"].includes(b.overscrollBehaviorX),h=["auto"].includes(b.overscrollBehaviorY),r.hasOverflowX=o,r.hasOverflowY=a,!(o||a))return!1;d=e.scrollWidth,f=e.scrollHeight,_=e.clientWidth,p=e.clientHeight,l=d>_,c=f>p,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=d,r.scrollHeight=f,r.clientWidth=_,r.clientHeight=p,r.hasOverscrollBehaviorX=u,r.hasOverscrollBehaviorY=h}else l=r.isScrollableX,c=r.isScrollableY,o=r.hasOverflowX,a=r.hasOverflowY,d=r.scrollWidth,f=r.scrollHeight,_=r.clientWidth,p=r.clientHeight,u=r.hasOverscrollBehaviorX,h=r.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;const g=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical";let m,v,y,x,E,w;if(g==="horizontal")m=Math.round(e.scrollLeft),v=d-_,y=t,x=o,E=l,w=u;else if(g==="vertical")m=Math.round(e.scrollTop),v=f-p,y=n,x=a,E=c,w=h;else return!1;return!w&&(m>=v||m<=0)?!0:(y>0?m<v:m>0)&&x&&E}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?gx(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(const e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};function wx(s,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(s,n.key,n)}}function bx(s,e,t){return e&&wx(s.prototype,e),s}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var fn,ec,kn,Rr,Pr,vo,jg,ns,xo,Qg,rr,Ci,e_,t_=function(){return fn||typeof window<"u"&&(fn=window.gsap)&&fn.registerPlugin&&fn},n_=1,co=[],ht=[],Wi=[],wa=Date.now,vh=function(e,t){return t},Ex=function(){var e=xo.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,ht),i.push.apply(i,Wi),ht=n,Wi=i,vh=function(o,a){return t[o](a)}},Ir=function(e,t){return~Wi.indexOf(e)&&Wi[Wi.indexOf(e)+1][t]},ba=function(e){return!!~Qg.indexOf(e)},Cn=function(e,t,n,i,r){return e.addEventListener(t,n,{passive:i!==!1,capture:!!r})},Tn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Qa="scrollLeft",el="scrollTop",xh=function(){return rr&&rr.isPressed||ht.cache++},Ec=function(e,t){var n=function i(r){if(r||r===0){n_&&kn.history.scrollRestoration!=="manual"&&(kn.history.scrollRestoration="manual");var o=rr&&rr.isPressed;r=i.v=Math.round(r)||(rr&&rr.iOS?1:0),e(r),i.cacheID=ht.cache,o&&vh("ss",r)}else(t||ht.cache!==i.cacheID||vh("ref"))&&(i.cacheID=ht.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},In={s:Qa,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Ec(function(s){return arguments.length?kn.scrollTo(s,en.sc()):kn.pageXOffset||Rr[Qa]||Pr[Qa]||vo[Qa]||0})},en={s:el,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:In,sc:Ec(function(s){return arguments.length?kn.scrollTo(In.sc(),s):kn.pageYOffset||Rr[el]||Pr[el]||vo[el]||0})},Fn=function(e,t){return(t&&t._ctx&&t._ctx.selector||fn.utils.toArray)(e)[0]||(typeof e=="string"&&fn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},Tx=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},kr=function(e,t){var n=t.s,i=t.sc;ba(e)&&(e=Rr.scrollingElement||Pr);var r=ht.indexOf(e),o=i===en.sc?1:2;!~r&&(r=ht.push(e)-1),ht[r+o]||Cn(e,"scroll",xh);var a=ht[r+o],l=a||(ht[r+o]=Ec(Ir(e,n),!0)||(ba(e)?i:Ec(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,a||(l.smooth=fn.getProperty(e,"scrollBehavior")==="smooth"),l},yh=function(e,t,n){var i=e,r=e,o=wa(),a=o,l=t||50,c=Math.max(500,l*3),u=function(_,p){var g=wa();p||g-o>l?(r=i,i=_,a=o,o=g):n?i+=_:i=r+(_-r)/(g-a)*(o-a)},h=function(){r=i=n?0:i,a=o=0},d=function(_){var p=a,g=r,m=wa();return(_||_===0)&&_!==i&&u(_),o===a||m-a>c?0:(i+(n?g:-g))/((n?m:o)-p)*1e3};return{update:u,reset:h,getVelocity:d}},Ko=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},jd=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},i_=function(){xo=fn.core.globals().ScrollTrigger,xo&&xo.core&&Ex()},r_=function(e){return fn=e||t_(),!ec&&fn&&typeof document<"u"&&document.body&&(kn=window,Rr=document,Pr=Rr.documentElement,vo=Rr.body,Qg=[kn,Rr,Pr,vo],fn.utils.clamp,e_=fn.core.context||function(){},ns="onpointerenter"in vo?"pointer":"mouse",jg=qt.isTouch=kn.matchMedia&&kn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in kn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Ci=qt.eventTypes=("ontouchstart"in Pr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Pr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return n_=0},500),ec=1),xo||i_(),ec};In.op=en;ht.cache=0;var qt=(function(){function s(t){this.init(t)}var e=s.prototype;return e.init=function(n){ec||r_(fn)||console.warn("Please gsap.registerPlugin(Observer)"),xo||i_();var i=n.tolerance,r=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,h=n.onStop,d=n.onStopDelay,f=n.ignore,_=n.wheelSpeed,p=n.event,g=n.onDragStart,m=n.onDragEnd,v=n.onDrag,y=n.onPress,x=n.onRelease,E=n.onRight,w=n.onLeft,b=n.onUp,T=n.onDown,M=n.onChangeX,S=n.onChangeY,C=n.onChange,P=n.onToggleX,U=n.onToggleY,O=n.onHover,F=n.onHoverEnd,z=n.onMove,W=n.ignoreCheck,D=n.isNormalizer,q=n.onGestureStart,I=n.onGestureEnd,ne=n.onWheel,_e=n.onEnable,Se=n.onDisable,J=n.onClick,oe=n.scrollSpeed,ae=n.capture,ie=n.allowClicks,ve=n.lockAxis,we=n.onLockAxis;this.target=a=Fn(a)||Pr,this.vars=n,f&&(f=fn.utils.toArray(f)),i=i||1e-9,r=r||0,_=_||1,oe=oe||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(kn.getComputedStyle(vo).lineHeight)||22);var xe,ze,Ie,ye,N,He,Le,$=this,te=0,Me=0,ue=n.passive||!u&&n.passive!==!1,L=kr(a,In),A=kr(a,en),k=L(),se=A(),V=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Ci[0]==="pointerdown",K=ba(a),he=a.ownerDocument||Rr,de=[0,0,0],me=[0,0,0],qe=0,le=function(){return qe=wa()},ge=function(Oe,Je){return($.event=Oe)&&f&&Tx(Oe.target,f)||Je&&V&&Oe.pointerType!=="touch"||W&&W(Oe,Je)},Be=function(){$._vx.reset(),$._vy.reset(),ze.pause(),h&&h($)},be=function(){var Oe=$.deltaX=jd(de),Je=$.deltaY=jd(me),Ee=Math.abs(Oe)>=i,$e=Math.abs(Je)>=i;C&&(Ee||$e)&&C($,Oe,Je,de,me),Ee&&(E&&$.deltaX>0&&E($),w&&$.deltaX<0&&w($),M&&M($),P&&$.deltaX<0!=te<0&&P($),te=$.deltaX,de[0]=de[1]=de[2]=0),$e&&(T&&$.deltaY>0&&T($),b&&$.deltaY<0&&b($),S&&S($),U&&$.deltaY<0!=Me<0&&U($),Me=$.deltaY,me[0]=me[1]=me[2]=0),(ye||Ie)&&(z&&z($),Ie&&(g&&Ie===1&&g($),v&&v($),Ie=0),ye=!1),He&&!(He=!1)&&we&&we($),N&&(ne($),N=!1),xe=0},re=function(Oe,Je,Ee){de[Ee]+=Oe,me[Ee]+=Je,$._vx.update(Oe),$._vy.update(Je),c?xe||(xe=requestAnimationFrame(be)):be()},Ge=function(Oe,Je){ve&&!Le&&($.axis=Le=Math.abs(Oe)>Math.abs(Je)?"x":"y",He=!0),Le!=="y"&&(de[2]+=Oe,$._vx.update(Oe,!0)),Le!=="x"&&(me[2]+=Je,$._vy.update(Je,!0)),c?xe||(xe=requestAnimationFrame(be)):be()},Ve=function(Oe){if(!ge(Oe,1)){Oe=Ko(Oe,u);var Je=Oe.clientX,Ee=Oe.clientY,$e=Je-$.x,Te=Ee-$.y,Ye=$.isDragging;$.x=Je,$.y=Ee,(Ye||($e||Te)&&(Math.abs($.startX-Je)>=r||Math.abs($.startY-Ee)>=r))&&(Ie||(Ie=Ye?2:1),Ye||($.isDragging=!0),Ge($e,Te))}},et=$.onPress=function(Ce){ge(Ce,1)||Ce&&Ce.button||($.axis=Le=null,ze.pause(),$.isPressed=!0,Ce=Ko(Ce),te=Me=0,$.startX=$.x=Ce.clientX,$.startY=$.y=Ce.clientY,$._vx.reset(),$._vy.reset(),Cn(D?a:he,Ci[1],Ve,ue,!0),$.deltaX=$.deltaY=0,y&&y($))},B=$.onRelease=function(Ce){if(!ge(Ce,1)){Tn(D?a:he,Ci[1],Ve,!0);var Oe=!isNaN($.y-$.startY),Je=$.isDragging,Ee=Je&&(Math.abs($.x-$.startX)>3||Math.abs($.y-$.startY)>3),$e=Ko(Ce);!Ee&&Oe&&($._vx.reset(),$._vy.reset(),u&&ie&&fn.delayedCall(.08,function(){if(wa()-qe>300&&!Ce.defaultPrevented){if(Ce.target.click)Ce.target.click();else if(he.createEvent){var Te=he.createEvent("MouseEvents");Te.initMouseEvent("click",!0,!0,kn,1,$e.screenX,$e.screenY,$e.clientX,$e.clientY,!1,!1,!1,!1,0,null),Ce.target.dispatchEvent(Te)}}})),$.isDragging=$.isGesturing=$.isPressed=!1,h&&Je&&!D&&ze.restart(!0),Ie&&be(),m&&Je&&m($),x&&x($,Ee)}},Z=function(Oe){return Oe.touches&&Oe.touches.length>1&&($.isGesturing=!0)&&q(Oe,$.isDragging)},G=function(){return($.isGesturing=!1)||I($)},Q=function(Oe){if(!ge(Oe)){var Je=L(),Ee=A();re((Je-k)*oe,(Ee-se)*oe,1),k=Je,se=Ee,h&&ze.restart(!0)}},ce=function(Oe){if(!ge(Oe)){Oe=Ko(Oe,u),ne&&(N=!0);var Je=(Oe.deltaMode===1?l:Oe.deltaMode===2?kn.innerHeight:1)*_;re(Oe.deltaX*Je,Oe.deltaY*Je,0),h&&!D&&ze.restart(!0)}},pe=function(Oe){if(!ge(Oe)){var Je=Oe.clientX,Ee=Oe.clientY,$e=Je-$.x,Te=Ee-$.y;$.x=Je,$.y=Ee,ye=!0,h&&ze.restart(!0),($e||Te)&&Ge($e,Te)}},ke=function(Oe){$.event=Oe,O($)},at=function(Oe){$.event=Oe,F($)},At=function(Oe){return ge(Oe)||Ko(Oe,u)&&J($)};ze=$._dc=fn.delayedCall(d||.25,Be).pause(),$.deltaX=$.deltaY=0,$._vx=yh(0,50,!0),$._vy=yh(0,50,!0),$.scrollX=L,$.scrollY=A,$.isDragging=$.isGesturing=$.isPressed=!1,e_(this),$.enable=function(Ce){return $.isEnabled||(Cn(K?he:a,"scroll",xh),o.indexOf("scroll")>=0&&Cn(K?he:a,"scroll",Q,ue,ae),o.indexOf("wheel")>=0&&Cn(a,"wheel",ce,ue,ae),(o.indexOf("touch")>=0&&jg||o.indexOf("pointer")>=0)&&(Cn(a,Ci[0],et,ue,ae),Cn(he,Ci[2],B),Cn(he,Ci[3],B),ie&&Cn(a,"click",le,!0,!0),J&&Cn(a,"click",At),q&&Cn(he,"gesturestart",Z),I&&Cn(he,"gestureend",G),O&&Cn(a,ns+"enter",ke),F&&Cn(a,ns+"leave",at),z&&Cn(a,ns+"move",pe)),$.isEnabled=!0,$.isDragging=$.isGesturing=$.isPressed=ye=Ie=!1,$._vx.reset(),$._vy.reset(),k=L(),se=A(),Ce&&Ce.type&&et(Ce),_e&&_e($)),$},$.disable=function(){$.isEnabled&&(co.filter(function(Ce){return Ce!==$&&ba(Ce.target)}).length||Tn(K?he:a,"scroll",xh),$.isPressed&&($._vx.reset(),$._vy.reset(),Tn(D?a:he,Ci[1],Ve,!0)),Tn(K?he:a,"scroll",Q,ae),Tn(a,"wheel",ce,ae),Tn(a,Ci[0],et,ae),Tn(he,Ci[2],B),Tn(he,Ci[3],B),Tn(a,"click",le,!0),Tn(a,"click",At),Tn(he,"gesturestart",Z),Tn(he,"gestureend",G),Tn(a,ns+"enter",ke),Tn(a,ns+"leave",at),Tn(a,ns+"move",pe),$.isEnabled=$.isPressed=$.isDragging=!1,Se&&Se($))},$.kill=$.revert=function(){$.disable();var Ce=co.indexOf($);Ce>=0&&co.splice(Ce,1),rr===$&&(rr=0)},co.push($),D&&ba(a)&&(rr=$),$.enable(p)},bx(s,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),s})();qt.version="3.15.1";qt.create=function(s){return new qt(s)};qt.register=r_;qt.getAll=function(){return co.slice()};qt.getById=function(s){return co.filter(function(e){return e.vars.id===s})[0]};t_()&&fn.registerPlugin(qt);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Fe,ro,ut,wt,ei,Mt,qf,Tc,Xa,Ea,fa,tl,gn,qc,Sh,Ln,Qd,ep,so,s_,lu,o_,Pn,Mh,a_,l_,wr,wh,Yf,yo,$f,Nr,bh,cu,nl=1,_n=Date.now,uu=_n(),wi=0,da=0,tp=function(e,t,n){var i=jn(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},np=function(e,t){return t&&(!jn(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},Ax=function s(){return da&&requestAnimationFrame(s)},ip=function(){return qc=1},rp=function(){return qc=0},Ui=function(e){return e},pa=function(e){return Math.round(e*1e5)/1e5||0},c_=function(){return typeof window<"u"},u_=function(){return Fe||c_()&&(Fe=window.gsap)&&Fe.registerPlugin&&Fe},Ms=function(e){return!!~qf.indexOf(e)},h_=function(e){return(e==="Height"?$f:ut["inner"+e])||ei["client"+e]||Mt["client"+e]},f_=function(e){return Ir(e,"getBoundingClientRect")||(Ms(e)?function(){return sc.width=ut.innerWidth,sc.height=$f,sc}:function(){return nr(e)})},Cx=function(e,t,n){var i=n.d,r=n.d2,o=n.a;return(o=Ir(e,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(t?h_(r):e["client"+r])||0}},Rx=function(e,t){return!t||~Wi.indexOf(e)?f_(e):function(){return sc}},ki=function(e,t){var n=t.s,i=t.d2,r=t.d,o=t.a;return Math.max(0,(n="scroll"+i)&&(o=Ir(e,n))?o()-f_(e)()[r]:Ms(e)?(ei[n]||Mt[n])-h_(i):e[n]-e["offset"+i])},il=function(e,t){for(var n=0;n<so.length;n+=3)(!t||~t.indexOf(so[n+1]))&&e(so[n],so[n+1],so[n+2])},jn=function(e){return typeof e=="string"},xn=function(e){return typeof e=="function"},ma=function(e){return typeof e=="number"},is=function(e){return typeof e=="object"},Jo=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},Ns=function(e,t,n){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);i&&i.totalTime&&(e.callbackAnimation=i)}},Us=Math.abs,d_="left",p_="top",Zf="right",Kf="bottom",_s="width",vs="height",Ta="Right",Aa="Left",Ca="Top",Ra="Bottom",Zt="padding",_i="margin",Io="Width",Jf="Height",Qt="px",vi=function(e){return ut.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Px=function(e){var t=vi(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},sp=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},nr=function(e,t){var n=t&&vi(e)[Sh]!=="matrix(1, 0, 0, 1, 0, 0)"&&Fe.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},Ac=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},m_=function(e){var t=[],n=e.labels,i=e.duration(),r;for(r in n)t.push(n[r]/i);return t},Lx=function(e){return function(t){return Fe.utils.snap(m_(e),t)}},jf=function(e){var t=Fe.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,r){return i-r});return n?function(i,r,o){o===void 0&&(o=.001);var a;if(!r)return t(i);if(r>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,r,o){o===void 0&&(o=.001);var a=t(i);return!r||Math.abs(a-i)<o||a-i<0==r<0?a:t(r<0?i-e:i+e)}},Dx=function(e){return function(t,n){return jf(m_(e))(t,n.direction)}},rl=function(e,t,n,i){return n.split(",").forEach(function(r){return e(t,r,i)})},an=function(e,t,n,i,r){return e.addEventListener(t,n,{passive:!i,capture:!!r})},on=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},sl=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},op={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},ol={toggleActions:"play",anticipatePin:0},Cc={top:0,left:0,center:.5,bottom:1,right:1},tc=function(e,t){if(jn(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in Cc?Cc[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},al=function(e,t,n,i,r,o,a,l){var c=r.startColor,u=r.endColor,h=r.fontSize,d=r.indent,f=r.fontWeight,_=wt.createElement("div"),p=Ms(n)||Ir(n,"pinType")==="fixed",g=e.indexOf("scroller")!==-1,m=p?Mt:n.tagName==="IFRAME"?n.contentDocument.body:n,v=e.indexOf("start")!==-1,y=v?c:u,x="border-color:"+y+";font-size:"+h+";color:"+y+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return x+="position:"+((g||l)&&p?"fixed;":"absolute;"),(g||l||!p)&&(x+=(i===en?Zf:Kf)+":"+(o+parseFloat(d))+"px;"),a&&(x+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),_._isStart=v,_.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),_.style.cssText=x,_.innerText=t||t===0?e+"-"+t:e,m.children[0]?m.insertBefore(_,m.children[0]):m.appendChild(_),_._offset=_["offset"+i.op.d2],nc(_,0,i,v),_},nc=function(e,t,n,i){var r={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];e._isFlipped=i,r[n.a+"Percent"]=i?-100:0,r[n.a]=i?"1px":0,r["border"+o+Io]=1,r["border"+a+Io]=0,r[n.p]=t+"px",Fe.set(e,r)},ct=[],Eh={},qa,ap=function(){return _n()-wi>34&&(qa||(qa=requestAnimationFrame(cr)))},Os=function(){(!Pn||!Pn.isPressed||Pn.startX>Mt.clientWidth)&&(ht.cache++,Pn?qa||(qa=requestAnimationFrame(cr)):cr(),wi||bs("scrollStart"),wi=_n())},hu=function(){l_=ut.innerWidth,a_=ut.innerHeight},ga=function(e){ht.cache++,(e===!0||!gn&&!o_&&!wt.fullscreenElement&&!wt.webkitFullscreenElement&&(!Mh||l_!==ut.innerWidth||Math.abs(ut.innerHeight-a_)>ut.innerHeight*.25))&&Tc.restart(!0)},ws={},Ix=[],g_=function s(){return on(tt,"scrollEnd",s)||us(!0)},bs=function(e){return ws[e]&&ws[e].map(function(t){return t()})||Ix},Jn=[],__=function(e){for(var t=0;t<Jn.length;t+=5)(!e||Jn[t+4]&&Jn[t+4].query===e)&&(Jn[t].style.cssText=Jn[t+1],Jn[t].getBBox&&Jn[t].setAttribute("transform",Jn[t+2]||""),Jn[t+3].uncache=1)},v_=function(){ht.cache++,ht.forEach(function(e){return xn(e)&&(e.rec=e())})},Qf=function(e,t){var n;for(Ln=0;Ln<ct.length;Ln++)n=ct[Ln],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Nr=!0,t&&__(t),t||bs("revert")},x_=function(e,t){ht.cache++,(t||!Dn)&&ht.forEach(function(n){return xn(n)&&n.cacheID++&&(n.rec=0)}),jn(e)&&(Yf=e,ut.history.scrollRestoration!==e&&(ut.history.scrollRestoration=e))},Dn,xs=0,lp,Nx=function(){if(lp!==xs){var e=lp=xs;requestAnimationFrame(function(){return e===xs&&us(!0)})}},y_=function(){Mt.appendChild(yo),$f=!Pn&&yo.offsetHeight||ut.innerHeight,Mt.removeChild(yo)},cp=function(e){return Xa(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},us=function(e,t){if(ei=wt.documentElement,Mt=wt.body,qf=[ut,wt,ei,Mt],wi&&!e&&!Nr){an(tt,"scrollEnd",g_);return}y_(),Dn=tt.isRefreshing=!0,Nr||v_();var n=bs("refreshInit");s_&&tt.sort(),t||Qf(),ht.forEach(function(i){xn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),ct.slice(0).forEach(function(i){return i.refresh()}),Nr=!1,ct.forEach(function(i){if(i._subPinOffset&&i.pin){var r=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[r];i.revert(!0,1),i.adjustPinSpacing(i.pin[r]-o),i.refresh()}}),bh=1,cp(!0),ct.forEach(function(i){var r=ki(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>r,a=i._startClamp&&i.start>=r;(o||a)&&i.setPositions(a?r-1:i.start,o?Math.max(a?r:i.start+1,r):i.end,!0)}),cp(!1),bh=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),ht.forEach(function(i){xn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),x_(Yf,1),Tc.pause(),xs++,Dn=2,cr(2),ct.forEach(function(i){return xn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Dn=tt.isRefreshing=!1,bs("refresh")},Th=0,ic=1,Pa,cr=function(e){if(e===2||!Dn&&!Nr){tt.isUpdating=!0,Pa&&Pa.update(0);var t=ct.length,n=_n(),i=n-uu>=50,r=t&&ct[0].scroll();if(ic=Th>r?-1:1,Dn||(Th=r),i&&(wi&&!qc&&n-wi>200&&(wi=0,bs("scrollEnd")),fa=uu,uu=n),ic<0){for(Ln=t;Ln-- >0;)ct[Ln]&&ct[Ln].update(0,i);ic=1}else for(Ln=0;Ln<t;Ln++)ct[Ln]&&ct[Ln].update(0,i);tt.isUpdating=!1}qa=0},Ah=[d_,p_,Kf,Zf,_i+Ra,_i+Ta,_i+Ca,_i+Aa,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],rc=Ah.concat([_s,vs,"boxSizing","max"+Io,"max"+Jf,"position",_i,Zt,Zt+Ca,Zt+Ta,Zt+Ra,Zt+Aa]),Ux=function(e,t,n){So(n);var i=e._gsap;if(i.spacerIsNative)So(i.spacerState);else if(e._gsap.swappedIn){var r=t.parentNode;r&&(r.insertBefore(e,t),r.removeChild(t))}e._gsap.swappedIn=!1},fu=function(e,t,n,i){if(!e._gsap.swappedIn){for(var r=Ah.length,o=t.style,a=e.style,l;r--;)l=Ah[r],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Kf]=a[Zf]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[_s]=Ac(e,In)+Qt,o[vs]=Ac(e,en)+Qt,o[Zt]=a[_i]=a[p_]=a[d_]="0",So(i),a[_s]=a["max"+Io]=n[_s],a[vs]=a["max"+Jf]=n[vs],a[Zt]=n[Zt],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},Ox=/([A-Z])/g,So=function(e){if(e){var t=e.t.style,n=e.length,i=0,r,o;for((e.t._gsap||Fe.core.getCache(e.t)).uncache=1;i<n;i+=2)o=e[i+1],r=e[i],o?t[r]=o:t[r]&&t.removeProperty(r.replace(Ox,"-$1").toLowerCase())}},ll=function(e){for(var t=rc.length,n=e.style,i=[],r=0;r<t;r++)i.push(rc[r],n[rc[r]]);return i.t=e,i},Fx=function(e,t,n){for(var i=[],r=e.length,o=n?8:0,a;o<r;o+=2)a=e[o],i.push(a,a in t?t[a]:e[o+1]);return i.t=e.t,i},sc={left:0,top:0},up=function(e,t,n,i,r,o,a,l,c,u,h,d,f,_){xn(e)&&(e=e(l)),jn(e)&&e.substr(0,3)==="max"&&(e=d+(e.charAt(4)==="="?tc("0"+e.substr(3),n):0));var p=f?f.time():0,g,m,v;if(f&&f.seek(0),isNaN(e)||(e=+e),ma(e))f&&(e=Fe.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,e)),a&&nc(a,n,i,!0);else{xn(t)&&(t=t(l));var y=(e||"0").split(" "),x,E,w,b;v=Fn(t,l)||Mt,x=nr(v)||{},(!x||!x.left&&!x.top)&&vi(v).display==="none"&&(b=v.style.display,v.style.display="block",x=nr(v),b?v.style.display=b:v.style.removeProperty("display")),E=tc(y[0],x[i.d]),w=tc(y[1]||"0",n),e=x[i.p]-c[i.p]-u+E+r-w,a&&nc(a,w,i,n-w<20||a._isStart&&w>20),n-=n-w}if(_&&(l[_]=e||-.001,e<0&&(e=0)),o){var T=e+n,M=o._isStart;g="scroll"+i.d2,nc(o,T,i,M&&T>20||!M&&(h?Math.max(Mt[g],ei[g]):o.parentNode[g])<=T+1),h&&(c=nr(a),h&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+Qt))}return f&&v&&(g=nr(v),f.seek(d),m=nr(v),f._caScrollDist=g[i.p]-m[i.p],e=e/f._caScrollDist*d),f&&f.seek(p),f?e:Math.round(e)},zx=/(webkit|moz|length|cssText|inset)/i,hp=function(e,t,n,i){if(e.parentNode!==t){var r=e.style,o,a;if(t===Mt){e._stOrig=r.cssText,a=vi(e);for(o in a)!+o&&!zx.test(o)&&a[o]&&typeof r[o]=="string"&&o!=="0"&&(r[o]=a[o]);r.top=n,r.left=i}else r.cssText=e._stOrig;Fe.core.getCache(e).uncache=1,t.appendChild(e)}},S_=function(e,t,n){var i=t,r=i;return function(o){var a=Math.round(e());return a!==i&&a!==r&&Math.abs(a-i)>3&&Math.abs(a-r)>3&&(o=a,n&&n()),r=i,i=Math.round(o),i}},cl=function(e,t,n){var i={};i[t.p]="+="+n,Fe.set(e,i)},fp=function(e,t){var n=kr(e,t),i="_scroll"+t.p2,r=function o(a,l,c,u,h){var d=o.tween,f=l.onComplete,_={};c=c||n();var p=S_(n,c,function(){d.kill(),o.tween=0});return h=u&&h||0,u=u||a-c,d&&d.kill(),l[i]=a,l.inherit=!1,l.modifiers=_,_[i]=function(){return p(c+u*d.ratio+h*d.ratio*d.ratio)},l.onUpdate=function(){ht.cache++,o.tween&&cr()},l.onComplete=function(){o.tween=0,f&&f.call(d)},d=o.tween=Fe.to(e,l),d};return e[i]=n,n.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},an(e,"wheel",n.wheelHandler),tt.isTouch&&an(e,"touchmove",n.wheelHandler),r},tt=(function(){function s(t,n){ro||s.register(Fe)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),wh(this),this.init(t,n)}var e=s.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!da){this.update=this.refresh=this.kill=Ui;return}n=sp(jn(n)||ma(n)||n.nodeType?{trigger:n}:n,ol);var r=n,o=r.onUpdate,a=r.toggleClass,l=r.id,c=r.onToggle,u=r.onRefresh,h=r.scrub,d=r.trigger,f=r.pin,_=r.pinSpacing,p=r.invalidateOnRefresh,g=r.anticipatePin,m=r.onScrubComplete,v=r.onSnapComplete,y=r.once,x=r.snap,E=r.pinReparent,w=r.pinSpacer,b=r.containerAnimation,T=r.fastScrollEnd,M=r.preventOverlaps,S=n.horizontal||n.containerAnimation&&n.horizontal!==!1?In:en,C=!h&&h!==0,P=Fn(n.scroller||ut),U=Fe.core.getCache(P),O=Ms(P),F=("pinType"in n?n.pinType:Ir(P,"pinType")||O&&"fixed")==="fixed",z=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],W=C&&n.toggleActions.split(" "),D="markers"in n?n.markers:ol.markers,q=O?0:parseFloat(vi(P)["border"+S.p2+Io])||0,I=this,ne=n.onRefreshInit&&function(){return n.onRefreshInit(I)},_e=Cx(P,O,S),Se=Rx(P,O),J=0,oe=0,ae=0,ie=kr(P,S),ve,we,xe,ze,Ie,ye,N,He,Le,$,te,Me,ue,L,A,k,se,V,K,he,de,me,qe,le,ge,Be,be,re,Ge,Ve,et,B,Z,G,Q,ce,pe,ke,at;if(I._startClamp=I._endClamp=!1,I._dir=S,g*=45,I.scroller=P,I.scroll=b?b.time.bind(b):ie,ze=ie(),Nr&&ie.rec==null&&(ie.rec=ze),I.vars=n,i=i||n.animation,"refreshPriority"in n&&(s_=1,n.refreshPriority===-9999&&(Pa=I)),U.tweenScroll=U.tweenScroll||{top:fp(P,en),left:fp(P,In)},I.tweenTo=ve=U.tweenScroll[S.p],I.scrubDuration=function(Ee){Z=ma(Ee)&&Ee,Z?B?B.duration(Ee):B=Fe.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Z,paused:!0,onComplete:function(){return m&&m(I)}}):(B&&B.progress(1).kill(),B=0)},i&&(i.vars.lazy=!1,i._initted&&!I.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),I.animation=i.pause(),i.scrollTrigger=I,I.scrubDuration(h),Ve=0,l||(l=i.vars.id)),x&&((!is(x)||x.push)&&(x={snapTo:x}),"scrollBehavior"in Mt.style&&Fe.set(O?[Mt,ei]:P,{scrollBehavior:"auto"}),ht.forEach(function(Ee){return xn(Ee)&&Ee.target===(O?wt.scrollingElement||ei:P)&&(Ee.smooth=!1)}),xe=xn(x.snapTo)?x.snapTo:x.snapTo==="labels"?Lx(i):x.snapTo==="labelsDirectional"?Dx(i):x.directional!==!1?function(Ee,$e){return jf(x.snapTo)(Ee,_n()-oe<500?0:$e.direction)}:Fe.utils.snap(x.snapTo),G=x.duration||{min:.1,max:2},G=is(G)?Ea(G.min,G.max):Ea(G,G),Q=Fe.delayedCall(x.delay||Z/2||.1,function(){var Ee=ie(),$e=_n()-oe<500,Te=ve.tween;if(($e||Math.abs(I.getVelocity())<10)&&!Te&&!qc&&J!==Ee){var Ye=(Ee-ye)/L,vt=i&&!C?i.totalProgress():Ye,it=$e?0:(vt-et)/(_n()-fa)*1e3||0,Ct=Fe.utils.clamp(-Ye,1-Ye,Us(it/2)*it/.185),Qe=Ye+(x.inertia===!1?0:Ct),je,st,xt=x,Yn=xt.onStart,It=xt.onInterrupt,bn=xt.onComplete;if(je=xe(Qe,I),ma(je)||(je=Qe),st=Math.max(0,Math.round(ye+je*L)),Ee<=N&&Ee>=ye&&st!==Ee){if(Te&&!Te._initted&&Te.data<=Us(st-Ee))return;x.inertia===!1&&(Ct=je-Ye),ve(st,{duration:G(Us(Math.max(Us(Qe-vt),Us(je-vt))*.185/it/.05||0)),ease:x.ease||"power3",data:Us(st-Ee),onInterrupt:function(){return Q.restart(!0)&&It&&Ns(I,It)},onComplete:function(){I.update(),J=ie(),i&&!C&&(B?B.resetTo("totalProgress",je,i._tTime/i._tDur):i.progress(je)),Ve=et=i&&!C?i.totalProgress():I.progress,v&&v(I),bn&&Ns(I,bn)}},Ee,Ct*L,st-Ee-Ct*L),Yn&&Ns(I,Yn,ve.tween)}}else I.isActive&&J!==Ee&&Q.restart(!0)}).pause()),l&&(Eh[l]=I),d=I.trigger=Fn(d||f!==!0&&f),at=d&&d._gsap&&d._gsap.stRevert,at&&(at=at(I)),f=f===!0?d:Fn(f),jn(a)&&(a={targets:d,className:a}),f&&(_===!1||_===_i||(_=!_&&f.parentNode&&f.parentNode.style&&vi(f.parentNode).display==="flex"?!1:Zt),I.pin=f,we=Fe.core.getCache(f),we.spacer?A=we.pinState:(w&&(w=Fn(w),w&&!w.nodeType&&(w=w.current||w.nativeElement),we.spacerIsNative=!!w,w&&(we.spacerState=ll(w))),we.spacer=V=w||wt.createElement("div"),V.classList.add("pin-spacer"),l&&V.classList.add("pin-spacer-"+l),we.pinState=A=ll(f)),n.force3D!==!1&&Fe.set(f,{force3D:!0}),I.spacer=V=we.spacer,Ge=vi(f),le=Ge[_+S.os2],he=Fe.getProperty(f),de=Fe.quickSetter(f,S.a,Qt),fu(f,V,Ge),se=ll(f)),D){Me=is(D)?sp(D,op):op,$=al("scroller-start",l,P,S,Me,0),te=al("scroller-end",l,P,S,Me,0,$),K=$["offset"+S.op.d2];var At=Fn(Ir(P,"content")||P);He=this.markerStart=al("start",l,At,S,Me,K,0,b),Le=this.markerEnd=al("end",l,At,S,Me,K,0,b),b&&(ke=Fe.quickSetter([He,Le],S.a,Qt)),!F&&!(Wi.length&&Ir(P,"fixedMarkers")===!0)&&(Px(O?Mt:P),Fe.set([$,te],{force3D:!0}),Be=Fe.quickSetter($,S.a,Qt),re=Fe.quickSetter(te,S.a,Qt))}if(b){var Ce=b.vars.onUpdate,Oe=b.vars.onUpdateParams;b.eventCallback("onUpdate",function(){I.update(0,0,1),Ce&&Ce.apply(b,Oe||[])})}if(I.previous=function(){return ct[ct.indexOf(I)-1]},I.next=function(){return ct[ct.indexOf(I)+1]},I.revert=function(Ee,$e){if(!$e)return I.kill(!0);var Te=Ee!==!1||!I.enabled,Ye=gn;Te!==I.isReverted&&(Te&&(ce=Math.max(ie(),I.scroll.rec||0),ae=I.progress,pe=i&&i.progress()),He&&[He,Le,$,te].forEach(function(vt){return vt.style.display=Te?"none":"block"}),Te&&(gn=I,I.update(Te)),f&&(!E||!I.isActive)&&(Te?Ux(f,V,A):fu(f,V,vi(f),ge)),Te||I.update(Te),gn=Ye,I.isReverted=Te)},I.refresh=function(Ee,$e,Te,Ye){if(!((gn||!I.enabled)&&!$e)){if(f&&Ee&&wi){an(s,"scrollEnd",g_);return}!Dn&&ne&&ne(I),gn=I,ve.tween&&!Te&&(ve.tween.kill(),ve.tween=0),B&&B.pause(),p&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(rt){return rt.vars.immediateRender&&rt.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),I.isReverted||I.revert(!0,!0),I._subPinOffset=!1;var vt=_e(),it=Se(),Ct=b?b.duration():ki(P,S),Qe=L<=.01||!L,je=0,st=Ye||0,xt=is(Te)?Te.end:n.end,Yn=n.endTrigger||d,It=is(Te)?Te.start:n.start||(n.start===0||!d?0:f?"0 0":"0 100%"),bn=I.pinnedContainer=n.pinnedContainer&&Fn(n.pinnedContainer,I),ui=d&&Math.max(0,ct.indexOf(I))||0,Jt=ui,jt,R,Y,ee,j,X,fe,Re,Ne,De,Xe,Ke,We;for(D&&is(Te)&&(Ke=Fe.getProperty($,S.p),We=Fe.getProperty(te,S.p));Jt-- >0;)X=ct[Jt],X.end||X.refresh(0,1)||(gn=I),fe=X.pin,fe&&(fe===d||fe===f||fe===bn)&&!X.isReverted&&(De||(De=[]),De.unshift(X),X.revert(!0,!0)),X!==ct[Jt]&&(ui--,Jt--);for(xn(It)&&(It=It(I)),It=tp(It,"start",I),ye=up(It,d,vt,S,ie(),He,$,I,it,q,F,Ct,b,I._startClamp&&"_startClamp")||(f?-.001:0),xn(xt)&&(xt=xt(I)),jn(xt)&&!xt.indexOf("+=")&&(~xt.indexOf(" ")?xt=(jn(It)?It.split(" ")[0]:"")+xt:(je=tc(xt.substr(2),vt),xt=jn(It)?It:(b?Fe.utils.mapRange(0,b.duration(),b.scrollTrigger.start,b.scrollTrigger.end,ye):ye)+je,Yn=d)),xt=tp(xt,"end",I),N=Math.max(ye,up(xt||(Yn?"100% 0":Ct),Yn,vt,S,ie()+je,Le,te,I,it,q,F,Ct,b,I._endClamp&&"_endClamp"))||-.001,je=0,Jt=ui;Jt--;)X=ct[Jt]||{},fe=X.pin,fe&&X.start-X._pinPush<=ye&&!b&&X.end>0&&(jt=X.end-(I._startClamp?Math.max(0,X.start):X.start),(fe===d&&X.start-X._pinPush<ye||fe===bn)&&isNaN(It)&&(je+=jt*(1-X.progress)),fe===f&&(st+=jt));if(ye+=je,N+=je,I._startClamp&&(I._startClamp+=je),I._endClamp&&!Dn&&(I._endClamp=N||-.001,N=Math.min(N,ki(P,S))),L=N-ye||(ye-=.01)&&.001,Qe&&(ae=Fe.utils.clamp(0,1,Fe.utils.normalize(ye,N,ce))),I._pinPush=st,He&&je&&(jt={},jt[S.a]="+="+je,bn&&(jt[S.p]="-="+ie()),Fe.set([He,Le],jt)),f&&!(bh&&I.end>=ki(P,S)))jt=vi(f),ee=S===en,Y=ie(),me=parseFloat(he(S.a))+st,!Ct&&N>1&&(Xe=(O?wt.scrollingElement||ei:P).style,Xe={style:Xe,value:Xe["overflow"+S.a.toUpperCase()]},O&&vi(Mt)["overflow"+S.a.toUpperCase()]!=="scroll"&&(Xe.style["overflow"+S.a.toUpperCase()]="scroll")),fu(f,V,jt),se=ll(f),R=nr(f,!0),Re=F&&kr(P,ee?In:en)(),_?(ge=[_+S.os2,L+st+Qt],ge.t=V,Jt=_===Zt?Ac(f,S)+L+st:0,Jt&&(ge.push(S.d,Jt+Qt),V.style.flexBasis!=="auto"&&(V.style.flexBasis=Jt+Qt)),So(ge),bn&&ct.forEach(function(rt){rt.pin===bn&&rt.vars.pinSpacing!==!1&&(rt._subPinOffset=!0)}),F&&ie(ce)):(Jt=Ac(f,S),Jt&&V.style.flexBasis!=="auto"&&(V.style.flexBasis=Jt+Qt)),F&&(j={top:R.top+(ee?Y-ye:Re)+Qt,left:R.left+(ee?Re:Y-ye)+Qt,boxSizing:"border-box",position:"fixed"},j[_s]=j["max"+Io]=Math.ceil(R.width)+Qt,j[vs]=j["max"+Jf]=Math.ceil(R.height)+Qt,j[_i]=j[_i+Ca]=j[_i+Ta]=j[_i+Ra]=j[_i+Aa]="0",j[Zt]=jt[Zt],j[Zt+Ca]=jt[Zt+Ca],j[Zt+Ta]=jt[Zt+Ta],j[Zt+Ra]=jt[Zt+Ra],j[Zt+Aa]=jt[Zt+Aa],k=Fx(A,j,E),Dn&&ie(0)),i?(Ne=i._initted,lu(1),i.render(i.duration(),!0,!0),qe=he(S.a)-me+L+st,be=Math.abs(L-qe)>1,F&&be&&k.splice(k.length-2,2),i.render(0,!0,!0),Ne||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),lu(0)):qe=L,Xe&&(Xe.value?Xe.style["overflow"+S.a.toUpperCase()]=Xe.value:Xe.style.removeProperty("overflow-"+S.a));else if(d&&ie()&&!b)for(R=d.parentNode;R&&R!==Mt;)R._pinOffset&&(ye-=R._pinOffset,N-=R._pinOffset),R=R.parentNode;De&&De.forEach(function(rt){return rt.revert(!1,!0)}),I.start=ye,I.end=N,ze=Ie=Dn?ce:ie(),!b&&!Dn&&!Nr&&(ze<ce&&ie(ce),I.scroll.rec=0),I.revert(!1,!0),oe=_n(),Q&&(J=-1,Q.restart(!0)),gn=0,i&&C&&(i._initted||pe)&&i.progress()!==pe&&i.progress(pe||0,!0).render(i.time(),!0,!0),(Qe||ae!==I.progress||b||p||i&&!i._initted)&&(i&&!C&&(i._initted||ae||i.vars.immediateRender!==!1)&&i.totalProgress(b&&ye<-.001&&!ae?Fe.utils.normalize(ye,N,0):ae,!0),I.progress=Qe||(ze-ye)/L===ae?0:ae),f&&_&&(V._pinOffset=Math.round(I.progress*qe)),B&&B.invalidate(),isNaN(Ke)||(Ke-=Fe.getProperty($,S.p),We-=Fe.getProperty(te,S.p),cl($,S,Ke),cl(He,S,Ke-(Ye||0)),cl(te,S,We),cl(Le,S,We-(Ye||0))),Qe&&!Dn&&I.update(),u&&!Dn&&!ue&&(ue=!0,u(I),ue=!1)}},I.getVelocity=function(){return(ie()-Ie)/(_n()-fa)*1e3||0},I.endAnimation=function(){Jo(I.callbackAnimation),i&&(B?B.progress(1):i.paused()?C||Jo(i,I.direction<0,1):Jo(i,i.reversed()))},I.labelToScroll=function(Ee){return i&&i.labels&&(ye||I.refresh()||ye)+i.labels[Ee]/i.duration()*L||0},I.getTrailing=function(Ee){var $e=ct.indexOf(I),Te=I.direction>0?ct.slice(0,$e).reverse():ct.slice($e+1);return(jn(Ee)?Te.filter(function(Ye){return Ye.vars.preventOverlaps===Ee}):Te).filter(function(Ye){return I.direction>0?Ye.end<=ye:Ye.start>=N})},I.update=function(Ee,$e,Te){if(!(b&&!Te&&!Ee)){var Ye=Dn===!0?ce:I.scroll(),vt=Ee?0:(Ye-ye)/L,it=vt<0?0:vt>1?1:vt||0,Ct=I.progress,Qe,je,st,xt,Yn,It,bn,ui;if($e&&(Ie=ze,ze=b?ie():Ye,x&&(et=Ve,Ve=i&&!C?i.totalProgress():it)),g&&f&&!gn&&!nl&&wi&&(!it&&ye<Ye+(Ye-Ie)/(_n()-fa)*g?it=1e-4:it===1&&N>Ye+(Ye-Ie)/(_n()-fa)*g&&(it=.9999)),it!==Ct&&I.enabled){if(Qe=I.isActive=!!it&&it<1,je=!!Ct&&Ct<1,It=Qe!==je,Yn=It||!!it!=!!Ct,I.direction=it>Ct?1:-1,I.progress=it,Yn&&!gn&&(st=it&&!Ct?0:it===1?1:Ct===1?2:3,C&&(xt=!It&&W[st+1]!=="none"&&W[st+1]||W[st],ui=i&&(xt==="complete"||xt==="reset"||xt in i))),M&&(It||ui)&&(ui||h||!i)&&(xn(M)?M(I):I.getTrailing(M).forEach(function(Y){return Y.endAnimation()})),C||(B&&!gn&&!nl?(B._dp._time-B._start!==B._time&&B.render(B._dp._time-B._start),B.resetTo?B.resetTo("totalProgress",it,i._tTime/i._tDur):(B.vars.totalProgress=it,B.invalidate().restart())):i&&i.totalProgress(it,!!(gn&&(oe||Ee)))),f){if(Ee&&_&&(V.style[_+S.os2]=le),!F)de(pa(me+qe*it));else if(Yn){if(bn=!Ee&&it>Ct&&N+1>Ye&&Ye+1>=ki(P,S),E)if(!Ee&&(Qe||bn)){var Jt=nr(f,!0),jt=Ye-ye;hp(f,Mt,Jt.top+(S===en?jt:0)+Qt,Jt.left+(S===en?0:jt)+Qt)}else hp(f,V);So(Qe||bn?k:se),be&&it<1&&Qe||de(me+(it===1&&!bn?qe:0))}}x&&!ve.tween&&!gn&&!nl&&Q.restart(!0),a&&(It||y&&it&&(it<1||!cu))&&Xa(a.targets).forEach(function(Y){return Y.classList[Qe||y?"add":"remove"](a.className)}),o&&!C&&!Ee&&o(I),Yn&&!gn?(C&&(ui&&(xt==="complete"?i.pause().totalProgress(1):xt==="reset"?i.restart(!0).pause():xt==="restart"?i.restart(!0):i[xt]()),o&&o(I)),(It||!cu)&&(c&&It&&Ns(I,c),z[st]&&Ns(I,z[st]),y&&(it===1?I.kill(!1,1):z[st]=0),It||(st=it===1?1:3,z[st]&&Ns(I,z[st]))),T&&!Qe&&Math.abs(I.getVelocity())>(ma(T)?T:2500)&&(Jo(I.callbackAnimation),B?B.progress(1):Jo(i,xt==="reverse"?1:!it,1))):C&&o&&!gn&&o(I)}if(re){var R=b?Ye/b.duration()*(b._caScrollDist||0):Ye;Be(R+($._isFlipped?1:0)),re(R)}ke&&ke(-Ye/b.duration()*(b._caScrollDist||0))}},I.enable=function(Ee,$e){I.enabled||(I.enabled=!0,an(P,"resize",ga),O||an(P,"scroll",Os),ne&&an(s,"refreshInit",ne),Ee!==!1&&(I.progress=ae=0,ze=Ie=J=ie()),$e!==!1&&I.refresh())},I.getTween=function(Ee){return Ee&&ve?ve.tween:B},I.setPositions=function(Ee,$e,Te,Ye){if(b){var vt=b.scrollTrigger,it=b.duration(),Ct=vt.end-vt.start;Ee=vt.start+Ct*Ee/it,$e=vt.start+Ct*$e/it}I.refresh(!1,!1,{start:np(Ee,Te&&!!I._startClamp),end:np($e,Te&&!!I._endClamp)},Ye),I.update()},I.adjustPinSpacing=function(Ee){if(ge&&Ee){var $e=ge.indexOf(S.d)+1;ge[$e]=parseFloat(ge[$e])+Ee+Qt,ge[1]=parseFloat(ge[1])+Ee+Qt,So(ge)}},I.disable=function(Ee,$e){if(Ee!==!1&&I.revert(!0,!0),I.enabled&&(I.enabled=I.isActive=!1,$e||B&&B.pause(),ce=0,we&&(we.uncache=1),ne&&on(s,"refreshInit",ne),Q&&(Q.pause(),ve.tween&&ve.tween.kill()&&(ve.tween=0)),!O)){for(var Te=ct.length;Te--;)if(ct[Te].scroller===P&&ct[Te]!==I)return;on(P,"resize",ga),O||on(P,"scroll",Os)}},I.kill=function(Ee,$e){I.disable(Ee,$e),B&&!$e&&B.kill(),l&&delete Eh[l];var Te=ct.indexOf(I);Te>=0&&ct.splice(Te,1),Te===Ln&&ic>0&&Ln--,Te=0,ct.forEach(function(Ye){return Ye.scroller===I.scroller&&(Te=1)}),Te||Dn||Nr||(I.scroll.rec=0),i&&(i.scrollTrigger=null,Ee&&i.revert({kill:!1}),$e||i.kill()),He&&[He,Le,$,te].forEach(function(Ye){return Ye.parentNode&&Ye.parentNode.removeChild(Ye)}),Pa===I&&(Pa=0),f&&(we&&(we.uncache=1),Te=0,ct.forEach(function(Ye){return Ye.pin===f&&Te++}),Te||(we.spacer=0)),n.onKill&&n.onKill(I)},ct.push(I),I.enable(!1,!1),at&&at(I),i&&i.add&&!L){var Je=I.update;I.update=function(){I.update=Je,ht.cache++,ye||N||I.refresh()},Fe.delayedCall(.01,I.update),L=.01,ye=N=0}else I.refresh();f&&Nx()},s.register=function(n){return ro||(Fe=n||u_(),c_()&&window.document&&s.enable(),ro=da),ro},s.defaults=function(n){if(n)for(var i in n)ol[i]=n[i];return ol},s.disable=function(n,i){da=0,ct.forEach(function(o){return o[i?"kill":"disable"](n)}),on(ut,"wheel",Os),on(wt,"scroll",Os),clearInterval(tl),on(wt,"touchcancel",Ui),on(Mt,"touchstart",Ui),rl(on,wt,"pointerdown,touchstart,mousedown",ip),rl(on,wt,"pointerup,touchend,mouseup",rp),Tc.kill(),il(on);for(var r=0;r<ht.length;r+=3)sl(on,ht[r],ht[r+1]),sl(on,ht[r],ht[r+2])},s.enable=function(){if(ut=window,wt=document,ei=wt.documentElement,Mt=wt.body,Fe){if(Xa=Fe.utils.toArray,Ea=Fe.utils.clamp,wh=Fe.core.context||Ui,lu=Fe.core.suppressOverwrites||Ui,Yf=ut.history.scrollRestoration||"auto",Th=ut.pageYOffset||0,Fe.core.globals("ScrollTrigger",s),Mt){da=1,yo=document.createElement("div"),yo.style.height="100vh",yo.style.position="absolute",y_(),Ax(),qt.register(Fe),s.isTouch=qt.isTouch,wr=qt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Mh=qt.isTouch===1,an(ut,"wheel",Os),qf=[ut,wt,ei,Mt],Fe.matchMedia?(s.matchMedia=function(u){var h=Fe.matchMedia(),d;for(d in u)h.add(d,u[d]);return h},Fe.addEventListener("matchMediaInit",function(){v_(),Qf()}),Fe.addEventListener("matchMediaRevert",function(){return __()}),Fe.addEventListener("matchMedia",function(){us(0,1),bs("matchMedia")}),Fe.matchMedia().add("(orientation: portrait)",function(){return hu(),hu})):console.warn("Requires GSAP 3.11.0 or later"),hu(),an(wt,"scroll",Os);var n=Mt.hasAttribute("style"),i=Mt.style,r=i.borderTopStyle,o=Fe.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=nr(Mt),en.m=Math.round(a.top+en.sc())||0,In.m=Math.round(a.left+In.sc())||0,r?i.borderTopStyle=r:i.removeProperty("border-top-style"),n||(Mt.setAttribute("style",""),Mt.removeAttribute("style")),tl=setInterval(ap,250),Fe.delayedCall(.5,function(){return nl=0}),an(wt,"touchcancel",Ui),an(Mt,"touchstart",Ui),rl(an,wt,"pointerdown,touchstart,mousedown",ip),rl(an,wt,"pointerup,touchend,mouseup",rp),Sh=Fe.utils.checkPrefix("transform"),rc.push(Sh),ro=_n(),Tc=Fe.delayedCall(.2,us).pause(),so=[wt,"visibilitychange",function(){var u=ut.innerWidth,h=ut.innerHeight;wt.hidden?(Qd=u,ep=h):(Qd!==u||ep!==h)&&ga()},wt,"DOMContentLoaded",us,ut,"load",us,ut,"resize",ga],il(an),ct.forEach(function(u){return u.enable(0,1)}),l=0;l<ht.length;l+=3)sl(on,ht[l],ht[l+1]),sl(on,ht[l],ht[l+2])}else if(wt){var c=function u(){s.enable(),wt.removeEventListener("DOMContentLoaded",u)};wt.addEventListener("DOMContentLoaded",c)}}},s.config=function(n){"limitCallbacks"in n&&(cu=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(tl)||(tl=i)&&setInterval(ap,i),"ignoreMobileResize"in n&&(Mh=s.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(il(on)||il(an,n.autoRefreshEvents||"none"),o_=(n.autoRefreshEvents+"").indexOf("resize")===-1)},s.scrollerProxy=function(n,i){var r=Fn(n),o=ht.indexOf(r),a=Ms(r);~o&&ht.splice(o,a?6:2),i&&(a?Wi.unshift(ut,i,Mt,i,ei,i):Wi.unshift(r,i))},s.clearMatchMedia=function(n){ct.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},s.isInViewport=function(n,i,r){var o=(jn(n)?Fn(n):n).getBoundingClientRect(),a=o[r?_s:vs]*i||0;return r?o.right-a>0&&o.left+a<ut.innerWidth:o.bottom-a>0&&o.top+a<ut.innerHeight},s.positionInViewport=function(n,i,r){jn(n)&&(n=Fn(n));var o=n.getBoundingClientRect(),a=o[r?_s:vs],l=i==null?a/2:i in Cc?Cc[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return r?(o.left+l)/ut.innerWidth:(o.top+l)/ut.innerHeight},s.killAll=function(n){if(ct.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),n!==!0){var i=ws.killAll||[];ws={},i.forEach(function(r){return r()})}},s})();tt.version="3.15.1";tt.saveStyles=function(s){return s?Xa(s).forEach(function(e){if(e&&e.style){var t=Jn.indexOf(e);t>=0&&Jn.splice(t,5),Jn.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Fe.core.getCache(e),wh())}}):Jn};tt.revert=function(s,e){return Qf(!s,e)};tt.create=function(s,e){return new tt(s,e)};tt.refresh=function(s){return s?ga(!0):(ro||tt.register())&&us(!0)};tt.update=function(s){return++ht.cache&&cr(s===!0?2:0)};tt.clearScrollMemory=x_;tt.maxScroll=function(s,e){return ki(s,e?In:en)};tt.getScrollFunc=function(s,e){return kr(Fn(s),e?In:en)};tt.getById=function(s){return Eh[s]};tt.getAll=function(){return ct.filter(function(s){return s.vars.id!=="ScrollSmoother"})};tt.isScrolling=function(){return!!wi};tt.snapDirectional=jf;tt.addEventListener=function(s,e){var t=ws[s]||(ws[s]=[]);~t.indexOf(e)||t.push(e)};tt.removeEventListener=function(s,e){var t=ws[s],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};tt.batch=function(s,e){var t=[],n={},i=e.interval||.016,r=e.batchMax||1e9,o=function(c,u){var h=[],d=[],f=Fe.delayedCall(i,function(){u(h,d),h=[],d=[]}).pause();return function(_){h.length||f.restart(!0),h.push(_.trigger),d.push(_),r<=h.length&&f.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&xn(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return xn(r)&&(r=r(),an(tt,"refresh",function(){return r=e.batchMax()})),Xa(s).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,t.push(tt.create(c))}),t};var dp=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},du=function s(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(qt.isTouch?" pinch-zoom":""):"none",e===ei&&s(Mt,t)},ul={auto:1,scroll:1},Bx=function(e){var t=e.event,n=e.target,i=e.axis,r=(t.changedTouches?t.changedTouches[0]:t).target,o=r._gsap||Fe.core.getCache(r),a=_n(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;r&&r!==Mt&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(ul[(l=vi(r)).overflowY]||ul[l.overflowX]));)r=r.parentNode;o._isScroll=r&&r!==n&&!Ms(r)&&(ul[(l=vi(r)).overflowY]||ul[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},M_=function(e,t,n,i){return qt.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&Bx,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&an(wt,qt.eventTypes[0],mp,!1,!0)},onDisable:function(){return on(wt,qt.eventTypes[0],mp,!0)}})},kx=/(input|label|select|textarea)/i,pp,mp=function(e){var t=kx.test(e.target.tagName);(t||pp)&&(e._gsapAllow=!0,pp=t)},Hx=function(e){is(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,r=t.allowNestedScroll,o=t.onRelease,a,l,c=Fn(e.target)||ei,u=Fe.core.globals().ScrollSmoother,h=u&&u.get(),d=wr&&(e.content&&Fn(e.content)||h&&e.content!==!1&&!h.smooth()&&h.content()),f=kr(c,en),_=kr(c,In),p=1,g=(qt.isTouch&&ut.visualViewport?ut.visualViewport.scale*ut.visualViewport.width:ut.outerWidth)/ut.innerWidth,m=0,v=xn(i)?function(){return i(a)}:function(){return i||2.8},y,x,E=M_(c,e.type,!0,r),w=function(){return x=!1},b=Ui,T=Ui,M=function(){l=ki(c,en),T=Ea(wr?1:0,l),n&&(b=Ea(0,ki(c,In))),y=xs},S=function(){d._gsap.y=pa(parseFloat(d._gsap.y)+f.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},C=function(){if(x){requestAnimationFrame(w);var D=pa(a.deltaY/2),q=T(f.v-D);if(d&&q!==f.v+f.offset){f.offset=q-f.v;var I=pa((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+I+", 0, 1)",d._gsap.y=I+"px",f.cacheID=ht.cache,cr()}return!0}f.offset&&S(),x=!0},P,U,O,F,z=function(){M(),P.isActive()&&P.vars.scrollY>l&&(f()>l?P.progress(1)&&f(l):P.resetTo("scrollY",l))};return d&&Fe.set(d,{y:"+=0"}),e.ignoreCheck=function(W){return wr&&W.type==="touchmove"&&C()||p>1.05&&W.type!=="touchstart"||a.isGesturing||W.touches&&W.touches.length>1},e.onPress=function(){x=!1;var W=p;p=pa((ut.visualViewport&&ut.visualViewport.scale||1)/g),P.pause(),W!==p&&du(c,p>1.01?!0:n?!1:"x"),U=_(),O=f(),M(),y=xs},e.onRelease=e.onGestureStart=function(W,D){if(f.offset&&S(),!D)F.restart(!0);else{ht.cache++;var q=v(),I,ne;n&&(I=_(),ne=I+q*.05*-W.velocityX/.227,q*=dp(_,I,ne,ki(c,In)),P.vars.scrollX=b(ne)),I=f(),ne=I+q*.05*-W.velocityY/.227,q*=dp(f,I,ne,ki(c,en)),P.vars.scrollY=T(ne),P.invalidate().duration(q).play(.01),(wr&&P.vars.scrollY>=l||I>=l-1)&&Fe.to({},{onUpdate:z,duration:q})}o&&o(W)},e.onWheel=function(){P._ts&&P.pause(),_n()-m>1e3&&(y=0,m=_n())},e.onChange=function(W,D,q,I,ne){if(xs!==y&&M(),D&&n&&_(b(I[2]===D?U+(W.startX-W.x):_()+D-I[1])),q){f.offset&&S();var _e=ne[2]===q,Se=_e?O+W.startY-W.y:f()+q-ne[1],J=T(Se);_e&&Se!==J&&(O+=J-Se),f(J)}(q||D)&&cr()},e.onEnable=function(){du(c,n?!1:"x"),tt.addEventListener("refresh",z),an(ut,"resize",z),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=_.smooth=!1),E.enable()},e.onDisable=function(){du(c,!0),on(ut,"resize",z),tt.removeEventListener("refresh",z),E.kill()},e.lockAxis=e.lockAxis!==!1,a=new qt(e),a.iOS=wr,wr&&!f()&&f(1),wr&&Fe.ticker.add(Ui),F=a._dc,P=Fe.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:S_(f,f(),function(){return P.pause()})},onUpdate:cr,onComplete:F.vars.onComplete}),a};tt.sort=function(s){if(xn(s))return ct.sort(s);var e=ut.pageYOffset||0;return tt.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+ut.innerHeight}),ct.sort(s||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};tt.observe=function(s){return new qt(s)};tt.normalizeScroll=function(s){if(typeof s>"u")return Pn;if(s===!0&&Pn)return Pn.enable();if(s===!1){Pn&&Pn.kill(),Pn=s;return}var e=s instanceof qt?s:Hx(s);return Pn&&Pn.target===e.target&&Pn.kill(),Ms(e.target)&&(Pn=e),e};tt.core={_getVelocityProp:yh,_inputObserver:M_,_scrollers:ht,_proxies:Wi,bridge:{ss:function(){wi||bs("scrollStart"),wi=_n()},ref:function(){return gn}}};u_()&&Fe.registerPlugin(tt);Et.registerPlugin(tt);function Vx({reducedMotion:s=!1}={}){if(s)return{lenis:null,pause(){},resume(){},scrollTo(n){typeof n=="number"?window.scrollTo({top:n,behavior:"auto"}):n instanceof HTMLElement&&n.scrollIntoView({behavior:"auto"})},destroy(){}};const e=new Kg({lerp:.08,smoothWheel:!0,syncTouch:!1});e.on("scroll",tt.update);const t=n=>{e.raf(n*1e3)};return Et.ticker.add(t),Et.ticker.lagSmoothing(0),{lenis:e,pause(){e.stop()},resume(){e.start()},scrollTo(n){e.scrollTo(n,{duration:1.05,easing:i=>1-Math.pow(1-i,3)})},destroy(){Et.ticker.remove(t),e.destroy()}}}function Gx(s,e,{reducedMotion:t=!1}={}){if(!s||!e||t)return{resize(){},pause(){},resume(){},scrollToTop(){s&&(s.scrollTop=0)},destroy(){}};const n=new Kg({wrapper:s,content:e,lerp:.12,smoothWheel:!0,syncTouch:!1,eventsTarget:s}),i=r=>{n.raf(r*1e3)};return Et.ticker.add(i),{resize:()=>n.resize(),pause:()=>n.stop(),resume:()=>n.start(),scrollToTop:()=>n.scrollTo(0,{immediate:!0}),destroy(){Et.ticker.remove(i),n.destroy()}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ed="174",Wx=0,gp=1,Xx=2,w_=1,qx=2,Qi=3,Hr=0,Xn=1,Nn=2,ur=0,Mo=1,Ri=2,_p=3,vp=4,Yx=5,as=100,$x=101,Zx=102,Kx=103,Jx=104,jx=200,Qx=201,ey=202,ty=203,Ch=204,Rh=205,ny=206,iy=207,ry=208,sy=209,oy=210,ay=211,ly=212,cy=213,uy=214,Ph=0,Lh=1,Dh=2,No=3,Ih=4,Nh=5,Uh=6,Oh=7,b_=0,hy=1,fy=2,Ur=0,E_=1,T_=2,A_=3,C_=4,R_=5,P_=6,L_=7,D_=300,Uo=301,Oo=302,Fh=303,zh=304,Yc=306,Bh=1e3,hs=1001,kh=1002,ai=1003,dy=1004,hl=1005,Hi=1006,pu=1007,fs=1008,mr=1009,I_=1010,N_=1011,Ya=1012,td=1013,Es=1014,Vi=1015,hr=1016,nd=1017,id=1018,Fo=1020,U_=35902,O_=1021,F_=1022,Pi=1023,z_=1024,B_=1025,wo=1026,zo=1027,rd=1028,sd=1029,k_=1030,od=1031,ad=1033,oc=33776,ac=33777,lc=33778,cc=33779,Hh=35840,Vh=35841,Gh=35842,Wh=35843,Xh=36196,qh=37492,Yh=37496,$h=37808,Zh=37809,Kh=37810,Jh=37811,jh=37812,Qh=37813,ef=37814,tf=37815,nf=37816,rf=37817,sf=37818,of=37819,af=37820,lf=37821,uc=36492,cf=36494,uf=36495,H_=36283,hf=36284,ff=36285,df=36286,py=3200,my=3201,V_=0,gy=1,br="",gi="srgb",Bo="srgb-linear",Rc="linear",bt="srgb",Fs=7680,xp=519,_y=512,vy=513,xy=514,G_=515,yy=516,Sy=517,My=518,wy=519,pf=35044,yp="300 es",sr=2e3,Pc=2001;class Wo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hc=Math.PI/180,mf=180/Math.PI;function Or(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[s&255]+pn[s>>8&255]+pn[s>>16&255]+pn[s>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function ft(s,e,t){return Math.max(e,Math.min(t,s))}function by(s,e){return(s%e+e)%e}function mu(s,e,t){return(1-t)*s+t*e}function zi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Rt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Ae{constructor(e=0,t=0){Ae.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ot{constructor(e,t,n,i,r,o,a,l,c){ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],_=n[8],p=i[0],g=i[3],m=i[6],v=i[1],y=i[4],x=i[7],E=i[2],w=i[5],b=i[8];return r[0]=o*p+a*v+l*E,r[3]=o*g+a*y+l*w,r[6]=o*m+a*x+l*b,r[1]=c*p+u*v+h*E,r[4]=c*g+u*y+h*w,r[7]=c*m+u*x+h*b,r[2]=d*p+f*v+_*E,r[5]=d*g+f*y+_*w,r[8]=d*m+f*x+_*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,_=t*h+n*d+i*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const p=1/_;return e[0]=h*p,e[1]=(i*c-u*n)*p,e[2]=(a*n-i*o)*p,e[3]=d*p,e[4]=(u*t-i*l)*p,e[5]=(i*r-a*t)*p,e[6]=f*p,e[7]=(n*l-c*t)*p,e[8]=(o*t-n*r)*p,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(gu.makeScale(e,t)),this}rotate(e){return this.premultiply(gu.makeRotation(-e)),this}translate(e,t){return this.premultiply(gu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const gu=new ot;function W_(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Lc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ey(){const s=Lc("canvas");return s.style.display="block",s}const Sp={};function rs(s){s in Sp||(Sp[s]=!0,console.warn(s))}function Ty(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Ay(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Cy(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Mp=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wp=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ry(){const s={enabled:!0,workingColorSpace:Bo,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===bt&&(i.r=fr(i.r),i.g=fr(i.g),i.b=fr(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(i.r=bo(i.r),i.g=bo(i.g),i.b=bo(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===br?Rc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Bo]:{primaries:e,whitePoint:n,transfer:Rc,toXYZ:Mp,fromXYZ:wp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gi},outputColorSpaceConfig:{drawingBufferColorSpace:gi}},[gi]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:Mp,fromXYZ:wp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gi}}}),s}const mt=Ry();function fr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function bo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let zs;class Py{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{zs===void 0&&(zs=Lc("canvas")),zs.width=e.width,zs.height=e.height;const n=zs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=zs}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Lc("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=fr(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fr(t[n]/255)*255):t[n]=fr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ly=0;class ld{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ly++}),this.uuid=Or(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(_u(i[o].image)):r.push(_u(i[o]))}else r=_u(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function _u(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Py.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Dy=0;class Mn extends Wo{constructor(e=Mn.DEFAULT_IMAGE,t=Mn.DEFAULT_MAPPING,n=hs,i=hs,r=Hi,o=fs,a=Pi,l=mr,c=Mn.DEFAULT_ANISOTROPY,u=br){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dy++}),this.uuid=Or(),this.name="",this.source=new ld(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==D_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bh:e.x=e.x-Math.floor(e.x);break;case hs:e.x=e.x<0?0:1;break;case kh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bh:e.y=e.y-Math.floor(e.y);break;case hs:e.y=e.y<0?0:1;break;case kh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=D_;Mn.DEFAULT_ANISOTROPY=1;class Xt{constructor(e=0,t=0,n=0,i=1){Xt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],_=l[9],p=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-p)<.01&&Math.abs(_-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+p)<.1&&Math.abs(_+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,x=(f+1)/2,E=(m+1)/2,w=(u+d)/4,b=(h+p)/4,T=(_+g)/4;return y>x&&y>E?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=w/n,r=b/n):x>E?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=w/i,r=T/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=b/r,i=T/r),this.set(n,i,r,t),this}let v=Math.sqrt((g-_)*(g-_)+(h-p)*(h-p)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(g-_)/v,this.y=(h-p)/v,this.z=(d-u)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Iy extends Wo{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Mn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new ld(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Di extends Iy{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class X_ extends Mn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ai,this.minFilter=ai,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ny extends Mn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ai,this.minFilter=ai,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ja{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3];const d=r[o+0],f=r[o+1],_=r[o+2],p=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=_,e[t+3]=p;return}if(h!==p||l!==d||c!==f||u!==_){let g=1-a;const m=l*d+c*f+u*_+h*p,v=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const E=Math.sqrt(y),w=Math.atan2(E,m*v);g=Math.sin(g*w)/E,a=Math.sin(a*w)/E}const x=a*v;if(l=l*g+d*x,c=c*g+f*x,u=u*g+_*x,h=h*g+p*x,g===1-a){const E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],d=r[o+1],f=r[o+2],_=r[o+3];return e[t]=a*_+u*h+l*f-c*d,e[t+1]=l*_+u*d+c*h-a*f,e[t+2]=c*_+u*f+a*d-l*h,e[t+3]=u*_-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),d=l(n/2),f=l(i/2),_=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h-d*f*_;break;case"YXZ":this._x=d*u*h+c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h+d*f*_;break;case"ZXY":this._x=d*u*h-c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h-d*f*_;break;case"ZYX":this._x=d*u*h-c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h+d*f*_;break;case"YZX":this._x=d*u*h+c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h-d*f*_;break;case"XZY":this._x=d*u*h-c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h+d*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(e=0,t=0,n=0){H.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bp.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vu.copy(this).projectOnVector(e),this.sub(vu)}reflect(e){return this.sub(vu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vu=new H,bp=new Ja;class Ps{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ei):Ei.fromBufferAttribute(r,o),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fl.copy(n.boundingBox)),fl.applyMatrix4(e.matrixWorld),this.union(fl)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jo),dl.subVectors(this.max,jo),Bs.subVectors(e.a,jo),ks.subVectors(e.b,jo),Hs.subVectors(e.c,jo),_r.subVectors(ks,Bs),vr.subVectors(Hs,ks),$r.subVectors(Bs,Hs);let t=[0,-_r.z,_r.y,0,-vr.z,vr.y,0,-$r.z,$r.y,_r.z,0,-_r.x,vr.z,0,-vr.x,$r.z,0,-$r.x,-_r.y,_r.x,0,-vr.y,vr.x,0,-$r.y,$r.x,0];return!xu(t,Bs,ks,Hs,dl)||(t=[1,0,0,0,1,0,0,0,1],!xu(t,Bs,ks,Hs,dl))?!1:(pl.crossVectors(_r,vr),t=[pl.x,pl.y,pl.z],xu(t,Bs,ks,Hs,dl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const $i=[new H,new H,new H,new H,new H,new H,new H,new H],Ei=new H,fl=new Ps,Bs=new H,ks=new H,Hs=new H,_r=new H,vr=new H,$r=new H,jo=new H,dl=new H,pl=new H,Zr=new H;function xu(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Zr.fromArray(s,r);const a=i.x*Math.abs(Zr.x)+i.y*Math.abs(Zr.y)+i.z*Math.abs(Zr.z),l=e.dot(Zr),c=t.dot(Zr),u=n.dot(Zr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Uy=new Ps,Qo=new H,yu=new H;class Ls{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Uy.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qo.subVectors(e,this.center);const t=Qo.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Qo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qo.copy(e.center).add(yu)),this.expandByPoint(Qo.copy(e.center).sub(yu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Zi=new H,Su=new H,ml=new H,xr=new H,Mu=new H,gl=new H,wu=new H;class cd{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Su.copy(e).add(t).multiplyScalar(.5),ml.copy(t).sub(e).normalize(),xr.copy(this.origin).sub(Su);const r=e.distanceTo(t)*.5,o=-this.direction.dot(ml),a=xr.dot(this.direction),l=-xr.dot(ml),c=xr.lengthSq(),u=Math.abs(1-o*o);let h,d,f,_;if(u>0)if(h=o*l-a,d=o*a-l,_=r*u,h>=0)if(d>=-_)if(d<=_){const p=1/u;h*=p,d*=p,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-_?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=_?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Su).addScaledVector(ml,d),f}intersectSphere(e,t){Zi.subVectors(e.center,this.origin);const n=Zi.dot(this.direction),i=Zi.dot(Zi)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,n,i,r){Mu.subVectors(t,e),gl.subVectors(n,e),wu.crossVectors(Mu,gl);let o=this.direction.dot(wu),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;xr.subVectors(this.origin,e);const l=a*this.direction.dot(gl.crossVectors(xr,gl));if(l<0)return null;const c=a*this.direction.dot(Mu.cross(xr));if(c<0||l+c>o)return null;const u=-a*xr.dot(wu);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Tt{constructor(e,t,n,i,r,o,a,l,c,u,h,d,f,_,p,g){Tt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,h,d,f,_,p,g)}set(e,t,n,i,r,o,a,l,c,u,h,d,f,_,p,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=_,m[11]=p,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Vs.setFromMatrixColumn(e,0).length(),r=1/Vs.setFromMatrixColumn(e,1).length(),o=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=o*u,f=o*h,_=a*u,p=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+_*c,t[5]=d-p*c,t[9]=-a*l,t[2]=p-d*c,t[6]=_+f*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,_=c*u,p=c*h;t[0]=d+p*a,t[4]=_*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-_,t[6]=p+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,_=c*u,p=c*h;t[0]=d-p*a,t[4]=-o*h,t[8]=_+f*a,t[1]=f+_*a,t[5]=o*u,t[9]=p-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,f=o*h,_=a*u,p=a*h;t[0]=l*u,t[4]=_*c-f,t[8]=d*c+p,t[1]=l*h,t[5]=p*c+d,t[9]=f*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*c,_=a*l,p=a*c;t[0]=l*u,t[4]=p-d*h,t[8]=_*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+_,t[10]=d-p*h}else if(e.order==="XZY"){const d=o*l,f=o*c,_=a*l,p=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+p,t[5]=o*u,t[9]=f*h-_,t[2]=_*h-f,t[6]=a*u,t[10]=p*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Oy,e,Fy)}lookAt(e,t,n){const i=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),yr.crossVectors(n,Zn),yr.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),yr.crossVectors(n,Zn)),yr.normalize(),_l.crossVectors(Zn,yr),i[0]=yr.x,i[4]=_l.x,i[8]=Zn.x,i[1]=yr.y,i[5]=_l.y,i[9]=Zn.y,i[2]=yr.z,i[6]=_l.z,i[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],_=n[2],p=n[6],g=n[10],m=n[14],v=n[3],y=n[7],x=n[11],E=n[15],w=i[0],b=i[4],T=i[8],M=i[12],S=i[1],C=i[5],P=i[9],U=i[13],O=i[2],F=i[6],z=i[10],W=i[14],D=i[3],q=i[7],I=i[11],ne=i[15];return r[0]=o*w+a*S+l*O+c*D,r[4]=o*b+a*C+l*F+c*q,r[8]=o*T+a*P+l*z+c*I,r[12]=o*M+a*U+l*W+c*ne,r[1]=u*w+h*S+d*O+f*D,r[5]=u*b+h*C+d*F+f*q,r[9]=u*T+h*P+d*z+f*I,r[13]=u*M+h*U+d*W+f*ne,r[2]=_*w+p*S+g*O+m*D,r[6]=_*b+p*C+g*F+m*q,r[10]=_*T+p*P+g*z+m*I,r[14]=_*M+p*U+g*W+m*ne,r[3]=v*w+y*S+x*O+E*D,r[7]=v*b+y*C+x*F+E*q,r[11]=v*T+y*P+x*z+E*I,r[15]=v*M+y*U+x*W+E*ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],_=e[3],p=e[7],g=e[11],m=e[15];return _*(+r*l*h-i*c*h-r*a*d+n*c*d+i*a*f-n*l*f)+p*(+t*l*f-t*c*d+r*o*d-i*o*f+i*c*u-r*l*u)+g*(+t*c*h-t*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+m*(-i*a*u-t*l*h+t*a*d+i*o*h-n*o*d+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],_=e[12],p=e[13],g=e[14],m=e[15],v=h*g*c-p*d*c+p*l*f-a*g*f-h*l*m+a*d*m,y=_*d*c-u*g*c-_*l*f+o*g*f+u*l*m-o*d*m,x=u*p*c-_*h*c+_*a*f-o*p*f-u*a*m+o*h*m,E=_*h*l-u*p*l-_*a*d+o*p*d+u*a*g-o*h*g,w=t*v+n*y+i*x+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/w;return e[0]=v*b,e[1]=(p*d*r-h*g*r-p*i*f+n*g*f+h*i*m-n*d*m)*b,e[2]=(a*g*r-p*l*r+p*i*c-n*g*c-a*i*m+n*l*m)*b,e[3]=(h*l*r-a*d*r-h*i*c+n*d*c+a*i*f-n*l*f)*b,e[4]=y*b,e[5]=(u*g*r-_*d*r+_*i*f-t*g*f-u*i*m+t*d*m)*b,e[6]=(_*l*r-o*g*r-_*i*c+t*g*c+o*i*m-t*l*m)*b,e[7]=(o*d*r-u*l*r+u*i*c-t*d*c-o*i*f+t*l*f)*b,e[8]=x*b,e[9]=(_*h*r-u*p*r-_*n*f+t*p*f+u*n*m-t*h*m)*b,e[10]=(o*p*r-_*a*r+_*n*c-t*p*c-o*n*m+t*a*m)*b,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*f-t*a*f)*b,e[12]=E*b,e[13]=(u*p*i-_*h*i+_*n*d-t*p*d-u*n*g+t*h*g)*b,e[14]=(_*a*i-o*p*i-_*n*l+t*p*l+o*n*g-t*a*g)*b,e[15]=(o*h*i-u*a*i+u*n*l-t*h*l-o*n*d+t*a*d)*b,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,_=r*h,p=o*u,g=o*h,m=a*h,v=l*c,y=l*u,x=l*h,E=n.x,w=n.y,b=n.z;return i[0]=(1-(p+m))*E,i[1]=(f+x)*E,i[2]=(_-y)*E,i[3]=0,i[4]=(f-x)*w,i[5]=(1-(d+m))*w,i[6]=(g+v)*w,i[7]=0,i[8]=(_+y)*b,i[9]=(g-v)*b,i[10]=(1-(d+p))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Vs.set(i[0],i[1],i[2]).length();const o=Vs.set(i[4],i[5],i[6]).length(),a=Vs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Ti.copy(this);const c=1/r,u=1/o,h=1/a;return Ti.elements[0]*=c,Ti.elements[1]*=c,Ti.elements[2]*=c,Ti.elements[4]*=u,Ti.elements[5]*=u,Ti.elements[6]*=u,Ti.elements[8]*=h,Ti.elements[9]*=h,Ti.elements[10]*=h,t.setFromRotationMatrix(Ti),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=sr){const l=this.elements,c=2*r/(t-e),u=2*r/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i);let f,_;if(a===sr)f=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Pc)f=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=sr){const l=this.elements,c=1/(t-e),u=1/(n-i),h=1/(o-r),d=(t+e)*c,f=(n+i)*u;let _,p;if(a===sr)_=(o+r)*h,p=-2*h;else if(a===Pc)_=r*h,p=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=p,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Vs=new H,Ti=new Tt,Oy=new H(0,0,0),Fy=new H(1,1,1),yr=new H,_l=new H,Zn=new H,Ep=new Tt,Tp=new Ja;class qi{constructor(e=0,t=0,n=0,i=qi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ep.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ep,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tp.setFromEuler(this),this.setFromQuaternion(Tp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qi.DEFAULT_ORDER="XYZ";class q_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let zy=0;const Ap=new H,Gs=new Ja,Ki=new Tt,vl=new H,ea=new H,By=new H,ky=new Ja,Cp=new H(1,0,0),Rp=new H(0,1,0),Pp=new H(0,0,1),Lp={type:"added"},Hy={type:"removed"},Ws={type:"childadded",child:null},bu={type:"childremoved",child:null};class tn extends Wo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zy++}),this.uuid=Or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=tn.DEFAULT_UP.clone();const e=new H,t=new qi,n=new Ja,i=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Tt},normalMatrix:{value:new ot}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new q_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(Cp,e)}rotateY(e){return this.rotateOnAxis(Rp,e)}rotateZ(e){return this.rotateOnAxis(Pp,e)}translateOnAxis(e,t){return Ap.copy(e).applyQuaternion(this.quaternion),this.position.add(Ap.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cp,e)}translateY(e){return this.translateOnAxis(Rp,e)}translateZ(e){return this.translateOnAxis(Pp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vl.copy(e):vl.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(ea,vl,this.up):Ki.lookAt(vl,ea,this.up),this.quaternion.setFromRotationMatrix(Ki),i&&(Ki.extractRotation(i.matrixWorld),Gs.setFromRotationMatrix(Ki),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lp),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hy),bu.child=e,this.dispatchEvent(bu),bu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lp),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,e,By),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,ky,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=i,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}tn.DEFAULT_UP=new H(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ai=new H,Ji=new H,Eu=new H,ji=new H,Xs=new H,qs=new H,Dp=new H,Tu=new H,Au=new H,Cu=new H,Ru=new Xt,Pu=new Xt,Lu=new Xt;class ii{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ai.subVectors(e,t),i.cross(Ai);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Ai.subVectors(i,t),Ji.subVectors(n,t),Eu.subVectors(e,t);const o=Ai.dot(Ai),a=Ai.dot(Ji),l=Ai.dot(Eu),c=Ji.dot(Ji),u=Ji.dot(Eu),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(c*l-a*u)*d,_=(o*u-a*l)*d;return r.set(1-f-_,_,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ji.x),l.addScaledVector(o,ji.y),l.addScaledVector(a,ji.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Ru.setScalar(0),Pu.setScalar(0),Lu.setScalar(0),Ru.fromBufferAttribute(e,t),Pu.fromBufferAttribute(e,n),Lu.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Ru,r.x),o.addScaledVector(Pu,r.y),o.addScaledVector(Lu,r.z),o}static isFrontFacing(e,t,n,i){return Ai.subVectors(n,t),Ji.subVectors(e,t),Ai.cross(Ji).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),Ai.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ii.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ii.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return ii.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return ii.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ii.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Xs.subVectors(i,n),qs.subVectors(r,n),Tu.subVectors(e,n);const l=Xs.dot(Tu),c=qs.dot(Tu);if(l<=0&&c<=0)return t.copy(n);Au.subVectors(e,i);const u=Xs.dot(Au),h=qs.dot(Au);if(u>=0&&h<=u)return t.copy(i);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Xs,o);Cu.subVectors(e,r);const f=Xs.dot(Cu),_=qs.dot(Cu);if(_>=0&&f<=_)return t.copy(r);const p=f*c-l*_;if(p<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(n).addScaledVector(qs,a);const g=u*_-f*h;if(g<=0&&h-u>=0&&f-_>=0)return Dp.subVectors(r,i),a=(h-u)/(h-u+(f-_)),t.copy(i).addScaledVector(Dp,a);const m=1/(g+p+d);return o=p*m,a=d*m,t.copy(n).addScaledVector(Xs,o).addScaledVector(qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Y_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sr={h:0,s:0,l:0},xl={h:0,s:0,l:0};function Du(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class nt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=mt.workingColorSpace){if(e=by(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Du(o,r,e+1/3),this.g=Du(o,r,e),this.b=Du(o,r,e-1/3)}return mt.toWorkingColorSpace(this,i),this}setStyle(e,t=gi){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gi){const n=Y_[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}copyLinearToSRGB(e){return this.r=bo(e.r),this.g=bo(e.g),this.b=bo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gi){return mt.fromWorkingColorSpace(mn.copy(this),e),Math.round(ft(mn.r*255,0,255))*65536+Math.round(ft(mn.g*255,0,255))*256+Math.round(ft(mn.b*255,0,255))}getHexString(e=gi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.fromWorkingColorSpace(mn.copy(this),t);const n=mn.r,i=mn.g,r=mn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.fromWorkingColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=gi){mt.fromWorkingColorSpace(mn.copy(this),e);const t=mn.r,n=mn.g,i=mn.b;return e!==gi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Sr),this.setHSL(Sr.h+e,Sr.s+t,Sr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sr),e.getHSL(xl);const n=mu(Sr.h,xl.h,t),i=mu(Sr.s,xl.s,t),r=mu(Sr.l,xl.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mn=new nt;nt.NAMES=Y_;let Vy=0;class Wr extends Wo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vy++}),this.uuid=Or(),this.name="",this.type="Material",this.blending=Mo,this.side=Hr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ch,this.blendDst=Rh,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=No,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Mo&&(n.blending=this.blending),this.side!==Hr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ch&&(n.blendSrc=this.blendSrc),this.blendDst!==Rh&&(n.blendDst=this.blendDst),this.blendEquation!==as&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==No&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xp&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class un extends Wr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=b_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const $t=new H,yl=new Ae;let Gy=0;class Vt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=pf,this.updateRanges=[],this.gpuType=Vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yl.fromBufferAttribute(this,t),yl.applyMatrix3(e),this.setXY(t,yl.x,yl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=zi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=zi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=zi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=zi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=zi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array),r=Rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pf&&(e.usage=this.usage),e}}class $_ extends Vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Z_ extends Vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class dt extends Vt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Wy=0;const di=new Tt,Iu=new tn,Ys=new H,Kn=new Ps,ta=new Ps,sn=new H;class Ut extends Wo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wy++}),this.uuid=Or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(W_(e)?Z_:$_)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,t,n){return di.makeTranslation(e,t,n),this.applyMatrix4(di),this}scale(e,t,n){return di.makeScale(e,t,n),this.applyMatrix4(di),this}lookAt(e){return Iu.lookAt(e),Iu.updateMatrix(),this.applyMatrix4(Iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new dt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ps);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ls);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];ta.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Kn.min,ta.min),Kn.expandByPoint(sn),sn.addVectors(Kn.max,ta.max),Kn.expandByPoint(sn)):(Kn.expandByPoint(ta.min),Kn.expandByPoint(ta.max))}Kn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)sn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(sn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)sn.fromBufferAttribute(a,c),l&&(Ys.fromBufferAttribute(e,c),sn.add(Ys)),i=Math.max(i,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new H,l[T]=new H;const c=new H,u=new H,h=new H,d=new Ae,f=new Ae,_=new Ae,p=new H,g=new H;function m(T,M,S){c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,S),d.fromBufferAttribute(r,T),f.fromBufferAttribute(r,M),_.fromBufferAttribute(r,S),u.sub(c),h.sub(c),f.sub(d),_.sub(d);const C=1/(f.x*_.y-_.x*f.y);isFinite(C)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(h,-f.y).multiplyScalar(C),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-_.x).multiplyScalar(C),a[T].add(p),a[M].add(p),a[S].add(p),l[T].add(g),l[M].add(g),l[S].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let T=0,M=v.length;T<M;++T){const S=v[T],C=S.start,P=S.count;for(let U=C,O=C+P;U<O;U+=3)m(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const y=new H,x=new H,E=new H,w=new H;function b(T){E.fromBufferAttribute(i,T),w.copy(E);const M=a[T];y.copy(M),y.sub(E.multiplyScalar(E.dot(M))).normalize(),x.crossVectors(w,M);const C=x.dot(l[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,C)}for(let T=0,M=v.length;T<M;++T){const S=v[T],C=S.start,P=S.count;for(let U=C,O=C+P;U<O;U+=3)b(e.getX(U+0)),b(e.getX(U+1)),b(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new H,r=new H,o=new H,a=new H,l=new H,c=new H,u=new H,h=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){const _=e.getX(d+0),p=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,_),r.fromBufferAttribute(t,p),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let f=0,_=0;for(let p=0,g=l.length;p<g;p++){a.isInterleavedBufferAttribute?f=l[p]*a.data.stride+a.offset:f=l[p]*u;for(let m=0;m<u;m++)d[_++]=c[f++]}return new Vt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ut,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ip=new Tt,Kr=new cd,Sl=new Ls,Np=new H,Ml=new H,wl=new H,bl=new H,Nu=new H,El=new H,Up=new H,Tl=new H;class Dt extends tn{constructor(e=new Ut,t=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){El.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(Nu.fromBufferAttribute(h,e),o?El.addScaledVector(Nu,u):El.addScaledVector(Nu.sub(t),u))}t.add(El)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(r),Kr.copy(e.ray).recast(e.near),!(Sl.containsPoint(Kr.origin)===!1&&(Kr.intersectSphere(Sl,Np)===null||Kr.origin.distanceToSquared(Np)>(e.far-e.near)**2))&&(Ip.copy(r).invert(),Kr.copy(e.ray).applyMatrix4(Ip),!(n.boundingBox!==null&&Kr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Kr)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,p=d.length;_<p;_++){const g=d[_],m=o[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let x=v,E=y;x<E;x+=3){const w=a.getX(x),b=a.getX(x+1),T=a.getX(x+2);i=Al(this,m,e,n,c,u,h,w,b,T),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const _=Math.max(0,f.start),p=Math.min(a.count,f.start+f.count);for(let g=_,m=p;g<m;g+=3){const v=a.getX(g),y=a.getX(g+1),x=a.getX(g+2);i=Al(this,o,e,n,c,u,h,v,y,x),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,p=d.length;_<p;_++){const g=d[_],m=o[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let x=v,E=y;x<E;x+=3){const w=x,b=x+1,T=x+2;i=Al(this,m,e,n,c,u,h,w,b,T),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const _=Math.max(0,f.start),p=Math.min(l.count,f.start+f.count);for(let g=_,m=p;g<m;g+=3){const v=g,y=g+1,x=g+2;i=Al(this,o,e,n,c,u,h,v,y,x),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function Xy(s,e,t,n,i,r,o,a){let l;if(e.side===Xn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Hr,a),l===null)return null;Tl.copy(a),Tl.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Tl);return c<t.near||c>t.far?null:{distance:c,point:Tl.clone(),object:s}}function Al(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Ml),s.getVertexPosition(l,wl),s.getVertexPosition(c,bl);const u=Xy(s,e,t,n,Ml,wl,bl,Up);if(u){const h=new H;ii.getBarycoord(Up,Ml,wl,bl,h),i&&(u.uv=ii.getInterpolatedAttribute(i,a,l,c,h,new Ae)),r&&(u.uv1=ii.getInterpolatedAttribute(r,a,l,c,h,new Ae)),o&&(u.normal=ii.getInterpolatedAttribute(o,a,l,c,h,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new H,materialIndex:0};ii.getNormal(Ml,wl,bl,d.normal),u.face=d,u.barycoord=h}return u}class Gi extends Ut{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,f=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,i,o,2),_("x","z","y",1,-1,e,n,-t,i,o,3),_("x","y","z",1,-1,e,t,n,i,r,4),_("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(h,2));function _(p,g,m,v,y,x,E,w,b,T,M){const S=x/b,C=E/T,P=x/2,U=E/2,O=w/2,F=b+1,z=T+1;let W=0,D=0;const q=new H;for(let I=0;I<z;I++){const ne=I*C-U;for(let _e=0;_e<F;_e++){const Se=_e*S-P;q[p]=Se*v,q[g]=ne*y,q[m]=O,c.push(q.x,q.y,q.z),q[p]=0,q[g]=0,q[m]=w>0?1:-1,u.push(q.x,q.y,q.z),h.push(_e/b),h.push(1-I/T),W+=1}}for(let I=0;I<T;I++)for(let ne=0;ne<b;ne++){const _e=d+ne+F*I,Se=d+ne+F*(I+1),J=d+(ne+1)+F*(I+1),oe=d+(ne+1)+F*I;l.push(_e,Se,oe),l.push(Se,J,oe),D+=6}a.addGroup(f,D,M),f+=D,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ko(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Rn(s){const e={};for(let t=0;t<s.length;t++){const n=ko(s[t]);for(const i in n)e[i]=n[i]}return e}function qy(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function K_(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}const $a={clone:ko,merge:Rn};var Yy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$y=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yn extends Wr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yy,this.fragmentShader=$y,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ko(e.uniforms),this.uniformsGroups=qy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class J_ extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=sr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Mr=new H,Op=new Ae,Fp=new Ae;class ti extends J_{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=mf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(hc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mf*2*Math.atan(Math.tan(hc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z),Mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z)}getViewSize(e,t){return this.getViewBounds(e,Op,Fp),t.subVectors(Fp,Op)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(hc*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const $s=-90,Zs=1;class Zy extends tn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new ti($s,Zs,e,t);i.layers=this.layers,this.add(i);const r=new ti($s,Zs,e,t);r.layers=this.layers,this.add(r);const o=new ti($s,Zs,e,t);o.layers=this.layers,this.add(o);const a=new ti($s,Zs,e,t);a.layers=this.layers,this.add(a);const l=new ti($s,Zs,e,t);l.layers=this.layers,this.add(l);const c=new ti($s,Zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===sr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pc)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const p=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=p,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class j_ extends Mn{constructor(e,t,n,i,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Uo,super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ky extends Di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new j_(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Hi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Gi(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:ko(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xn,blending:ur});r.uniforms.tEquirect.value=t;const o=new Dt(i,r),a=t.minFilter;return t.minFilter===fs&&(t.minFilter=Hi),new Zy(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class zn extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Jy={type:"move"};class Uu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const p of e.hand.values()){const g=t.getJointPose(p,n),m=this._getHandJoint(c,p);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jy)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new zn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class $c{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new nt(e),this.density=t}clone(){return new $c(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Q_ extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class jy{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pf,this.updateRanges=[],this.version=0,this.uuid=Or()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Or()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Or()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const An=new H;class Dc{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=zi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=zi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=zi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=zi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=zi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array),r=Rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Dc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class gf extends Wr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ks;const na=new H,Js=new H,js=new H,Qs=new Ae,ia=new Ae,e0=new Tt,Cl=new H,ra=new H,Rl=new H,zp=new Ae,Ou=new Ae,Bp=new Ae;class kp extends tn{constructor(e=new gf){if(super(),this.isSprite=!0,this.type="Sprite",Ks===void 0){Ks=new Ut;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new jy(t,5);Ks.setIndex([0,1,2,0,2,3]),Ks.setAttribute("position",new Dc(n,3,0,!1)),Ks.setAttribute("uv",new Dc(n,2,3,!1))}this.geometry=Ks,this.material=e,this.center=new Ae(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Js.setFromMatrixScale(this.matrixWorld),e0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),js.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Js.multiplyScalar(-js.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Pl(Cl.set(-.5,-.5,0),js,o,Js,i,r),Pl(ra.set(.5,-.5,0),js,o,Js,i,r),Pl(Rl.set(.5,.5,0),js,o,Js,i,r),zp.set(0,0),Ou.set(1,0),Bp.set(1,1);let a=e.ray.intersectTriangle(Cl,ra,Rl,!1,na);if(a===null&&(Pl(ra.set(-.5,.5,0),js,o,Js,i,r),Ou.set(0,1),a=e.ray.intersectTriangle(Cl,Rl,ra,!1,na),a===null))return;const l=e.ray.origin.distanceTo(na);l<e.near||l>e.far||t.push({distance:l,point:na.clone(),uv:ii.getInterpolation(na,Cl,ra,Rl,zp,Ou,Bp,new Ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Pl(s,e,t,n,i,r){Qs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(ia.x=r*Qs.x-i*Qs.y,ia.y=i*Qs.x+r*Qs.y):ia.copy(Qs),s.copy(e),s.x+=ia.x,s.y+=ia.y,s.applyMatrix4(e0)}class Qy extends Mn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=ai,u=ai,h,d){super(null,o,a,l,c,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hp extends Vt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const eo=new Tt,Vp=new Tt,Ll=[],Gp=new Ps,eS=new Tt,sa=new Dt,oa=new Ls;class Fu extends Dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hp(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,eS)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ps),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,eo),Gp.copy(e.boundingBox).applyMatrix4(eo),this.boundingBox.union(Gp)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ls),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,eo),oa.copy(e.boundingSphere).applyMatrix4(eo),this.boundingSphere.union(oa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(sa.geometry=this.geometry,sa.material=this.material,sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oa.copy(this.boundingSphere),oa.applyMatrix4(n),e.ray.intersectsSphere(oa)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,eo),Vp.multiplyMatrices(n,eo),sa.matrixWorld=Vp,sa.raycast(e,Ll);for(let o=0,a=Ll.length;o<a;o++){const l=Ll[o];l.instanceId=r,l.object=this,t.push(l)}Ll.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Hp(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qy(new Float32Array(i*this.count),i,this.count,rd,Vi));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const zu=new H,tS=new H,nS=new ot;class ss{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=zu.subVectors(n,t).cross(tS.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(zu),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||nS.getNormalMatrix(e),i=this.coplanarPoint(zu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Jr=new Ls,Dl=new H;class t0{constructor(e=new ss,t=new ss,n=new ss,i=new ss,r=new ss,o=new ss){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=sr){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],h=i[6],d=i[7],f=i[8],_=i[9],p=i[10],g=i[11],m=i[12],v=i[13],y=i[14],x=i[15];if(n[0].setComponents(l-r,d-c,g-f,x-m).normalize(),n[1].setComponents(l+r,d+c,g+f,x+m).normalize(),n[2].setComponents(l+o,d+u,g+_,x+v).normalize(),n[3].setComponents(l-o,d-u,g-_,x-v).normalize(),n[4].setComponents(l-a,d-h,g-p,x-y).normalize(),t===sr)n[5].setComponents(l+a,d+h,g+p,x+y).normalize();else if(t===Pc)n[5].setComponents(a,h,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jr)}intersectsSprite(e){return Jr.center.set(0,0,0),Jr.radius=.7071067811865476,Jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jr)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Dl.x=i.normal.x>0?e.max.x:e.min.x,Dl.y=i.normal.y>0?e.max.y:e.min.y,Dl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Dl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class or extends Wr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ic=new H,Nc=new H,Wp=new Tt,aa=new cd,Il=new Ls,Bu=new H,Xp=new H;class Uc extends tn{constructor(e=new Ut,t=new or){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ic.fromBufferAttribute(t,i-1),Nc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ic.distanceTo(Nc);e.setAttribute("lineDistance",new dt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Il.copy(n.boundingSphere),Il.applyMatrix4(i),Il.radius+=r,e.ray.intersectsSphere(Il)===!1)return;Wp.copy(i).invert(),aa.copy(e.ray).applyMatrix4(Wp);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let p=f,g=_-1;p<g;p+=c){const m=u.getX(p),v=u.getX(p+1),y=Nl(this,e,aa,l,m,v,p);y&&t.push(y)}if(this.isLineLoop){const p=u.getX(_-1),g=u.getX(f),m=Nl(this,e,aa,l,p,g,_-1);m&&t.push(m)}}else{const f=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let p=f,g=_-1;p<g;p+=c){const m=Nl(this,e,aa,l,p,p+1,p);m&&t.push(m)}if(this.isLineLoop){const p=Nl(this,e,aa,l,_-1,f,_-1);p&&t.push(p)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Nl(s,e,t,n,i,r,o){const a=s.geometry.attributes.position;if(Ic.fromBufferAttribute(a,i),Nc.fromBufferAttribute(a,r),t.distanceSqToSegment(Ic,Nc,Bu,Xp)>n)return;Bu.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Bu);if(!(c<e.near||c>e.far))return{distance:c,point:Xp.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const qp=new H,Yp=new H;class Eo extends Uc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)qp.fromBufferAttribute(t,i),Yp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+qp.distanceTo(Yp);e.setAttribute("lineDistance",new dt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class n0 extends Wr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const $p=new Tt,_f=new cd,Ul=new Ls,Ol=new H;class i0 extends tn{constructor(e=new Ut,t=new n0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ul.copy(n.boundingSphere),Ul.applyMatrix4(i),Ul.radius+=r,e.ray.intersectsSphere(Ul)===!1)return;$p.copy(i).invert(),_f.copy(e.ray).applyMatrix4($p);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let _=d,p=f;_<p;_++){const g=c.getX(_);Ol.fromBufferAttribute(h,g),Zp(Ol,g,l,i,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let _=d,p=f;_<p;_++)Ol.fromBufferAttribute(h,_),Zp(Ol,_,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Zp(s,e,t,n,i,r,o){const a=_f.distanceSqToPoint(s);if(a<t){const l=new H;_f.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class iS extends Mn{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class r0 extends Mn{constructor(e,t,n,i,r,o,a,l,c,u=wo){if(u!==wo&&u!==zo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===wo&&(n=Es),n===void 0&&u===zo&&(n=Fo),super(null,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ai,this.minFilter=l!==void 0?l:ai,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ld(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Yi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const u=n[i],d=n[i+1]-u,f=(o-u)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new Ae:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new H,i=[],r=[],o=[],a=new H,l=new Tt;for(let f=0;f<=e;f++){const _=f/e;i[f]=this.getTangentAt(_,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(ft(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,_))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(ft(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(i[_],f*_)),o[_].crossVectors(i[_],r[_])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ud extends Yi{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ae){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class rS extends ud{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function hd(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Fl=new H,ku=new hd,Hu=new hd,Vu=new hd;class sS extends Yi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new H){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(Fl.subVectors(i[0],i[1]).add(i[0]),c=Fl);const h=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Fl.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Fl),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);p<1e-4&&(p=1),_<1e-4&&(_=p),g<1e-4&&(g=p),ku.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,_,p,g),Hu.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,_,p,g),Vu.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,_,p,g)}else this.curveType==="catmullrom"&&(ku.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Hu.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Vu.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(ku.calc(l),Hu.calc(l),Vu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new H().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Kp(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function oS(s,e){const t=1-s;return t*t*e}function aS(s,e){return 2*(1-s)*s*e}function lS(s,e){return s*s*e}function La(s,e,t,n){return oS(s,e)+aS(s,t)+lS(s,n)}function cS(s,e){const t=1-s;return t*t*t*e}function uS(s,e){const t=1-s;return 3*t*t*s*e}function hS(s,e){return 3*(1-s)*s*s*e}function fS(s,e){return s*s*s*e}function Da(s,e,t,n,i){return cS(s,e)+uS(s,t)+hS(s,n)+fS(s,i)}class s0 extends Yi{constructor(e=new Ae,t=new Ae,n=new Ae,i=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ae){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Da(e,i.x,r.x,o.x,a.x),Da(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class dS extends Yi{constructor(e=new H,t=new H,n=new H,i=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new H){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Da(e,i.x,r.x,o.x,a.x),Da(e,i.y,r.y,o.y,a.y),Da(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class o0 extends Yi{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pS extends Yi{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class a0 extends Yi{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(La(e,i.x,r.x,o.x),La(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class mS extends Yi{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(La(e,i.x,r.x,o.x),La(e,i.y,r.y,o.y),La(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class l0 extends Yi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(Kp(a,l.x,c.x,u.x,h.x),Kp(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new Ae().fromArray(i))}return this}}var Jp=Object.freeze({__proto__:null,ArcCurve:rS,CatmullRomCurve3:sS,CubicBezierCurve:s0,CubicBezierCurve3:dS,EllipseCurve:ud,LineCurve:o0,LineCurve3:pS,QuadraticBezierCurve:a0,QuadraticBezierCurve3:mS,SplineCurve:l0});class gS extends Yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jp[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Jp[i.type]().fromJSON(i))}return this}}class _S extends gS{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new o0(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new a0(this.currentPoint.clone(),new Ae(e,t),new Ae(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new s0(this.currentPoint.clone(),new Ae(e,t),new Ae(n,i),new Ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new l0(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){const c=new ud(e,t,n,i,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class fd extends Ut{constructor(e=[new Ae(0,-.5),new Ae(.5,0),new Ae(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ft(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/t,h=new H,d=new Ae,f=new H,_=new H,p=new H;let g=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(p.x,p.y,p.z);break;default:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-g,f.z=m*0,_.copy(f),f.x+=p.x,f.y+=p.y,f.z+=p.z,f.normalize(),l.push(f.x,f.y,f.z),p.copy(_)}for(let v=0;v<=t;v++){const y=n+v*u*i,x=Math.sin(y),E=Math.cos(y);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*x,h.y=e[w].y,h.z=e[w].x*E,o.push(h.x,h.y,h.z),d.x=v/t,d.y=w/(e.length-1),a.push(d.x,d.y);const b=l[3*w+0]*x,T=l[3*w+1],M=l[3*w+0]*E;c.push(b,T,M)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){const x=y+v*e.length,E=x,w=x+e.length,b=x+e.length+1,T=x+1;r.push(E,w,T),r.push(b,T,w)}this.setIndex(r),this.setAttribute("position",new dt(o,3)),this.setAttribute("uv",new dt(a,2)),this.setAttribute("normal",new dt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fd(e.points,e.segments,e.phiStart,e.phiLength)}}class dd extends fd{constructor(e=1,t=1,n=4,i=8){const r=new _S;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new dd(e.radius,e.length,e.capSegments,e.radialSegments)}}class pd extends Ut{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const u=[],h=[],d=[],f=[];let _=0;const p=[],g=n/2;let m=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new dt(h,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(f,2));function v(){const x=new H,E=new H;let w=0;const b=(t-e)/n;for(let T=0;T<=r;T++){const M=[],S=T/r,C=S*(t-e)+e;for(let P=0;P<=i;P++){const U=P/i,O=U*l+a,F=Math.sin(O),z=Math.cos(O);E.x=C*F,E.y=-S*n+g,E.z=C*z,h.push(E.x,E.y,E.z),x.set(F,b,z).normalize(),d.push(x.x,x.y,x.z),f.push(U,1-S),M.push(_++)}p.push(M)}for(let T=0;T<i;T++)for(let M=0;M<r;M++){const S=p[M][T],C=p[M+1][T],P=p[M+1][T+1],U=p[M][T+1];(e>0||M!==0)&&(u.push(S,C,U),w+=3),(t>0||M!==r-1)&&(u.push(C,P,U),w+=3)}c.addGroup(m,w,0),m+=w}function y(x){const E=_,w=new Ae,b=new H;let T=0;const M=x===!0?e:t,S=x===!0?1:-1;for(let P=1;P<=i;P++)h.push(0,g*S,0),d.push(0,S,0),f.push(.5,.5),_++;const C=_;for(let P=0;P<=i;P++){const O=P/i*l+a,F=Math.cos(O),z=Math.sin(O);b.x=M*z,b.y=g*S,b.z=M*F,h.push(b.x,b.y,b.z),d.push(0,S,0),w.x=F*.5+.5,w.y=z*.5*S+.5,f.push(w.x,w.y),_++}for(let P=0;P<i;P++){const U=E+P,O=C+P;x===!0?u.push(O,O+1,U):u.push(O+1,O,U),T+=3}c.addGroup(m,T,x===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pd(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class md extends pd{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new md(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class gd extends Ut{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),c(n),u(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new H,x=new H,E=new H;for(let w=0;w<t.length;w+=3)f(t[w+0],y),f(t[w+1],x),f(t[w+2],E),l(y,x,E,v)}function l(v,y,x,E){const w=E+1,b=[];for(let T=0;T<=w;T++){b[T]=[];const M=v.clone().lerp(x,T/w),S=y.clone().lerp(x,T/w),C=w-T;for(let P=0;P<=C;P++)P===0&&T===w?b[T][P]=M:b[T][P]=M.clone().lerp(S,P/C)}for(let T=0;T<w;T++)for(let M=0;M<2*(w-T)-1;M++){const S=Math.floor(M/2);M%2===0?(d(b[T][S+1]),d(b[T+1][S]),d(b[T][S])):(d(b[T][S+1]),d(b[T+1][S+1]),d(b[T+1][S]))}}function c(v){const y=new H;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(v),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function u(){const v=new H;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];const x=g(v)/2/Math.PI+.5,E=m(v)/Math.PI+.5;o.push(x,1-E)}_(),h()}function h(){for(let v=0;v<o.length;v+=6){const y=o[v+0],x=o[v+2],E=o[v+4],w=Math.max(y,x,E),b=Math.min(y,x,E);w>.9&&b<.1&&(y<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,y){const x=v*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function _(){const v=new H,y=new H,x=new H,E=new H,w=new Ae,b=new Ae,T=new Ae;for(let M=0,S=0;M<r.length;M+=9,S+=6){v.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),w.set(o[S+0],o[S+1]),b.set(o[S+2],o[S+3]),T.set(o[S+4],o[S+5]),E.copy(v).add(y).add(x).divideScalar(3);const C=g(E);p(w,S+0,v,C),p(b,S+2,y,C),p(T,S+4,x,C)}}function p(v,y,x,E){E<0&&v.x===1&&(o[y]=v.x-1),x.x===0&&x.z===0&&(o[y]=E/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gd(e.vertices,e.indices,e.radius,e.details)}}const zl=new H,Bl=new H,Gu=new H,kl=new ii;class fc extends Ut{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const i=Math.pow(10,4),r=Math.cos(hc*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),d={},f=[];for(let _=0;_<l;_+=3){o?(c[0]=o.getX(_),c[1]=o.getX(_+1),c[2]=o.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);const{a:p,b:g,c:m}=kl;if(p.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),kl.getNormal(Gu),h[0]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,h[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,h[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let v=0;v<3;v++){const y=(v+1)%3,x=h[v],E=h[y],w=kl[u[v]],b=kl[u[y]],T=`${x}_${E}`,M=`${E}_${x}`;M in d&&d[M]?(Gu.dot(d[M].normal)<=r&&(f.push(w.x,w.y,w.z),f.push(b.x,b.y,b.z)),d[M]=null):T in d||(d[T]={index0:c[v],index1:c[y],normal:Gu.clone()})}}for(const _ in d)if(d[_]){const{index0:p,index1:g}=d[_];zl.fromBufferAttribute(a,p),Bl.fromBufferAttribute(a,g),f.push(zl.x,zl.y,zl.z),f.push(Bl.x,Bl.y,Bl.z)}this.setAttribute("position",new dt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class _d extends gd{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new _d(e.radius,e.detail)}}class Vr extends Ut{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,d=t/l,f=[],_=[],p=[],g=[];for(let m=0;m<u;m++){const v=m*d-o;for(let y=0;y<c;y++){const x=y*h-r;_.push(x,-v,0),p.push(0,0,1),g.push(y/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){const y=v+c*m,x=v+c*(m+1),E=v+1+c*(m+1),w=v+1+c*m;f.push(y,x,w),f.push(x,E,w)}this.setIndex(f),this.setAttribute("position",new dt(_,3)),this.setAttribute("normal",new dt(p,3)),this.setAttribute("uv",new dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vr(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ho extends Ut{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],u=[];let h=e;const d=(t-e)/i,f=new H,_=new Ae;for(let p=0;p<=i;p++){for(let g=0;g<=n;g++){const m=r+g/n*o;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),_.x=(f.x/t+1)/2,_.y=(f.y/t+1)/2,u.push(_.x,_.y)}h+=d}for(let p=0;p<i;p++){const g=p*(n+1);for(let m=0;m<n;m++){const v=m+g,y=v,x=v+n+1,E=v+n+2,w=v+1;a.push(y,x,w),a.push(x,E,w)}}this.setIndex(a),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ho(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class To extends Ut{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new H,d=new H,f=[],_=[],p=[],g=[];for(let m=0;m<=n;m++){const v=[],y=m/n;let x=0;m===0&&o===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){const w=E/t;h.x=-e*Math.cos(i+w*r)*Math.sin(o+y*a),h.y=e*Math.cos(o+y*a),h.z=e*Math.sin(i+w*r)*Math.sin(o+y*a),_.push(h.x,h.y,h.z),d.copy(h).normalize(),p.push(d.x,d.y,d.z),g.push(w+x,1-y),v.push(c++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){const y=u[m][v+1],x=u[m][v],E=u[m+1][v],w=u[m+1][v+1];(m!==0||o>0)&&f.push(y,x,w),(m!==n-1||l<Math.PI)&&f.push(x,E,w)}this.setIndex(f),this.setAttribute("position",new dt(_,3)),this.setAttribute("normal",new dt(p,3)),this.setAttribute("uv",new dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new To(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class vd extends Ut{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],u=new H,h=new H,d=new H;for(let f=0;f<=n;f++)for(let _=0;_<=i;_++){const p=_/i*r,g=f/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(p),h.y=(e+t*Math.cos(g))*Math.sin(p),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(p),u.y=e*Math.sin(p),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(_/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let _=1;_<=i;_++){const p=(i+1)*f+_-1,g=(i+1)*(f-1)+_-1,m=(i+1)*(f-1)+_,v=(i+1)*f+_;o.push(p,g,v),o.push(g,m,v)}this.setIndex(o),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vd(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class vS extends yn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Hl extends Wr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=V_,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class xS extends Wr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=py,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class yS extends Wr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class SS extends tn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class c0 extends J_{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class MS extends SS{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class wS extends ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class u0{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=jp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=jp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function jp(){return performance.now()}class bS extends Eo{constructor(e=10,t=10,n=4473924,i=8947848){n=new nt(n),i=new nt(i);const r=t/2,o=e/t,a=e/2,l=[],c=[];for(let d=0,f=0,_=-a;d<=t;d++,_+=o){l.push(-a,0,_,a,0,_),l.push(_,0,-a,_,0,a);const p=d===r?n:i;p.toArray(c,f),f+=3,p.toArray(c,f),f+=3,p.toArray(c,f),f+=3,p.toArray(c,f),f+=3}const u=new Ut;u.setAttribute("position",new dt(l,3)),u.setAttribute("color",new dt(c,3));const h=new or({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function Qp(s,e,t,n){const i=ES(n);switch(t){case O_:return s*e;case z_:return s*e;case B_:return s*e*2;case rd:return s*e/i.components*i.byteLength;case sd:return s*e/i.components*i.byteLength;case k_:return s*e*2/i.components*i.byteLength;case od:return s*e*2/i.components*i.byteLength;case F_:return s*e*3/i.components*i.byteLength;case Pi:return s*e*4/i.components*i.byteLength;case ad:return s*e*4/i.components*i.byteLength;case oc:case ac:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case lc:case cc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Vh:case Wh:return Math.max(s,16)*Math.max(e,8)/4;case Hh:case Gh:return Math.max(s,8)*Math.max(e,8)/2;case Xh:case qh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Yh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case $h:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Zh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Kh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Jh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case jh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Qh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ef:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case tf:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case nf:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case rf:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case sf:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case of:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case af:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case lf:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case uc:case cf:case uf:return Math.ceil(s/4)*Math.ceil(e/4)*16;case H_:case hf:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ff:case df:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ES(s){switch(s){case mr:case I_:return{byteLength:1,components:1};case Ya:case N_:case hr:return{byteLength:2,components:1};case nd:case id:return{byteLength:2,components:4};case Es:case td:case Vi:return{byteLength:4,components:1};case U_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ed}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ed);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function h0(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function TS(s){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,u);else{h.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<h.length;f++){const _=h[d],p=h[f];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++d,h[d]=p)}h.length=d+1;for(let f=0,_=h.length;f<_;f++){const p=h[f];s.bufferSubData(c,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var AS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,CS=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,RS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,PS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,LS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,DS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,IS=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,NS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,US=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,OS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,FS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,BS=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,kS=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,HS=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,VS=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,GS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,WS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,XS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qS=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,YS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$S=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ZS=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,KS=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,JS=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,jS=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,QS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,eM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,iM="gl_FragColor = linearToOutputTexel( gl_FragColor );",rM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,oM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,aM=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,lM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,uM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pM=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,mM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_M=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vM=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,xM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,yM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,SM=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,MM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wM=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,EM=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,TM=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,AM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,CM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,RM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,PM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,LM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,DM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,IM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,NM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,UM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,OM=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,FM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,BM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,HM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,VM=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,GM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,WM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,XM=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,qM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,YM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$M=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ZM=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,KM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,JM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,QM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,e1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,n1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,c1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,u1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,h1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,f1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,p1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,g1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,y1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,S1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,M1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,w1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,b1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,E1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const T1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,I1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,N1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,U1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,O1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,B1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,k1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,H1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,V1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,G1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,X1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,q1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Y1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,$1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Z1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,K1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,J1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Q1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ew=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,tw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,nw=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,iw=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,rw=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,lt={alphahash_fragment:AS,alphahash_pars_fragment:CS,alphamap_fragment:RS,alphamap_pars_fragment:PS,alphatest_fragment:LS,alphatest_pars_fragment:DS,aomap_fragment:IS,aomap_pars_fragment:NS,batching_pars_vertex:US,batching_vertex:OS,begin_vertex:FS,beginnormal_vertex:zS,bsdfs:BS,iridescence_fragment:kS,bumpmap_pars_fragment:HS,clipping_planes_fragment:VS,clipping_planes_pars_fragment:GS,clipping_planes_pars_vertex:WS,clipping_planes_vertex:XS,color_fragment:qS,color_pars_fragment:YS,color_pars_vertex:$S,color_vertex:ZS,common:KS,cube_uv_reflection_fragment:JS,defaultnormal_vertex:jS,displacementmap_pars_vertex:QS,displacementmap_vertex:eM,emissivemap_fragment:tM,emissivemap_pars_fragment:nM,colorspace_fragment:iM,colorspace_pars_fragment:rM,envmap_fragment:sM,envmap_common_pars_fragment:oM,envmap_pars_fragment:aM,envmap_pars_vertex:lM,envmap_physical_pars_fragment:xM,envmap_vertex:cM,fog_vertex:uM,fog_pars_vertex:hM,fog_fragment:fM,fog_pars_fragment:dM,gradientmap_pars_fragment:pM,lightmap_pars_fragment:mM,lights_lambert_fragment:gM,lights_lambert_pars_fragment:_M,lights_pars_begin:vM,lights_toon_fragment:yM,lights_toon_pars_fragment:SM,lights_phong_fragment:MM,lights_phong_pars_fragment:wM,lights_physical_fragment:bM,lights_physical_pars_fragment:EM,lights_fragment_begin:TM,lights_fragment_maps:AM,lights_fragment_end:CM,logdepthbuf_fragment:RM,logdepthbuf_pars_fragment:PM,logdepthbuf_pars_vertex:LM,logdepthbuf_vertex:DM,map_fragment:IM,map_pars_fragment:NM,map_particle_fragment:UM,map_particle_pars_fragment:OM,metalnessmap_fragment:FM,metalnessmap_pars_fragment:zM,morphinstance_vertex:BM,morphcolor_vertex:kM,morphnormal_vertex:HM,morphtarget_pars_vertex:VM,morphtarget_vertex:GM,normal_fragment_begin:WM,normal_fragment_maps:XM,normal_pars_fragment:qM,normal_pars_vertex:YM,normal_vertex:$M,normalmap_pars_fragment:ZM,clearcoat_normal_fragment_begin:KM,clearcoat_normal_fragment_maps:JM,clearcoat_pars_fragment:jM,iridescence_pars_fragment:QM,opaque_fragment:e1,packing:t1,premultiplied_alpha_fragment:n1,project_vertex:i1,dithering_fragment:r1,dithering_pars_fragment:s1,roughnessmap_fragment:o1,roughnessmap_pars_fragment:a1,shadowmap_pars_fragment:l1,shadowmap_pars_vertex:c1,shadowmap_vertex:u1,shadowmask_pars_fragment:h1,skinbase_vertex:f1,skinning_pars_vertex:d1,skinning_vertex:p1,skinnormal_vertex:m1,specularmap_fragment:g1,specularmap_pars_fragment:_1,tonemapping_fragment:v1,tonemapping_pars_fragment:x1,transmission_fragment:y1,transmission_pars_fragment:S1,uv_pars_fragment:M1,uv_pars_vertex:w1,uv_vertex:b1,worldpos_vertex:E1,background_vert:T1,background_frag:A1,backgroundCube_vert:C1,backgroundCube_frag:R1,cube_vert:P1,cube_frag:L1,depth_vert:D1,depth_frag:I1,distanceRGBA_vert:N1,distanceRGBA_frag:U1,equirect_vert:O1,equirect_frag:F1,linedashed_vert:z1,linedashed_frag:B1,meshbasic_vert:k1,meshbasic_frag:H1,meshlambert_vert:V1,meshlambert_frag:G1,meshmatcap_vert:W1,meshmatcap_frag:X1,meshnormal_vert:q1,meshnormal_frag:Y1,meshphong_vert:$1,meshphong_frag:Z1,meshphysical_vert:K1,meshphysical_frag:J1,meshtoon_vert:j1,meshtoon_frag:Q1,points_vert:ew,points_frag:tw,shadow_vert:nw,shadow_frag:iw,sprite_vert:rw,sprite_frag:sw},Pe={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Oi={basic:{uniforms:Rn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:Rn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new nt(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:Rn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:Rn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:Rn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new nt(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:Rn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:Rn([Pe.points,Pe.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:Rn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:Rn([Pe.common,Pe.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:Rn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:Rn([Pe.sprite,Pe.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:Rn([Pe.common,Pe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:Rn([Pe.lights,Pe.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Oi.physical={uniforms:Rn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};const Vl={r:0,b:0,g:0},jr=new qi,ow=new Tt;function aw(s,e,t,n,i,r,o){const a=new nt(0);let l=r===!0?0:1,c,u,h=null,d=0,f=null;function _(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function p(y){let x=!1;const E=_(y);E===null?m(a,l):E&&E.isColor&&(m(E,1),x=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,x){const E=_(x);E&&(E.isCubeTexture||E.mapping===Yc)?(u===void 0&&(u=new Dt(new Gi(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:ko(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),jr.copy(x.backgroundRotation),jr.x*=-1,jr.y*=-1,jr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(jr.y*=-1,jr.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ow.makeRotationFromEuler(jr)),u.material.toneMapped=mt.getTransfer(E.colorSpace)!==bt,(h!==E||d!==E.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,h=E,d=E.version,f=s.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Dt(new Vr(2,2),new yn({name:"BackgroundMaterial",uniforms:ko(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Hr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=mt.getTransfer(E.colorSpace)!==bt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||d!==E.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=E,d=E.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,x){y.getRGB(Vl,K_(s)),n.buffers.color.setClear(Vl.r,Vl.g,Vl.b,x,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:p,addToRenderList:g,dispose:v}}function lw(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(S,C,P,U,O){let F=!1;const z=h(U,P,C);r!==z&&(r=z,c(r.object)),F=f(S,U,P,O),F&&_(S,U,P,O),O!==null&&e.update(O,s.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,x(S,C,P,U),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function u(S){return s.deleteVertexArray(S)}function h(S,C,P){const U=P.wireframe===!0;let O=n[S.id];O===void 0&&(O={},n[S.id]=O);let F=O[C.id];F===void 0&&(F={},O[C.id]=F);let z=F[U];return z===void 0&&(z=d(l()),F[U]=z),z}function d(S){const C=[],P=[],U=[];for(let O=0;O<t;O++)C[O]=0,P[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:U,object:S,attributes:{},index:null}}function f(S,C,P,U){const O=r.attributes,F=C.attributes;let z=0;const W=P.getAttributes();for(const D in W)if(W[D].location>=0){const I=O[D];let ne=F[D];if(ne===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(ne=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(ne=S.instanceColor)),I===void 0||I.attribute!==ne||ne&&I.data!==ne.data)return!0;z++}return r.attributesNum!==z||r.index!==U}function _(S,C,P,U){const O={},F=C.attributes;let z=0;const W=P.getAttributes();for(const D in W)if(W[D].location>=0){let I=F[D];I===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(I=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(I=S.instanceColor));const ne={};ne.attribute=I,I&&I.data&&(ne.data=I.data),O[D]=ne,z++}r.attributes=O,r.attributesNum=z,r.index=U}function p(){const S=r.newAttributes;for(let C=0,P=S.length;C<P;C++)S[C]=0}function g(S){m(S,0)}function m(S,C){const P=r.newAttributes,U=r.enabledAttributes,O=r.attributeDivisors;P[S]=1,U[S]===0&&(s.enableVertexAttribArray(S),U[S]=1),O[S]!==C&&(s.vertexAttribDivisor(S,C),O[S]=C)}function v(){const S=r.newAttributes,C=r.enabledAttributes;for(let P=0,U=C.length;P<U;P++)C[P]!==S[P]&&(s.disableVertexAttribArray(P),C[P]=0)}function y(S,C,P,U,O,F,z){z===!0?s.vertexAttribIPointer(S,C,P,O,F):s.vertexAttribPointer(S,C,P,U,O,F)}function x(S,C,P,U){p();const O=U.attributes,F=P.getAttributes(),z=C.defaultAttributeValues;for(const W in F){const D=F[W];if(D.location>=0){let q=O[W];if(q===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(q=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(q=S.instanceColor)),q!==void 0){const I=q.normalized,ne=q.itemSize,_e=e.get(q);if(_e===void 0)continue;const Se=_e.buffer,J=_e.type,oe=_e.bytesPerElement,ae=J===s.INT||J===s.UNSIGNED_INT||q.gpuType===td;if(q.isInterleavedBufferAttribute){const ie=q.data,ve=ie.stride,we=q.offset;if(ie.isInstancedInterleavedBuffer){for(let xe=0;xe<D.locationSize;xe++)m(D.location+xe,ie.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let xe=0;xe<D.locationSize;xe++)g(D.location+xe);s.bindBuffer(s.ARRAY_BUFFER,Se);for(let xe=0;xe<D.locationSize;xe++)y(D.location+xe,ne/D.locationSize,J,I,ve*oe,(we+ne/D.locationSize*xe)*oe,ae)}else{if(q.isInstancedBufferAttribute){for(let ie=0;ie<D.locationSize;ie++)m(D.location+ie,q.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ie=0;ie<D.locationSize;ie++)g(D.location+ie);s.bindBuffer(s.ARRAY_BUFFER,Se);for(let ie=0;ie<D.locationSize;ie++)y(D.location+ie,ne/D.locationSize,J,I,ne*oe,ne/D.locationSize*ie*oe,ae)}}else if(z!==void 0){const I=z[W];if(I!==void 0)switch(I.length){case 2:s.vertexAttrib2fv(D.location,I);break;case 3:s.vertexAttrib3fv(D.location,I);break;case 4:s.vertexAttrib4fv(D.location,I);break;default:s.vertexAttrib1fv(D.location,I)}}}}v()}function E(){T();for(const S in n){const C=n[S];for(const P in C){const U=C[P];for(const O in U)u(U[O].object),delete U[O];delete C[P]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;const C=n[S.id];for(const P in C){const U=C[P];for(const O in U)u(U[O].object),delete U[O];delete C[P]}delete n[S.id]}function b(S){for(const C in n){const P=n[C];if(P[S.id]===void 0)continue;const U=P[S.id];for(const O in U)u(U[O].object),delete U[O];delete P[S.id]}}function T(){M(),o=!0,r!==i&&(r=i,c(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:T,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:b,initAttributes:p,enableAttribute:g,disableUnusedAttributes:v}}function cw(s,e,t){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(s.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let _=0;_<h;_++)f+=u[_];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<c.length;_++)o(c[_],u[_],d[_]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let _=0;for(let p=0;p<h;p++)_+=u[p]*d[p];t.update(_,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function uw(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(b){return!(b!==Pi&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const T=b===hr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==mr&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Vi&&!T)}function l(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=_>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:p,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:E,maxSamples:w}}function hw(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new ss,a=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const _=h.clippingPlanes,p=h.clipIntersection,g=h.clipShadows,m=s.get(h);if(!i||_===null||_.length===0||r&&!g)r?u(null):c();else{const v=r?0:n,y=v*4;let x=m.clippingState||null;l.value=x,x=u(_,d,y,f);for(let E=0;E!==y;++E)x[E]=t[E];m.clippingState=x,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,_){const p=h!==null?h.length:0;let g=null;if(p!==0){if(g=l.value,_!==!0||g===null){const m=f+p*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,x=f;y!==p;++y,x+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,g}}function fw(s){let e=new WeakMap;function t(o,a){return a===Fh?o.mapping=Uo:a===zh&&(o.mapping=Oo),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Fh||a===zh)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Ky(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const uo=4,em=[.125,.215,.35,.446,.526,.582],ls=20,Wu=new c0,tm=new nt;let Xu=null,qu=0,Yu=0,$u=!1;const os=(1+Math.sqrt(5))/2,to=1/os,nm=[new H(-os,to,0),new H(os,to,0),new H(-to,0,os),new H(to,0,os),new H(0,os,-to),new H(0,os,to),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],dw=new H;class im{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){const{size:o=256,position:a=dw}=r;Xu=this._renderer.getRenderTarget(),qu=this._renderer.getActiveCubeFace(),Yu=this._renderer.getActiveMipmapLevel(),$u=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=om(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xu,qu,Yu),this._renderer.xr.enabled=$u,e.scissorTest=!1,Gl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Uo||e.mapping===Oo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xu=this._renderer.getRenderTarget(),qu=this._renderer.getActiveCubeFace(),Yu=this._renderer.getActiveMipmapLevel(),$u=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Hi,minFilter:Hi,generateMipmaps:!1,type:hr,format:Pi,colorSpace:Bo,depthBuffer:!1},i=rm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rm(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pw(r)),this._blurMaterial=mw(r,e,t)}return i}_compileMaterial(e){const t=new Dt(this._lodPlanes[0],e);this._renderer.compile(t,Wu)}_sceneToCubeUV(e,t,n,i,r){const l=new ti(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(tm),h.toneMapping=Ur,h.autoClear=!1;const _=new un({name:"PMREM.Background",side:Xn,depthWrite:!1,depthTest:!1}),p=new Dt(new Gi,_);let g=!1;const m=e.background;m?m.isColor&&(_.color.copy(m),e.background=null,g=!0):(_.color.copy(tm),g=!0);for(let v=0;v<6;v++){const y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[v],r.y,r.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[v]));const x=this._cubeSize;Gl(i,y*x,v>2?x:0,x,x),h.setRenderTarget(i),g&&h.render(p,l),h.render(e,l)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Uo||e.mapping===Oo;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=om()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sm());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Dt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Gl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Wu)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=nm[(i-r-1)%nm.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Dt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ls-1),p=r/_,g=isFinite(r)?1+Math.floor(u*p):ls;g>ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ls}`);const m=[];let v=0;for(let b=0;b<ls;++b){const T=b/p,M=Math.exp(-T*T/2);m.push(M),b===0?v+=M:b<g&&(v+=2*M)}for(let b=0;b<m.length;b++)m[b]=m[b]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=_,d.mipInt.value=y-n;const x=this._sizeLods[i],E=3*x*(i>y-uo?i-y+uo:0),w=4*(this._cubeSize-x);Gl(t,E,w,3*x,2*x),l.setRenderTarget(t),l.render(h,Wu)}}function pw(s){const e=[],t=[],n=[];let i=s;const r=s-uo+1+em.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>s-uo?l=em[o-s+uo-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,_=6,p=3,g=2,m=1,v=new Float32Array(p*_*f),y=new Float32Array(g*_*f),x=new Float32Array(m*_*f);for(let w=0;w<f;w++){const b=w%3*2/3-1,T=w>2?0:-1,M=[b,T,0,b+2/3,T,0,b+2/3,T+1,0,b,T,0,b+2/3,T+1,0,b,T+1,0];v.set(M,p*_*w),y.set(d,g*_*w);const S=[w,w,w,w,w,w];x.set(S,m*_*w)}const E=new Ut;E.setAttribute("position",new Vt(v,p)),E.setAttribute("uv",new Vt(y,g)),E.setAttribute("faceIndex",new Vt(x,m)),e.push(E),i>uo&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function rm(s,e,t){const n=new Di(s,e,t);return n.texture.mapping=Yc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Gl(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function mw(s,e,t){const n=new Float32Array(ls),i=new H(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:xd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ur,depthTest:!1,depthWrite:!1})}function sm(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ur,depthTest:!1,depthWrite:!1})}function om(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ur,depthTest:!1,depthWrite:!1})}function xd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function gw(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Fh||l===zh,u=l===Uo||l===Oo;if(c||u){let h=e.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new im(s)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return c&&f&&f.height>0||u&&f&&i(f)?(t===null&&(t=new im(s)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function _w(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&rs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function vw(s,e,t,n){const i={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const f in d)e.update(d[f],s.ARRAY_BUFFER)}function c(h){const d=[],f=h.index,_=h.attributes.position;let p=0;if(f!==null){const v=f.array;p=f.version;for(let y=0,x=v.length;y<x;y+=3){const E=v[y+0],w=v[y+1],b=v[y+2];d.push(E,w,w,b,b,E)}}else if(_!==void 0){const v=_.array;p=_.version;for(let y=0,x=v.length/3-1;y<x;y+=3){const E=y+0,w=y+1,b=y+2;d.push(E,w,w,b,b,E)}}else return;const g=new(W_(d)?Z_:$_)(d,1);g.version=p;const m=r.get(h);m&&e.remove(m),r.set(h,g)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function xw(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,_){_!==0&&(s.drawElementsInstanced(n,f,r,d*o,_),t.update(f,n,_))}function u(d,f,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,_);let g=0;for(let m=0;m<_;m++)g+=f[m];t.update(g,n,1)}function h(d,f,_,p){if(_===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],p[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,p,0,_);let m=0;for(let v=0;v<_;v++)m+=f[v]*p[v];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function yw(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Sw(s,e,t){const n=new WeakMap,i=new Xt;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let M=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let y=0;f===!0&&(y=1),_===!0&&(y=2),p===!0&&(y=3);let x=a.attributes.position.count*y,E=1;x>e.maxTextureSize&&(E=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const w=new Float32Array(x*E*4*h),b=new X_(w,x,E,h);b.type=Vi,b.needsUpdate=!0;const T=y*4;for(let S=0;S<h;S++){const C=g[S],P=m[S],U=v[S],O=x*E*4*S;for(let F=0;F<C.count;F++){const z=F*T;f===!0&&(i.fromBufferAttribute(C,F),w[O+z+0]=i.x,w[O+z+1]=i.y,w[O+z+2]=i.z,w[O+z+3]=0),_===!0&&(i.fromBufferAttribute(P,F),w[O+z+4]=i.x,w[O+z+5]=i.y,w[O+z+6]=i.z,w[O+z+7]=0),p===!0&&(i.fromBufferAttribute(U,F),w[O+z+8]=i.x,w[O+z+9]=i.y,w[O+z+10]=i.z,w[O+z+11]=U.itemSize===4?i.w:1)}}d={count:h,texture:b,size:new Ae(x,E)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let p=0;p<c.length;p++)f+=c[p];const _=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Mw(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return h}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const f0=new Mn,am=new r0(1,1),d0=new X_,p0=new Ny,m0=new j_,lm=[],cm=[],um=new Float32Array(16),hm=new Float32Array(9),fm=new Float32Array(4);function Xo(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=lm[i];if(r===void 0&&(r=new Float32Array(i),lm[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function nn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function rn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Zc(s,e){let t=cm[e];t===void 0&&(t=new Int32Array(e),cm[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function ww(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function bw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2fv(this.addr,e),rn(t,e)}}function Ew(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;s.uniform3fv(this.addr,e),rn(t,e)}}function Tw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4fv(this.addr,e),rn(t,e)}}function Aw(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;fm.set(n),s.uniformMatrix2fv(this.addr,!1,fm),rn(t,n)}}function Cw(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;hm.set(n),s.uniformMatrix3fv(this.addr,!1,hm),rn(t,n)}}function Rw(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;um.set(n),s.uniformMatrix4fv(this.addr,!1,um),rn(t,n)}}function Pw(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Lw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2iv(this.addr,e),rn(t,e)}}function Dw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;s.uniform3iv(this.addr,e),rn(t,e)}}function Iw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4iv(this.addr,e),rn(t,e)}}function Nw(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Uw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2uiv(this.addr,e),rn(t,e)}}function Ow(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;s.uniform3uiv(this.addr,e),rn(t,e)}}function Fw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4uiv(this.addr,e),rn(t,e)}}function zw(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(am.compareFunction=G_,r=am):r=f0,t.setTexture2D(e||r,i)}function Bw(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||p0,i)}function kw(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||m0,i)}function Hw(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||d0,i)}function Vw(s){switch(s){case 5126:return ww;case 35664:return bw;case 35665:return Ew;case 35666:return Tw;case 35674:return Aw;case 35675:return Cw;case 35676:return Rw;case 5124:case 35670:return Pw;case 35667:case 35671:return Lw;case 35668:case 35672:return Dw;case 35669:case 35673:return Iw;case 5125:return Nw;case 36294:return Uw;case 36295:return Ow;case 36296:return Fw;case 35678:case 36198:case 36298:case 36306:case 35682:return zw;case 35679:case 36299:case 36307:return Bw;case 35680:case 36300:case 36308:case 36293:return kw;case 36289:case 36303:case 36311:case 36292:return Hw}}function Gw(s,e){s.uniform1fv(this.addr,e)}function Ww(s,e){const t=Xo(e,this.size,2);s.uniform2fv(this.addr,t)}function Xw(s,e){const t=Xo(e,this.size,3);s.uniform3fv(this.addr,t)}function qw(s,e){const t=Xo(e,this.size,4);s.uniform4fv(this.addr,t)}function Yw(s,e){const t=Xo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function $w(s,e){const t=Xo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Zw(s,e){const t=Xo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Kw(s,e){s.uniform1iv(this.addr,e)}function Jw(s,e){s.uniform2iv(this.addr,e)}function jw(s,e){s.uniform3iv(this.addr,e)}function Qw(s,e){s.uniform4iv(this.addr,e)}function eb(s,e){s.uniform1uiv(this.addr,e)}function tb(s,e){s.uniform2uiv(this.addr,e)}function nb(s,e){s.uniform3uiv(this.addr,e)}function ib(s,e){s.uniform4uiv(this.addr,e)}function rb(s,e,t){const n=this.cache,i=e.length,r=Zc(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||f0,r[o])}function sb(s,e,t){const n=this.cache,i=e.length,r=Zc(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||p0,r[o])}function ob(s,e,t){const n=this.cache,i=e.length,r=Zc(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||m0,r[o])}function ab(s,e,t){const n=this.cache,i=e.length,r=Zc(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||d0,r[o])}function lb(s){switch(s){case 5126:return Gw;case 35664:return Ww;case 35665:return Xw;case 35666:return qw;case 35674:return Yw;case 35675:return $w;case 35676:return Zw;case 5124:case 35670:return Kw;case 35667:case 35671:return Jw;case 35668:case 35672:return jw;case 35669:case 35673:return Qw;case 5125:return eb;case 36294:return tb;case 36295:return nb;case 36296:return ib;case 35678:case 36198:case 36298:case 36306:case 35682:return rb;case 35679:case 36299:case 36307:return sb;case 35680:case 36300:case 36308:case 36293:return ob;case 36289:case 36303:case 36311:case 36292:return ab}}class cb{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vw(t.type)}}class ub{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lb(t.type)}}class hb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Zu=/(\w+)(\])?(\[|\.)?/g;function dm(s,e){s.seq.push(e),s.map[e.id]=e}function fb(s,e,t){const n=s.name,i=n.length;for(Zu.lastIndex=0;;){const r=Zu.exec(n),o=Zu.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){dm(t,c===void 0?new cb(a,s,e):new ub(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new hb(a),dm(t,h)),t=h}}}class dc{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);fb(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function pm(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const db=37297;let pb=0;function mb(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const mm=new ot;function gb(s){mt._getMatrix(mm,mt.workingColorSpace,s);const e=`mat3( ${mm.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(s)){case Rc:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function gm(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+mb(s.getShaderSource(e),o)}else return i}function _b(s,e){const t=gb(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function vb(s,e){let t;switch(e){case E_:t="Linear";break;case T_:t="Reinhard";break;case A_:t="Cineon";break;case C_:t="ACESFilmic";break;case P_:t="AgX";break;case L_:t="Neutral";break;case R_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Wl=new H;function xb(){mt.getLuminanceCoefficients(Wl);const s=Wl.x.toFixed(4),e=Wl.y.toFixed(4),t=Wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function Sb(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Mb(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function _a(s){return s!==""}function _m(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const wb=/^[ \t]*#include +<([\w\d./]+)>/gm;function vf(s){return s.replace(wb,Eb)}const bb=new Map;function Eb(s,e){let t=lt[e];if(t===void 0){const n=bb.get(e);if(n!==void 0)t=lt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return vf(t)}const Tb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xm(s){return s.replace(Tb,Ab)}function Ab(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ym(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Cb(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===w_?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===qx?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Qi&&(e="SHADOWMAP_TYPE_VSM"),e}function Rb(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Uo:case Oo:e="ENVMAP_TYPE_CUBE";break;case Yc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Pb(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Oo:e="ENVMAP_MODE_REFRACTION";break}return e}function Lb(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case b_:e="ENVMAP_BLENDING_MULTIPLY";break;case hy:e="ENVMAP_BLENDING_MIX";break;case fy:e="ENVMAP_BLENDING_ADD";break}return e}function Db(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ib(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Cb(t),c=Rb(t),u=Pb(t),h=Lb(t),d=Db(t),f=yb(t),_=Sb(r),p=i.createProgram();let g,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(_a).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(_a).join(`
`),m.length>0&&(m+=`
`)):(g=[ym(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),m=[ym(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ur?"#define TONE_MAPPING":"",t.toneMapping!==Ur?lt.tonemapping_pars_fragment:"",t.toneMapping!==Ur?vb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,_b("linearToOutputTexel",t.outputColorSpace),xb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_a).join(`
`)),o=vf(o),o=_m(o,t),o=vm(o,t),a=vf(a),a=_m(a,t),a=vm(a,t),o=xm(o),a=xm(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===yp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=v+g+o,x=v+m+a,E=pm(i,i.VERTEX_SHADER,y),w=pm(i,i.FRAGMENT_SHADER,x);i.attachShader(p,E),i.attachShader(p,w),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(C){if(s.debug.checkShaderErrors){const P=i.getProgramInfoLog(p).trim(),U=i.getShaderInfoLog(E).trim(),O=i.getShaderInfoLog(w).trim();let F=!0,z=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,E,w);else{const W=gm(i,E,"vertex"),D=gm(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+W+`
`+D)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(U===""||O==="")&&(z=!1);z&&(C.diagnostics={runnable:F,programLog:P,vertexShader:{log:U,prefix:g},fragmentShader:{log:O,prefix:m}})}i.deleteShader(E),i.deleteShader(w),T=new dc(i,p),M=Mb(i,p)}let T;this.getUniforms=function(){return T===void 0&&b(this),T};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(p,db)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pb++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=w,this}let Nb=0;class Ub{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Ob(e),t.set(e,n)),n}}class Ob{constructor(e){this.id=Nb++,this.code=e,this.usedTimes=0}}function Fb(s,e,t,n,i,r,o){const a=new q_,l=new Ub,c=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,S,C,P,U){const O=P.fog,F=U.geometry,z=M.isMeshStandardMaterial?P.environment:null,W=(M.isMeshStandardMaterial?t:e).get(M.envMap||z),D=W&&W.mapping===Yc?W.image.height:null,q=_[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const I=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ne=I!==void 0?I.length:0;let _e=0;F.morphAttributes.position!==void 0&&(_e=1),F.morphAttributes.normal!==void 0&&(_e=2),F.morphAttributes.color!==void 0&&(_e=3);let Se,J,oe,ae;if(q){const Ce=Oi[q];Se=Ce.vertexShader,J=Ce.fragmentShader}else Se=M.vertexShader,J=M.fragmentShader,l.update(M),oe=l.getVertexShaderID(M),ae=l.getFragmentShaderID(M);const ie=s.getRenderTarget(),ve=s.state.buffers.depth.getReversed(),we=U.isInstancedMesh===!0,xe=U.isBatchedMesh===!0,ze=!!M.map,Ie=!!M.matcap,ye=!!W,N=!!M.aoMap,He=!!M.lightMap,Le=!!M.bumpMap,$=!!M.normalMap,te=!!M.displacementMap,Me=!!M.emissiveMap,ue=!!M.metalnessMap,L=!!M.roughnessMap,A=M.anisotropy>0,k=M.clearcoat>0,se=M.dispersion>0,V=M.iridescence>0,K=M.sheen>0,he=M.transmission>0,de=A&&!!M.anisotropyMap,me=k&&!!M.clearcoatMap,qe=k&&!!M.clearcoatNormalMap,le=k&&!!M.clearcoatRoughnessMap,ge=V&&!!M.iridescenceMap,Be=V&&!!M.iridescenceThicknessMap,be=K&&!!M.sheenColorMap,re=K&&!!M.sheenRoughnessMap,Ge=!!M.specularMap,Ve=!!M.specularColorMap,et=!!M.specularIntensityMap,B=he&&!!M.transmissionMap,Z=he&&!!M.thicknessMap,G=!!M.gradientMap,Q=!!M.alphaMap,ce=M.alphaTest>0,pe=!!M.alphaHash,ke=!!M.extensions;let at=Ur;M.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(at=s.toneMapping);const At={shaderID:q,shaderType:M.type,shaderName:M.name,vertexShader:Se,fragmentShader:J,defines:M.defines,customVertexShaderID:oe,customFragmentShaderID:ae,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:xe,batchingColor:xe&&U._colorsTexture!==null,instancing:we,instancingColor:we&&U.instanceColor!==null,instancingMorph:we&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?s.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Bo,alphaToCoverage:!!M.alphaToCoverage,map:ze,matcap:Ie,envMap:ye,envMapMode:ye&&W.mapping,envMapCubeUVHeight:D,aoMap:N,lightMap:He,bumpMap:Le,normalMap:$,displacementMap:d&&te,emissiveMap:Me,normalMapObjectSpace:$&&M.normalMapType===gy,normalMapTangentSpace:$&&M.normalMapType===V_,metalnessMap:ue,roughnessMap:L,anisotropy:A,anisotropyMap:de,clearcoat:k,clearcoatMap:me,clearcoatNormalMap:qe,clearcoatRoughnessMap:le,dispersion:se,iridescence:V,iridescenceMap:ge,iridescenceThicknessMap:Be,sheen:K,sheenColorMap:be,sheenRoughnessMap:re,specularMap:Ge,specularColorMap:Ve,specularIntensityMap:et,transmission:he,transmissionMap:B,thicknessMap:Z,gradientMap:G,opaque:M.transparent===!1&&M.blending===Mo&&M.alphaToCoverage===!1,alphaMap:Q,alphaTest:ce,alphaHash:pe,combine:M.combine,mapUv:ze&&p(M.map.channel),aoMapUv:N&&p(M.aoMap.channel),lightMapUv:He&&p(M.lightMap.channel),bumpMapUv:Le&&p(M.bumpMap.channel),normalMapUv:$&&p(M.normalMap.channel),displacementMapUv:te&&p(M.displacementMap.channel),emissiveMapUv:Me&&p(M.emissiveMap.channel),metalnessMapUv:ue&&p(M.metalnessMap.channel),roughnessMapUv:L&&p(M.roughnessMap.channel),anisotropyMapUv:de&&p(M.anisotropyMap.channel),clearcoatMapUv:me&&p(M.clearcoatMap.channel),clearcoatNormalMapUv:qe&&p(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&p(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&p(M.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&p(M.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(M.sheenColorMap.channel),sheenRoughnessMapUv:re&&p(M.sheenRoughnessMap.channel),specularMapUv:Ge&&p(M.specularMap.channel),specularColorMapUv:Ve&&p(M.specularColorMap.channel),specularIntensityMapUv:et&&p(M.specularIntensityMap.channel),transmissionMapUv:B&&p(M.transmissionMap.channel),thicknessMapUv:Z&&p(M.thicknessMap.channel),alphaMapUv:Q&&p(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&($||A),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!F.attributes.uv&&(ze||Q),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ve,skinning:U.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:_e,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:at,decodeVideoTexture:ze&&M.map.isVideoTexture===!0&&mt.getTransfer(M.map.colorSpace)===bt,decodeVideoTextureEmissive:Me&&M.emissiveMap.isVideoTexture===!0&&mt.getTransfer(M.emissiveMap.colorSpace)===bt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Nn,flipSided:M.side===Xn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ke&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&M.extensions.multiDraw===!0||xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return At.vertexUv1s=c.has(1),At.vertexUv2s=c.has(2),At.vertexUv3s=c.has(3),c.clear(),At}function m(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const C in M.defines)S.push(C),S.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(v(S,M),y(S,M),S.push(s.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function v(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function y(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){const S=_[M.type];let C;if(S){const P=Oi[S];C=$a.clone(P.uniforms)}else C=M.uniforms;return C}function E(M,S){let C;for(let P=0,U=u.length;P<U;P++){const O=u[P];if(O.cacheKey===S){C=O,++C.usedTimes;break}}return C===void 0&&(C=new Ib(s,S,M,r),u.push(C)),C}function w(M){if(--M.usedTimes===0){const S=u.indexOf(M);u[S]=u[u.length-1],u.pop(),M.destroy()}}function b(M){l.remove(M)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:E,releaseProgram:w,releaseShaderCache:b,programs:u,dispose:T}}function zb(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Bb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Sm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Mm(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,d,f,_,p,g){let m=s[e];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:_,renderOrder:h.renderOrder,z:p,group:g},s[e]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=_,m.renderOrder=h.renderOrder,m.z=p,m.group=g),e++,m}function a(h,d,f,_,p,g){const m=o(h,d,f,_,p,g);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):t.push(m)}function l(h,d,f,_,p,g){const m=o(h,d,f,_,p,g);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):t.unshift(m)}function c(h,d){t.length>1&&t.sort(h||Bb),n.length>1&&n.sort(d||Sm),i.length>1&&i.sort(d||Sm)}function u(){for(let h=e,d=s.length;h<d;h++){const f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:u,sort:c}}function kb(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Mm,s.set(n,[o])):i>=r.length?(o=new Mm,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Hb(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new nt};break;case"SpotLight":t={position:new H,direction:new H,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new H,halfWidth:new H,halfHeight:new H};break}return s[e.id]=t,t}}}function Vb(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Gb=0;function Wb(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Xb(s){const e=new Hb,t=Vb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);const i=new H,r=new Tt,o=new Tt;function a(c){let u=0,h=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,_=0,p=0,g=0,m=0,v=0,y=0,x=0,E=0,w=0,b=0;c.sort(Wb);for(let M=0,S=c.length;M<S;M++){const C=c[M],P=C.color,U=C.intensity,O=C.distance,F=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=P.r*U,h+=P.g*U,d+=P.b*U;else if(C.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(C.sh.coefficients[z],U);b++}else if(C.isDirectionalLight){const z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const W=C.shadow,D=t.get(C);D.shadowIntensity=W.intensity,D.shadowBias=W.bias,D.shadowNormalBias=W.normalBias,D.shadowRadius=W.radius,D.shadowMapSize=W.mapSize,n.directionalShadow[f]=D,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=C.shadow.matrix,v++}n.directional[f]=z,f++}else if(C.isSpotLight){const z=e.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(P).multiplyScalar(U),z.distance=O,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,n.spot[p]=z;const W=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,W.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[p]=W.matrix,C.castShadow){const D=t.get(C);D.shadowIntensity=W.intensity,D.shadowBias=W.bias,D.shadowNormalBias=W.normalBias,D.shadowRadius=W.radius,D.shadowMapSize=W.mapSize,n.spotShadow[p]=D,n.spotShadowMap[p]=F,x++}p++}else if(C.isRectAreaLight){const z=e.get(C);z.color.copy(P).multiplyScalar(U),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=z,g++}else if(C.isPointLight){const z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){const W=C.shadow,D=t.get(C);D.shadowIntensity=W.intensity,D.shadowBias=W.bias,D.shadowNormalBias=W.normalBias,D.shadowRadius=W.radius,D.shadowMapSize=W.mapSize,D.shadowCameraNear=W.camera.near,D.shadowCameraFar=W.camera.far,n.pointShadow[_]=D,n.pointShadowMap[_]=F,n.pointShadowMatrix[_]=C.shadow.matrix,y++}n.point[_]=z,_++}else if(C.isHemisphereLight){const z=e.get(C);z.skyColor.copy(C.color).multiplyScalar(U),z.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[m]=z,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const T=n.hash;(T.directionalLength!==f||T.pointLength!==_||T.spotLength!==p||T.rectAreaLength!==g||T.hemiLength!==m||T.numDirectionalShadows!==v||T.numPointShadows!==y||T.numSpotShadows!==x||T.numSpotMaps!==E||T.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=p,n.rectArea.length=g,n.point.length=_,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=b,T.directionalLength=f,T.pointLength=_,T.spotLength=p,T.rectAreaLength=g,T.hemiLength=m,T.numDirectionalShadows=v,T.numPointShadows=y,T.numSpotShadows=x,T.numSpotMaps=E,T.numLightProbes=b,n.version=Gb++)}function l(c,u){let h=0,d=0,f=0,_=0,p=0;const g=u.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){const y=c[m];if(y.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),h++}else if(y.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),f++}else if(y.isRectAreaLight){const x=n.rectArea[_];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){const x=n.hemi[p];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function wm(s){const e=new Xb(s),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function qb(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new wm(s),e.set(i,[a])):r>=o.length?(a=new wm(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Yb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$b=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Zb(s,e,t){let n=new t0;const i=new Ae,r=new Ae,o=new Xt,a=new xS({depthPacking:my}),l=new yS,c={},u=t.maxTextureSize,h={[Hr]:Xn,[Xn]:Hr,[Nn]:Nn},d=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:Yb,fragmentShader:$b}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const _=new Ut;_.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const p=new Dt(_,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=w_;let m=this.type;this.render=function(w,b,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const M=s.getRenderTarget(),S=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),P=s.state;P.setBlending(ur),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const U=m!==Qi&&this.type===Qi,O=m===Qi&&this.type!==Qi;for(let F=0,z=w.length;F<z;F++){const W=w[F],D=W.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;i.copy(D.mapSize);const q=D.getFrameExtents();if(i.multiply(q),r.copy(D.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/q.x),i.x=r.x*q.x,D.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/q.y),i.y=r.y*q.y,D.mapSize.y=r.y)),D.map===null||U===!0||O===!0){const ne=this.type!==Qi?{minFilter:ai,magFilter:ai}:{};D.map!==null&&D.map.dispose(),D.map=new Di(i.x,i.y,ne),D.map.texture.name=W.name+".shadowMap",D.camera.updateProjectionMatrix()}s.setRenderTarget(D.map),s.clear();const I=D.getViewportCount();for(let ne=0;ne<I;ne++){const _e=D.getViewport(ne);o.set(r.x*_e.x,r.y*_e.y,r.x*_e.z,r.y*_e.w),P.viewport(o),D.updateMatrices(W,ne),n=D.getFrustum(),x(b,T,D.camera,W,this.type)}D.isPointLightShadow!==!0&&this.type===Qi&&v(D,T),D.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(M,S,C)};function v(w,b){const T=e.update(p);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Di(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(b,null,T,d,p,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(b,null,T,f,p,null)}function y(w,b,T,M){let S=null;const C=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)S=C;else if(S=T.isPointLight===!0?l:a,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const P=S.uuid,U=b.uuid;let O=c[P];O===void 0&&(O={},c[P]=O);let F=O[U];F===void 0&&(F=S.clone(),O[U]=F,b.addEventListener("dispose",E)),S=F}if(S.visible=b.visible,S.wireframe=b.wireframe,M===Qi?S.side=b.shadowSide!==null?b.shadowSide:b.side:S.side=b.shadowSide!==null?b.shadowSide:h[b.side],S.alphaMap=b.alphaMap,S.alphaTest=b.alphaTest,S.map=b.map,S.clipShadows=b.clipShadows,S.clippingPlanes=b.clippingPlanes,S.clipIntersection=b.clipIntersection,S.displacementMap=b.displacementMap,S.displacementScale=b.displacementScale,S.displacementBias=b.displacementBias,S.wireframeLinewidth=b.wireframeLinewidth,S.linewidth=b.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const P=s.properties.get(S);P.light=T}return S}function x(w,b,T,M,S){if(w.visible===!1)return;if(w.layers.test(b.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===Qi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);const U=e.update(w),O=w.material;if(Array.isArray(O)){const F=U.groups;for(let z=0,W=F.length;z<W;z++){const D=F[z],q=O[D.materialIndex];if(q&&q.visible){const I=y(w,q,M,S);w.onBeforeShadow(s,w,b,T,U,I,D),s.renderBufferDirect(T,null,U,I,w,D),w.onAfterShadow(s,w,b,T,U,I,D)}}}else if(O.visible){const F=y(w,O,M,S);w.onBeforeShadow(s,w,b,T,U,F,null),s.renderBufferDirect(T,null,U,F,w,null),w.onAfterShadow(s,w,b,T,U,F,null)}}const P=w.children;for(let U=0,O=P.length;U<O;U++)x(P[U],b,T,M,S)}function E(w){w.target.removeEventListener("dispose",E);for(const T in c){const M=c[T],S=w.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const Kb={[Ph]:Lh,[Dh]:Uh,[Ih]:Oh,[No]:Nh,[Lh]:Ph,[Uh]:Dh,[Oh]:Ih,[Nh]:No};function Jb(s,e){function t(){let B=!1;const Z=new Xt;let G=null;const Q=new Xt(0,0,0,0);return{setMask:function(ce){G!==ce&&!B&&(s.colorMask(ce,ce,ce,ce),G=ce)},setLocked:function(ce){B=ce},setClear:function(ce,pe,ke,at,At){At===!0&&(ce*=at,pe*=at,ke*=at),Z.set(ce,pe,ke,at),Q.equals(Z)===!1&&(s.clearColor(ce,pe,ke,at),Q.copy(Z))},reset:function(){B=!1,G=null,Q.set(-1,0,0,0)}}}function n(){let B=!1,Z=!1,G=null,Q=null,ce=null;return{setReversed:function(pe){if(Z!==pe){const ke=e.get("EXT_clip_control");Z?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT);const at=ce;ce=null,this.setClear(at)}Z=pe},getReversed:function(){return Z},setTest:function(pe){pe?ie(s.DEPTH_TEST):ve(s.DEPTH_TEST)},setMask:function(pe){G!==pe&&!B&&(s.depthMask(pe),G=pe)},setFunc:function(pe){if(Z&&(pe=Kb[pe]),Q!==pe){switch(pe){case Ph:s.depthFunc(s.NEVER);break;case Lh:s.depthFunc(s.ALWAYS);break;case Dh:s.depthFunc(s.LESS);break;case No:s.depthFunc(s.LEQUAL);break;case Ih:s.depthFunc(s.EQUAL);break;case Nh:s.depthFunc(s.GEQUAL);break;case Uh:s.depthFunc(s.GREATER);break;case Oh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Q=pe}},setLocked:function(pe){B=pe},setClear:function(pe){ce!==pe&&(Z&&(pe=1-pe),s.clearDepth(pe),ce=pe)},reset:function(){B=!1,G=null,Q=null,ce=null,Z=!1}}}function i(){let B=!1,Z=null,G=null,Q=null,ce=null,pe=null,ke=null,at=null,At=null;return{setTest:function(Ce){B||(Ce?ie(s.STENCIL_TEST):ve(s.STENCIL_TEST))},setMask:function(Ce){Z!==Ce&&!B&&(s.stencilMask(Ce),Z=Ce)},setFunc:function(Ce,Oe,Je){(G!==Ce||Q!==Oe||ce!==Je)&&(s.stencilFunc(Ce,Oe,Je),G=Ce,Q=Oe,ce=Je)},setOp:function(Ce,Oe,Je){(pe!==Ce||ke!==Oe||at!==Je)&&(s.stencilOp(Ce,Oe,Je),pe=Ce,ke=Oe,at=Je)},setLocked:function(Ce){B=Ce},setClear:function(Ce){At!==Ce&&(s.clearStencil(Ce),At=Ce)},reset:function(){B=!1,Z=null,G=null,Q=null,ce=null,pe=null,ke=null,at=null,At=null}}}const r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],_=null,p=!1,g=null,m=null,v=null,y=null,x=null,E=null,w=null,b=new nt(0,0,0),T=0,M=!1,S=null,C=null,P=null,U=null,O=null;const F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,W=0;const D=s.getParameter(s.VERSION);D.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(D)[1]),z=W>=1):D.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),z=W>=2);let q=null,I={};const ne=s.getParameter(s.SCISSOR_BOX),_e=s.getParameter(s.VIEWPORT),Se=new Xt().fromArray(ne),J=new Xt().fromArray(_e);function oe(B,Z,G,Q){const ce=new Uint8Array(4),pe=s.createTexture();s.bindTexture(B,pe),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ke=0;ke<G;ke++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(Z,0,s.RGBA,1,1,Q,0,s.RGBA,s.UNSIGNED_BYTE,ce):s.texImage2D(Z+ke,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ce);return pe}const ae={};ae[s.TEXTURE_2D]=oe(s.TEXTURE_2D,s.TEXTURE_2D,1),ae[s.TEXTURE_CUBE_MAP]=oe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[s.TEXTURE_2D_ARRAY]=oe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ae[s.TEXTURE_3D]=oe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(s.DEPTH_TEST),o.setFunc(No),Le(!1),$(gp),ie(s.CULL_FACE),N(ur);function ie(B){u[B]!==!0&&(s.enable(B),u[B]=!0)}function ve(B){u[B]!==!1&&(s.disable(B),u[B]=!1)}function we(B,Z){return h[B]!==Z?(s.bindFramebuffer(B,Z),h[B]=Z,B===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=Z),B===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=Z),!0):!1}function xe(B,Z){let G=f,Q=!1;if(B){G=d.get(Z),G===void 0&&(G=[],d.set(Z,G));const ce=B.textures;if(G.length!==ce.length||G[0]!==s.COLOR_ATTACHMENT0){for(let pe=0,ke=ce.length;pe<ke;pe++)G[pe]=s.COLOR_ATTACHMENT0+pe;G.length=ce.length,Q=!0}}else G[0]!==s.BACK&&(G[0]=s.BACK,Q=!0);Q&&s.drawBuffers(G)}function ze(B){return _!==B?(s.useProgram(B),_=B,!0):!1}const Ie={[as]:s.FUNC_ADD,[$x]:s.FUNC_SUBTRACT,[Zx]:s.FUNC_REVERSE_SUBTRACT};Ie[Kx]=s.MIN,Ie[Jx]=s.MAX;const ye={[jx]:s.ZERO,[Qx]:s.ONE,[ey]:s.SRC_COLOR,[Ch]:s.SRC_ALPHA,[oy]:s.SRC_ALPHA_SATURATE,[ry]:s.DST_COLOR,[ny]:s.DST_ALPHA,[ty]:s.ONE_MINUS_SRC_COLOR,[Rh]:s.ONE_MINUS_SRC_ALPHA,[sy]:s.ONE_MINUS_DST_COLOR,[iy]:s.ONE_MINUS_DST_ALPHA,[ay]:s.CONSTANT_COLOR,[ly]:s.ONE_MINUS_CONSTANT_COLOR,[cy]:s.CONSTANT_ALPHA,[uy]:s.ONE_MINUS_CONSTANT_ALPHA};function N(B,Z,G,Q,ce,pe,ke,at,At,Ce){if(B===ur){p===!0&&(ve(s.BLEND),p=!1);return}if(p===!1&&(ie(s.BLEND),p=!0),B!==Yx){if(B!==g||Ce!==M){if((m!==as||x!==as)&&(s.blendEquation(s.FUNC_ADD),m=as,x=as),Ce)switch(B){case Mo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ri:s.blendFunc(s.ONE,s.ONE);break;case _p:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case vp:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Mo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ri:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case _p:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case vp:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}v=null,y=null,E=null,w=null,b.set(0,0,0),T=0,g=B,M=Ce}return}ce=ce||Z,pe=pe||G,ke=ke||Q,(Z!==m||ce!==x)&&(s.blendEquationSeparate(Ie[Z],Ie[ce]),m=Z,x=ce),(G!==v||Q!==y||pe!==E||ke!==w)&&(s.blendFuncSeparate(ye[G],ye[Q],ye[pe],ye[ke]),v=G,y=Q,E=pe,w=ke),(at.equals(b)===!1||At!==T)&&(s.blendColor(at.r,at.g,at.b,At),b.copy(at),T=At),g=B,M=!1}function He(B,Z){B.side===Nn?ve(s.CULL_FACE):ie(s.CULL_FACE);let G=B.side===Xn;Z&&(G=!G),Le(G),B.blending===Mo&&B.transparent===!1?N(ur):N(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);const Q=B.stencilWrite;a.setTest(Q),Q&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Me(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ie(s.SAMPLE_ALPHA_TO_COVERAGE):ve(s.SAMPLE_ALPHA_TO_COVERAGE)}function Le(B){S!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),S=B)}function $(B){B!==Wx?(ie(s.CULL_FACE),B!==C&&(B===gp?s.cullFace(s.BACK):B===Xx?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ve(s.CULL_FACE),C=B}function te(B){B!==P&&(z&&s.lineWidth(B),P=B)}function Me(B,Z,G){B?(ie(s.POLYGON_OFFSET_FILL),(U!==Z||O!==G)&&(s.polygonOffset(Z,G),U=Z,O=G)):ve(s.POLYGON_OFFSET_FILL)}function ue(B){B?ie(s.SCISSOR_TEST):ve(s.SCISSOR_TEST)}function L(B){B===void 0&&(B=s.TEXTURE0+F-1),q!==B&&(s.activeTexture(B),q=B)}function A(B,Z,G){G===void 0&&(q===null?G=s.TEXTURE0+F-1:G=q);let Q=I[G];Q===void 0&&(Q={type:void 0,texture:void 0},I[G]=Q),(Q.type!==B||Q.texture!==Z)&&(q!==G&&(s.activeTexture(G),q=G),s.bindTexture(B,Z||ae[B]),Q.type=B,Q.texture=Z)}function k(){const B=I[q];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function se(){try{s.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function V(){try{s.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function K(){try{s.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function he(){try{s.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function de(){try{s.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function me(){try{s.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function qe(){try{s.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function le(){try{s.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ge(){try{s.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Be(){try{s.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function be(B){Se.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),Se.copy(B))}function re(B){J.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),J.copy(B))}function Ge(B,Z){let G=c.get(Z);G===void 0&&(G=new WeakMap,c.set(Z,G));let Q=G.get(B);Q===void 0&&(Q=s.getUniformBlockIndex(Z,B.name),G.set(B,Q))}function Ve(B,Z){const Q=c.get(Z).get(B);l.get(Z)!==Q&&(s.uniformBlockBinding(Z,Q,B.__bindingPointIndex),l.set(Z,Q))}function et(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},q=null,I={},h={},d=new WeakMap,f=[],_=null,p=!1,g=null,m=null,v=null,y=null,x=null,E=null,w=null,b=new nt(0,0,0),T=0,M=!1,S=null,C=null,P=null,U=null,O=null,Se.set(0,0,s.canvas.width,s.canvas.height),J.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:ve,bindFramebuffer:we,drawBuffers:xe,useProgram:ze,setBlending:N,setMaterial:He,setFlipSided:Le,setCullFace:$,setLineWidth:te,setPolygonOffset:Me,setScissorTest:ue,activeTexture:L,bindTexture:A,unbindTexture:k,compressedTexImage2D:se,compressedTexImage3D:V,texImage2D:ge,texImage3D:Be,updateUBOMapping:Ge,uniformBlockBinding:Ve,texStorage2D:qe,texStorage3D:le,texSubImage2D:K,texSubImage3D:he,compressedTexSubImage2D:de,compressedTexSubImage3D:me,scissor:be,viewport:re,reset:et}}function jb(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(L,A){return f?new OffscreenCanvas(L,A):Lc("canvas")}function p(L,A,k){let se=1;const V=ue(L);if((V.width>k||V.height>k)&&(se=k/Math.max(V.width,V.height)),se<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const K=Math.floor(se*V.width),he=Math.floor(se*V.height);h===void 0&&(h=_(K,he));const de=A?_(K,he):h;return de.width=K,de.height=he,de.getContext("2d").drawImage(L,0,0,K,he),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+K+"x"+he+")."),de}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),L;return L}function g(L){return L.generateMipmaps}function m(L){s.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(L,A,k,se,V=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let K=A;if(A===s.RED&&(k===s.FLOAT&&(K=s.R32F),k===s.HALF_FLOAT&&(K=s.R16F),k===s.UNSIGNED_BYTE&&(K=s.R8)),A===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.R8UI),k===s.UNSIGNED_SHORT&&(K=s.R16UI),k===s.UNSIGNED_INT&&(K=s.R32UI),k===s.BYTE&&(K=s.R8I),k===s.SHORT&&(K=s.R16I),k===s.INT&&(K=s.R32I)),A===s.RG&&(k===s.FLOAT&&(K=s.RG32F),k===s.HALF_FLOAT&&(K=s.RG16F),k===s.UNSIGNED_BYTE&&(K=s.RG8)),A===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RG8UI),k===s.UNSIGNED_SHORT&&(K=s.RG16UI),k===s.UNSIGNED_INT&&(K=s.RG32UI),k===s.BYTE&&(K=s.RG8I),k===s.SHORT&&(K=s.RG16I),k===s.INT&&(K=s.RG32I)),A===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RGB8UI),k===s.UNSIGNED_SHORT&&(K=s.RGB16UI),k===s.UNSIGNED_INT&&(K=s.RGB32UI),k===s.BYTE&&(K=s.RGB8I),k===s.SHORT&&(K=s.RGB16I),k===s.INT&&(K=s.RGB32I)),A===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),k===s.UNSIGNED_INT&&(K=s.RGBA32UI),k===s.BYTE&&(K=s.RGBA8I),k===s.SHORT&&(K=s.RGBA16I),k===s.INT&&(K=s.RGBA32I)),A===s.RGB&&k===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),A===s.RGBA){const he=V?Rc:mt.getTransfer(se);k===s.FLOAT&&(K=s.RGBA32F),k===s.HALF_FLOAT&&(K=s.RGBA16F),k===s.UNSIGNED_BYTE&&(K=he===bt?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(L,A){let k;return L?A===null||A===Es||A===Fo?k=s.DEPTH24_STENCIL8:A===Vi?k=s.DEPTH32F_STENCIL8:A===Ya&&(k=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Es||A===Fo?k=s.DEPTH_COMPONENT24:A===Vi?k=s.DEPTH_COMPONENT32F:A===Ya&&(k=s.DEPTH_COMPONENT16),k}function E(L,A){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==ai&&L.minFilter!==Hi?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function w(L){const A=L.target;A.removeEventListener("dispose",w),T(A),A.isVideoTexture&&u.delete(A)}function b(L){const A=L.target;A.removeEventListener("dispose",b),S(A)}function T(L){const A=n.get(L);if(A.__webglInit===void 0)return;const k=L.source,se=d.get(k);if(se){const V=se[A.__cacheKey];V.usedTimes--,V.usedTimes===0&&M(L),Object.keys(se).length===0&&d.delete(k)}n.remove(L)}function M(L){const A=n.get(L);s.deleteTexture(A.__webglTexture);const k=L.source,se=d.get(k);delete se[A.__cacheKey],o.memory.textures--}function S(L){const A=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(A.__webglFramebuffer[se]))for(let V=0;V<A.__webglFramebuffer[se].length;V++)s.deleteFramebuffer(A.__webglFramebuffer[se][V]);else s.deleteFramebuffer(A.__webglFramebuffer[se]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[se])}else{if(Array.isArray(A.__webglFramebuffer))for(let se=0;se<A.__webglFramebuffer.length;se++)s.deleteFramebuffer(A.__webglFramebuffer[se]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let se=0;se<A.__webglColorRenderbuffer.length;se++)A.__webglColorRenderbuffer[se]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[se]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const k=L.textures;for(let se=0,V=k.length;se<V;se++){const K=n.get(k[se]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(k[se])}n.remove(L)}let C=0;function P(){C=0}function U(){const L=C;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),C+=1,L}function O(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function F(L,A){const k=n.get(L);if(L.isVideoTexture&&te(L),L.isRenderTargetTexture===!1&&L.version>0&&k.__version!==L.version){const se=L.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(k,L,A);return}}t.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+A)}function z(L,A){const k=n.get(L);if(L.version>0&&k.__version!==L.version){J(k,L,A);return}t.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+A)}function W(L,A){const k=n.get(L);if(L.version>0&&k.__version!==L.version){J(k,L,A);return}t.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+A)}function D(L,A){const k=n.get(L);if(L.version>0&&k.__version!==L.version){oe(k,L,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+A)}const q={[Bh]:s.REPEAT,[hs]:s.CLAMP_TO_EDGE,[kh]:s.MIRRORED_REPEAT},I={[ai]:s.NEAREST,[dy]:s.NEAREST_MIPMAP_NEAREST,[hl]:s.NEAREST_MIPMAP_LINEAR,[Hi]:s.LINEAR,[pu]:s.LINEAR_MIPMAP_NEAREST,[fs]:s.LINEAR_MIPMAP_LINEAR},ne={[_y]:s.NEVER,[wy]:s.ALWAYS,[vy]:s.LESS,[G_]:s.LEQUAL,[xy]:s.EQUAL,[My]:s.GEQUAL,[yy]:s.GREATER,[Sy]:s.NOTEQUAL};function _e(L,A){if(A.type===Vi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Hi||A.magFilter===pu||A.magFilter===hl||A.magFilter===fs||A.minFilter===Hi||A.minFilter===pu||A.minFilter===hl||A.minFilter===fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,q[A.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,q[A.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,q[A.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,I[A.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,I[A.minFilter]),A.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,ne[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ai||A.minFilter!==hl&&A.minFilter!==fs||A.type===Vi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Se(L,A){let k=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",w));const se=A.source;let V=d.get(se);V===void 0&&(V={},d.set(se,V));const K=O(A);if(K!==L.__cacheKey){V[K]===void 0&&(V[K]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,k=!0),V[K].usedTimes++;const he=V[L.__cacheKey];he!==void 0&&(V[L.__cacheKey].usedTimes--,he.usedTimes===0&&M(A)),L.__cacheKey=K,L.__webglTexture=V[K].texture}return k}function J(L,A,k){let se=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(se=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(se=s.TEXTURE_3D);const V=Se(L,A),K=A.source;t.bindTexture(se,L.__webglTexture,s.TEXTURE0+k);const he=n.get(K);if(K.version!==he.__version||V===!0){t.activeTexture(s.TEXTURE0+k);const de=mt.getPrimaries(mt.workingColorSpace),me=A.colorSpace===br?null:mt.getPrimaries(A.colorSpace),qe=A.colorSpace===br||de===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let le=p(A.image,!1,i.maxTextureSize);le=Me(A,le);const ge=r.convert(A.format,A.colorSpace),Be=r.convert(A.type);let be=y(A.internalFormat,ge,Be,A.colorSpace,A.isVideoTexture);_e(se,A);let re;const Ge=A.mipmaps,Ve=A.isVideoTexture!==!0,et=he.__version===void 0||V===!0,B=K.dataReady,Z=E(A,le);if(A.isDepthTexture)be=x(A.format===zo,A.type),et&&(Ve?t.texStorage2D(s.TEXTURE_2D,1,be,le.width,le.height):t.texImage2D(s.TEXTURE_2D,0,be,le.width,le.height,0,ge,Be,null));else if(A.isDataTexture)if(Ge.length>0){Ve&&et&&t.texStorage2D(s.TEXTURE_2D,Z,be,Ge[0].width,Ge[0].height);for(let G=0,Q=Ge.length;G<Q;G++)re=Ge[G],Ve?B&&t.texSubImage2D(s.TEXTURE_2D,G,0,0,re.width,re.height,ge,Be,re.data):t.texImage2D(s.TEXTURE_2D,G,be,re.width,re.height,0,ge,Be,re.data);A.generateMipmaps=!1}else Ve?(et&&t.texStorage2D(s.TEXTURE_2D,Z,be,le.width,le.height),B&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,le.width,le.height,ge,Be,le.data)):t.texImage2D(s.TEXTURE_2D,0,be,le.width,le.height,0,ge,Be,le.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ve&&et&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Z,be,Ge[0].width,Ge[0].height,le.depth);for(let G=0,Q=Ge.length;G<Q;G++)if(re=Ge[G],A.format!==Pi)if(ge!==null)if(Ve){if(B)if(A.layerUpdates.size>0){const ce=Qp(re.width,re.height,A.format,A.type);for(const pe of A.layerUpdates){const ke=re.data.subarray(pe*ce/re.data.BYTES_PER_ELEMENT,(pe+1)*ce/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,pe,re.width,re.height,1,ge,ke)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,0,re.width,re.height,le.depth,ge,re.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,G,be,re.width,re.height,le.depth,0,re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?B&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,0,re.width,re.height,le.depth,ge,Be,re.data):t.texImage3D(s.TEXTURE_2D_ARRAY,G,be,re.width,re.height,le.depth,0,ge,Be,re.data)}else{Ve&&et&&t.texStorage2D(s.TEXTURE_2D,Z,be,Ge[0].width,Ge[0].height);for(let G=0,Q=Ge.length;G<Q;G++)re=Ge[G],A.format!==Pi?ge!==null?Ve?B&&t.compressedTexSubImage2D(s.TEXTURE_2D,G,0,0,re.width,re.height,ge,re.data):t.compressedTexImage2D(s.TEXTURE_2D,G,be,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?B&&t.texSubImage2D(s.TEXTURE_2D,G,0,0,re.width,re.height,ge,Be,re.data):t.texImage2D(s.TEXTURE_2D,G,be,re.width,re.height,0,ge,Be,re.data)}else if(A.isDataArrayTexture)if(Ve){if(et&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Z,be,le.width,le.height,le.depth),B)if(A.layerUpdates.size>0){const G=Qp(le.width,le.height,A.format,A.type);for(const Q of A.layerUpdates){const ce=le.data.subarray(Q*G/le.data.BYTES_PER_ELEMENT,(Q+1)*G/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,le.width,le.height,1,ge,Be,ce)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,ge,Be,le.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,be,le.width,le.height,le.depth,0,ge,Be,le.data);else if(A.isData3DTexture)Ve?(et&&t.texStorage3D(s.TEXTURE_3D,Z,be,le.width,le.height,le.depth),B&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,ge,Be,le.data)):t.texImage3D(s.TEXTURE_3D,0,be,le.width,le.height,le.depth,0,ge,Be,le.data);else if(A.isFramebufferTexture){if(et)if(Ve)t.texStorage2D(s.TEXTURE_2D,Z,be,le.width,le.height);else{let G=le.width,Q=le.height;for(let ce=0;ce<Z;ce++)t.texImage2D(s.TEXTURE_2D,ce,be,G,Q,0,ge,Be,null),G>>=1,Q>>=1}}else if(Ge.length>0){if(Ve&&et){const G=ue(Ge[0]);t.texStorage2D(s.TEXTURE_2D,Z,be,G.width,G.height)}for(let G=0,Q=Ge.length;G<Q;G++)re=Ge[G],Ve?B&&t.texSubImage2D(s.TEXTURE_2D,G,0,0,ge,Be,re):t.texImage2D(s.TEXTURE_2D,G,be,ge,Be,re);A.generateMipmaps=!1}else if(Ve){if(et){const G=ue(le);t.texStorage2D(s.TEXTURE_2D,Z,be,G.width,G.height)}B&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ge,Be,le)}else t.texImage2D(s.TEXTURE_2D,0,be,ge,Be,le);g(A)&&m(se),he.__version=K.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function oe(L,A,k){if(A.image.length!==6)return;const se=Se(L,A),V=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+k);const K=n.get(V);if(V.version!==K.__version||se===!0){t.activeTexture(s.TEXTURE0+k);const he=mt.getPrimaries(mt.workingColorSpace),de=A.colorSpace===br?null:mt.getPrimaries(A.colorSpace),me=A.colorSpace===br||he===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const qe=A.isCompressedTexture||A.image[0].isCompressedTexture,le=A.image[0]&&A.image[0].isDataTexture,ge=[];for(let Q=0;Q<6;Q++)!qe&&!le?ge[Q]=p(A.image[Q],!0,i.maxCubemapSize):ge[Q]=le?A.image[Q].image:A.image[Q],ge[Q]=Me(A,ge[Q]);const Be=ge[0],be=r.convert(A.format,A.colorSpace),re=r.convert(A.type),Ge=y(A.internalFormat,be,re,A.colorSpace),Ve=A.isVideoTexture!==!0,et=K.__version===void 0||se===!0,B=V.dataReady;let Z=E(A,Be);_e(s.TEXTURE_CUBE_MAP,A);let G;if(qe){Ve&&et&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Z,Ge,Be.width,Be.height);for(let Q=0;Q<6;Q++){G=ge[Q].mipmaps;for(let ce=0;ce<G.length;ce++){const pe=G[ce];A.format!==Pi?be!==null?Ve?B&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ce,0,0,pe.width,pe.height,be,pe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ce,Ge,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ce,0,0,pe.width,pe.height,be,re,pe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ce,Ge,pe.width,pe.height,0,be,re,pe.data)}}}else{if(G=A.mipmaps,Ve&&et){G.length>0&&Z++;const Q=ue(ge[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Z,Ge,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(le){Ve?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ge[Q].width,ge[Q].height,be,re,ge[Q].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ge,ge[Q].width,ge[Q].height,0,be,re,ge[Q].data);for(let ce=0;ce<G.length;ce++){const ke=G[ce].image[Q].image;Ve?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ce+1,0,0,ke.width,ke.height,be,re,ke.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ce+1,Ge,ke.width,ke.height,0,be,re,ke.data)}}else{Ve?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,be,re,ge[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ge,be,re,ge[Q]);for(let ce=0;ce<G.length;ce++){const pe=G[ce];Ve?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ce+1,0,0,be,re,pe.image[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ce+1,Ge,be,re,pe.image[Q])}}}g(A)&&m(s.TEXTURE_CUBE_MAP),K.__version=V.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ae(L,A,k,se,V,K){const he=r.convert(k.format,k.colorSpace),de=r.convert(k.type),me=y(k.internalFormat,he,de,k.colorSpace),qe=n.get(A),le=n.get(k);if(le.__renderTarget=A,!qe.__hasExternalTextures){const ge=Math.max(1,A.width>>K),Be=Math.max(1,A.height>>K);V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?t.texImage3D(V,K,me,ge,Be,A.depth,0,he,de,null):t.texImage2D(V,K,me,ge,Be,0,he,de,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),$(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,se,V,le.__webglTexture,0,Le(A)):(V===s.TEXTURE_2D||V>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,se,V,le.__webglTexture,K),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ie(L,A,k){if(s.bindRenderbuffer(s.RENDERBUFFER,L),A.depthBuffer){const se=A.depthTexture,V=se&&se.isDepthTexture?se.type:null,K=x(A.stencilBuffer,V),he=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=Le(A);$(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de,K,A.width,A.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,de,K,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,K,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,he,s.RENDERBUFFER,L)}else{const se=A.textures;for(let V=0;V<se.length;V++){const K=se[V],he=r.convert(K.format,K.colorSpace),de=r.convert(K.type),me=y(K.internalFormat,he,de,K.colorSpace),qe=Le(A);k&&$(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,qe,me,A.width,A.height):$(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qe,me,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,me,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ve(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const se=n.get(A.depthTexture);se.__renderTarget=A,(!se.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),F(A.depthTexture,0);const V=se.__webglTexture,K=Le(A);if(A.depthTexture.format===wo)$(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,V,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,V,0);else if(A.depthTexture.format===zo)$(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,V,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,V,0);else throw new Error("Unknown depthTexture format")}function we(L){const A=n.get(L),k=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const se=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),se){const V=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,se.removeEventListener("dispose",V)};se.addEventListener("dispose",V),A.__depthDisposeCallback=V}A.__boundDepthTexture=se}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");ve(A.__webglFramebuffer,L)}else if(k){A.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[se]),A.__webglDepthbuffer[se]===void 0)A.__webglDepthbuffer[se]=s.createRenderbuffer(),ie(A.__webglDepthbuffer[se],L,!1);else{const V=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=A.__webglDepthbuffer[se];s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,V,s.RENDERBUFFER,K)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),ie(A.__webglDepthbuffer,L,!1);else{const se=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,V=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,V),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,V)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function xe(L,A,k){const se=n.get(L);A!==void 0&&ae(se.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&we(L)}function ze(L){const A=L.texture,k=n.get(L),se=n.get(A);L.addEventListener("dispose",b);const V=L.textures,K=L.isWebGLCubeRenderTarget===!0,he=V.length>1;if(he||(se.__webglTexture===void 0&&(se.__webglTexture=s.createTexture()),se.__version=A.version,o.memory.textures++),K){k.__webglFramebuffer=[];for(let de=0;de<6;de++)if(A.mipmaps&&A.mipmaps.length>0){k.__webglFramebuffer[de]=[];for(let me=0;me<A.mipmaps.length;me++)k.__webglFramebuffer[de][me]=s.createFramebuffer()}else k.__webglFramebuffer[de]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){k.__webglFramebuffer=[];for(let de=0;de<A.mipmaps.length;de++)k.__webglFramebuffer[de]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(he)for(let de=0,me=V.length;de<me;de++){const qe=n.get(V[de]);qe.__webglTexture===void 0&&(qe.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&$(L)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let de=0;de<V.length;de++){const me=V[de];k.__webglColorRenderbuffer[de]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[de]);const qe=r.convert(me.format,me.colorSpace),le=r.convert(me.type),ge=y(me.internalFormat,qe,le,me.colorSpace,L.isXRRenderTarget===!0),Be=Le(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Be,ge,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,k.__webglColorRenderbuffer[de])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),ie(k.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){t.bindTexture(s.TEXTURE_CUBE_MAP,se.__webglTexture),_e(s.TEXTURE_CUBE_MAP,A);for(let de=0;de<6;de++)if(A.mipmaps&&A.mipmaps.length>0)for(let me=0;me<A.mipmaps.length;me++)ae(k.__webglFramebuffer[de][me],L,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,me);else ae(k.__webglFramebuffer[de],L,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);g(A)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(he){for(let de=0,me=V.length;de<me;de++){const qe=V[de],le=n.get(qe);t.bindTexture(s.TEXTURE_2D,le.__webglTexture),_e(s.TEXTURE_2D,qe),ae(k.__webglFramebuffer,L,qe,s.COLOR_ATTACHMENT0+de,s.TEXTURE_2D,0),g(qe)&&m(s.TEXTURE_2D)}t.unbindTexture()}else{let de=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(de=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(de,se.__webglTexture),_e(de,A),A.mipmaps&&A.mipmaps.length>0)for(let me=0;me<A.mipmaps.length;me++)ae(k.__webglFramebuffer[me],L,A,s.COLOR_ATTACHMENT0,de,me);else ae(k.__webglFramebuffer,L,A,s.COLOR_ATTACHMENT0,de,0);g(A)&&m(de),t.unbindTexture()}L.depthBuffer&&we(L)}function Ie(L){const A=L.textures;for(let k=0,se=A.length;k<se;k++){const V=A[k];if(g(V)){const K=v(L),he=n.get(V).__webglTexture;t.bindTexture(K,he),m(K),t.unbindTexture()}}}const ye=[],N=[];function He(L){if(L.samples>0){if($(L)===!1){const A=L.textures,k=L.width,se=L.height;let V=s.COLOR_BUFFER_BIT;const K=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=n.get(L),de=A.length>1;if(de)for(let me=0;me<A.length;me++)t.bindFramebuffer(s.FRAMEBUFFER,he.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,he.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let me=0;me<A.length;me++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(V|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(V|=s.STENCIL_BUFFER_BIT)),de){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,he.__webglColorRenderbuffer[me]);const qe=n.get(A[me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,qe,0)}s.blitFramebuffer(0,0,k,se,0,0,k,se,V,s.NEAREST),l===!0&&(ye.length=0,N.length=0,ye.push(s.COLOR_ATTACHMENT0+me),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ye.push(K),N.push(K),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ye))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),de)for(let me=0;me<A.length;me++){t.bindFramebuffer(s.FRAMEBUFFER,he.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,he.__webglColorRenderbuffer[me]);const qe=n.get(A[me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,he.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,qe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const A=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function Le(L){return Math.min(i.maxSamples,L.samples)}function $(L){const A=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function te(L){const A=o.render.frame;u.get(L)!==A&&(u.set(L,A),L.update())}function Me(L,A){const k=L.colorSpace,se=L.format,V=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||k!==Bo&&k!==br&&(mt.getTransfer(k)===bt?(se!==Pi||V!==mr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),A}function ue(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=P,this.setTexture2D=F,this.setTexture2DArray=z,this.setTexture3D=W,this.setTextureCube=D,this.rebindTextures=xe,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=Ie,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=$}function Qb(s,e){function t(n,i=br){let r;const o=mt.getTransfer(i);if(n===mr)return s.UNSIGNED_BYTE;if(n===nd)return s.UNSIGNED_SHORT_4_4_4_4;if(n===id)return s.UNSIGNED_SHORT_5_5_5_1;if(n===U_)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===I_)return s.BYTE;if(n===N_)return s.SHORT;if(n===Ya)return s.UNSIGNED_SHORT;if(n===td)return s.INT;if(n===Es)return s.UNSIGNED_INT;if(n===Vi)return s.FLOAT;if(n===hr)return s.HALF_FLOAT;if(n===O_)return s.ALPHA;if(n===F_)return s.RGB;if(n===Pi)return s.RGBA;if(n===z_)return s.LUMINANCE;if(n===B_)return s.LUMINANCE_ALPHA;if(n===wo)return s.DEPTH_COMPONENT;if(n===zo)return s.DEPTH_STENCIL;if(n===rd)return s.RED;if(n===sd)return s.RED_INTEGER;if(n===k_)return s.RG;if(n===od)return s.RG_INTEGER;if(n===ad)return s.RGBA_INTEGER;if(n===oc||n===ac||n===lc||n===cc)if(o===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ac)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ac)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hh||n===Vh||n===Gh||n===Wh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xh||n===qh||n===Yh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xh||n===qh)return o===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$h||n===Zh||n===Kh||n===Jh||n===jh||n===Qh||n===ef||n===tf||n===nf||n===rf||n===sf||n===of||n===af||n===lf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$h)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ef)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tf)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nf)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rf)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sf)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===of)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===af)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lf)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uc||n===cf||n===uf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===uc)return o===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===H_||n===hf||n===ff||n===df)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ff)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===df)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fo?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const eE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tE=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class nE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Mn,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new yn({vertexShader:eE,fragmentShader:tE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new Vr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class iE extends Wo{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,_=null;const p=new nE,g=t.getContextAttributes();let m=null,v=null;const y=[],x=[],E=new Ae;let w=null;const b=new ti;b.viewport=new Xt;const T=new ti;T.viewport=new Xt;const M=[b,T],S=new wS;let C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let oe=y[J];return oe===void 0&&(oe=new Uu,y[J]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(J){let oe=y[J];return oe===void 0&&(oe=new Uu,y[J]=oe),oe.getGripSpace()},this.getHand=function(J){let oe=y[J];return oe===void 0&&(oe=new Uu,y[J]=oe),oe.getHandSpace()};function U(J){const oe=x.indexOf(J.inputSource);if(oe===-1)return;const ae=y[oe];ae!==void 0&&(ae.update(J.inputSource,J.frame,c||o),ae.dispatchEvent({type:J.type,data:J.inputSource}))}function O(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",F);for(let J=0;J<y.length;J++){const oe=x[J];oe!==null&&(x[J]=null,y[J].disconnect(oe))}C=null,P=null,p.reset(),e.setRenderTarget(m),f=null,d=null,h=null,i=null,v=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",O),i.addEventListener("inputsourceschange",F),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(E),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,ie=null,ve=null;g.depth&&(ve=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=g.stencil?zo:wo,ie=g.stencil?Fo:Es);const we={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};h=new XRWebGLBinding(i,t),d=h.createProjectionLayer(we),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Di(d.textureWidth,d.textureHeight,{format:Pi,type:mr,depthTexture:new r0(d.textureWidth,d.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ae={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ae),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Di(f.framebufferWidth,f.framebufferHeight,{format:Pi,type:mr,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Se.setContext(i),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function F(J){for(let oe=0;oe<J.removed.length;oe++){const ae=J.removed[oe],ie=x.indexOf(ae);ie>=0&&(x[ie]=null,y[ie].disconnect(ae))}for(let oe=0;oe<J.added.length;oe++){const ae=J.added[oe];let ie=x.indexOf(ae);if(ie===-1){for(let we=0;we<y.length;we++)if(we>=x.length){x.push(ae),ie=we;break}else if(x[we]===null){x[we]=ae,ie=we;break}if(ie===-1)break}const ve=y[ie];ve&&ve.connect(ae)}}const z=new H,W=new H;function D(J,oe,ae){z.setFromMatrixPosition(oe.matrixWorld),W.setFromMatrixPosition(ae.matrixWorld);const ie=z.distanceTo(W),ve=oe.projectionMatrix.elements,we=ae.projectionMatrix.elements,xe=ve[14]/(ve[10]-1),ze=ve[14]/(ve[10]+1),Ie=(ve[9]+1)/ve[5],ye=(ve[9]-1)/ve[5],N=(ve[8]-1)/ve[0],He=(we[8]+1)/we[0],Le=xe*N,$=xe*He,te=ie/(-N+He),Me=te*-N;if(oe.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Me),J.translateZ(te),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),ve[10]===-1)J.projectionMatrix.copy(oe.projectionMatrix),J.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{const ue=xe+te,L=ze+te,A=Le-Me,k=$+(ie-Me),se=Ie*ze/L*ue,V=ye*ze/L*ue;J.projectionMatrix.makePerspective(A,k,se,V,ue,L),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function q(J,oe){oe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(oe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let oe=J.near,ae=J.far;p.texture!==null&&(p.depthNear>0&&(oe=p.depthNear),p.depthFar>0&&(ae=p.depthFar)),S.near=T.near=b.near=oe,S.far=T.far=b.far=ae,(C!==S.near||P!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),C=S.near,P=S.far),b.layers.mask=J.layers.mask|2,T.layers.mask=J.layers.mask|4,S.layers.mask=b.layers.mask|T.layers.mask;const ie=J.parent,ve=S.cameras;q(S,ie);for(let we=0;we<ve.length;we++)q(ve[we],ie);ve.length===2?D(S,b,T):S.projectionMatrix.copy(b.projectionMatrix),I(J,S,ie)};function I(J,oe,ae){ae===null?J.matrix.copy(oe.matrixWorld):(J.matrix.copy(ae.matrixWorld),J.matrix.invert(),J.matrix.multiply(oe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(oe.projectionMatrix),J.projectionMatrixInverse.copy(oe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=mf*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(S)};let ne=null;function _e(J,oe){if(u=oe.getViewerPose(c||o),_=oe,u!==null){const ae=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let ie=!1;ae.length!==S.cameras.length&&(S.cameras.length=0,ie=!0);for(let xe=0;xe<ae.length;xe++){const ze=ae[xe];let Ie=null;if(f!==null)Ie=f.getViewport(ze);else{const N=h.getViewSubImage(d,ze);Ie=N.viewport,xe===0&&(e.setRenderTargetTextures(v,N.colorTexture,d.ignoreDepthValues?void 0:N.depthStencilTexture),e.setRenderTarget(v))}let ye=M[xe];ye===void 0&&(ye=new ti,ye.layers.enable(xe),ye.viewport=new Xt,M[xe]=ye),ye.matrix.fromArray(ze.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(ze.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),xe===0&&(S.matrix.copy(ye.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ie===!0&&S.cameras.push(ye)}const ve=i.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&h){const xe=h.getDepthInformation(ae[0]);xe&&xe.isValid&&xe.texture&&p.init(e,xe,i.renderState)}}for(let ae=0;ae<y.length;ae++){const ie=x[ae],ve=y[ae];ie!==null&&ve!==void 0&&ve.update(ie,oe,c||o)}ne&&ne(J,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),_=null}const Se=new h0;Se.setAnimationLoop(_e),this.setAnimationLoop=function(J){ne=J},this.dispose=function(){}}}const Qr=new qi,rE=new Tt;function sE(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,K_(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,v,y,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),_(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),p(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Xn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Xn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const v=e.get(m),y=v.envMap,x=v.envMapRotation;y&&(g.envMap.value=y,Qr.copy(x),Qr.x*=-1,Qr.y*=-1,Qr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Qr.y*=-1,Qr.z*=-1),g.envMapRotation.value.setFromMatrix4(rE.makeRotationFromEuler(Qr)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=y*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function p(g,m){const v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function oE(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){const x=y.program;n.uniformBlockBinding(v,x)}function c(v,y){let x=i[v.id];x===void 0&&(_(v),x=u(v),i[v.id]=x,v.addEventListener("dispose",g));const E=y.program;n.updateUBOMapping(v,E);const w=e.render.frame;r[v.id]!==w&&(d(v),r[v.id]=w)}function u(v){const y=h();v.__bindingPointIndex=y;const x=s.createBuffer(),E=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,E,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,x),x}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const y=i[v.id],x=v.uniforms,E=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let w=0,b=x.length;w<b;w++){const T=Array.isArray(x[w])?x[w]:[x[w]];for(let M=0,S=T.length;M<S;M++){const C=T[M];if(f(C,w,M,E)===!0){const P=C.__offset,U=Array.isArray(C.value)?C.value:[C.value];let O=0;for(let F=0;F<U.length;F++){const z=U[F],W=p(z);typeof z=="number"||typeof z=="boolean"?(C.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,P+O,C.__data)):z.isMatrix3?(C.__data[0]=z.elements[0],C.__data[1]=z.elements[1],C.__data[2]=z.elements[2],C.__data[3]=0,C.__data[4]=z.elements[3],C.__data[5]=z.elements[4],C.__data[6]=z.elements[5],C.__data[7]=0,C.__data[8]=z.elements[6],C.__data[9]=z.elements[7],C.__data[10]=z.elements[8],C.__data[11]=0):(z.toArray(C.__data,O),O+=W.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,P,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,y,x,E){const w=v.value,b=y+"_"+x;if(E[b]===void 0)return typeof w=="number"||typeof w=="boolean"?E[b]=w:E[b]=w.clone(),!0;{const T=E[b];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return E[b]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function _(v){const y=v.uniforms;let x=0;const E=16;for(let b=0,T=y.length;b<T;b++){const M=Array.isArray(y[b])?y[b]:[y[b]];for(let S=0,C=M.length;S<C;S++){const P=M[S],U=Array.isArray(P.value)?P.value:[P.value];for(let O=0,F=U.length;O<F;O++){const z=U[O],W=p(z),D=x%E,q=D%W.boundary,I=D+q;x+=q,I!==0&&E-I<W.storage&&(x+=E-I),P.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=x,x+=W.storage}}}const w=x%E;return w>0&&(x+=E-w),v.__size=x,v.__cache={},this}function p(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function g(v){const y=v.target;y.removeEventListener("dispose",g);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function m(){for(const v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:l,update:c,dispose:m}}class g0{constructor(e={}){const{canvas:t=Ey(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const _=new Uint32Array(4),p=new Int32Array(4);let g=null,m=null;const v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=gi,this.toneMapping=Ur,this.toneMappingExposure=1;const x=this;let E=!1,w=0,b=0,T=null,M=-1,S=null;const C=new Xt,P=new Xt;let U=null;const O=new nt(0);let F=0,z=t.width,W=t.height,D=1,q=null,I=null;const ne=new Xt(0,0,z,W),_e=new Xt(0,0,z,W);let Se=!1;const J=new t0;let oe=!1,ae=!1;this.transmissionResolutionScale=1;const ie=new Tt,ve=new Tt,we=new H,xe=new Xt,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ie=!1;function ye(){return T===null?D:1}let N=n;function He(R,Y){return t.getContext(R,Y)}try{const R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ed}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",pe,!1),N===null){const Y="webgl2";if(N=He(Y,R),N===null)throw He(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Le,$,te,Me,ue,L,A,k,se,V,K,he,de,me,qe,le,ge,Be,be,re,Ge,Ve,et,B;function Z(){Le=new _w(N),Le.init(),Ve=new Qb(N,Le),$=new uw(N,Le,e,Ve),te=new Jb(N,Le),$.reverseDepthBuffer&&d&&te.buffers.depth.setReversed(!0),Me=new yw(N),ue=new zb,L=new jb(N,Le,te,ue,$,Ve,Me),A=new fw(x),k=new gw(x),se=new TS(N),et=new lw(N,se),V=new vw(N,se,Me,et),K=new Mw(N,V,se,Me),be=new Sw(N,$,L),le=new hw(ue),he=new Fb(x,A,k,Le,$,et,le),de=new sE(x,ue),me=new kb,qe=new qb(Le),Be=new aw(x,A,k,te,K,f,l),ge=new Zb(x,K,$),B=new oE(N,Me,$,te),re=new cw(N,Le,Me),Ge=new xw(N,Le,Me),Me.programs=he.programs,x.capabilities=$,x.extensions=Le,x.properties=ue,x.renderLists=me,x.shadowMap=ge,x.state=te,x.info=Me}Z();const G=new iE(x,N);this.xr=G,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const R=Le.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Le.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(R){R!==void 0&&(D=R,this.setSize(z,W,!1))},this.getSize=function(R){return R.set(z,W)},this.setSize=function(R,Y,ee=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=R,W=Y,t.width=Math.floor(R*D),t.height=Math.floor(Y*D),ee===!0&&(t.style.width=R+"px",t.style.height=Y+"px"),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(z*D,W*D).floor()},this.setDrawingBufferSize=function(R,Y,ee){z=R,W=Y,D=ee,t.width=Math.floor(R*ee),t.height=Math.floor(Y*ee),this.setViewport(0,0,R,Y)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(ne)},this.setViewport=function(R,Y,ee,j){R.isVector4?ne.set(R.x,R.y,R.z,R.w):ne.set(R,Y,ee,j),te.viewport(C.copy(ne).multiplyScalar(D).round())},this.getScissor=function(R){return R.copy(_e)},this.setScissor=function(R,Y,ee,j){R.isVector4?_e.set(R.x,R.y,R.z,R.w):_e.set(R,Y,ee,j),te.scissor(P.copy(_e).multiplyScalar(D).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(R){te.setScissorTest(Se=R)},this.setOpaqueSort=function(R){q=R},this.setTransparentSort=function(R){I=R},this.getClearColor=function(R){return R.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(R=!0,Y=!0,ee=!0){let j=0;if(R){let X=!1;if(T!==null){const fe=T.texture.format;X=fe===ad||fe===od||fe===sd}if(X){const fe=T.texture.type,Re=fe===mr||fe===Es||fe===Ya||fe===Fo||fe===nd||fe===id,Ne=Be.getClearColor(),De=Be.getClearAlpha(),Xe=Ne.r,Ke=Ne.g,We=Ne.b;Re?(_[0]=Xe,_[1]=Ke,_[2]=We,_[3]=De,N.clearBufferuiv(N.COLOR,0,_)):(p[0]=Xe,p[1]=Ke,p[2]=We,p[3]=De,N.clearBufferiv(N.COLOR,0,p))}else j|=N.COLOR_BUFFER_BIT}Y&&(j|=N.DEPTH_BUFFER_BIT),ee&&(j|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Be.dispose(),me.dispose(),qe.dispose(),ue.dispose(),A.dispose(),k.dispose(),K.dispose(),et.dispose(),B.dispose(),he.dispose(),G.dispose(),G.removeEventListener("sessionstart",Ee),G.removeEventListener("sessionend",$e),Te.stop()};function Q(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const R=Me.autoReset,Y=ge.enabled,ee=ge.autoUpdate,j=ge.needsUpdate,X=ge.type;Z(),Me.autoReset=R,ge.enabled=Y,ge.autoUpdate=ee,ge.needsUpdate=j,ge.type=X}function pe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ke(R){const Y=R.target;Y.removeEventListener("dispose",ke),at(Y)}function at(R){At(R),ue.remove(R)}function At(R){const Y=ue.get(R).programs;Y!==void 0&&(Y.forEach(function(ee){he.releaseProgram(ee)}),R.isShaderMaterial&&he.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,ee,j,X,fe){Y===null&&(Y=ze);const Re=X.isMesh&&X.matrixWorld.determinant()<0,Ne=Yn(R,Y,ee,j,X);te.setMaterial(j,Re);let De=ee.index,Xe=1;if(j.wireframe===!0){if(De=V.getWireframeAttribute(ee),De===void 0)return;Xe=2}const Ke=ee.drawRange,We=ee.attributes.position;let rt=Ke.start*Xe,yt=(Ke.start+Ke.count)*Xe;fe!==null&&(rt=Math.max(rt,fe.start*Xe),yt=Math.min(yt,(fe.start+fe.count)*Xe)),De!==null?(rt=Math.max(rt,0),yt=Math.min(yt,De.count)):We!=null&&(rt=Math.max(rt,0),yt=Math.min(yt,We.count));const Yt=yt-rt;if(Yt<0||Yt===1/0)return;et.setup(X,j,Ne,ee,De);let Ht,gt=re;if(De!==null&&(Ht=se.get(De),gt=Ge,gt.setIndex(Ht)),X.isMesh)j.wireframe===!0?(te.setLineWidth(j.wireframeLinewidth*ye()),gt.setMode(N.LINES)):gt.setMode(N.TRIANGLES);else if(X.isLine){let Ze=j.linewidth;Ze===void 0&&(Ze=1),te.setLineWidth(Ze*ye()),X.isLineSegments?gt.setMode(N.LINES):X.isLineLoop?gt.setMode(N.LINE_LOOP):gt.setMode(N.LINE_STRIP)}else X.isPoints?gt.setMode(N.POINTS):X.isSprite&&gt.setMode(N.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)rs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Le.get("WEBGL_multi_draw"))gt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Ze=X._multiDrawStarts,cn=X._multiDrawCounts,St=X._multiDrawCount,bi=De?se.get(De).bytesPerElement:1,Ds=ue.get(j).currentProgram.getUniforms();for(let $n=0;$n<St;$n++)Ds.setValue(N,"_gl_DrawID",$n),gt.render(Ze[$n]/bi,cn[$n])}else if(X.isInstancedMesh)gt.renderInstances(rt,Yt,X.count);else if(ee.isInstancedBufferGeometry){const Ze=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,cn=Math.min(ee.instanceCount,Ze);gt.renderInstances(rt,Yt,cn)}else gt.render(rt,Yt)};function Ce(R,Y,ee){R.transparent===!0&&R.side===Nn&&R.forceSinglePass===!1?(R.side=Xn,R.needsUpdate=!0,je(R,Y,ee),R.side=Hr,R.needsUpdate=!0,je(R,Y,ee),R.side=Nn):je(R,Y,ee)}this.compile=function(R,Y,ee=null){ee===null&&(ee=R),m=qe.get(ee),m.init(Y),y.push(m),ee.traverseVisible(function(X){X.isLight&&X.layers.test(Y.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),R!==ee&&R.traverseVisible(function(X){X.isLight&&X.layers.test(Y.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights();const j=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const fe=X.material;if(fe)if(Array.isArray(fe))for(let Re=0;Re<fe.length;Re++){const Ne=fe[Re];Ce(Ne,ee,X),j.add(Ne)}else Ce(fe,ee,X),j.add(fe)}),m=y.pop(),j},this.compileAsync=function(R,Y,ee=null){const j=this.compile(R,Y,ee);return new Promise(X=>{function fe(){if(j.forEach(function(Re){ue.get(Re).currentProgram.isReady()&&j.delete(Re)}),j.size===0){X(R);return}setTimeout(fe,10)}Le.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Oe=null;function Je(R){Oe&&Oe(R)}function Ee(){Te.stop()}function $e(){Te.start()}const Te=new h0;Te.setAnimationLoop(Je),typeof self<"u"&&Te.setContext(self),this.setAnimationLoop=function(R){Oe=R,G.setAnimationLoop(R),R===null?Te.stop():Te.start()},G.addEventListener("sessionstart",Ee),G.addEventListener("sessionend",$e),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(Y),Y=G.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,Y,T),m=qe.get(R,y.length),m.init(Y),y.push(m),ve.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),J.setFromProjectionMatrix(ve),ae=this.localClippingEnabled,oe=le.init(this.clippingPlanes,ae),g=me.get(R,v.length),g.init(),v.push(g),G.enabled===!0&&G.isPresenting===!0){const fe=x.xr.getDepthSensingMesh();fe!==null&&Ye(fe,Y,-1/0,x.sortObjects)}Ye(R,Y,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(q,I),Ie=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,Ie&&Be.addToRenderList(g,R),this.info.render.frame++,oe===!0&&le.beginShadows();const ee=m.state.shadowsArray;ge.render(ee,R,Y),oe===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=g.opaque,X=g.transmissive;if(m.setupLights(),Y.isArrayCamera){const fe=Y.cameras;if(X.length>0)for(let Re=0,Ne=fe.length;Re<Ne;Re++){const De=fe[Re];it(j,X,R,De)}Ie&&Be.render(R);for(let Re=0,Ne=fe.length;Re<Ne;Re++){const De=fe[Re];vt(g,R,De,De.viewport)}}else X.length>0&&it(j,X,R,Y),Ie&&Be.render(R),vt(g,R,Y);T!==null&&b===0&&(L.updateMultisampleRenderTarget(T),L.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(x,R,Y),et.resetDefaultState(),M=-1,S=null,y.pop(),y.length>0?(m=y[y.length-1],oe===!0&&le.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Ye(R,Y,ee,j){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)ee=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||J.intersectsSprite(R)){j&&xe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ve);const Re=K.update(R),Ne=R.material;Ne.visible&&g.push(R,Re,Ne,ee,xe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||J.intersectsObject(R))){const Re=K.update(R),Ne=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),xe.copy(R.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),xe.copy(Re.boundingSphere.center)),xe.applyMatrix4(R.matrixWorld).applyMatrix4(ve)),Array.isArray(Ne)){const De=Re.groups;for(let Xe=0,Ke=De.length;Xe<Ke;Xe++){const We=De[Xe],rt=Ne[We.materialIndex];rt&&rt.visible&&g.push(R,Re,rt,ee,xe.z,We)}}else Ne.visible&&g.push(R,Re,Ne,ee,xe.z,null)}}const fe=R.children;for(let Re=0,Ne=fe.length;Re<Ne;Re++)Ye(fe[Re],Y,ee,j)}function vt(R,Y,ee,j){const X=R.opaque,fe=R.transmissive,Re=R.transparent;m.setupLightsView(ee),oe===!0&&le.setGlobalState(x.clippingPlanes,ee),j&&te.viewport(C.copy(j)),X.length>0&&Ct(X,Y,ee),fe.length>0&&Ct(fe,Y,ee),Re.length>0&&Ct(Re,Y,ee),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function it(R,Y,ee,j){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[j.id]===void 0&&(m.state.transmissionRenderTarget[j.id]=new Di(1,1,{generateMipmaps:!0,type:Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float")?hr:mr,minFilter:fs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));const fe=m.state.transmissionRenderTarget[j.id],Re=j.viewport||C;fe.setSize(Re.z*x.transmissionResolutionScale,Re.w*x.transmissionResolutionScale);const Ne=x.getRenderTarget();x.setRenderTarget(fe),x.getClearColor(O),F=x.getClearAlpha(),F<1&&x.setClearColor(16777215,.5),x.clear(),Ie&&Be.render(ee);const De=x.toneMapping;x.toneMapping=Ur;const Xe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),m.setupLightsView(j),oe===!0&&le.setGlobalState(x.clippingPlanes,j),Ct(R,ee,j),L.updateMultisampleRenderTarget(fe),L.updateRenderTargetMipmap(fe),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let We=0,rt=Y.length;We<rt;We++){const yt=Y[We],Yt=yt.object,Ht=yt.geometry,gt=yt.material,Ze=yt.group;if(gt.side===Nn&&Yt.layers.test(j.layers)){const cn=gt.side;gt.side=Xn,gt.needsUpdate=!0,Qe(Yt,ee,j,Ht,gt,Ze),gt.side=cn,gt.needsUpdate=!0,Ke=!0}}Ke===!0&&(L.updateMultisampleRenderTarget(fe),L.updateRenderTargetMipmap(fe))}x.setRenderTarget(Ne),x.setClearColor(O,F),Xe!==void 0&&(j.viewport=Xe),x.toneMapping=De}function Ct(R,Y,ee){const j=Y.isScene===!0?Y.overrideMaterial:null;for(let X=0,fe=R.length;X<fe;X++){const Re=R[X],Ne=Re.object,De=Re.geometry,Xe=j===null?Re.material:j,Ke=Re.group;Ne.layers.test(ee.layers)&&Qe(Ne,Y,ee,De,Xe,Ke)}}function Qe(R,Y,ee,j,X,fe){R.onBeforeRender(x,Y,ee,j,X,fe),R.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(x,Y,ee,j,R,fe),X.transparent===!0&&X.side===Nn&&X.forceSinglePass===!1?(X.side=Xn,X.needsUpdate=!0,x.renderBufferDirect(ee,Y,j,X,R,fe),X.side=Hr,X.needsUpdate=!0,x.renderBufferDirect(ee,Y,j,X,R,fe),X.side=Nn):x.renderBufferDirect(ee,Y,j,X,R,fe),R.onAfterRender(x,Y,ee,j,X,fe)}function je(R,Y,ee){Y.isScene!==!0&&(Y=ze);const j=ue.get(R),X=m.state.lights,fe=m.state.shadowsArray,Re=X.state.version,Ne=he.getParameters(R,X.state,fe,Y,ee),De=he.getProgramCacheKey(Ne);let Xe=j.programs;j.environment=R.isMeshStandardMaterial?Y.environment:null,j.fog=Y.fog,j.envMap=(R.isMeshStandardMaterial?k:A).get(R.envMap||j.environment),j.envMapRotation=j.environment!==null&&R.envMap===null?Y.environmentRotation:R.envMapRotation,Xe===void 0&&(R.addEventListener("dispose",ke),Xe=new Map,j.programs=Xe);let Ke=Xe.get(De);if(Ke!==void 0){if(j.currentProgram===Ke&&j.lightsStateVersion===Re)return xt(R,Ne),Ke}else Ne.uniforms=he.getUniforms(R),R.onBeforeCompile(Ne,x),Ke=he.acquireProgram(Ne,De),Xe.set(De,Ke),j.uniforms=Ne.uniforms;const We=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(We.clippingPlanes=le.uniform),xt(R,Ne),j.needsLights=bn(R),j.lightsStateVersion=Re,j.needsLights&&(We.ambientLightColor.value=X.state.ambient,We.lightProbe.value=X.state.probe,We.directionalLights.value=X.state.directional,We.directionalLightShadows.value=X.state.directionalShadow,We.spotLights.value=X.state.spot,We.spotLightShadows.value=X.state.spotShadow,We.rectAreaLights.value=X.state.rectArea,We.ltc_1.value=X.state.rectAreaLTC1,We.ltc_2.value=X.state.rectAreaLTC2,We.pointLights.value=X.state.point,We.pointLightShadows.value=X.state.pointShadow,We.hemisphereLights.value=X.state.hemi,We.directionalShadowMap.value=X.state.directionalShadowMap,We.directionalShadowMatrix.value=X.state.directionalShadowMatrix,We.spotShadowMap.value=X.state.spotShadowMap,We.spotLightMatrix.value=X.state.spotLightMatrix,We.spotLightMap.value=X.state.spotLightMap,We.pointShadowMap.value=X.state.pointShadowMap,We.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=Ke,j.uniformsList=null,Ke}function st(R){if(R.uniformsList===null){const Y=R.currentProgram.getUniforms();R.uniformsList=dc.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function xt(R,Y){const ee=ue.get(R);ee.outputColorSpace=Y.outputColorSpace,ee.batching=Y.batching,ee.batchingColor=Y.batchingColor,ee.instancing=Y.instancing,ee.instancingColor=Y.instancingColor,ee.instancingMorph=Y.instancingMorph,ee.skinning=Y.skinning,ee.morphTargets=Y.morphTargets,ee.morphNormals=Y.morphNormals,ee.morphColors=Y.morphColors,ee.morphTargetsCount=Y.morphTargetsCount,ee.numClippingPlanes=Y.numClippingPlanes,ee.numIntersection=Y.numClipIntersection,ee.vertexAlphas=Y.vertexAlphas,ee.vertexTangents=Y.vertexTangents,ee.toneMapping=Y.toneMapping}function Yn(R,Y,ee,j,X){Y.isScene!==!0&&(Y=ze),L.resetTextureUnits();const fe=Y.fog,Re=j.isMeshStandardMaterial?Y.environment:null,Ne=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Bo,De=(j.isMeshStandardMaterial?k:A).get(j.envMap||Re),Xe=j.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Ke=!!ee.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),We=!!ee.morphAttributes.position,rt=!!ee.morphAttributes.normal,yt=!!ee.morphAttributes.color;let Yt=Ur;j.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Yt=x.toneMapping);const Ht=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,gt=Ht!==void 0?Ht.length:0,Ze=ue.get(j),cn=m.state.lights;if(oe===!0&&(ae===!0||R!==S)){const En=R===S&&j.id===M;le.setState(j,R,En)}let St=!1;j.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==cn.state.version||Ze.outputColorSpace!==Ne||X.isBatchedMesh&&Ze.batching===!1||!X.isBatchedMesh&&Ze.batching===!0||X.isBatchedMesh&&Ze.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ze.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ze.instancing===!1||!X.isInstancedMesh&&Ze.instancing===!0||X.isSkinnedMesh&&Ze.skinning===!1||!X.isSkinnedMesh&&Ze.skinning===!0||X.isInstancedMesh&&Ze.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ze.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ze.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ze.instancingMorph===!1&&X.morphTexture!==null||Ze.envMap!==De||j.fog===!0&&Ze.fog!==fe||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==le.numPlanes||Ze.numIntersection!==le.numIntersection)||Ze.vertexAlphas!==Xe||Ze.vertexTangents!==Ke||Ze.morphTargets!==We||Ze.morphNormals!==rt||Ze.morphColors!==yt||Ze.toneMapping!==Yt||Ze.morphTargetsCount!==gt)&&(St=!0):(St=!0,Ze.__version=j.version);let bi=Ze.currentProgram;St===!0&&(bi=je(j,Y,X));let Ds=!1,$n=!1,Yo=!1;const Ot=bi.getUniforms(),hi=Ze.uniforms;if(te.useProgram(bi.program)&&(Ds=!0,$n=!0,Yo=!0),j.id!==M&&(M=j.id,$n=!0),Ds||S!==R){te.buffers.depth.getReversed()?(ie.copy(R.projectionMatrix),Ay(ie),Cy(ie),Ot.setValue(N,"projectionMatrix",ie)):Ot.setValue(N,"projectionMatrix",R.projectionMatrix),Ot.setValue(N,"viewMatrix",R.matrixWorldInverse);const Un=Ot.map.cameraPosition;Un!==void 0&&Un.setValue(N,we.setFromMatrixPosition(R.matrixWorld)),$.logarithmicDepthBuffer&&Ot.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ot.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,$n=!0,Yo=!0)}if(X.isSkinnedMesh){Ot.setOptional(N,X,"bindMatrix"),Ot.setOptional(N,X,"bindMatrixInverse");const En=X.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),Ot.setValue(N,"boneTexture",En.boneTexture,L))}X.isBatchedMesh&&(Ot.setOptional(N,X,"batchingTexture"),Ot.setValue(N,"batchingTexture",X._matricesTexture,L),Ot.setOptional(N,X,"batchingIdTexture"),Ot.setValue(N,"batchingIdTexture",X._indirectTexture,L),Ot.setOptional(N,X,"batchingColorTexture"),X._colorsTexture!==null&&Ot.setValue(N,"batchingColorTexture",X._colorsTexture,L));const fi=ee.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&be.update(X,ee,bi),($n||Ze.receiveShadow!==X.receiveShadow)&&(Ze.receiveShadow=X.receiveShadow,Ot.setValue(N,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(hi.envMap.value=De,hi.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&Y.environment!==null&&(hi.envMapIntensity.value=Y.environmentIntensity),$n&&(Ot.setValue(N,"toneMappingExposure",x.toneMappingExposure),Ze.needsLights&&It(hi,Yo),fe&&j.fog===!0&&de.refreshFogUniforms(hi,fe),de.refreshMaterialUniforms(hi,j,D,W,m.state.transmissionRenderTarget[R.id]),dc.upload(N,st(Ze),hi,L)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(dc.upload(N,st(Ze),hi,L),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ot.setValue(N,"center",X.center),Ot.setValue(N,"modelViewMatrix",X.modelViewMatrix),Ot.setValue(N,"normalMatrix",X.normalMatrix),Ot.setValue(N,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const En=j.uniformsGroups;for(let Un=0,Qc=En.length;Un<Qc;Un++){const Xr=En[Un];B.update(Xr,bi),B.bind(Xr,bi)}}return bi}function It(R,Y){R.ambientLightColor.needsUpdate=Y,R.lightProbe.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function bn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,Y,ee){ue.get(R.texture).__webglTexture=Y,ue.get(R.depthTexture).__webglTexture=ee;const j=ue.get(R);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=ee===void 0,j.__autoAllocateDepthBuffer||Le.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,Y){const ee=ue.get(R);ee.__webglFramebuffer=Y,ee.__useDefaultFramebuffer=Y===void 0};const ui=N.createFramebuffer();this.setRenderTarget=function(R,Y=0,ee=0){T=R,w=Y,b=ee;let j=!0,X=null,fe=!1,Re=!1;if(R){const De=ue.get(R);if(De.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(N.FRAMEBUFFER,null),j=!1;else if(De.__webglFramebuffer===void 0)L.setupRenderTarget(R);else if(De.__hasExternalTextures)L.rebindTextures(R,ue.get(R.texture).__webglTexture,ue.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const We=R.depthTexture;if(De.__boundDepthTexture!==We){if(We!==null&&ue.has(We)&&(R.width!==We.image.width||R.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(R)}}const Xe=R.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Re=!0);const Ke=ue.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ke[Y])?X=Ke[Y][ee]:X=Ke[Y],fe=!0):R.samples>0&&L.useMultisampledRTT(R)===!1?X=ue.get(R).__webglMultisampledFramebuffer:Array.isArray(Ke)?X=Ke[ee]:X=Ke,C.copy(R.viewport),P.copy(R.scissor),U=R.scissorTest}else C.copy(ne).multiplyScalar(D).floor(),P.copy(_e).multiplyScalar(D).floor(),U=Se;if(ee!==0&&(X=ui),te.bindFramebuffer(N.FRAMEBUFFER,X)&&j&&te.drawBuffers(R,X),te.viewport(C),te.scissor(P),te.setScissorTest(U),fe){const De=ue.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+Y,De.__webglTexture,ee)}else if(Re){const De=ue.get(R.texture),Xe=Y;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,De.__webglTexture,ee,Xe)}else if(R!==null&&ee!==0){const De=ue.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,De.__webglTexture,ee)}M=-1},this.readRenderTargetPixels=function(R,Y,ee,j,X,fe,Re){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&(Ne=Ne[Re]),Ne){te.bindFramebuffer(N.FRAMEBUFFER,Ne);try{const De=R.texture,Xe=De.format,Ke=De.type;if(!$.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-j&&ee>=0&&ee<=R.height-X&&N.readPixels(Y,ee,j,X,Ve.convert(Xe),Ve.convert(Ke),fe)}finally{const De=T!==null?ue.get(T).__webglFramebuffer:null;te.bindFramebuffer(N.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(R,Y,ee,j,X,fe,Re){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&(Ne=Ne[Re]),Ne){const De=R.texture,Xe=De.format,Ke=De.type;if(!$.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=R.width-j&&ee>=0&&ee<=R.height-X){te.bindFramebuffer(N.FRAMEBUFFER,Ne);const We=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,We),N.bufferData(N.PIXEL_PACK_BUFFER,fe.byteLength,N.STREAM_READ),N.readPixels(Y,ee,j,X,Ve.convert(Xe),Ve.convert(Ke),0);const rt=T!==null?ue.get(T).__webglFramebuffer:null;te.bindFramebuffer(N.FRAMEBUFFER,rt);const yt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ty(N,yt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,We),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,fe),N.deleteBuffer(We),N.deleteSync(yt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,Y=null,ee=0){R.isTexture!==!0&&(rs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,R=arguments[1]);const j=Math.pow(2,-ee),X=Math.floor(R.image.width*j),fe=Math.floor(R.image.height*j),Re=Y!==null?Y.x:0,Ne=Y!==null?Y.y:0;L.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,ee,0,0,Re,Ne,X,fe),te.unbindTexture()};const Jt=N.createFramebuffer(),jt=N.createFramebuffer();this.copyTextureToTexture=function(R,Y,ee=null,j=null,X=0,fe=null){R.isTexture!==!0&&(rs("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,R=arguments[1],Y=arguments[2],fe=arguments[3]||0,ee=null),fe===null&&(X!==0?(rs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),fe=X,X=0):fe=0);let Re,Ne,De,Xe,Ke,We,rt,yt,Yt;const Ht=R.isCompressedTexture?R.mipmaps[fe]:R.image;if(ee!==null)Re=ee.max.x-ee.min.x,Ne=ee.max.y-ee.min.y,De=ee.isBox3?ee.max.z-ee.min.z:1,Xe=ee.min.x,Ke=ee.min.y,We=ee.isBox3?ee.min.z:0;else{const fi=Math.pow(2,-X);Re=Math.floor(Ht.width*fi),Ne=Math.floor(Ht.height*fi),R.isDataArrayTexture?De=Ht.depth:R.isData3DTexture?De=Math.floor(Ht.depth*fi):De=1,Xe=0,Ke=0,We=0}j!==null?(rt=j.x,yt=j.y,Yt=j.z):(rt=0,yt=0,Yt=0);const gt=Ve.convert(Y.format),Ze=Ve.convert(Y.type);let cn;Y.isData3DTexture?(L.setTexture3D(Y,0),cn=N.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(L.setTexture2DArray(Y,0),cn=N.TEXTURE_2D_ARRAY):(L.setTexture2D(Y,0),cn=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Y.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Y.unpackAlignment);const St=N.getParameter(N.UNPACK_ROW_LENGTH),bi=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Ds=N.getParameter(N.UNPACK_SKIP_PIXELS),$n=N.getParameter(N.UNPACK_SKIP_ROWS),Yo=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ht.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ht.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Xe),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ke),N.pixelStorei(N.UNPACK_SKIP_IMAGES,We);const Ot=R.isDataArrayTexture||R.isData3DTexture,hi=Y.isDataArrayTexture||Y.isData3DTexture;if(R.isDepthTexture){const fi=ue.get(R),En=ue.get(Y),Un=ue.get(fi.__renderTarget),Qc=ue.get(En.__renderTarget);te.bindFramebuffer(N.READ_FRAMEBUFFER,Un.__webglFramebuffer),te.bindFramebuffer(N.DRAW_FRAMEBUFFER,Qc.__webglFramebuffer);for(let Xr=0;Xr<De;Xr++)Ot&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ue.get(R).__webglTexture,X,We+Xr),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ue.get(Y).__webglTexture,fe,Yt+Xr)),N.blitFramebuffer(Xe,Ke,Re,Ne,rt,yt,Re,Ne,N.DEPTH_BUFFER_BIT,N.NEAREST);te.bindFramebuffer(N.READ_FRAMEBUFFER,null),te.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||ue.has(R)){const fi=ue.get(R),En=ue.get(Y);te.bindFramebuffer(N.READ_FRAMEBUFFER,Jt),te.bindFramebuffer(N.DRAW_FRAMEBUFFER,jt);for(let Un=0;Un<De;Un++)Ot?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,fi.__webglTexture,X,We+Un):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,fi.__webglTexture,X),hi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,En.__webglTexture,fe,Yt+Un):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,En.__webglTexture,fe),X!==0?N.blitFramebuffer(Xe,Ke,Re,Ne,rt,yt,Re,Ne,N.COLOR_BUFFER_BIT,N.NEAREST):hi?N.copyTexSubImage3D(cn,fe,rt,yt,Yt+Un,Xe,Ke,Re,Ne):N.copyTexSubImage2D(cn,fe,rt,yt,Xe,Ke,Re,Ne);te.bindFramebuffer(N.READ_FRAMEBUFFER,null),te.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else hi?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(cn,fe,rt,yt,Yt,Re,Ne,De,gt,Ze,Ht.data):Y.isCompressedArrayTexture?N.compressedTexSubImage3D(cn,fe,rt,yt,Yt,Re,Ne,De,gt,Ht.data):N.texSubImage3D(cn,fe,rt,yt,Yt,Re,Ne,De,gt,Ze,Ht):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,fe,rt,yt,Re,Ne,gt,Ze,Ht.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,fe,rt,yt,Ht.width,Ht.height,gt,Ht.data):N.texSubImage2D(N.TEXTURE_2D,fe,rt,yt,Re,Ne,gt,Ze,Ht);N.pixelStorei(N.UNPACK_ROW_LENGTH,St),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,bi),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ds),N.pixelStorei(N.UNPACK_SKIP_ROWS,$n),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Yo),fe===0&&Y.generateMipmaps&&N.generateMipmap(cn),te.unbindTexture()},this.copyTextureToTexture3D=function(R,Y,ee=null,j=null,X=0){return R.isTexture!==!0&&(rs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ee=arguments[0]||null,j=arguments[1]||null,R=arguments[2],Y=arguments[3],X=arguments[4]||0),rs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,Y,ee,j,X)},this.initRenderTarget=function(R){ue.get(R).__webglFramebuffer===void 0&&L.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?L.setTextureCube(R,0):R.isData3DTexture?L.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?L.setTexture2DArray(R,0):L.setTexture2D(R,0),te.unbindTexture()},this.resetState=function(){w=0,b=0,T=null,te.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}const _0={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class qo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const aE=new c0(-1,1,1,-1,0,1);class lE extends Ut{constructor(){super(),this.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new dt([0,2,0,0,2,0],2))}}const cE=new lE;class yd{constructor(e){this._mesh=new Dt(cE,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,aE)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class v0 extends qo{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof yn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=$a.clone(e.uniforms),this.material=new yn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new yd(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class bm extends qo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class uE extends qo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class x0{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Ae);this._width=n.width,this._height=n.height,t=new Di(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:hr}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new v0(_0),this.copyPass.material.blending=ur,this.clock=new u0}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}bm!==void 0&&(o instanceof bm?n=!0:o instanceof uE&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class y0 extends qo{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new nt}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}}const hE={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new nt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Ts extends qo{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Ae(e.x,e.y):new Ae(256,256),this.clearColor=new nt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Di(r,o,{type:hr}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new Di(r,o,{type:hr});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new Di(r,o,{type:hr});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=hE;this.highPassUniforms=$a.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new yn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ae(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=_0;this.copyUniforms=$a.clone(u.uniforms),this.blendMaterial=new yn({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Ri,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new nt,this.oldClearAlpha=1,this.basic=new un,this.fsQuad=new yd(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Ae(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ts.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ts.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new yn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ae(.5,.5)},direction:{value:new Ae(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new yn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Ts.BlurDirectionX=new Ae(1,0);Ts.BlurDirectionY=new Ae(0,1);const fE={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class S0 extends qo{constructor(){super();const e=fE;this.uniforms=$a.clone(e.uniforms),this.material=new vS({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new yd(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},mt.getTransfer(this._outputColorSpace)===bt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===E_?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===T_?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===A_?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===C_?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===P_?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===L_?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===R_&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const On={desktopParticles:4e3,mobileParticles:1500,bokehCount:42,bloomStrength:.58,bloomRadius:.45,bloomThreshold:.22,maxDPR:2,parallaxStrength:.55,parallaxLerp:.05,orbBaseScale:.65},la={bg:461589,teal:new nt("#00E5C3"),amber:new nt("#FFB45E"),violet:new nt("#8B7CFF")};function mi(s,e){const t=Math.sin(s*127.1+e*311.7)*43758.5453123;return t-Math.floor(t)}function dE(s,e){const t=Math.floor(s),n=Math.floor(e),i=s-t,r=e-n,o=i*i*(3-2*i),a=r*r*(3-2*r),l=mi(t,n),c=mi(t+1,n),u=mi(t,n+1),h=mi(t+1,n+1);return l+(c-l)*o+(u-l)*a+(l-c-u+h)*o*a}function Em(s,e){let t=0,n=.5,i=1;for(let r=0;r<3;r++)t+=n*(dE(s*i,e*i)*2-1),i*=2.05,n*=.5;return t}function Tm(s,e){const n=document.createElement("canvas");n.width=128,n.height=128;const i=n.getContext("2d"),r=i.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);r.addColorStop(0,s),r.addColorStop(.4,e),r.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=r,i.fillRect(0,0,128,128);const o=new iS(n);return o.needsUpdate=!0,o}const pE=`
  uniform float uTime;
  uniform float uNoise;
  uniform float uCalm;
  uniform float uProgress;
  uniform float uPixelRatio;
  uniform float uCollapse;

  attribute vec3 aLanePos;
  attribute vec3 aTerrainPos;
  attribute vec3 aGlobePos;
  attribute vec3 aStarPos;
  attribute vec3 aSeed;
  attribute float aLaneGroup;
  attribute float aGlobeAngle;

  varying float vAlpha;
  varying float vNoiseMix;
  varying float vHueShift;
  varying float vHighlight;

  float band(float p, float center, float width) {
    return smoothstep(center - width, center, p) * (1.0 - smoothstep(center, center + width, p));
  }

  void main() {
    float wLane = smoothstep(0.35, 1.0, uProgress) * (1.0 - smoothstep(1.65, 2.35, uProgress));
    float wTerrain = band(uProgress, 3.0, 0.85);
    float wGlobe = band(uProgress, 4.0, 0.85);
    float wStars = smoothstep(6.15, 7.0, uProgress);

    vec3 basePos = position;
    basePos.z = mod(basePos.z + uTime * (1.4 + uNoise * 2.2) + 28.0, 56.0) - 28.0;

    vec3 pos = basePos;
    pos = mix(pos, aLanePos, wLane * 0.92);
    pos = mix(pos, aTerrainPos, wTerrain * 0.95);
    pos = mix(pos, aGlobePos, wGlobe * 0.95);
    pos = mix(pos, aStarPos, wStars * 0.95);

    float globeExpand = 1.0 + wGlobe * 0.14 * sin(uTime * 0.6);
    pos = mix(pos, pos * globeExpand, wGlobe);

    float jitterAmp = uNoise * (0.42 + 0.25 * sin(uTime * 6.0 + aSeed.x * 18.0));
    pos.x += sin(uTime * 7.5 + aSeed.y * 24.0) * jitterAmp;
    pos.y += cos(uTime * 6.8 + aSeed.z * 21.0) * jitterAmp;
    pos.z += sin(uTime * 5.2 + aSeed.x * 15.0) * jitterAmp * 0.6;
    pos.y += sin(uTime * 0.9 + aSeed.x * 6.28) * 0.05 * (1.0 - wStars * 0.7);

    // Collapse into center point of light during route transition
    pos = mix(pos, vec3(0.0, 0.25, -1.5), uCollapse);

    float isChosenLane = step(1.5, aLaneGroup) * step(aLaneGroup, 2.5);
    float silencePhase = smoothstep(0.85, 1.25, uProgress) * (1.0 - smoothstep(1.55, 2.0, uProgress));
    float laneDim = mix(1.0, mix(0.18, 1.6, isChosenLane), silencePhase * uCalm);

    float sliverWidth = mix(0.65, 0.055, smoothstep(3.5, 4.35, uProgress));
    float angleDiff = abs(aGlobeAngle - mod(uTime * 0.18, 6.28318));
    angleDiff = min(angleDiff, 6.28318 - angleDiff);
    float inSliver = 1.0 - smoothstep(sliverWidth * 0.5, sliverWidth, angleDiff);
    float globeDim = mix(1.0, mix(0.32, 1.7, inSliver), wGlobe);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float baseSize = mix(22.0, 32.0, aSeed.z);
    baseSize *= mix(1.0, 1.35, isChosenLane * silencePhase * uCalm);
    baseSize *= mix(1.0, 1.45, inSliver * wGlobe);
    gl_PointSize = clamp(baseSize * uPixelRatio / max(-mvPosition.z, 1.5), 1.5, 14.0);

    float flicker = 0.55 + 0.45 * sin(uTime * 11.0 + aSeed.y * 40.0);
    float noisyAlpha = mix(0.58, 0.28 + 0.35 * flicker, uNoise);
    vAlpha = noisyAlpha * laneDim * globeDim * mix(1.0, 0.42, wStars) * (1.0 - uCollapse * 0.75);
    vNoiseMix = uNoise * (0.45 + 0.55 * step(0.45, aSeed.x));
    vHueShift = wGlobe * inSliver;
    vHighlight = max(isChosenLane * silencePhase * uCalm, inSliver * wGlobe);
  }
`,mE=`
  uniform float uHue;
  uniform float uCalm;

  varying float vAlpha;
  varying float vNoiseMix;
  varying float vHueShift;
  varying float vHighlight;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    float soft = smoothstep(0.5, 0.05, d);

    vec3 teal = vec3(0.0, 0.898, 0.765);
    vec3 violet = vec3(0.545, 0.486, 1.0);
    vec3 amber = vec3(1.0, 0.706, 0.369);
    vec3 danger = vec3(1.0, 0.35, 0.4);

    vec3 calmCol = mix(teal, violet, clamp(uHue, 0.0, 1.0) * 0.65);
    vec3 noisyCol = mix(amber, danger, vNoiseMix);
    vec3 col = mix(calmCol, noisyCol, vNoiseMix * (1.0 - uCalm * 0.45));
    col = mix(col, amber, vHueShift * 0.75);
    col += vec3(0.18, 0.22, 0.25) * vHighlight;

    gl_FragColor = vec4(col, soft * vAlpha);
  }
`;function gE(s,{reducedMotion:e=!1}={}){const t=window.innerWidth<768,n=t?On.mobileParticles:On.desktopParticles;let i;try{i=new g0({canvas:s,antialias:!t,alpha:!0,powerPreference:"high-performance"}),s.style.display="block"}catch{return s.style.display="none",{uniforms:{uNoise:{value:0},uCalm:{value:1},uHue:{value:0},uProgress:{value:0},uCollapse:{value:0}},cameraState:{x:0,y:0,z:12,lookX:0,lookY:0,lookZ:-4},setNarratorMode(){},resize(){},dispose(){}}}const r=Math.min(window.devicePixelRatio||1,On.maxDPR);i.setPixelRatio(r),i.setSize(window.innerWidth,window.innerHeight,!1),i.setClearColor(la.bg,1);const o=new Q_;o.fog=new $c(la.bg,.028);const a=new ti(54,window.innerWidth/window.innerHeight,.1,140);a.position.set(0,.6,12);const l=new x0(i),c=new y0(o,a),u=new Ts(new Ae(window.innerWidth,window.innerHeight),On.bloomStrength,On.bloomRadius,On.bloomThreshold),h=new S0;l.addPass(c),l.addPass(u),l.addPass(h);const d={uTime:{value:0},uNoise:{value:.9},uCalm:{value:.1},uHue:{value:0},uProgress:{value:0},uPixelRatio:{value:r},uCollapse:{value:0}},f={x:0,y:.6,z:12.5,lookX:0,lookY:0,lookZ:-4};let _=!1;const p=[],g=Z=>(p.push(Z),Z),m=new Float32Array(n*3),v=new Float32Array(n*3),y=new Float32Array(n*3),x=new Float32Array(n*3),E=new Float32Array(n*3),w=new Float32Array(n*3),b=new Float32Array(n),T=new Float32Array(n),M=[-5.4,-2.4,1.4,4.8],S=Math.ceil(Math.sqrt(n));for(let Z=0;Z<n;Z++){const G=Z*3,Q=mi(Z,1.13),ce=mi(Z,7.41),pe=mi(Z,19.7);if(w[G]=Q,w[G+1]=ce,w[G+2]=pe,Z%3!==0){const vt=Z%4-1.5;m[G]=vt*3.1+(Q-.5)*.9,m[G+1]=-2.2+(ce-.5)*.55,m[G+2]=(pe-.5)*56}else{const vt=Q*Math.PI*2,it=3.6+ce*7.5;m[G]=Math.cos(vt)*it,m[G+1]=Math.sin(vt)*it*.65+.4,m[G+2]=(pe-.5)*56}const at=Z%4;b[Z]=at,v[G]=M[at]+(Q-.5)*.28,v[G+1]=-1.6+(ce-.5)*.14,v[G+2]=(pe-.5)*44;const At=(Z%S/S-.5)*20,Ce=(Math.floor(Z/S)/S-.5)*20-2,Oe=Em(At*.28,Ce*.28)*1.9-1.5;y[G]=At,y[G+1]=Oe,y[G+2]=Ce;const Je=1-Z/(n-1)*2,Ee=Math.sqrt(Math.max(0,1-Je*Je)),$e=Z*2.399963229728653,Te=4.25;x[G]=Math.cos($e)*Ee*Te,x[G+1]=Je*Te,x[G+2]=Math.sin($e)*Ee*Te-1.5;const Ye=Math.atan2(x[G+2]+1.5,x[G]);T[Z]=Ye<0?Ye+Math.PI*2:Ye,E[G]=(Q-.5)*42,E[G+1]=(ce-.5)*24,E[G+2]=-4-pe*36}const C=g(new Ut);C.setAttribute("position",new Vt(m,3)),C.setAttribute("aLanePos",new Vt(v,3)),C.setAttribute("aTerrainPos",new Vt(y,3)),C.setAttribute("aGlobePos",new Vt(x,3)),C.setAttribute("aStarPos",new Vt(E,3)),C.setAttribute("aSeed",new Vt(w,3)),C.setAttribute("aLaneGroup",new Vt(b,1)),C.setAttribute("aGlobeAngle",new Vt(T,1));const P=g(new yn({uniforms:d,vertexShader:pE,fragmentShader:mE,transparent:!0,depthWrite:!1,blending:Ri})),U=new i0(C,P);o.add(U);const O=new zn,F=g(new Ut),z=[];for(let Z=-9;Z<=9;Z+=3)z.push(Z,-2.35,-30,Z,-2.35,16);for(let Z=-30;Z<=16;Z+=4)z.push(-9,-2.35,Z,9,-2.35,Z);F.setAttribute("position",new dt(z,3));const W=g(new or({color:58819,transparent:!0,opacity:.14,blending:Ri}));O.add(new Eo(F,W)),o.add(O);const D=g(Tm("rgba(255,180,94,0.8)","rgba(255,90,101,0.18)")),q=new zn,I=[];for(let Z=0;Z<On.bokehCount;Z++){const G=g(new gf({map:D,transparent:!0,opacity:.35,blending:Ri,depthWrite:!1})),Q=new kp(G),ce=.8+mi(Z,3.3)*2.2;Q.scale.set(ce,ce,1),Q.position.set((mi(Z,9.1)-.5)*20,(mi(Z,12.7)-.5)*10,(mi(Z,21.4)-.5)*22-4),Q.userData.phase=mi(Z,5.5)*Math.PI*2,q.add(Q),I.push(Q)}o.add(q);const ne=new zn;ne.position.set(0,.25,-1.5);const _e=g(new _d(On.orbBaseScale,2)),Se=g(new un({color:58819,wireframe:!0,transparent:!0,opacity:.85})),J=new Dt(_e,Se);ne.add(J);const oe=g(new To(On.orbBaseScale*.52,24,24)),ae=g(new un({color:58819,transparent:!0,opacity:.9}));ne.add(new Dt(oe,ae));const ie=g(Tm("rgba(0,229,195,0.65)","rgba(139,124,255,0.18)")),ve=g(new gf({map:ie,transparent:!0,opacity:.65,blending:Ri,depthWrite:!1})),we=new kp(ve);we.scale.set(4.5,4.5,1),ne.add(we),o.add(ne);const xe=new zn;xe.position.copy(ne.position);const ze=[58819,16757854,9412796,9141503].map((Z,G)=>{const Q=g(new Ho(1.1+G*.55,1.15+G*.55,64)),ce=g(new un({color:Z,side:Nn,transparent:!0,opacity:0,blending:Ri})),pe=new Dt(Q,ce);return xe.add(pe),pe});o.add(xe);const Ie=new zn,ye=[{color:9141503,offset:0},{color:58819,offset:Math.PI*2/3},{color:16757854,offset:Math.PI*4/3}].map(Z=>{const G=g(new To(.32,20,20)),Q=g(new un({color:Z.color,transparent:!0,opacity:0})),ce=new Dt(G,Q);return ce.userData.offset=Z.offset,Ie.add(ce),ce});o.add(Ie);const N=new zn,He=g(new Vr(20,20,38,38));He.rotateX(-Math.PI/2);const Le=He.attributes.position;for(let Z=0;Z<Le.count;Z++){const G=Le.getX(Z),Q=Le.getZ(Z)-2;Le.setZ(Z,Q),Le.setY(Z,Em(G*.28,Q*.28)*1.9-1.5)}He.computeVertexNormals();const $=g(new un({color:58819,wireframe:!0,transparent:!0,opacity:0}));N.add(new Dt(He,$));const te=[{x:-3.2,y:-.4,z:-2,w:1.2,h:1.6,d:1.2,color:58819},{x:2.4,y:-.6,z:-3.5,w:1.8,h:1.2,d:2.2,color:16757854},{x:.3,y:-.5,z:-6,w:1,h:1.8,d:1,color:9141503},{x:-4.8,y:-.7,z:-5.4,w:1.5,h:1.1,d:1.5,color:58819}].map((Z,G)=>{const Q=g(new Gi(Z.w,Z.h,Z.d)),ce=g(new fc(Q)),pe=g(new or({color:Z.color,transparent:!0,opacity:0})),ke=new Eo(ce,pe);return ke.position.set(Z.x,Z.y,Z.z),ke.userData.phase=G*1.3,N.add(ke),ke}),Me=g(new Vr(20,.16));Me.rotateX(-Math.PI/2);const ue=g(new un({color:58819,side:Nn,transparent:!0,opacity:0,blending:Ri})),L=new Dt(Me,ue);N.add(L),o.add(N);const A=new zn;A.rotation.x=-Math.PI*.36,A.position.set(0,-.4,-1.5);const k=[58819,16757854,9141503].map((Z,G)=>{const Q=g(new Ho(1.5,1.58,72)),ce=g(new un({color:Z,side:Nn,transparent:!0,opacity:0,blending:Ri})),pe=new Dt(Q,ce);return pe.userData.offset=G*.33,A.add(pe),pe});o.add(A);const se=new zn;se.position.copy(ne.position),se.rotation.set(.55,.2,0);const V=g(new vd(2.35,.025,12,72)),K=g(new un({color:16757854,transparent:!0,opacity:0}));se.add(new Dt(V,K));const he=[];for(let Z=0;Z<8;Z++){const G=Z/8*Math.PI*2,Q=g(new To(.11,14,14)),ce=g(new un({color:Z===2?58819:16757854,transparent:!0,opacity:0})),pe=new Dt(Q,ce);pe.position.set(Math.cos(G)*2.35,Math.sin(G)*2.35,0),se.add(pe),he.push(pe)}o.add(se);const de=g(new Ut);de.setAttribute("position",new dt([-24,3.6,-10,24,3.6,-10],3));const me=g(new or({color:58819,transparent:!0,opacity:0}));o.add(new Uc(de,me));const qe={x:0,y:0},le={x:0,y:0},ge=Z=>{qe.x=Z.clientX/window.innerWidth*2-1,qe.y=-(Z.clientY/window.innerHeight)*2+1};window.addEventListener("pointermove",ge,{passive:!0});const Be=()=>{const Z=window.innerWidth,G=window.innerHeight,Q=Math.min(window.devicePixelRatio||1,On.maxDPR);d.uPixelRatio.value=Q,a.aspect=Z/G,a.updateProjectionMatrix(),i.setPixelRatio(Q),i.setSize(Z,G,!1),l.setSize(Z,G),u.setSize(Z,G)};window.addEventListener("resize",Be);const be=(Z,G,Q=.75)=>Math.max(0,1-Math.abs(Z-G)/Q);let re=0,Ge=!1;const Ve=new u0,et=()=>{if(Ge)return;re=requestAnimationFrame(et);const Z=e?0:Ve.getElapsedTime();d.uTime.value=Z;const G=d.uProgress.value,Q=be(G,0,.85),ce=be(G,1,.85),pe=be(G,2,.85),ke=be(G,3,.85),at=be(G,4,.85),At=be(G,5,.85),Ce=be(G,6,.85),Oe=Math.max(0,Math.min(1,(G-6.15)/.85));e||(le.x+=(qe.x-le.x)*On.parallaxLerp,le.y+=(qe.y-le.y)*On.parallaxLerp);const Je=e?0:f.x+le.x*On.parallaxStrength,Ee=e?.6:f.y+le.y*On.parallaxStrength*.6,$e=e?12.5:f.z;a.position.set(Je,Ee,$e),a.lookAt(f.lookX,f.lookY,f.lookZ);const Te=1-d.uCollapse.value;W.opacity=Math.max(0,(1-ke-at-Oe)*.14)*Te;const Ye=Math.max(Q*.35,_?.42:0)*Te;if(q.visible=Ye>.01,q.visible)for(let Qe=0;Qe<I.length;Qe++){const je=I[Qe];je.material.opacity=Ye*(.6+.4*Math.sin(Z*4.5+je.userData.phase))}const vt=la.teal.clone().lerp(la.violet,d.uHue.value*.9);_&&vt.lerp(la.amber,.65),Se.color.copy(vt),ae.color.copy(vt),J.rotation.y=Z*.35,J.rotation.x=Z*.2;const it=1+Math.sin(Z*(Oe>.3?1.1:2.2))*.06,Ct=Math.max(.08,1-d.uCollapse.value*.88);if(ne.scale.setScalar(it*(1-at*.45)*Ct),ne.visible=at<.85||d.uCollapse.value>.1,xe.visible=ce>.02&&!_&&Te>.1,xe.visible)for(let Qe=0;Qe<ze.length;Qe++){const je=Math.max(0,Math.sin(Z*2.2-Qe*.9));ze[Qe].material.opacity=ce*(.18+je*.45)*Te;const st=1+je*.12;ze[Qe].scale.set(st,st,1)}if(Ie.visible=pe>.02&&Te>.1,Ie.visible)for(let Qe=0;Qe<ye.length;Qe++){const je=ye[Qe],st=Z*.45+je.userData.offset;je.position.set(Math.cos(st)*3.4,Math.sin(st*.8)*.85,Math.sin(st)*3.4-1.5),je.material.opacity=pe*.88*Te}if(N.visible=ke>.02&&Te>.1,N.visible){$.opacity=ke*.28*Te,ue.opacity=ke*.65*Te,L.position.set(0,-.8,Z*3.5%18-10);for(let Qe=0;Qe<te.length;Qe++){const je=te[Qe];je.material.opacity=ke*(Math.sin(Z*4.2+je.userData.phase)>-.2?.85:.2)*Te}}if(U.rotation.y=at*Z*.14,A.visible=At>.02&&Te>.1,A.visible)for(let Qe=0;Qe<k.length;Qe++){const je=k[Qe],st=(Z*.35+je.userData.offset)%1;je.scale.set(.6+st*2.8,.6+st*2.8,1),je.material.opacity=At*(1-st)*.72*Te}if(se.visible=Ce>.02&&Te>.1,se.visible){K.opacity=Ce*.45*Te,se.rotation.z=Z*.25;for(let Qe=0;Qe<he.length;Qe++){const je=he[Qe],st=Math.max(.25,Math.sin(Z*4-Qe*.75));je.material.opacity=Ce*(.4+st*.6)*Te,je.scale.setScalar(.85+st*.55)}}me.opacity=Oe*.55*Te,_&&(d.uNoise.value=1,d.uCalm.value=.05),l.render()},B=()=>{document.hidden?(Ge=!0,cancelAnimationFrame(re)):(Ge=!1,Ve.getDelta(),et())};return document.addEventListener("visibilitychange",B),et(),{uniforms:d,cameraState:f,setNarratorMode(Z){_=Z,d.uNoise.value=Z?1:.06,d.uCalm.value=Z?.05:1},resize:Be,dispose(){cancelAnimationFrame(re),window.removeEventListener("pointermove",ge),window.removeEventListener("resize",Be),document.removeEventListener("visibilitychange",B);for(const Z of p)typeof Z.dispose=="function"&&Z.dispose();l.dispose(),i.dispose()}}}Et.registerPlugin(tt);const _E=["1  events = yolo.detect(frame)","2  depths = midas.estimateMeters(frame, events)","3  scored = events.map(e => imminence * actionability * redundancy)","4  top    = scored.filter(s => s > THRESHOLD).pickTop()","5  if (top) belt.pulse(top.bearing, top.urgency)","6  if (top) voice.speakOneLine(top.cue)","7  else     memoryLog.recordSilently(events)"];function vE(s){s.querySelectorAll("[data-count]").forEach(t=>{if(t.dataset.counted==="true")return;t.dataset.counted="true";const n=parseFloat(t.dataset.count),i=parseInt(t.dataset.decimals||"0",10),r=t.dataset.prefix||"",o=t.dataset.suffix||"",a=i>0?Math.pow(10,-i):1,l={val:0};Et.to(l,{val:n,duration:1.25,ease:"power2.out",snap:{val:a},onUpdate:()=>{const c=i>0?l.val.toFixed(i):Math.round(l.val).toString();t.textContent=`${r}${c}${o}`}})})}function Am(s,e){const t=s.querySelector("code");if(!t||s.dataset.typed==="true")return;s.dataset.typed="true";const n=_E.join(`
`);if(e){t.textContent=n;return}let i=0;t.innerHTML='<span class="code-cursor" aria-hidden="true"></span>';const r=()=>{i+=3,t.textContent=n.slice(0,i);const o=document.createElement("span");o.className="code-cursor",o.setAttribute("aria-hidden","true"),t.appendChild(o),i<n.length&&window.setTimeout(r,18)};r()}function xE(s){const e=document.getElementById("preloader"),t=e==null?void 0:e.querySelector(".preloader-line");if(!e||!t){document.body.classList.remove("is-loading"),s==null||s();return}Et.to(t,{scaleX:1,duration:.7,ease:"power2.inOut",onComplete:()=>{e.classList.add("is-done"),document.body.classList.remove("is-loading"),s==null||s()}})}function yE({sceneCtrl:s,lenisCtrl:e,reducedMotion:t}){const n=Et.utils.toArray(".deck-section"),i=Et.utils.toArray(".dot-btn"),r=document.getElementById("top-progress-bar"),o=document.getElementById("section-counter"),a=document.getElementById("salience-code");let l=0;const c=_=>{l=_;const p=String(_+1).padStart(2,"0");o&&(o.textContent=`${p} / 08`),i.forEach((g,m)=>{const v=m===_;g.classList.toggle("is-active",v),v?g.setAttribute("aria-current","true"):g.removeAttribute("aria-current")})};if(t){a&&Am(a,!0);const _=document.getElementById("roadmap-line");return _&&Et.set(_,{scaleX:1}),n.forEach((p,g)=>{tt.create({trigger:p,start:"top 55%",end:"bottom 55%",onEnter:()=>c(g),onEnterBack:()=>c(g)})}),tt.create({trigger:"#deck",start:"top top",end:"bottom bottom",onUpdate:p=>{r&&(r.style.transform=`scaleX(${p.progress})`)}}),{playFirstSection(){},getActiveIndex:()=>l,scrollToSection(p){const g=Math.max(0,Math.min(n.length-1,p));e.scrollTo(n[g])},destroy:()=>tt.getAll().forEach(p=>p.kill())}}const u=Et.matchMedia(),h=[],d=(_,p)=>{if(_.dataset.entered==="true")return;_.dataset.entered="true";const g=_.querySelectorAll(".title-line > span"),m=_.querySelector(".section-sub"),v=_.querySelector(".pipeline"),y=_.querySelectorAll(".card, .status-chip"),x=_.querySelector(".section-banner, .section-footer-row"),E=_.querySelectorAll(".close-thanks-block"),w=Et.timeline();g.length&&w.fromTo(g,{y:40,opacity:0,clipPath:"inset(0 0 100% 0)"},{y:0,opacity:1,clipPath:"inset(0 0 0% 0)",duration:.72,stagger:.1,ease:"power3.out"}),m&&w.fromTo(m,{y:20,opacity:0},{y:0,opacity:1,duration:.55,ease:"power2.out"},"-=0.42"),v&&w.fromTo(v.children,{y:16,opacity:0},{y:0,opacity:1,duration:.4,stagger:.045,ease:"power2.out"},"-=0.35"),y.length&&w.fromTo(y,{y:30,opacity:0},{y:0,opacity:1,duration:.58,stagger:.08,ease:"power3.out"},"-=0.32"),E.length&&w.fromTo(E,{y:24,opacity:0},{y:0,opacity:1,duration:.6,ease:"power2.out"},"-=0.38"),x&&w.fromTo(x,{y:18,opacity:0},{y:0,opacity:1,duration:.5,ease:"power2.out"},"-=0.28"),vE(_),p===3&&a&&Am(a,!1)};return Et.timeline({scrollTrigger:{trigger:"#deck",start:"top top",end:"bottom bottom",scrub:.6,onUpdate:_=>{r&&(r.style.transform=`scaleX(${_.progress})`)}}}).to(s.uniforms.uProgress,{value:1,duration:1,ease:"none"},0).to(s.uniforms.uNoise,{value:.06,duration:.7,ease:"power2.out"},.25).to(s.uniforms.uCalm,{value:1,duration:.7,ease:"power2.out"},.25).to(s.uniforms.uHue,{value:.85,duration:.8,ease:"sine.inOut"},.2).to(s.cameraState,{x:0,y:.8,z:10.2,lookY:0,duration:1,ease:"none"},0).to(s.uniforms.uProgress,{value:2,duration:1,ease:"none"},1).to(s.uniforms.uHue,{value:.3,duration:.8},1).to(s.cameraState,{x:2.1,y:1,z:9.8,lookY:0,duration:.5,ease:"sine.inOut"},1).to(s.cameraState,{x:-1.8,y:.9,z:10,duration:.5,ease:"sine.inOut"},1.5).to(s.uniforms.uProgress,{value:3,duration:1,ease:"none"},2).to(s.uniforms.uHue,{value:0,duration:.6},2).to(s.cameraState,{x:0,y:3.4,z:10.8,lookY:-.9,duration:1,ease:"none"},2).to(s.uniforms.uProgress,{value:4,duration:1,ease:"none"},3).to(s.cameraState,{x:0,y:.35,z:12.2,lookY:0,duration:1,ease:"none"},3).to(s.uniforms.uProgress,{value:5,duration:1,ease:"none"},4).to(s.cameraState,{x:0,y:2.3,z:14.8,lookY:-.2,duration:1,ease:"none"},4).to(s.uniforms.uProgress,{value:6,duration:1,ease:"none"},5).to(s.cameraState,{x:.6,y:1.15,z:9.4,lookY:.1,duration:1,ease:"none"},5).to(s.uniforms.uProgress,{value:7,duration:1,ease:"none"},6).to(s.cameraState,{x:0,y:.4,z:13.6,lookY:.2,duration:1,ease:"none"},6),u.add("(min-width: 961px)",()=>(h.length=0,n.forEach((_,p)=>{const g=_.querySelector(".section-inner");p>0&&tt.create({trigger:_,start:"top 76%",onEnter:()=>d(_,p)});const m=Et.timeline({scrollTrigger:{trigger:_,start:"top top",end:p===n.length-1?"+=45%":"+=90%",pin:!0,scrub:.6,onEnter:()=>{c(p),d(_,p)},onEnterBack:()=>c(p)}});if(p===1){const v=_.querySelectorAll(".pipe-chip");m.to({},{duration:.65,onUpdate:function(){const y=Math.min(v.length-1,Math.floor(this.progress()*v.length));v.forEach((x,E)=>x.classList.toggle("is-pulse",E===y))}},.02)}if(p===5){const v=document.getElementById("roadmap-line");v&&m.fromTo(v,{scaleX:0},{scaleX:1,duration:.55,ease:"none"},.05)}p<n.length-1&&g&&m.to(g,{y:-28,opacity:0,duration:.28,ease:"none"},.72),h.push(m.scrollTrigger)}),()=>{h.length=0})),u.add("(max-width: 960px)",()=>{const _=document.getElementById("roadmap-line");_&&Et.set(_,{scaleX:1}),n.forEach((p,g)=>{tt.create({trigger:p,start:"top 72%",end:"bottom 45%",onEnter:()=>{c(g),d(p,g)},onEnterBack:()=>c(g)})})}),{playFirstSection(){d(n[0],0)},getActiveIndex:()=>l,scrollToSection(_){const p=Math.max(0,Math.min(n.length-1,_)),g=h[p];g?e.scrollTo(g.start+6):e.scrollTo(n[p])},destroy(){u.revert(),tt.getAll().forEach(_=>_.kill())}}}function Cm({onLaunchSimulator:s,cursor:e,reducedMotion:t,showPreloader:n}){const i=document.getElementById("deck-view"),r=document.getElementById("bg-canvas");if(!i)return{unmount(){},collapseScene:()=>Promise.resolve()};i.hidden=!1,document.body.classList.remove("is-sim-active"),window.scrollTo(0,0);const o=document.getElementById("deck-qr-url");o&&(o.textContent=`${window.location.host}/simulator`),n&&!t&&document.body.classList.add("is-loading");const a=Vx({reducedMotion:t});let l={uniforms:{uNoise:{value:.9},uCalm:{value:.1},uHue:{value:0},uProgress:{value:0},uCollapse:{value:0}},cameraState:{x:0,y:.6,z:12.5,lookX:0,lookY:0,lookZ:-4},setNarratorMode(){},dispose(){}},c=null;const u=[];i.querySelectorAll("[data-launch-sim]").forEach(p=>{const g=m=>{m.preventDefault(),s()};p.addEventListener("click",g),u.push(()=>p.removeEventListener("click",g))});const h=document.getElementById("btn-narrator"),d=document.getElementById("btn-sentinel"),f=document.getElementById("mode-feed");if(h&&d&&f){const p=v=>{h.classList.toggle("is-active",v),d.classList.toggle("is-active",!v),h.setAttribute("aria-pressed",String(v)),d.setAttribute("aria-pressed",String(!v)),f.classList.toggle("is-narrator",v),l.setNarratorMode(v)},g=()=>p(!0),m=()=>p(!1);h.addEventListener("click",g),d.addEventListener("click",m),u.push(()=>{h.removeEventListener("click",g),d.removeEventListener("click",m)})}const _=requestAnimationFrame(()=>{var m;r&&(l=gE(r,{reducedMotion:t})),c=yE({sceneCtrl:l,lenisCtrl:a,reducedMotion:t}),e==null||e.refreshCards(i),i.querySelectorAll(".dot-btn").forEach((v,y)=>{const x=()=>c==null?void 0:c.scrollToSection(y);v.addEventListener("click",x),u.push(()=>v.removeEventListener("click",x))});const g=v=>{c&&(v.target&&["INPUT","TEXTAREA","SELECT"].includes(v.target.tagName)||(v.key==="ArrowDown"||v.key==="PageDown"?(v.preventDefault(),c.scrollToSection(c.getActiveIndex()+1)):(v.key==="ArrowUp"||v.key==="PageUp")&&(v.preventDefault(),c.scrollToSection(c.getActiveIndex()-1))))};window.addEventListener("keydown",g),u.push(()=>window.removeEventListener("keydown",g)),n&&!t?xE(()=>{var v;return(v=c==null?void 0:c.playFirstSection)==null?void 0:v.call(c)}):(document.body.classList.remove("is-loading"),(m=c==null?void 0:c.playFirstSection)==null||m.call(c))});return{lenisCtrl:a,sceneCtrl:()=>l,unmount(){cancelAnimationFrame(_),u.forEach(p=>p()),c==null||c.destroy(),a.destroy(),l.dispose(),i.querySelectorAll(".deck-section").forEach(p=>{delete p.dataset.entered;const g=p.querySelector(".section-inner");g&&g.removeAttribute("style")}),i.hidden=!0}}}class SE extends tn{constructor(e=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=e,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new Ae(.5,.5),this.addEventListener("removed",function(){this.traverse(function(t){t.element instanceof t.element.ownerDocument.defaultView.Element&&t.element.parentNode!==null&&t.element.remove()})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this.center=e.center,this}}const no=new H,Rm=new Tt,Pm=new Tt,Lm=new H,Dm=new H;class ME{constructor(e={}){const t=this;let n,i,r,o;const a={objects:new WeakMap},l=e.element!==void 0?e.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.getSize=function(){return{width:n,height:i}},this.render=function(_,p){_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),p.parent===null&&p.matrixWorldAutoUpdate===!0&&p.updateMatrixWorld(),Rm.copy(p.matrixWorldInverse),Pm.multiplyMatrices(p.projectionMatrix,Rm),u(_,_,p),f(_)},this.setSize=function(_,p){n=_,i=p,r=n/2,o=i/2,l.style.width=_+"px",l.style.height=p+"px"};function c(_){_.isCSS2DObject&&(_.element.style.display="none");for(let p=0,g=_.children.length;p<g;p++)c(_.children[p])}function u(_,p,g){if(_.visible===!1){c(_);return}if(_.isCSS2DObject){no.setFromMatrixPosition(_.matrixWorld),no.applyMatrix4(Pm);const m=no.z>=-1&&no.z<=1&&_.layers.test(g.layers)===!0,v=_.element;v.style.display=m===!0?"":"none",m===!0&&(_.onBeforeRender(t,p,g),v.style.transform="translate("+-100*_.center.x+"%,"+-100*_.center.y+"%)translate("+(no.x*r+r)+"px,"+(-no.y*o+o)+"px)",v.parentNode!==l&&l.appendChild(v),_.onAfterRender(t,p,g));const y={distanceToCameraSquared:h(g,_)};a.objects.set(_,y)}for(let m=0,v=_.children.length;m<v;m++)u(_.children[m],p,g)}function h(_,p){return Lm.setFromMatrixPosition(_.matrixWorld),Dm.setFromMatrixPosition(p.matrixWorld),Lm.distanceToSquared(Dm)}function d(_){const p=[];return _.traverseVisible(function(g){g.isCSS2DObject&&p.push(g)}),p}function f(_){const p=d(_).sort(function(m,v){if(m.renderOrder!==v.renderOrder)return v.renderOrder-m.renderOrder;const y=a.objects.get(m).distanceToCameraSquared,x=a.objects.get(v).distanceToCameraSquared;return y-x}),g=p.length;for(let m=0,v=p.length;m<v;m++)p[m].element.style.zIndex=g-m}}}const wE={uniforms:{tDiffuse:{value:null},uTime:{value:0},uGrain:{value:.035},uEmergency:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uGrain;
    uniform float uEmergency;
    varying vec2 vUv;

    float rand(vec2 co) {
      return fract(sin(dot(co.xy, vec2(12.9898, 78.233))) * 43758.5453);
    }

    void main() {
      vec4 tex = texture2D(tDiffuse, vUv);
      float dist = distance(vUv, vec2(0.5));
      float vig = smoothstep(0.85, 0.25, dist);
      tex.rgb *= mix(0.65, 1.0, vig);

      float noise = (rand(vUv + fract(uTime)) - 0.5) * uGrain;
      tex.rgb += noise;

      // Emergency red edge pulse
      float edge = smoothstep(0.32, 0.72, dist);
      tex.rgb += vec3(0.45, 0.03, 0.06) * edge * uEmergency;

      gl_FragColor = tex;
    }
  `};function M0(){return{colliders:[{minX:-7.5,maxX:-5.5,minZ:1.4,maxZ:2.6},{minX:4.5,maxX:6.5,minZ:-4.6,maxZ:-3.4},{minX:-3.7,maxX:-2.3,minZ:-2.7,maxZ:-1.3},{minX:-9.6,maxX:-8.4,minZ:-8.6,maxZ:-7.4},{minX:8.4,maxX:9.6,minZ:-8.6,maxZ:-7.4},{minX:-9.6,maxX:-8.4,minZ:5.4,maxZ:6.6},{minX:8.4,maxX:9.6,minZ:5.4,maxZ:6.6}],entities:[{id:"car-1",name:"Approaching Car",category:"vehicle",position:{x:-16,y:.7,z:-3.2},velocity:{x:4.6,y:0,z:0},size:{w:3.4,h:1.4,d:1.8},isStatic:!1,isHazard:!0,actionable:1,cue:"Vehicle approaching crossing, stop now.",active:!0},{id:"bus-22",name:"Bus 22",category:"vehicle",position:{x:14,y:1.35,z:-6.2},velocity:{x:-2.2,y:0,z:0},size:{w:5.6,h:2.7,d:2.2},isStatic:!1,isHazard:!1,actionable:.78,cue:"Bus 22 arriving, doors 10 meters ahead.",active:!0},{id:"manhole",name:"Open Manhole",category:"hazard",position:{x:1.2,y:.08,z:7.5},velocity:{x:0,y:0,z:0},size:{w:1.3,h:.2,d:1.3},isStatic:!0,isHazard:!0,actionable:.96,cue:"Open kerb drop 1.5 meters ahead, step left.",active:!0},{id:"overhead-beam",name:"Low Overhead",category:"hazard",position:{x:-4.2,y:1.9,z:2.2},velocity:{x:0,y:0,z:0},size:{w:2.8,h:.5,d:.8},isStatic:!0,isHazard:!0,actionable:.94,cue:"Low overhead obstacle ahead, duck or veer right.",active:!0},{id:"stairs",name:"Stairs Down",category:"hazard",position:{x:3.8,y:-.35,z:4.2},velocity:{x:0,y:0,z:0},size:{w:2.6,h:.8,d:3},isStatic:!0,isHazard:!0,actionable:.92,cue:"Stairs descending ahead, slow down.",active:!0},{id:"ped-1",name:"Pedestrian",category:"pedestrian",position:{x:-2,y:.9,z:5},velocity:{x:.8,y:0,z:-1.1},size:{w:.7,h:1.75,d:.7},isStatic:!1,isHazard:!0,actionable:.72,cue:"Pedestrian crossing ahead left.",active:!0},{id:"ped-2",name:"Crowd Walker",category:"pedestrian",position:{x:2.2,y:.9,z:1.5},velocity:{x:-.7,y:0,z:.9},size:{w:.7,h:1.75,d:.7},isStatic:!1,isHazard:!0,actionable:.7,cue:"Crowd ahead, bear right.",active:!0},{id:"person-intent",name:"Approaching Person",category:"pedestrian",position:{x:.4,y:.9,z:3},velocity:{x:0,y:0,z:.8},size:{w:.75,h:1.8,d:.75},isStatic:!1,isHazard:!0,actionable:.82,intent:"waving",cue:"Person waving ahead, friendly intent.",active:!1},{id:"keys",name:"House Keys",category:"object",position:{x:-3,y:.86,z:-2},velocity:{x:0,y:0,z:0},size:{w:.35,h:.2,d:.35},isStatic:!0,isHazard:!1,actionable:.35,rememberedLocation:"on the bench table, 4 m left",cue:"Keys located on table ahead left.",active:!0},{id:"phone",name:"Phone",category:"object",position:{x:-6.3,y:.56,z:2},velocity:{x:0,y:0,z:0},size:{w:.3,h:.16,d:.3},isStatic:!0,isHazard:!1,actionable:.3,rememberedLocation:"on the left bench, 6 m west",cue:"Phone pinging on bench to your left.",active:!0},{id:"pills",name:"Medication Bottle",category:"object",position:{x:-2.7,y:.88,z:-1.8},velocity:{x:0,y:0,z:0},size:{w:.28,h:.32,d:.28},isStatic:!0,isHazard:!1,actionable:.28,rememberedLocation:"on the table next to keys",cue:"Medication bottle: Metformin 500mg.",active:!0},{id:"fire-alarm",name:"Fire Alarm Panel",category:"landmark",position:{x:8.2,y:1.4,z:-7.8},velocity:{x:0,y:0,z:0},size:{w:.6,h:.8,d:.4},isStatic:!0,isHazard:!1,actionable:.32,rememberedLocation:"on north-east pillar",cue:"Fire alarm panel.",active:!0},{id:"exit-door",name:"Exit Doorway",category:"exit",position:{x:0,y:1.4,z:-15.5},velocity:{x:0,y:0,z:0},size:{w:2.6,h:2.8,d:.6},isStatic:!0,isHazard:!1,actionable:.3,rememberedLocation:"north plaza exit",cue:"Emergency exit straight ahead, follow route.",active:!0},{id:"bench-1",name:"Plaza Bench",category:"landmark",position:{x:-6.5,y:.4,z:2},velocity:{x:0,y:0,z:0},size:{w:2,h:.8,d:.9},isStatic:!0,isHazard:!1,actionable:.25,rememberedLocation:"west walkway bench",active:!0},{id:"bus-stop",name:"Bus Stop Shelter",category:"landmark",position:{x:5.5,y:1.3,z:-4},velocity:{x:0,y:0,z:0},size:{w:2.2,h:2.6,d:1.3},isStatic:!0,isHazard:!1,actionable:.28,rememberedLocation:"east crossing shelter",active:!0}]}}function bE(s){const{colliders:e,entities:t}=M0(),n=document.createElement("canvas");n.className="sim-fallback-2d",s.appendChild(n);const i=n.getContext("2d");let r=!1,o=null,a=null,l=!1,c=0;const u=()=>{n.width=s.clientWidth||window.innerWidth,n.height=s.clientHeight||window.innerHeight};return u(),window.addEventListener("resize",u),{isWebGL:!1,colliders:e,entities:t,addDynamicObject(h){t.push(h)},setPrivacyShield(h){r=!!h},setLowPower(){},setEmergency(h){l=!!h},setRoute(h){o=h},highlightMemoryTarget(h){a=h},update(h,d,f,_){var b;c=(c+h*.9)%1;const p=n.width,g=n.height,m=Math.min(p,g)/42,v=p/2,y=g/2;i.fillStyle="#070B15",i.fillRect(0,0,p,g),i.strokeStyle=l?"rgba(255,92,108,0.18)":"rgba(0,229,195,0.1)",i.lineWidth=1;for(let T=-18;T<=18;T+=3)i.beginPath(),i.moveTo(v+T*m,y-18*m),i.lineTo(v+T*m,y+18*m),i.stroke();for(let T=-18;T<=18;T+=3)i.beginPath(),i.moveTo(v-18*m,y+T*m),i.lineTo(v+18*m,y+T*m),i.stroke();r&&(i.strokeStyle=`rgba(0,229,195,${(1-c)*.65})`,i.lineWidth=2,i.beginPath(),i.arc(v+d.x*m,y+d.z*m,c*16*m,0,Math.PI*2),i.stroke()),o!=null&&o.length&&(i.strokeStyle=l?"#FF5C6C":"#00E5C3",i.lineWidth=3,i.beginPath(),o.forEach((T,M)=>{const S=v+T.x*m,C=y+T.z*m;M===0?i.moveTo(S,C):i.lineTo(S,C)}),i.stroke()),a&&(i.strokeStyle="#8B7CFF",i.lineWidth=2,i.beginPath(),i.moveTo(v+d.x*m,y+d.z*m),i.lineTo(v+a.x*m,y+a.z*m),i.stroke());const x=(b=_==null?void 0:_.winner)==null?void 0:b.id;t.forEach(T=>{var O,F;if(!T.active)return;const M=v+T.position.x*m,S=y+T.position.z*m,C=T.id===x;i.strokeStyle=C?_.winner.isCritical?"#FF5C6C":"#FFB45E":"#00E5C3",i.lineWidth=C?2.5:1.2;const P=(((O=T.size)==null?void 0:O.w)||1)*m,U=(((F=T.size)==null?void 0:F.d)||1)*m;i.strokeRect(M-P/2,S-U/2,P,U),i.fillStyle=C?"#FFB45E":"#8FA0BC",i.font="10px monospace",i.fillText(T.name,M+P/2+4,S+3)});const E=v+d.x*m,w=y+d.z*m;i.save(),i.translate(E,w),i.rotate(-f),i.fillStyle="#00E5C3",i.beginPath(),i.moveTo(0,-10),i.lineTo(7,8),i.lineTo(-7,8),i.closePath(),i.fill(),i.restore()},dispose(){window.removeEventListener("resize",u),n.remove()}}}function EE(s,{reducedMotion:e=!1}={}){const{colliders:t,entities:n}=M0(),i=window.innerWidth<768;let r;try{r=new g0({antialias:!i,powerPreference:"high-performance"})}catch{return bE(s)}const o=Math.min(window.devicePixelRatio||1,2);r.setPixelRatio(o),r.setSize(s.clientWidth||window.innerWidth,s.clientHeight||window.innerHeight),r.setClearColor(263692,1),r.domElement.className="sim-canvas",s.appendChild(r.domElement);const a=new ME;a.setSize(s.clientWidth||window.innerWidth,s.clientHeight||window.innerHeight),a.domElement.className="sim-labels",s.appendChild(a.domElement);const l=new Q_;l.fog=new $c(263692,.055);const c=new ti(62,(s.clientWidth||window.innerWidth)/(s.clientHeight||window.innerHeight),.1,90),u=new x0(r),h=new y0(l,c),d=new Ts(new Ae(s.clientWidth||window.innerWidth,s.clientHeight||window.innerHeight),e?.15:.38,.4,.35),f=new v0(wE);f.uniforms.uGrain.value=e?0:.035;const _=new S0;u.addPass(h),u.addPass(d),u.addPass(f),u.addPass(_);const p=[],g=V=>(p.push(V),V);l.add(new MS(1451069,.45));const m=new zn,v=new zn;v.visible=!1,l.add(m),l.add(v);const y=g(new Vr(42,42));y.rotateX(-Math.PI/2);const x=g(new Hl({color:461589,roughness:.92,metalness:.1}));m.add(new Dt(y,x));const E=new bS(40,40,58819,1253947);E.position.y=.01,E.material.opacity=.25,E.material.transparent=!0,m.add(E);const w=g(new Vr(1.4,.45));w.rotateX(-Math.PI/2);const b=g(new un({color:58819,transparent:!0,opacity:.22})),T=new Fu(w,b,6),M=new tn;for(let V=0;V<6;V++)M.position.set(-5+V*2,.02,-3.2),M.updateMatrix(),T.setMatrixAt(V,M.matrix);m.add(T);const S=[[-9,-8],[9,-8],[-9,6],[9,6]],C=g(new Gi(1.1,4.4,1.1)),P=g(new Hl({color:791330,roughness:.8})),U=new Fu(C,P,S.length),O=g(new md(2.6,5.2,24,1,!0)),F=g(new un({color:58819,transparent:!0,opacity:.055,side:Nn,depthWrite:!1,blending:Ri})),z=new Fu(O,F,S.length),W=g(new fc(C)),D=g(new or({color:58819,transparent:!0,opacity:.55}));S.forEach(([V,K],he)=>{M.position.set(V,2.2,K),M.updateMatrix(),U.setMatrixAt(he,M.matrix);const de=new Eo(W,D);de.position.set(V,2.2,K),m.add(de),M.position.set(V,2.6,K),M.updateMatrix(),z.setMatrixAt(he,M.matrix)}),m.add(U),m.add(z);const q=g(new Gi(1.4,.8,1.4)),I=g(new Hl({color:1055278})),ne=new Dt(q,I);ne.position.set(-3,.4,-2),ne.add(new Eo(g(new fc(q)),D)),m.add(ne);const _e=i?600:1400,Se=new Float32Array(_e*3),J=new Float32Array(_e*3);for(let V=0;V<_e;V++){const K=(Math.random()-.5)*34,he=(Math.random()-.5)*34,de=.05+Math.random()*.25;Se[V*3]=K,Se[V*3+1]=de,Se[V*3+2]=he;const me=Math.max(0,1-Math.hypot(K,he)/22);J[V*3]=0,J[V*3+1]=.45+me*.45,J[V*3+2]=.55+me*.3}const oe=g(new Ut);oe.setAttribute("position",new Vt(Se,3)),oe.setAttribute("color",new Vt(J,3));const ae=g(new n0({size:.08,vertexColors:!0,transparent:!0,opacity:.55}));m.add(new i0(oe,ae));const ie=V=>{var G,Q,ce;const K=((G=V.size)==null?void 0:G.w)||.8,he=((Q=V.size)==null?void 0:Q.h)||.8,de=((ce=V.size)==null?void 0:ce.d)||.8,me=V.category==="pedestrian"?g(new dd(.28,1.05,4,10)):g(new Gi(K,he,de)),qe=g(new Hl({color:V.category==="exit"?928292:791590,emissive:V.id==="fire-alarm"?3869972:0,roughness:.7})),le=new Dt(me,qe);le.position.set(V.position.x,V.position.y,V.position.z);const ge=g(new Gi(K+.08,he+.08,de+.08)),Be=g(new fc(ge)),be=g(new or({color:58819,transparent:!0,opacity:.72})),re=new Eo(Be,be);le.add(re);const Ge=document.createElement("div");Ge.className="sim-entity-label",Ge.textContent=V.name;const Ve=new SE(Ge);Ve.position.set(0,he*.55+.25,0),le.add(Ve),m.add(le);const et=g(new To(.22,10,10)),B=g(new un({color:58819,transparent:!0,opacity:.15})),Z=new Dt(et,B);Z.position.set(V.position.x,.35,V.position.z),v.add(Z),V._mesh=le,V._boxMat=be,V._labelEl=Ge,V._blip=Z};n.forEach(ie);const ve=g(new Ho(.55,.72,32));ve.rotateX(-Math.PI/2);const we=g(new un({color:16757854,side:Nn,transparent:!0,opacity:0})),xe=new Dt(ve,we);m.add(xe);const ze=g(new Ut),Ie=g(new or({color:58819,transparent:!0,opacity:0})),ye=new Uc(ze,Ie);m.add(ye);const N=g(new Ut),He=g(new or({color:9141503,transparent:!0,opacity:0})),Le=new Uc(N,He);m.add(Le);const $=[0,.33,.66].map(V=>{const K=g(new Ho(.9,1,48));K.rotateX(-Math.PI/2);const he=g(new un({color:58819,side:Nn,transparent:!0,opacity:0})),de=new Dt(K,he);return de.userData.offset=V,v.add(de),de});let te=!1,Me=!1,ue=!1,L=null,A=null,k=0;const se=()=>{const V=s.clientWidth||window.innerWidth,K=s.clientHeight||window.innerHeight,he=Math.min(window.devicePixelRatio||1,Me?1:2);c.aspect=V/K,c.updateProjectionMatrix(),r.setPixelRatio(he),r.setSize(V,K,!1),u.setSize(V,K),d.setSize(V,K),a.setSize(V,K)};return window.addEventListener("resize",se),{isWebGL:!0,colliders:t,entities:n,addDynamicObject(V){n.push(V),ie(V)},setPrivacyShield(V){te=!!V,m.visible=!te,v.visible=te,a.domElement.style.opacity=te?"0.15":"1"},setLowPower(V){Me=!!V,se()},setEmergency(V){ue=!!V,Ie.color.setHex(ue?16735340:58819)},setRoute(V){if(A=V,!(V!=null&&V.length)){Ie.opacity=0;return}const K=[];V.forEach(he=>K.push(he.x,.08,he.z)),ze.setAttribute("position",new dt(K,3)),Ie.opacity=.92},highlightMemoryTarget(V){L=V,He.opacity=V?.9:0},update(V,K,he,de,me){var ge,Be;k+=V,f.uniforms.uTime.value=k,f.uniforms.uEmergency.value=ue?.45+.35*Math.sin(k*8):0,c.position.set(K.x,K.y,K.z),c.rotation.order="YXZ",c.rotation.y=he,c.rotation.x=de;const qe=(ge=me==null?void 0:me.winner)==null?void 0:ge.id,le=!!((Be=me==null?void 0:me.winner)!=null&&Be.isCritical);for(let be=0;be<n.length;be++){const re=n[be];if(re._mesh&&(re._mesh.visible=re.active),re._blip&&(re._blip.visible=re.active),!re.active)continue;re.isStatic||(re.position.x+=(re.velocity.x||0)*V,re.position.z+=(re.velocity.z||0)*V,re.id==="car-1"&&re.position.x>18&&(re.position.x=-18),re.id==="bus-22"&&re.position.x<-18&&(re.position.x=18),re.category==="pedestrian"&&(Math.abs(re.position.x)>10&&(re.velocity.x*=-1),Math.abs(re.position.z)>10&&(re.velocity.z*=-1)));const Ge=Math.hypot(re.position.x-K.x,re.position.z-K.z);if(re._mesh){const Ve=re.category==="pedestrian"&&!e?Math.abs(Math.sin(k*6+be))*.06:0;re._mesh.position.set(re.position.x,re.position.y+Ve,re.position.z);const et=re.id===qe;re._boxMat&&(re._boxMat.color.setHex(et?le?16735340:16757854:58819),re._boxMat.opacity=Ge<20?et?1:.45:.12),re._labelEl&&(re._labelEl.textContent=`${re.name} · ${Ge.toFixed(1)}m`,re._labelEl.classList.toggle("is-winner",et),re._labelEl.classList.toggle("is-critical",et&&le),re._labelEl.style.opacity=Ge<16?"1":"0")}if(re._blip&&te){re._blip.position.set(re.position.x,.35,re.position.z);const Ve=Math.max(.1,1-Math.abs(k*7%16-Ge)/2.2);re._blip.material.opacity=Ve,re._blip.material.color.setHex(re.id===qe?16757854:58819)}}if(me!=null&&me.winner){const be=n.find(re=>re.id===qe);if(be){xe.position.set(be.position.x,.06,be.position.z);const re=e?1.1:.9+Math.sin(k*6)*.25;xe.scale.set(re,re,1),we.color.setHex(le?16735340:16757854),we.opacity=.85}}else we.opacity=0;if(L&&N.setAttribute("position",new dt([K.x,.25,K.z,L.x,L.y+.2,L.z],3)),A!=null&&A.length){const be=[K.x,.08,K.z];A.forEach(re=>be.push(re.x,.08,re.z)),ze.setAttribute("position",new dt(be,3))}te&&$.forEach(be=>{const re=(k*.45+be.userData.offset)%1,Ge=.4+re*16;be.position.set(K.x,.08,K.z),be.scale.set(Ge,Ge,1),be.material.opacity=(1-re)*.65}),Me||e?r.render(l,c):u.render(),a.render(l,c)},dispose(){window.removeEventListener("resize",se);for(const V of p)typeof V.dispose=="function"&&V.dispose();u.dispose(),r.dispose(),r.domElement.remove(),a.domElement.remove()}}}const Xl=1.66,Ku=.42;function TE({canvasEl:s,joystickEl:e,colliders:t,onManualInput:n,reducedMotion:i}){const r={x:0,y:Xl,z:14},o={x:0,z:0};let a=0,l=-.04,c=0,u=!1,h=0;const d=[{x:0,z:8},{x:-3.2,z:1.5},{x:-3,z:-6.5},{x:2.8,z:-8.5},{x:4.5,z:1.5},{x:0,z:11.5}],f=new Set,_={x:0,y:0};let p=!1,g=0,m=0,v=null;const y=()=>{u&&(u=!1,n==null||n())},x=C=>{if(C.target&&["INPUT","TEXTAREA","SELECT"].includes(C.target.tagName))return;const P=C.key.toLowerCase();["w","a","s","d","q","e","arrowup","arrowdown","arrowleft","arrowright"].includes(P)&&(f.add(P),y())},E=C=>{f.delete(C.key.toLowerCase())},w=C=>{if(C.target===s){if(C.pointerType==="touch"){C.clientX>window.innerWidth*.38&&(v=C.pointerId,g=C.clientX,m=C.clientY);return}p=!0,g=C.clientX,m=C.clientY}},b=C=>{if(C.pointerType==="touch"){if(C.pointerId===v){const O=C.clientX-g,F=C.clientY-m;g=C.clientX,m=C.clientY,a-=O*.0045,l=Math.max(-.55,Math.min(.45,l-F*.0035))}return}if(!p)return;const P=C.clientX-g,U=C.clientY-m;g=C.clientX,m=C.clientY,a-=P*.004,l=Math.max(-.55,Math.min(.45,l-U*.003))},T=C=>{C.pointerId===v&&(v=null),p=!1};window.addEventListener("keydown",x),window.addEventListener("keyup",E),window.addEventListener("pointerdown",w),window.addEventListener("pointermove",b,{passive:!0}),window.addEventListener("pointerup",T);let M=()=>{};if(e){const C=e.querySelector(".joystick-knob");let P=null;const U=(W,D)=>{const q=e.getBoundingClientRect(),I=q.left+q.width/2,ne=q.top+q.height/2,_e=q.width*.36,Se=W-I,J=D-ne,oe=Math.hypot(Se,J),ae=Math.min(oe,_e),ie=Math.atan2(J,Se),ve=oe>0?Math.cos(ie)*(ae/_e):0,we=oe>0?Math.sin(ie)*(ae/_e):0;_.x=ve,_.y=we,C&&(C.style.transform=`translate(${ve*_e}px, ${we*_e}px)`)},O=W=>{var D;W.stopPropagation(),P=W.pointerId,(D=e.setPointerCapture)==null||D.call(e,W.pointerId),y(),U(W.clientX,W.clientY)},F=W=>{W.pointerId===P&&U(W.clientX,W.clientY)},z=W=>{W.pointerId===P&&(P=null,_.x=0,_.y=0,C&&(C.style.transform=""))};e.addEventListener("pointerdown",O),e.addEventListener("pointermove",F),e.addEventListener("pointerup",z),e.addEventListener("pointercancel",z),M=()=>{e.removeEventListener("pointerdown",O),e.removeEventListener("pointermove",F),e.removeEventListener("pointerup",z),e.removeEventListener("pointercancel",z)}}const S=(C,P)=>{let U=Math.max(-17.5,Math.min(17.5,C)),O=Math.max(-17.5,Math.min(17.5,P));for(let F=0;F<t.length;F++){const z=t[F],W=Math.max(z.minX,Math.min(U,z.maxX)),D=Math.max(z.minZ,Math.min(O,z.maxZ)),q=U-W,I=O-D,ne=q*q+I*I;if(ne<Ku*Ku){const _e=Math.sqrt(ne)||.001,Se=Ku-_e;U+=q/_e*Se,O+=I/_e*Se}}return{x:U,z:O}};return{position:r,velocity:o,getYaw:()=>a,getPitch:()=>l,isAutoTour:()=>u,setAutoTour(C){u=!!C,u&&(h=0)},teleport(C,P,U=a){r.x=C,r.z=P,r.y=Xl,o.x=0,o.z=0,a=U},update(C){const P=Math.min(C,.05);let U=0,O=0,F=0;if(u){const ze=d[h],Ie=ze.x-r.x,ye=ze.z-r.z;if(Math.hypot(Ie,ye)<1.1)h=(h+1)%d.length;else{let Le=Math.atan2(-Ie,-ye)-a;for(;Le>Math.PI;)Le-=Math.PI*2;for(;Le<-Math.PI;)Le+=Math.PI*2;a+=Le*Math.min(1,P*2.5),U=.72}}else(f.has("w")||f.has("arrowup"))&&(U+=1),(f.has("s")||f.has("arrowdown"))&&(U-=1),f.has("d")&&(O+=1),f.has("a")&&(O-=1),(f.has("q")||f.has("arrowleft"))&&(F+=1),(f.has("e")||f.has("arrowright"))&&(F-=1),Math.abs(_.y)>.05&&(U=-_.y),Math.abs(_.x)>.05&&(O=_.x);a+=F*1.9*P;const z=-Math.sin(a),W=-Math.cos(a),D=Math.cos(a),q=-Math.sin(a),I=4.4,ne=Math.hypot(U,O),_e=ne>1?U/ne:U,Se=ne>1?O/ne:O,J=(z*_e+D*Se)*I,oe=(W*_e+q*Se)*I,ae=1-Math.exp(-10*P);o.x+=(J-o.x)*ae,o.z+=(oe-o.z)*ae;const ie=r.x+o.x*P,ve=r.z+o.z*P,we=S(ie,ve);r.x=we.x,r.z=we.z;const xe=Math.hypot(o.x,o.z);!i&&xe>.2?(c+=P*xe*2.4,r.y=Xl+Math.sin(c)*.032):r.y+=(Xl-r.y)*.15},dispose(){window.removeEventListener("keydown",x),window.removeEventListener("keyup",E),window.removeEventListener("pointerdown",w),window.removeEventListener("pointermove",b),window.removeEventListener("pointerup",T),M()}}}const es={salienceThreshold:.36,criticalImminence:.78,speechCooldownMs:3800,entityCooldownMs:8e3,perceptionRangeM:22};function io(s,e,t){return Math.max(e,Math.min(t,s))}function AE(s){const e=s*180/Math.PI;return Math.abs(e)<=22?"ahead":e>22&&e<=68?"ahead-right":e>68&&e<=115?"right":e<-22&&e>=-68?"ahead-left":e<-68&&e>=-115?"left":"behind"}function CE(){let s=0,e=0,t=0,n=0,i=-1/0,r=0,o=72,a=!1,l=null;const c=new Map,u=[],h=[],d=[],f=new Map,_=(p,g,m,v)=>{(p.category==="object"||p.category==="landmark"||p.category==="exit")&&f.set(p.id,{id:p.id,name:p.name,position:{...p.position},dist:g.toFixed(1),bearing:m,locationText:p.rememberedLocation||`${g.toFixed(1)} m ${m}`,seenAt:v})};return{setEmergencyMode(p){a=!!p},setNavCue(p){l=p},seedMemories(p){const g=Date.now();p.forEach(m=>{m.rememberedLocation&&f.set(m.id,{id:m.id,name:m.name,position:{...m.position},dist:"4.0",bearing:"left",locationText:m.rememberedLocation,seenAt:g-12e4})})},rememberDroppedObject(p){const g=Date.now();f.set(p.id,{id:p.id,name:p.name,position:{...p.position},dist:"0.5",bearing:"ahead",locationText:`dropped near (${p.position.x.toFixed(1)}m, ${p.position.z.toFixed(1)}m)`,seenAt:g})},queryMemory(p){const g=(p||"").trim().toLowerCase();if(!g)return null;const m=Date.now();for(const v of f.values())if(v.name.toLowerCase().includes(g)||v.id.toLowerCase().includes(g)||g.includes(v.id.replace(/-\d+$/,""))){const y=Math.max(0,Math.round((m-v.seenAt)/6e4)),x=y===0?"just now":`${y} min ago`;return{...v,answer:`${v.name.toLowerCase()}: ${v.locationText}, seen ${x}`}}return null},getMemories:()=>Array.from(f.values()),tick({playerPos:p,playerYaw:g,playerVel:m,entities:v,now:y=performance.now()}){var F,z;const x=-Math.sin(g),E=-Math.cos(g),w=Math.cos(g),b=-Math.sin(g),T=[];let M=0;for(let W=0;W<v.length;W++){const D=v[W];if(!D.active)continue;const q=D.position.x-p.x,I=D.position.z-p.z,ne=Math.hypot(q,I);if(ne>es.perceptionRangeM)continue;const _e=ne>.001?1/ne:1,Se=q*_e,J=I*_e,oe=io(Se*x+J*E,-1,1),ae=Se*w+J*b,ie=Math.atan2(ae,oe),ve=AE(ie),we=((m==null?void 0:m.x)||0)-(((F=D.velocity)==null?void 0:F.x)||0),xe=((m==null?void 0:m.z)||0)-(((z=D.velocity)==null?void 0:z.z)||0),ze=we*Se+xe*J,Ie=Math.max(.35,ze),ye=ne/Ie;let N=io(1/(1+ye*.42),0,1);D.isHazard&&ne<4.5&&(N=Math.max(N,io(1-ne/5.2,.25,.98))),D.forceSalience&&(N=Math.max(N,D.forceSalience)),a&&D.category==="exit"&&(N=Math.max(N,.92));const He=a&&D.category==="exit"?1:D.actionable??.4,Le=c.get(D.id)??-1/0,$=y-Le,te=$<es.entityCooldownMs?io(1-$/es.entityCooldownMs,.15,.92):0,Me=io(N*He*(1-te),0,1);N>M&&D.isHazard&&(M=N),_(D,ne,ve,Date.now()),T.push({id:D.id,name:D.name,category:D.category,dist:ne,bearing:ve,relAngle:ie,imminence:N,actionability:He,redundancy:te,salience:Me,isCritical:N>=es.criticalImminence&&D.isHazard,cue:D.cue||`${D.name} ${ne.toFixed(1)}m ${ve}`})}T.sort((W,D)=>D.salience-W.salience);const S=T[0]||null;if(e+=Math.min(T.length,3),y-r>750&&T.length>0){r=y;const W=Math.min(3,T.length);for(let D=0;D<W;D++){const q=T[D];n++,h.unshift(`${q.name} · ${q.dist.toFixed(1)}m ${q.bearing}`)}h.length>14&&(h.length=14)}const C=a?118+Math.sin(y*.006)*5:72+M*34+Math.sin(y*.0025)*2.2;o+=(C-o)*.12;let P={decision:"SILENT",winner:S,spokenLine:null,haptic:null,reason:S?"below salience threshold":"clear path"};const U=y-i>=es.speechCooldownMs||!!(S!=null&&S.isCritical);if(S&&S.salience>=es.salienceThreshold){c.set(S.id,y);const W=io(.45+S.salience*.55,.4,1),D={relAngle:S.relAngle,intensity:W,pattern:S.isCritical?[90,40,90]:[55],bearing:S.bearing};U?(i=y,s++,P={decision:"SPOKE",winner:S,spokenLine:S.cue,haptic:D,reason:`salience ${S.salience.toFixed(2)} >= ${es.salienceThreshold}`},d.unshift(S.cue),d.length>8&&(d.length=8)):(t++,P={decision:"HAPTIC",winner:S,spokenLine:null,haptic:D,reason:"speech rate-limited; haptic pulse sent"}),u.unshift({ts:new Date().toLocaleTimeString([],{hour12:!1,hour:"2-digit",minute:"2-digit",second:"2-digit"}),entity:S.name,dist:`${S.dist.toFixed(1)}m`,bearing:S.bearing,salience:S.salience.toFixed(2),decision:P.decision,reason:P.reason})}else if(l&&U){i=y,s++;const W=l.line,D={relAngle:l.relAngle,intensity:.5,pattern:[40],bearing:l.bearing};l=null,P={decision:"SPOKE",winner:S,spokenLine:W,haptic:D,reason:"navigation waypoint cue"},d.unshift(W),d.length>8&&(d.length=8),u.unshift({ts:new Date().toLocaleTimeString([],{hour12:!1,hour:"2-digit",minute:"2-digit",second:"2-digit"}),entity:"Route Guidance",dist:"-",bearing:D.bearing,salience:"0.68",decision:"SPOKE",reason:"turn-by-turn cue"})}else S?(t++,Math.random()<.18&&u.unshift({ts:new Date().toLocaleTimeString([],{hour12:!1,hour:"2-digit",minute:"2-digit",second:"2-digit"}),entity:S.name,dist:`${S.dist.toFixed(1)}m`,bearing:S.bearing,salience:S.salience.toFixed(2),decision:"SILENT",reason:S.redundancy>.3?"redundant / on cooldown":"low imminence x actionability"})):t++;u.length>100&&(u.length=100);const O=n>0?Math.max(0,Math.min(99.9,(n-s)/n*100)):98;return{entities:T.slice(0,7),winner:S,action:P,heartRate:Math.round(o),stats:{spokenCount:s,detectedCount:e,keptSilentCount:t,narratorUtterances:n,attentionSaved:O},silenceLog:u,narratorFeed:h,sentinelFeed:d}}}}function RE(){let s=0,e=14,t=0,n=.12,i=0,r=!1,o=0,a=null;const l=new Map,c=(u,h)=>u.filter(f=>f.isStatic&&Math.hypot(f.position.x-h.x,f.position.z-h.z)<9.5).map(f=>f.id).sort().slice(0,3).join("|");return{reset(u={x:0,z:14},h=0){s=u.x,e=u.z,t=(-h*180/Math.PI+360)%360,n=.08,i=0,r=!0,l.clear()},ingestCameraDepth(u){a=u},update(u,h,d,f,_=performance.now()){const p=Math.hypot(u.x-s,u.z-e);i+=Math.min(p,.5),n=Math.min(2.4,n+Math.min(p,.25)*.035);const g=_*7e-4;s=u.x+Math.cos(g)*n*.35,e=u.z+Math.sin(g)*n*.35,t=Math.round((-h*180/Math.PI+360)%360),!r&&i>.2&&(r=!0);let m=!1;const v=c(f,u);if(v){const y=l.get(v);y&&_-y.time>9e3&&n>.45?(n=.06,s=u.x,e=u.z,m=!0,o=_,y.time=_):y||l.set(v,{x:u.x,z:u.z,time:_})}return{x:s,z:e,headingDeg:t,driftM:n,locked:r,loopClosed:m,recentlyClosed:_-o<2500,keyframeCount:l.size,externalDepthHint:a}},forceRelocalize(u){n=.04,s=u.x,e=u.z,r=!0,o=performance.now()}}}function PE({beltContainer:s,countEl:e,onToast:t}){let n=0,i=null,r=null;const o=[];if(s){s.innerHTML="";for(let l=0;l<8;l++){const u=(l*45-90)*Math.PI/180,h=50+Math.cos(u)*38,d=50+Math.sin(u)*38,f=document.createElement("span");f.className="belt-node",f.style.left=`${h}%`,f.style.top=`${d}%`,f.title=`Actuator ${l+1}`,s.appendChild(f),o.push(f)}}const a=()=>{e&&(e.textContent=`vibrating ${n}`)};return{getPulseCount:()=>n,pulse(l=0,c=.7,u=[55]){var _;n++,a();const h=(l/(Math.PI*2)+1)%1,d=Math.round(h*8)%8,f=o[d];if(f&&(f.classList.add("is-firing"),f.classList.toggle("is-urgent",c>.8),window.setTimeout(()=>{f.classList.remove("is-firing","is-urgent")},320)),typeof navigator<"u"&&typeof navigator.vibrate=="function")try{navigator.vibrate(u)}catch{}if(r)try{const p=new Uint8Array([d,Math.round(c*255)]);(_=r.writeValueWithoutResponse)==null||_.call(r,p)}catch{}},async pairBluetoothBelt(){if(typeof navigator>"u"||!navigator.bluetooth)return t==null||t("Web Bluetooth unsupported in this browser — using phone vibrate + 8-node belt HUD"),!1;try{return i=await navigator.bluetooth.requestDevice({acceptAllDevices:!0,optionalServices:["generic_access"]}),t==null||t(`Paired haptic belt: ${i.name||"Sentinel Belt"}`),!0}catch(l){return t==null||t(`Bluetooth pairing cancelled (${(l==null?void 0:l.message)||"no device selected"})`),!1}},dispose(){var l;(l=i==null?void 0:i.gatt)!=null&&l.connected&&i.gatt.disconnect(),i=null,r=null}}}function LE({onCommand:s,onStatus:e,onToast:t}){let n=!1,i=null,r=!1;const o=typeof window<"u"&&"speechSynthesis"in window,a=typeof window<"u"&&(window.SpeechRecognition||window.webkitSpeechRecognition);return{speak:(u,{force:h=!1}={})=>{if(!(!u||n&&!h||!o))try{window.speechSynthesis.cancel();const d=new SpeechSynthesisUtterance(u);d.rate=1.08,d.pitch=1,d.volume=.92,window.speechSynthesis.speak(d)}catch{}},toggleListening:()=>{if(!a)return t==null||t("Voice recognition unsupported in this browser — use keys 1-9, V, or the command buttons."),!1;if(r&&i)return i.stop(),r=!1,e==null||e(!1),!1;try{return i=new a,i.lang="en-US",i.interimResults=!1,i.maxAlternatives=1,i.onstart=()=>{r=!0,e==null||e(!0),t==null||t('Listening… try "where are my keys", "run demo 6", "guide me", "start navigation", "emergency"')},i.onresult=u=>{var d,f,_,p,g;const h=((g=(p=(_=(f=(d=u.results)==null?void 0:d[0])==null?void 0:f[0])==null?void 0:_.transcript)==null?void 0:p.toLowerCase())==null?void 0:g.trim())||"";t==null||t(`Heard: "${h}"`),s==null||s(h)},i.onerror=u=>{r=!1,e==null||e(!1),t==null||t(`Voice input unavailable (${(u==null?void 0:u.error)||"mic blocked"})`)},i.onend=()=>{r=!1,e==null||e(!1)},i.start(),!0}catch{return r=!1,e==null||e(!1),t==null||t("Could not start SpeechRecognition."),!1}},setMuted(u){n=!!u,n&&o&&window.speechSynthesis.cancel()},isMuted:()=>n,dispose(){if(o&&window.speechSynthesis.cancel(),i&&r)try{i.stop()}catch{}}}}function DE({overlayEl:s,videoEl:e,canvasEl:t,statusEl:n,closeBtn:i,onDepth:r,onClose:o}){let a=!1,l=null,c=null,u=0,h=[],d=2.6,f=!1;const _=t==null?void 0:t.getContext("2d"),p=()=>{if(!a||!_||!t)return;const v=t.width,y=t.height;if(_.clearRect(0,0,v,y),!f&&e&&e.readyState>=2)_.drawImage(e,0,0,v,y);else{_.fillStyle="#080e1c",_.fillRect(0,0,v,y),_.strokeStyle="rgba(0, 229, 195, 0.14)";for(let w=0;w<v;w+=24)_.beginPath(),_.moveTo(w,0),_.lineTo(w,y),_.stroke();_.fillStyle="rgba(143, 160, 188, 0.55)",_.font="10px Consolas, monospace",_.fillText("SIMULATED CAMERA + MiDaS DEPTH",10,y-10)}const x=10,E=_.createLinearGradient(0,0,0,y);E.addColorStop(0,"#FFB45E"),E.addColorStop(.5,"#00E5C3"),E.addColorStop(1,"#8B7CFF"),_.fillStyle=E,_.globalAlpha=.72,_.fillRect(v-x-4,8,x,y-16),_.globalAlpha=1,h.forEach((w,b)=>{const[T,M,S,C]=w.box,P=T*(v-18),U=M*y,O=S*(v-18),F=C*y;_.strokeStyle=b===0?"#FFB45E":"#00E5C3",_.lineWidth=1.6,_.strokeRect(P,U,O,F);const z=`${w.label} ${Math.round(w.conf*100)}% · ${w.depthM}m`;_.fillStyle="rgba(7, 11, 21, 0.85)",_.fillRect(P,Math.max(0,U-15),Math.min(v-P,z.length*6.2+8),14),_.fillStyle=b===0?"#FFB45E":"#00E5C3",_.font="10px Consolas, monospace",_.fillText(z,P+4,Math.max(10,U-4))})},g=()=>{a=!1,window.clearInterval(u),l&&(l.getTracks().forEach(v=>v.stop()),l=null),e&&(e.srcObject=null),c&&(c.terminate(),c=null),s&&(s.hidden=!0),o==null||o()};return i&&i.addEventListener("click",g),{start:async()=>{var v;if(a)return g(),!1;if(a=!0,s&&(s.hidden=!1),n&&(n.textContent="REAL ROOM · YOLOV8 MODEL LOADING…"),(v=navigator.mediaDevices)!=null&&v.getUserMedia)try{l=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment",width:{ideal:320},height:{ideal:240}},audio:!1}),f=!1,e&&(e.srcObject=l,await e.play().catch(()=>{}))}catch{f=!0}else f=!0;try{c=new Worker(new URL("/assets/ml-worker-BcDGir8U.js",import.meta.url),{type:"module"}),c.onmessage=y=>{if(!a)return;const x=y.data;x.type==="ready"?n&&(n.textContent=x.simulated?"REAL ROOM · ON-DEVICE STREAM ACTIVE":"REAL ROOM · YOLOV8 + MiDaS LIVE"):x.type==="result"&&(h=x.detections||[],d=x.meanDepthM||2.6,r==null||r(d))},c.postMessage({type:"init"})}catch{n&&(n.textContent="REAL ROOM · LOCAL DETECTION STREAM")}return u=window.setInterval(()=>{a&&(c&&c.postMessage({type:"infer"}),p())},120),!0},stop:g,isActive:()=>a,dispose(){i&&i.removeEventListener("click",g),g()}}}const IE={1:{id:1,title:"01 // CROSSING WITH APPROACHING VEHICLE",timeline:"Player nears zebra crossing while vehicle accelerates from the left.",summary:'Salience spikes above threshold; Sentinel delivers one urgent pulse + "Vehicle approaching crossing, stop now."'},2:{id:2,title:"02 // OPEN MANHOLE & KERB DROP",timeline:"Unguarded ground drop directly in walking path at 1.5 m.",summary:"Depth map flags sudden negative elevation; directional left-step cue averts fall."},3:{id:3,title:"03 // CROWD CONVERGENCE AHEAD",timeline:"Multiple pedestrians cross through the central plaza corridor.",summary:"Low-threat walkers remain silent; only the converging blocker triggers a gentle bear-right pulse."},4:{id:4,title:"04 // LOW OVERHEAD OBSTACLE",timeline:"Head-height beam overhangs the west walkway — invisible to canes.",summary:"MiDaS upper-frame depth detects overhang at 1.9 m height and warns before impact."},5:{id:5,title:"05 // UNMARKED STAIRS DOWN",timeline:"Descending stairwell ahead on the east path.",summary:"Ground-plane slope discontinuity fires early deceleration cue."},6:{id:6,title:"06 // BUS 22 ARRIVAL",timeline:"Bus 22 pulls up to the crossing shelter, doors 10 m ahead.",summary:"Non-urgent transit cue surfaces cleanly once; background clutter stays silent."},7:{id:7,title:"07 // FIND MY KEYS (MEMORY PALACE)",timeline:"Querying spatial memory for last-seen keys on the table.",summary:'Memory Palace recalls "on the bench table, 4 m left" and draws a violet path in 3D.'},8:{id:8,title:"08 // BODY-LANGUAGE INTENT READ",timeline:"Person approaches briskly — Sentinel classifies waving / friendly vs. hostile posture.",summary:"Intent cue informs the user without alarming false positives."},9:{id:9,title:"09 // SLAM-LITE RE-LOCALIZATION",timeline:"Simulated odometry drift corrected via place-memory loop closure.",summary:"Static landmark signature snaps drift back to 0.04 m with LOOP CLOSED confirmation."}};function NE({world:s,player:e,brain:t,slam:n,haptics:i,voice:r,titleCardEl:o,onToast:a,onEmergencyChange:l,onMemoryHighlight:c,reducedMotion:u}){let h=!1,d=!1,f=0,_=null,p=0,g=null,m=0,v=0;const y=P=>{o&&(o.querySelector(".sc-title").textContent=P.title,o.querySelector(".sc-timeline").textContent=P.timeline,o.querySelector(".sc-summary").textContent=P.summary,o.hidden=!1,window.clearTimeout(v),u||Et.fromTo(o,{opacity:0,y:18,clipPath:"inset(0 0 100% 0)"},{opacity:1,y:0,clipPath:"inset(0 0 0% 0)",duration:.45,ease:"power3.out"}),v=window.setTimeout(()=>{o.hidden=!0},4600))},x=()=>{const P=s.entities.find(U=>U.id==="person-intent");P&&(P.active=!1),s.entities.forEach(U=>{delete U.forceSalience})},E=P=>{const U=IE[P];if(!U)return;e.setAutoTour(!1),x(),y(U);const O=F=>s.entities.find(z=>z.id===F);switch(P){case 1:{e.teleport(0,1.8,0);const F=O("car-1");F&&(F.position={x:-8.5,y:.7,z:-3.2},F.velocity={x:4.8,y:0,z:0},F.forceSalience=.96);break}case 2:{e.teleport(1.1,11.2,0);const F=O("manhole");F&&(F.forceSalience=.94);break}case 3:{e.teleport(0,7,0);const F=O("ped-1"),z=O("ped-2");F&&(F.position={x:-1.4,y:.9,z:3.6},F.forceSalience=.82),z&&(z.position={x:1.6,y:.9,z:2.8});break}case 4:{e.teleport(-4.2,5.4,0);const F=O("overhead-beam");F&&(F.forceSalience=.92);break}case 5:{e.teleport(3.8,7.6,0);const F=O("stairs");F&&(F.forceSalience=.9);break}case 6:{e.teleport(3.8,2.2,-.35);const F=O("bus-22");F&&(F.position={x:9.5,y:1.35,z:-6.2},F.velocity={x:-2,y:0,z:0},F.forceSalience=.85),a==null||a("Bus 22 — arriving in 2 min · doors 10 m ahead");break}case 7:{e.teleport(-.4,2.5,.52);const F=t.queryMemory("keys");F&&(s.highlightMemoryTarget(F.position),c==null||c(F),r.speak(`Keys found: ${F.locationText}`),a==null||a(`Memory Palace: ${F.answer}`));break}case 8:{e.teleport(.4,7.5,0);const F=O("person-intent");F&&(F.active=!0,F.position={x:.4,y:.9,z:3.4},F.velocity={x:0,y:0,z:.85},F.intent="waving",F.cue="Person approaching ahead, waving — friendly intent.",F.forceSalience=.88);break}case 9:{n.forceRelocalize(e.position),a==null||a("LOOP CLOSED — drift snapped to 0.04 m via place memory"),r.speak("Position re-localized via place memory.");break}}},w=()=>{if(h=!h,h){const P=[{x:0,z:3},{x:0,z:-3},{x:2.5,z:-6},{x:0,z:-14.5}];s.setRoute(P),t.setNavCue({line:"Navigation active: head straight 8 meters toward crossing.",relAngle:0,bearing:"ahead"}),a==null||a("Turn-by-turn navigation ON — follow teal ground route")}else d||s.setRoute(null),a==null||a("Navigation OFF");return h},b=()=>{if(d=!d,t.setEmergencyMode(d),s.setEmergency(d),l==null||l(d),d){s.setRoute([{x:0,z:-15.5}]),r.speak("Fire alarm! Follow bright route straight to nearest exit.",{force:!0}),a==null||a("EMERGENCY MODE ACTIVE — routing to North Exit");try{const P=window.AudioContext||window.webkitAudioContext;if(P){_=new P;const U=()=>{if(!_||!d)return;const O=_.createOscillator(),F=_.createGain();O.type="sawtooth",O.frequency.setValueAtTime(880,_.currentTime),F.gain.setValueAtTime(.06,_.currentTime),F.gain.exponentialRampToValueAtTime(.001,_.currentTime+.25),O.connect(F),F.connect(_.destination),O.start(),O.stop(_.currentTime+.26)};U(),p=window.setInterval(U,900)}}catch{}}else window.clearInterval(p),_&&(_.close().catch(()=>{}),_=null),h||s.setRoute(null),a==null||a("Emergency Mode cleared");return d},T=()=>{const P=`dropped-${Date.now()}`,U={x:Number((e.position.x-Math.sin(e.getYaw())*.9).toFixed(2)),y:.25,z:Number((e.position.z-Math.cos(e.getYaw())*.9).toFixed(2))},O={id:P,name:"Dropped Parcel",category:"object",position:U,velocity:{x:0,y:0,z:0},size:{w:.4,h:.3,d:.4},isStatic:!0,isHazard:!1,actionable:.3,rememberedLocation:`dropped at (${U.x}m, ${U.z}m)`,cue:"Dropped parcel logged in Memory Palace.",active:!0};s.addDynamicObject(O),t.rememberDroppedObject(O),a==null||a(`Memory Palace: logged Dropped Parcel at (${U.x}m, ${U.z}m)`),r.speak("Dropped parcel remembered.")},M=()=>{const P=[{label:"OBJECT SCAN",result:"Stainless tumbler, 0.8 m ahead on table."},{label:"CURRENCY SCAN",result:"500 INR note detected — verified texture & watermark."},{label:"MEDICATION LABEL",result:"Metformin 500mg · Take 1 tablet after dinner."}],U=P[f%P.length];f=(f+1)%P.length,a==null||a(`${U.label}: ${U.result}`),r.speak(U.result),i.pulse(0,.55,[45])},S=()=>{const P=s.entities.find(W=>W.id==="phone");if(!P)return;const U=P.position.x-e.position.x,O=P.position.z-e.position.z,F=Math.hypot(U,O).toFixed(1),z=Math.atan2(U,-O)-e.getYaw();i.pulse(z,.9,[80,40,80]),s.highlightMemoryTarget(P.position),a==null||a(`Clap-whistle matched! Phone pinging ${F} m away.`),r.speak(`Phone pinging ${F} meters away.`);try{const W=window.AudioContext||window.webkitAudioContext;if(W){const D=new W,q=D.createOscillator(),I=D.createGain();q.type="sine",q.frequency.setValueAtTime(1320,D.currentTime),q.frequency.exponentialRampToValueAtTime(660,D.currentTime+.35),I.gain.setValueAtTime(.08,D.currentTime),I.gain.exponentialRampToValueAtTime(.001,D.currentTime+.38),q.connect(I),I.connect(D.destination),q.start(),q.stop(D.currentTime+.4),window.setTimeout(()=>D.close().catch(()=>{}),500)}}catch{}};return{runScenario:E,toggleNavigation:w,toggleEmergency:b,dropCarriedObject:T,runScanMode:M,listenClapWhistle:async()=>{var P;if(!((P=navigator.mediaDevices)!=null&&P.getUserMedia)){S();return}try{g=await navigator.mediaDevices.getUserMedia({audio:!0});const U=window.AudioContext||window.webkitAudioContext,O=new U,F=O.createMediaStreamSource(g),z=O.createAnalyser();z.fftSize=256,F.connect(z);const W=new Uint8Array(z.frequencyBinCount);a==null||a('Listening for clap/whistle (3s)… or click "Find Phone Ping" in Help');const D=performance.now(),q=()=>{if(z.getByteFrequencyData(W),Math.max(...W)>205||performance.now()-D>3e3){g==null||g.getTracks().forEach(ne=>ne.stop()),O.close().catch(()=>{}),S();return}m=requestAnimationFrame(q)};q()}catch{S()}},triggerPhonePing:S,toggleAutoTour(){const P=!e.isAutoTour();return e.setAutoTour(P),a==null||a(P?"AUTO TOUR ON — hands-free plaza walk (press any key to stop)":"AUTO TOUR OFF"),P},dispose(){window.clearTimeout(v),window.clearInterval(p),cancelAnimationFrame(m),_&&_.close().catch(()=>{}),g&&g.getTracks().forEach(P=>P.stop())}}}function UE({root:s,reducedMotion:e}){const t=s.querySelector(".sim-topbar"),n=s.querySelector("#hud-hr"),i=s.querySelector("#hud-sensor"),r=s.querySelector("#hud-loc"),o=s.querySelector("#hud-loc-detail"),a=s.querySelector("#sim-reticle"),l=s.querySelector("#hud-silence-dot"),c=s.querySelector("#hud-caption"),u=s.querySelector("#sim-aria-live"),h=s.querySelector("#hud-toast"),d=s.querySelector("#privacy-shield-overlay");let f=0,_=0,p=0,g=0;const m=["Environment — dry · 22°C · ambient 41 dB","Bus 22 — arriving in 2 min · doors 10 m ahead","Privacy posture: 100% on-device · nothing leaves your device"],v=window.setInterval(()=>{g=(g+1)%m.length,y(m[g],3800)},14e3);function y(b,T=3600){h&&(h.textContent=b,h.classList.add("is-visible"),window.clearTimeout(_),_=window.setTimeout(()=>{h.classList.remove("is-visible")},T))}function x(b){b&&(u&&(u.textContent=b),c&&(c.textContent=b,c.classList.add("is-visible"),s.classList.remove("is-silent-emphasis"),a&&!e&&Et.fromTo(a,{scale:1},{scale:1.55,duration:.22,yoyo:!0,repeat:1,ease:"power2.out"}),window.clearTimeout(f),f=window.setTimeout(()=>{c.classList.remove("is-visible")},3400)))}function E(){l&&(l.classList.add("is-visible"),s.classList.add("is-silent-emphasis"),window.clearTimeout(p),p=window.setTimeout(()=>{l.classList.remove("is-visible"),s.classList.remove("is-silent-emphasis")},1100))}function w(){if(e||!t)return;const b=t.querySelectorAll(".hud-chip, .hud-btn"),T=s.querySelectorAll(".sim-panel");Et.fromTo(b,{y:-14,opacity:0},{y:0,opacity:1,duration:.45,stagger:.04,ease:"power2.out"}),Et.fromTo(T,{y:18,opacity:0},{y:0,opacity:1,duration:.5,stagger:.08,ease:"power3.out",delay:.12})}return{playEntrance:w,showToast:y,showSpokenCaption:x,pulseSilence:E,setPrivacyShield(b){i&&(i.textContent=b?"SENSOR: ULTRASOUND":"SENSOR: CAMERA+ULTRASOUND",i.classList.toggle("is-violet",b)),d&&(d.hidden=!b)},updateTelemetry({heartRate:b,slamState:T}){n&&(n.textContent=`♥ ${b} bpm`,n.classList.toggle("is-danger",b>=100)),r&&T&&(r.textContent=T.locked?"📍 LOCKED":"📍 ACQUIRING",r.classList.toggle("is-teal",T.locked),o&&(o.textContent=`x:${T.x.toFixed(1)}m · z:${T.z.toFixed(1)}m · hdg:${T.headingDeg}° · drift:${T.driftM.toFixed(2)}m — odometry + place-memory loop closure — never GPS indoors; GPS only as a sensor-fusion fallback on mobile`))},dispose(){window.clearTimeout(f),window.clearTimeout(_),window.clearTimeout(p),window.clearInterval(v)}}}/*!
 * matrix 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var ar,ys,Sd,Kc,va,pc,Oc,Ia,Li="transform",xf=Li+"Origin",w0,Md=function(e){var t=e.ownerDocument||e;for(!(Li in e.style)&&("msTransform"in e.style)&&(Li="msTransform",xf=Li+"Origin");t.parentNode&&(t=t.parentNode););if(ys=window,Oc=new As,t){ar=t,Sd=t.documentElement,Kc=t.body,Ia=ar.createElementNS("http://www.w3.org/2000/svg","g"),Ia.style.transform="none";var n=t.createElement("div"),i=t.createElement("div"),r=t&&(t.body||t.firstElementChild);r&&r.appendChild&&(r.appendChild(n),n.appendChild(i),n.style.position="static",n.style.transform="translate3d(0,0,1px)",w0=i.offsetParent!==n,r.removeChild(n))}return t},OE=function(e){for(var t,n;e&&e!==Kc;)n=e._gsap,n&&n.uncache&&n.get(e,"x"),n&&!n.scaleX&&!n.scaleY&&n.renderTransform&&(n.scaleX=n.scaleY=1e-4,n.renderTransform(1,n),t?t.push(n):t=[n]),e=e.parentNode;return t},b0=[],E0=[],wd=function(){return ys.pageYOffset||ar.scrollTop||Sd.scrollTop||Kc.scrollTop||0},bd=function(){return ys.pageXOffset||ar.scrollLeft||Sd.scrollLeft||Kc.scrollLeft||0},Ed=function(e){return e.ownerSVGElement||((e.tagName+"").toLowerCase()==="svg"?e:null)},FE=function s(e){if(ys.getComputedStyle(e).position==="fixed")return!0;if(e=e.parentNode,e&&e.nodeType===1)return s(e)},Ju=function s(e,t){if(e.parentNode&&(ar||Md(e))){var n=Ed(e),i=n?n.getAttribute("xmlns")||"http://www.w3.org/2000/svg":"http://www.w3.org/1999/xhtml",r=n?t?"rect":"g":"div",o=t!==2?0:100,a=t===3?100:0,l={position:"absolute",display:"block",pointerEvents:"none",margin:"0",padding:"0"},c=ar.createElementNS?ar.createElementNS(i.replace(/^https/,"http"),r):ar.createElement(r);return t&&(n?(pc||(pc=s(e)),c.setAttribute("width",.01),c.setAttribute("height",.01),c.setAttribute("transform","translate("+o+","+a+")"),c.setAttribute("fill","transparent"),pc.appendChild(c)):(va||(va=s(e),Object.assign(va.style,l)),Object.assign(c.style,l,{width:"0.1px",height:"0.1px",top:a+"px",left:o+"px"}),va.appendChild(c))),c}throw"Need document and parent."},zE=function(e){for(var t=new As,n=0;n<e.numberOfItems;n++)t.multiply(e.getItem(n).matrix);return t},T0=function(e){var t=e.getCTM(),n;return t||(n=e.style[Li],e.style[Li]="none",e.appendChild(Ia),t=Ia.getCTM(),e.removeChild(Ia),n?e.style[Li]=n:e.style.removeProperty(Li.replace(/([A-Z])/g,"-$1").toLowerCase())),t||Oc.clone()},BE=function(e,t){var n=Ed(e),i=e===n,r=n?b0:E0,o=e.parentNode,a=o&&!n&&o.shadowRoot&&o.shadowRoot.appendChild?o.shadowRoot:o,l,c,u,h,d,f;if(e===ys)return e;if(r.length||r.push(Ju(e,1),Ju(e,2),Ju(e,3)),l=n?pc:va,n)i?(u=T0(e),h=-u.e/u.a,d=-u.f/u.d,c=Oc):e.getBBox?(u=e.getBBox(),c=e.transform?e.transform.baseVal:{},c=c.numberOfItems?c.numberOfItems>1?zE(c):c.getItem(0).matrix:Oc,h=c.a*u.x+c.c*u.y,d=c.b*u.x+c.d*u.y):(c=new As,h=d=0),t&&e.tagName.toLowerCase()==="g"&&(h=d=0),(i||!e.getBoundingClientRect().width?n:o).appendChild(l),l.setAttribute("transform","matrix("+c.a+","+c.b+","+c.c+","+c.d+","+(c.e+h)+","+(c.f+d)+")");else{if(h=d=0,w0)for(c=e.offsetParent,u=e;u&&(u=u.parentNode)&&u!==c&&u.parentNode;)(ys.getComputedStyle(u)[Li]+"").length>4&&(h=u.offsetLeft,d=u.offsetTop,u=0);if(f=ys.getComputedStyle(e),f.position!=="absolute"&&f.position!=="fixed")for(c=e.offsetParent;o&&o!==c;)h+=o.scrollLeft||0,d+=o.scrollTop||0,o=o.parentNode;u=l.style,u.top=e.offsetTop-d+"px",u.left=e.offsetLeft-h+"px",u[Li]=f[Li],u[xf]=f[xf],u.position=f.position==="fixed"?"fixed":"absolute",a.appendChild(l)}return l},ju=function(e,t,n,i,r,o,a){return e.a=t,e.b=n,e.c=i,e.d=r,e.e=o,e.f=a,e},As=(function(){function s(t,n,i,r,o,a){t===void 0&&(t=1),n===void 0&&(n=0),i===void 0&&(i=0),r===void 0&&(r=1),o===void 0&&(o=0),a===void 0&&(a=0),ju(this,t,n,i,r,o,a)}var e=s.prototype;return e.inverse=function(){var n=this.a,i=this.b,r=this.c,o=this.d,a=this.e,l=this.f,c=n*o-i*r||1e-10;return ju(this,o/c,-i/c,-r/c,n/c,(r*l-o*a)/c,-(n*l-i*a)/c)},e.multiply=function(n){var i=this.a,r=this.b,o=this.c,a=this.d,l=this.e,c=this.f,u=n.a,h=n.c,d=n.b,f=n.d,_=n.e,p=n.f;return ju(this,u*i+d*o,u*r+d*a,h*i+f*o,h*r+f*a,l+_*i+p*o,c+_*r+p*a)},e.clone=function(){return new s(this.a,this.b,this.c,this.d,this.e,this.f)},e.equals=function(n){var i=this.a,r=this.b,o=this.c,a=this.d,l=this.e,c=this.f;return i===n.a&&r===n.b&&o===n.c&&a===n.d&&l===n.e&&c===n.f},e.apply=function(n,i){i===void 0&&(i={});var r=n.x,o=n.y,a=this.a,l=this.b,c=this.c,u=this.d,h=this.e,d=this.f;return i.x=r*a+o*c+h||0,i.y=r*l+o*u+d||0,i},s})();function wn(s,e,t,n){if(!s||!s.parentNode||(ar||Md(s)).documentElement===s)return new As;var i=OE(s),r=Ed(s),o=r?b0:E0,a=BE(s,t),l=o[0].getBoundingClientRect(),c=o[1].getBoundingClientRect(),u=o[2].getBoundingClientRect(),h=a.parentNode,d=!n&&FE(s),f=new As((c.left-l.left)/100,(c.top-l.top)/100,(u.left-l.left)/100,(u.top-l.top)/100,l.left+(d?0:bd()),l.top+(d?0:wd()));if(h.removeChild(a),i)for(l=i.length;l--;)c=i[l],c.scaleX=c.scaleY=0,c.renderTransform(1,c);return e?f.inverse():f}/*!
 * Flip 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var kE=1,Vo,hn,Nt,Na,Er,lr,yf,Im=function(e,t){return e.actions.forEach(function(n){return n.vars[t]&&n.vars[t](n)})},Sf={},Nm=180/Math.PI,HE=Math.PI/180,Fc={},Um={},Jc={},Td=function(e){return typeof e=="string"?e.split(" ").join("").split(","):e},VE=Td("onStart,onUpdate,onComplete,onReverseComplete,onInterrupt"),jc=Td("transform,transformOrigin,width,height,position,top,left,opacity,zIndex,maxWidth,maxHeight,minWidth,minHeight"),Ua=function(e){return Vo(e)[0]||console.warn("Element not found:",e)},ho=function(e){return Math.round(e*1e4)/1e4||0},Qu=function(e,t,n){return e.forEach(function(i){return i.classList[n](t)})},Om={zIndex:1,kill:1,simple:1,spin:1,clearProps:1,targets:1,toggleClass:1,onComplete:1,onUpdate:1,onInterrupt:1,onStart:1,delay:1,repeat:1,repeatDelay:1,yoyo:1,scale:1,fade:1,absolute:1,props:1,onEnter:1,onLeave:1,custom:1,paused:1,nested:1,prune:1,absoluteOnLeave:1,scrollTrigger:1},A0={zIndex:1,simple:1,clearProps:1,scale:1,absolute:1,fitChild:1,getVars:1,props:1},C0=function(e){return e.replace(/([A-Z])/g,"-$1").toLowerCase()},fo=function(e,t){var n={},i;for(i in e)t[i]||(n[i]=e[i]);return n},Ad={},R0=function(e){var t=Ad[e]=Td(e);return Jc[e]=t.concat(jc),t},GE=function(e){var t=e._gsap||hn.core.getCache(e);return t.gmCache===hn.ticker.frame?t.gMatrix:(t.gmCache=hn.ticker.frame,t.gMatrix=wn(e,!0,!1,!0))},WE=function s(e,t,n){n===void 0&&(n=0);for(var i=e.parentNode,r=1e3*Math.pow(10,n)*(t?-1:1),o=t?-r*900:0;e;)o+=r,e=e.previousSibling;return i?o+s(i,t,n+1):o},zc=function(e,t,n){return e.forEach(function(i){return i.d=WE(n?i.element:i.t,t)}),e.sort(function(i,r){return i.d-r.d}),e},Za=function(e,t){for(var n=e.element.style,i=e.css=e.css||[],r=t.length,o,a;r--;)o=t[r],a=n[o]||n.getPropertyValue(o),i.push(a?o:Um[o]||(Um[o]=C0(o)),a);return n},Bc=function(e){var t=e.css,n=e.element.style,i=0;for(e.cache.uncache=1;i<t.length;i+=2)t[i+1]?n[t[i]]=t[i+1]:n.removeProperty(t[i]);!t[t.indexOf("transform")+1]&&n.translate&&(n.removeProperty("translate"),n.removeProperty("scale"),n.removeProperty("rotate"))},Fm=function(e,t){e.forEach(function(n){return n.a.cache.uncache=1}),t||e.finalStates.forEach(Bc)},eh="paddingTop,paddingRight,paddingBottom,paddingLeft,gridArea,transition".split(","),Cd=function(e,t,n){var i=e.element,r=e.width,o=e.height,a=e.uncache,l=e.getProp,c=i.style,u=4,h,d,f;if(typeof t!="object"&&(t=e),Nt&&n!==1)return Nt._abs.push({t:i,b:e,a:e,sd:0}),Nt._final.push(function(){return(e.cache.uncache=1)&&Bc(e)}),i;for(d=l("display")==="none",(!e.isVisible||d)&&(d&&(Za(e,["display"]).display=t.display),e.matrix=t.matrix,e.width=r=e.width||t.width,e.height=o=e.height||t.height),Za(e,eh),f=window.getComputedStyle(i);u--;)c[eh[u]]=f[eh[u]];if(c.gridArea="1 / 1 / 1 / 1",c.transition="none",c.position="absolute",c.width=r+"px",c.height=o+"px",c.top||(c.top="0px"),c.left||(c.left="0px"),a)h=new Cs(i);else if(h=fo(e,Fc),h.position="absolute",e.simple){var _=i.getBoundingClientRect();h.matrix=new As(1,0,0,1,_.left+bd(),_.top+wd())}else h.matrix=wn(i,!1,!1,!0);return h=Ao(h,e,!0),e.x=lr(h.x,.01),e.y=lr(h.y,.01),i},zm=function(e,t){return t!==!0&&(t=Vo(t),e=e.filter(function(n){if(t.indexOf((n.sd<0?n.b:n.a).element)!==-1)return!0;n.t._gsap.renderTransform(1),n.b.isVisible&&(n.t.style.width=n.b.width+"px",n.t.style.height=n.b.height+"px")})),e},P0=function(e){return zc(e,!0).forEach(function(t){return(t.a.isVisible||t.b.isVisible)&&Cd(t.sd<0?t.b:t.a,t.b,1)})},XE=function(e,t){return t&&e.idLookup[Mf(t).id]||e.elementStates[0]},Mf=function(e,t,n,i){return e instanceof Cs?e:e instanceof Ii?XE(e,i):new Cs(typeof e=="string"?Ua(e)||console.warn(e+" not found"):e,t,n)},qE=function(e,t){for(var n=hn.getProperty(e.element,null,"native"),i=e.props={},r=t.length;r--;)i[t[r]]=(n(t[r])+"").trim();return i.zIndex&&(i.zIndex=parseFloat(i.zIndex)||0),e},L0=function(e,t){var n=e.style||e,i;for(i in t)n[i]=t[i]},YE=function(e){var t=e.getAttribute("data-flip-id");return t||e.setAttribute("data-flip-id",t="auto-"+kE++),t},D0=function(e){return e.map(function(t){return t.element})},Bm=function(e,t,n){return e&&t.length&&n.add(e(D0(t),n,new Ii(t,0,!0)),0)},Ao=function(e,t,n,i,r,o){var a=e.element,l=e.cache,c=e.parent,u=e.x,h=e.y,d=t.width,f=t.height,_=t.scaleX,p=t.scaleY,g=t.rotation,m=t.bounds,v=o&&yf&&yf(a,"transform,width,height"),y=e,x=t.matrix,E=x.e,w=x.f,b=e.bounds.width!==m.width||e.bounds.height!==m.height||e.scaleX!==_||e.scaleY!==p||e.rotation!==g,T=!b&&e.simple&&t.simple&&!r,M,S,C,P,U,O,F;return T||!c?(_=p=1,g=M=0):(U=GE(c),O=U.clone().multiply(t.ctm?t.matrix.clone().multiply(t.ctm):t.matrix),g=ho(Math.atan2(O.b,O.a)*Nm),M=ho(Math.atan2(O.c,O.d)*Nm+g)%360,_=Math.sqrt(Math.pow(O.a,2)+Math.pow(O.b,2)),p=Math.sqrt(Math.pow(O.c,2)+Math.pow(O.d,2))*Math.cos(M*HE),r&&(r=Vo(r)[0],P=hn.getProperty(r),F=r.getBBox&&typeof r.getBBox=="function"&&r.getBBox(),y={scaleX:P("scaleX"),scaleY:P("scaleY"),width:F?F.width:Math.ceil(parseFloat(P("width","px"))),height:F?F.height:parseFloat(P("height","px"))}),l.rotation=g+"deg",l.skewX=M+"deg"),n?(_*=d===y.width||!y.width?1:d/y.width,p*=f===y.height||!y.height?1:f/y.height,l.scaleX=_,l.scaleY=p):(d=lr(d*_/y.scaleX,0),f=lr(f*p/y.scaleY,0),a.style.width=d+"px",a.style.height=f+"px"),i&&L0(a,t.props),T||!c?(u+=E-e.matrix.e,h+=w-e.matrix.f):b||c!==t.parent?(l.x=u+"px",l.y=h+"px",l.renderTransform(1,l),O=wn(r||a,!1,!1,!0),S=U.apply({x:O.e,y:O.f}),C=U.apply({x:E,y:w}),u+=C.x-S.x,h+=C.y-S.y):(U.e=U.f=0,C=U.apply({x:E-e.matrix.e,y:w-e.matrix.f}),u+=C.x,h+=C.y),u=lr(u,.02),h=lr(h,.02),o&&!(o instanceof Cs)?v&&v.revert():(l.x=u+"px",l.y=h+"px",l.renderTransform(1,l)),o&&(o.x=u,o.y=h,o.rotation=g,o.skewX=M,n?(o.scaleX=_,o.scaleY=p):(o.width=d,o.height=f)),o||l},th=function(e,t){return e instanceof Ii?e:new Ii(e,t)},I0=function(e,t,n){var i=e.idLookup[n],r=e.alt[n];return r.isVisible&&(!(t.getElementState(r.element)||r).isVisible||!i.isVisible)?r:i},nh=[],ih="width,height,overflowX,overflowY".split(","),ql,km=function(e){if(e!==ql){var t=Er.style,n=Er.clientWidth===window.outerWidth,i=Er.clientHeight===window.outerHeight,r=4;if(e&&(n||i)){for(;r--;)nh[r]=t[ih[r]];n&&(t.width=Er.clientWidth+"px",t.overflowY="hidden"),i&&(t.height=Er.clientHeight+"px",t.overflowX="hidden"),ql=e}else if(ql){for(;r--;)nh[r]?t[ih[r]]=nh[r]:t.removeProperty(C0(ih[r]));ql=e}}},Hm=function(e,t){for(var n=0;n<e.length;n+=3)hn.set(e[n],{clearProps:!0}),e[n].setAttribute("style",e[n+t]),e[n]._gsap.gmCache=-1},rh=function(e,t,n,i){e instanceof Ii&&t instanceof Ii||console.warn("Not a valid state object."),n=n||{};var r=n,o=r.clearProps,a=r.onEnter,l=r.onLeave,c=r.absolute,u=r.absoluteOnLeave,h=r.custom,d=r.delay,f=r.paused,_=r.repeat,p=r.repeatDelay,g=r.yoyo,m=r.toggleClass,v=r.nested,y=r.zIndex,x=r.scale,E=r.fade,w=r.stagger,b=r.spin,T=r.prune,M=r.scrollTrigger,S=("props"in n?n:e).props,C=fo(n,Om),P=hn.timeline({delay:d,paused:f,repeat:_,repeatDelay:p,yoyo:g,scrollTrigger:M,data:"isFlip"}),U=C,O=[],F=[],z=[],W=[],D=b===!0?1:b||0,q=typeof b=="function"?b:function(){return D},I=e.interrupted||t.interrupted,ne=P[i!==1?"to":"from"],_e,Se,J,oe,ae,ie,ve,we,xe,ze,Ie,ye,N,He;for(Se in t.idLookup)Ie=t.alt[Se]?I0(t,e,Se):t.idLookup[Se],ae=Ie.element,ze=e.idLookup[Se],e.alt[Se]&&ae===ze.element&&(e.alt[Se].isVisible||!Ie.isVisible)&&(ze=e.alt[Se]),ze?(ie={t:ae,b:ze,a:Ie,sd:ze.element===ae?0:Ie.isVisible?1:-1},z.push(ie),ie.sd&&(ie.sd<0&&(ie.b=Ie,ie.a=ze),I&&Za(ie.b,S?Jc[S]:jc),E&&z.push(ie.swap={t:ze.element,b:ie.b,a:ie.a,sd:-ie.sd,swap:ie})),ae._flip=ze.element._flip=Nt?Nt.timeline:P):Ie.isVisible&&(z.push({t:ae,b:fo(Ie,{isVisible:1}),a:Ie,sd:0,entering:1}),ae._flip=Nt?Nt.timeline:P);if(S&&(Ad[S]||R0(S)).forEach(function(te){return C[te]=function(Me){return z[Me].a.props[te]}}),z.finalStates=xe=[],ye=function(){zc(z),km(!0);var Me=[];for(oe=0;oe<z.length;oe++)ie=z[oe],N=ie.a,He=ie.b,T&&!N.isDifferent(He)&&!ie.entering?z.splice(oe--,1):(ae=ie.t,v&&!(ie.sd<0)&&oe&&(N=ie.a=N.clone({matrix:wn(ae,!1,!1,!0)})),He.isVisible&&N.isVisible?(ie.sd<0?(v&&Hm(Me,1),ve=new Cs(ae,S,e.simple),Ao(ve,N,x,0,0,ve),ve.matrix=wn(ae,!1,!1,!0),ve.bounds=ae.getBoundingClientRect(),ve.css=ie.b.css,ie.a=N=ve,E&&(ae.style.opacity=I?He.opacity:N.opacity),w&&W.push(ae),v&&(Hm(Me,2),Me.push(ae,ae.getAttribute("style")))):ie.sd>0&&E&&(ae.style.opacity=I?N.opacity-He.opacity:"0"),Ao(N,He,x,S),v&&ie.sd<0&&Me.push(ae.getAttribute("style"))):He.isVisible!==N.isVisible&&(He.isVisible?N.isVisible||(He.css=N.css,F.push(He),z.splice(oe--,1),c&&v&&Ao(N,He,x,S)):(N.isVisible&&O.push(N),z.splice(oe--,1))),x||(ae.style.maxWidth=Math.max(N.width,He.width)+"px",ae.style.maxHeight=Math.max(N.height,He.height)+"px",ae.style.minWidth=Math.min(N.width,He.width)+"px",ae.style.minHeight=Math.min(N.height,He.height)+"px"),v&&m&&ae.classList.add(m)),xe.push(N);var ue;if(m&&(ue=xe.map(function(k){return k.element}),v&&ue.forEach(function(k){return k.classList.remove(m)})),km(!1),x?(C.scaleX=function(k){return z[k].a.scaleX},C.scaleY=function(k){return z[k].a.scaleY}):(C.width=function(k){return z[k].a.width+"px"},C.height=function(k){return z[k].a.height+"px"},C.autoRound=n.autoRound||!1),C.x=function(k){return z[k].a.x+"px"},C.y=function(k){return z[k].a.y+"px"},C.rotation=function(k){return z[k].a.rotation+(b?q(k,we[k],we)*360:0)},C.skewX=function(k){return z[k].a.skewX},we=z.map(function(k){return k.t}),(y||y===0)&&(C.modifiers={zIndex:function(){return y}},C.zIndex=y,C.immediateRender=n.immediateRender!==!1),E&&(C.opacity=function(k){return z[k].sd<0?0:z[k].sd>0?z[k].a.opacity:"+=0"}),W.length){w=hn.utils.distribute(w);var L=we.slice(W.length);C.stagger=function(k,se){return w(~W.indexOf(se)?we.indexOf(z[k].swap.t):k,se,L)}}if(VE.forEach(function(k){return n[k]&&P.eventCallback(k,n[k],n[k+"Params"])}),h&&we.length){U=fo(C,Om),"scale"in h&&(h.scaleX=h.scaleY=h.scale,delete h.scale);for(Se in h)_e=fo(h[Se],A0),_e[Se]=C[Se],!("duration"in _e)&&"duration"in C&&(_e.duration=C.duration),_e.stagger=C.stagger,ne.call(P,we,_e,0),delete U[Se]}(we.length||F.length||O.length)&&(m&&P.add(function(){return Qu(ue,m,P._zTime<0?"remove":"add")},0)&&!f&&Qu(ue,m,"add"),we.length&&ne.call(P,we,U,0)),Bm(a,O,P),Bm(l,F,P);var A=Nt&&Nt.timeline;A&&(A.add(P,0),Nt._final.push(function(){return Fm(z,!o)})),J=P.duration(),P.call(function(){var k=P.time()>=J;k&&!A&&Fm(z,!o),m&&Qu(ue,m,k?"remove":"add")})},u&&(c=z.filter(function(te){return!te.sd&&!te.a.isVisible&&te.b.isVisible}).map(function(te){return te.a.element})),Nt){var Le;c&&(Le=Nt._abs).push.apply(Le,zm(z,c)),Nt._run.push(ye)}else c&&P0(zm(z,c)),ye();var $=Nt?Nt.timeline:P;return $.revert=function(){return Rd($,1,1)},$},$E=function s(e){e.vars.onInterrupt&&e.vars.onInterrupt.apply(e,e.vars.onInterruptParams||[]),e.getChildren(!0,!1,!0).forEach(s)},Rd=function(e,t,n){if(e&&e.progress()<1&&(!e.paused()||n))return t&&($E(e),t<2&&e.progress(1),e.kill()),!0},Yl=function(e){for(var t=e.idLookup={},n=e.alt={},i=e.elementStates,r=i.length,o;r--;)o=i[r],t[o.id]?n[o.id]=o:t[o.id]=o},Ii=(function(){function s(t,n,i){if(this.props=n&&n.props,this.simple=!!(n&&n.simple),i)this.targets=D0(t),this.elementStates=t,Yl(this);else{this.targets=Vo(t);var r=n&&(n.kill===!1||n.batch&&!n.kill);Nt&&!r&&Nt._kill.push(this),this.update(r||!!Nt)}}var e=s.prototype;return e.update=function(n){var i=this;return this.elementStates=this.targets.map(function(r){return new Cs(r,i.props,i.simple)}),Yl(this),this.interrupt(n),this.recordInlineStyles(),this},e.clear=function(){return this.targets.length=this.elementStates.length=0,Yl(this),this},e.fit=function(n,i,r){for(var o=zc(this.elementStates.slice(0),!1,!0),a=(n||this).idLookup,l=0,c,u;l<o.length;l++)c=o[l],r&&(c.matrix=wn(c.element,!1,!1,!0)),u=a[c.id],u&&Ao(c,u,i,!0,0,c),c.matrix=wn(c.element,!1,!1,!0);return this},e.getProperty=function(n,i){var r=this.getElementState(n)||Fc;return(i in r?r:r.props||Fc)[i]},e.add=function(n){for(var i=n.targets.length,r=this.idLookup,o=this.alt,a,l,c;i--;)l=n.elementStates[i],c=r[l.id],c&&(l.element===c.element||o[l.id]&&o[l.id].element===l.element)?(a=this.elementStates.indexOf(l.element===c.element?c:o[l.id]),this.targets.splice(a,1,n.targets[i]),this.elementStates.splice(a,1,l)):(this.targets.push(n.targets[i]),this.elementStates.push(l));return n.interrupted&&(this.interrupted=!0),n.simple||(this.simple=!1),Yl(this),this},e.compare=function(n){var i=n.idLookup,r=this.idLookup,o=[],a=[],l=[],c=[],u=[],h=n.alt,d=this.alt,f=function(T,M,S){return(T.isVisible!==M.isVisible?T.isVisible?l:c:T.isVisible?a:o).push(S)&&u.push(S)},_=function(T,M,S){return u.indexOf(S)<0&&f(T,M,S)},p,g,m,v,y,x,E,w;for(m in i)y=h[m],x=d[m],p=y?I0(n,this,m):i[m],v=p.element,g=r[m],x?(w=g.isVisible||!x.isVisible&&v===g.element?g:x,E=y&&!p.isVisible&&!y.isVisible&&w.element===y.element?y:p,E.isVisible&&w.isVisible&&E.element!==w.element?((E.isDifferent(w)?a:o).push(E.element,w.element),u.push(E.element,w.element)):f(E,w,E.element),y&&E.element===y.element&&(y=i[m]),_(E.element!==g.element&&y?y:E,g,g.element),_(y&&y.element===x.element?y:E,x,x.element),y&&_(y,x.element===y.element?x:g,y.element)):(g?g.isDifferent(p)?f(p,g,v):o.push(v):l.push(v),y&&_(y,g,y.element));for(m in r)i[m]||(c.push(r[m].element),d[m]&&c.push(d[m].element));return{changed:a,unchanged:o,enter:l,leave:c}},e.recordInlineStyles=function(){for(var n=Jc[this.props]||jc,i=this.elementStates.length;i--;)Za(this.elementStates[i],n)},e.interrupt=function(n){var i=this,r=[];this.targets.forEach(function(o){var a=o._flip,l=Rd(a,n?0:1);n&&l&&r.indexOf(a)<0&&a.add(function(){return i.updateVisibility()}),l&&r.push(a)}),!n&&r.length&&this.updateVisibility(),this.interrupted||(this.interrupted=!!r.length)},e.updateVisibility=function(){this.elementStates.forEach(function(n){var i=n.element.getBoundingClientRect();n.isVisible=!!(i.width||i.height||i.top||i.left),n.uncache=1})},e.getElementState=function(n){return this.elementStates[this.targets.indexOf(Ua(n))]},e.makeAbsolute=function(){return zc(this.elementStates.slice(0),!0,!0).map(Cd)},s})(),Cs=(function(){function s(t,n,i){t instanceof s?Object.assign(this,t,n||{}):(this.element=t,this.update(n,i))}var e=s.prototype;return e.isDifferent=function(n){var i=this.bounds,r=n.bounds;return i.top!==r.top||i.left!==r.left||i.width!==r.width||i.height!==r.height||!this.matrix.equals(n.matrix)||this.opacity!==n.opacity||this.props&&n.props&&JSON.stringify(this.props)!==JSON.stringify(n.props)},e.clone=function(n){return new s(this,n)},e.update=function(n,i){var r=this,o=r.element,a=hn.getProperty(o),l=hn.core.getCache(o),c=o.getBoundingClientRect(),u=o.getBBox&&typeof o.getBBox=="function"&&o.nodeName.toLowerCase()!=="svg"&&o.getBBox(),h=i?new As(1,0,0,1,c.left+bd(),c.top+wd()):wn(o,!1,!1,!0);l.uncache=1,r.getProp=a,r.element=o,r.id=YE(o),r.matrix=h,r.cache=l,r.bounds=c,r.isVisible=!!(c.width||c.height||c.left||c.top),r.display=a("display"),r.position=a("position"),r.parent=o.parentNode,r.x=a("x","px"),r.y=a("y","px"),r.scaleX=l.scaleX,r.scaleY=l.scaleY,r.rotation=a("rotation"),r.skewX=a("skewX"),r.opacity=a("opacity"),r.width=u?u.width:lr(a("width","px"),.04),r.height=u?u.height:lr(a("height","px"),.04),n&&qE(r,Ad[n]||R0(n)),r.ctm=o.getCTM&&o.nodeName.toLowerCase()==="svg"&&T0(o).inverse(),r.simple=i||ho(h.a)===1&&!ho(h.b)&&!ho(h.c)&&ho(h.d)===1,r.uncache=0},s})(),ZE=(function(){function s(t,n){this.vars=t,this.batch=n,this.states=[],this.timeline=n.timeline}var e=s.prototype;return e.getStateById=function(n){for(var i=this.states.length;i--;)if(this.states[i].idLookup[n])return this.states[i]},e.kill=function(){this.batch.remove(this)},s})(),KE=(function(){function s(t){this.id=t,this.actions=[],this._kill=[],this._final=[],this._abs=[],this._run=[],this.data={},this.state=new Ii,this.timeline=hn.timeline()}var e=s.prototype;return e.add=function(n){var i=this.actions.filter(function(r){return r.vars===n});return i.length?i[0]:(i=new ZE(typeof n=="function"?{animate:n}:n,this),this.actions.push(i),i)},e.remove=function(n){var i=this.actions.indexOf(n);return i>=0&&this.actions.splice(i,1),this},e.getState=function(n){var i=this,r=Nt,o=Na;return Nt=this,this.state.clear(),this._kill.length=0,this.actions.forEach(function(a){a.vars.getState&&(a.states.length=0,Na=a,a.state=a.vars.getState(a)),n&&a.states.forEach(function(l){return i.state.add(l)})}),Na=o,Nt=r,this.killConflicts(),this},e.animate=function(){var n=this,i=Nt,r=this.timeline,o=this.actions.length,a,l;for(Nt=this,r.clear(),this._abs.length=this._final.length=this._run.length=0,this.actions.forEach(function(c){c.vars.animate&&c.vars.animate(c);var u=c.vars.onEnter,h=c.vars.onLeave,d=c.targets,f,_;d&&d.length&&(u||h)&&(f=new Ii,c.states.forEach(function(p){return f.add(p)}),_=f.compare(Go.getState(d)),_.enter.length&&u&&u(_.enter),_.leave.length&&h&&h(_.leave))}),P0(this._abs),this._run.forEach(function(c){return c()}),l=r.duration(),a=this._final.slice(0),r.add(function(){l<=r.time()&&(a.forEach(function(c){return c()}),Im(n,"onComplete"))}),Nt=i;o--;)this.actions[o].vars.once&&this.actions[o].kill();return Im(this,"onStart"),r.restart(),this},e.loadState=function(n){n||(n=function(){return 0});var i=[];return this.actions.forEach(function(r){if(r.vars.loadState){var o,a=function l(c){c&&(r.targets=c),o=i.indexOf(l),~o&&(i.splice(o,1),i.length||n())};i.push(a),r.vars.loadState(a)}}),i.length||n(),this},e.setState=function(){return this.actions.forEach(function(n){return n.targets=n.vars.setState&&n.vars.setState(n)}),this},e.killConflicts=function(n){return this.state.interrupt(n),this._kill.forEach(function(i){return i.interrupt(n)}),this},e.run=function(n,i){var r=this;return this!==Nt&&(n||this.getState(i),this.loadState(function(){r._killed||(r.setState(),r.animate())})),this},e.clear=function(n){this.state.clear(),n||(this.actions.length=0)},e.getStateById=function(n){for(var i=this.actions.length,r;i--;)if(r=this.actions[i].getStateById(n),r)return r;return this.state.idLookup[n]&&this.state},e.kill=function(){this._killed=1,this.clear(),delete Sf[this.id]},s})(),Go=(function(){function s(){}return s.getState=function(t,n){var i=th(t,n);return Na&&Na.states.push(i),n&&n.batch&&s.batch(n.batch).state.add(i),i},s.from=function(t,n){return n=n||{},"clearProps"in n||(n.clearProps=!0),rh(t,th(n.targets||t.targets,{props:n.props||t.props,simple:n.simple,kill:!!n.kill}),n,-1)},s.to=function(t,n){return rh(t,th(n.targets||t.targets,{props:n.props||t.props,simple:n.simple,kill:!!n.kill}),n,1)},s.fromTo=function(t,n,i){return rh(t,n,i)},s.fit=function(t,n,i){var r=i?fo(i,A0):{},o=i||r,a=o.absolute,l=o.scale,c=o.getVars,u=o.props,h=o.runBackwards,d=o.onComplete,f=o.simple,_=i&&i.fitChild&&Ua(i.fitChild),p=Mf(n,u,f,t),g=Mf(t,0,f,p),m=u?Jc[u]:jc,v=hn.context();return u&&L0(r,p.props),Za(g,m),h&&("immediateRender"in r||(r.immediateRender=!0),r.onComplete=function(){Bc(g),d&&d.apply(this,arguments)}),a&&Cd(g,p),r=Ao(g,p,l||_,!r.duration&&u,_,r.duration||c?r:0),typeof i=="object"&&"zIndex"in i&&(r.zIndex=i.zIndex),v&&!c&&v.add(function(){return function(){return Bc(g)}}),c?r:r.duration?hn.to(g.element,r):null},s.makeAbsolute=function(t,n){return(t instanceof Ii?t:new Ii(t,n)).makeAbsolute()},s.batch=function(t){return t||(t="default"),Sf[t]||(Sf[t]=new KE(t))},s.killFlipsOf=function(t,n){(t instanceof Ii?t.targets:Vo(t)).forEach(function(i){return i&&Rd(i._flip,n!==!1?1:2)})},s.isFlipping=function(t){var n=s.getByTarget(t);return!!n&&n.isActive()},s.getByTarget=function(t){return(Ua(t)||Fc)._flip},s.getElementState=function(t,n){return new Cs(Ua(t),n)},s.convertCoordinates=function(t,n,i){var r=wn(n,!0,!0).multiply(wn(t));return i?r.apply(i):r},s.register=function(t){if(Er=typeof document<"u"&&document.body,Er){hn=t,Md(Er),Vo=hn.utils.toArray,yf=hn.core.getStyleSaver;var n=hn.utils.snap(.1);lr=function(r,o){return n(parseFloat(r)+o)}}},s})();Go.version="3.15.1";typeof window<"u"&&window.gsap&&window.gsap.registerPlugin(Go);/*!
 * paths 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var JE=/[achlmqstvz]|(-?\d*\.?\d*(?:e[\-+]?\d+)?)[0-9]/ig,jE=/(?:(-)?\d*\.?\d*(?:e[\-+]?\d+)?)[0-9]/ig,QE=/[\+\-]?\d*\.?\d+e[\+\-]?\d+/ig,eT=/(^[#\.][a-z]|[a-y][a-z])/i,tT=Math.PI/180,nT=180/Math.PI,$l=Math.sin,Zl=Math.cos,Mi=Math.abs,ir=Math.sqrt,iT=Math.atan2,wf=1e8,Vm=function(e){return typeof e=="string"},N0=function(e){return typeof e=="number"},rT=function(e){return typeof e>"u"},sT={},oT={},kc=1e5,U0=function(e){return Math.round((e+wf)%1*kc)/kc||(e<0?0:1)},_t=function(e){return Math.round(e*kc)/kc||0},Gm=function(e){return Math.round(e*1e10)/1e10||0},Wm=function(e){return e.closed=Math.abs(e[0]-e[e.length-2])<.001&&Math.abs(e[1]-e[e.length-1])<.001},Xm=function(e,t,n,i){var r=e[t],o=i===1?6:bf(r,n,i);if((o||!i)&&o+n+2<r.length)return e.splice(t,0,r.slice(0,n+o+2)),r.splice(0,n+o),1},O0=function(e,t,n){var i=e.length,r=~~(n*i);if(e[r]>t){for(;--r&&e[r]>t;);r<0&&(r=0)}else for(;e[++r]<t&&r<i;);return r<i?r:i-1},aT=function(e,t){var n=e.length;for(e.reverse();n--;)e[n].reversed||uT(e[n])},qm=function(e,t){return t.totalLength=e.totalLength,e.samples?(t.samples=e.samples.slice(0),t.lookup=e.lookup.slice(0),t.minLength=e.minLength,t.resolution=e.resolution):e.totalPoints&&(t.totalPoints=e.totalPoints),t},lT=function(e,t){var n=e.length,i=e[n-1]||[],r=i.length;n&&t[0]===i[r-2]&&t[1]===i[r-1]&&(t=i.concat(t.slice(2)),n--),e[n]=t};function mc(s){s=Vm(s)&&eT.test(s)&&document.querySelector(s)||s;var e=s.getAttribute?s:0,t;return e&&(s=s.getAttribute("d"))?(e._gsPath||(e._gsPath={}),t=e._gsPath[s],t&&!t._dirty?t:e._gsPath[s]=Hc(s)):s?Vm(s)?Hc(s):N0(s[0])?[s]:s:console.warn("Expecting a <path> element or an SVG path data string")}function cT(s){for(var e=[],t=0;t<s.length;t++)e[t]=qm(s[t],s[t].slice(0));return qm(s,e)}function uT(s){var e=0,t;for(s.reverse();e<s.length;e+=2)t=s[e],s[e]=s[e+1],s[e+1]=t;s.reversed=!s.reversed}var hT=function(e,t){var n=document.createElementNS("http://www.w3.org/2000/svg","path"),i=[].slice.call(e.attributes),r=i.length,o;for(t=","+t+",";--r>-1;)o=i[r].nodeName.toLowerCase(),t.indexOf(","+o+",")<0&&n.setAttributeNS(null,o,i[r].nodeValue);return n},fT={rect:"rx,ry,x,y,width,height",circle:"r,cx,cy",ellipse:"rx,ry,cx,cy",line:"x1,x2,y1,y2"},dT=function(e,t){for(var n=t?t.split(","):[],i={},r=n.length;--r>-1;)i[n[r]]=+e.getAttribute(n[r])||0;return i};function pT(s,e){var t=s.tagName.toLowerCase(),n=.552284749831,i,r,o,a,l,c,u,h,d,f,_,p,g,m,v,y,x,E,w,b,T,M;return t==="path"||!s.getBBox?s:(c=hT(s,"x,y,width,height,cx,cy,rx,ry,r,x1,x2,y1,y2,points"),M=dT(s,fT[t]),t==="rect"?(a=M.rx,l=M.ry||a,r=M.x,o=M.y,f=M.width-a*2,_=M.height-l*2,a||l?(p=r+a*(1-n),g=r+a,m=g+f,v=m+a*n,y=m+a,x=o+l*(1-n),E=o+l,w=E+_,b=w+l*n,T=w+l,i="M"+y+","+E+" V"+w+" C"+[y,b,v,T,m,T,m-(m-g)/3,T,g+(m-g)/3,T,g,T,p,T,r,b,r,w,r,w-(w-E)/3,r,E+(w-E)/3,r,E,r,x,p,o,g,o,g+(m-g)/3,o,m-(m-g)/3,o,m,o,v,o,y,x,y,E].join(",")+"z"):i="M"+(r+f)+","+o+" v"+_+" h"+-f+" v"+-_+" h"+f+"z"):t==="circle"||t==="ellipse"?(t==="circle"?(a=l=M.r,h=a*n):(a=M.rx,l=M.ry,h=l*n),r=M.cx,o=M.cy,u=a*n,i="M"+(r+a)+","+o+" C"+[r+a,o+h,r+u,o+l,r,o+l,r-u,o+l,r-a,o+h,r-a,o,r-a,o-h,r-u,o-l,r,o-l,r+u,o-l,r+a,o-h,r+a,o].join(",")+"z"):t==="line"?i="M"+M.x1+","+M.y1+" L"+M.x2+","+M.y2:(t==="polyline"||t==="polygon")&&(d=(s.getAttribute("points")+"").match(jE)||[],r=d.shift(),o=d.shift(),i="M"+r+","+o+" L"+d.join(","),t==="polygon"&&(i+=","+r+","+o+"z")),c.setAttribute("d",B0(c._gsRawPath=Hc(i))),e&&s.parentNode&&(s.parentNode.insertBefore(c,s),s.parentNode.removeChild(s)),c)}function F0(s,e,t){var n=s[e],i=s[e+2],r=s[e+4],o;return n+=(i-n)*t,i+=(r-i)*t,n+=(i-n)*t,o=i+(r+(s[e+6]-r)*t-i)*t-n,n=s[e+1],i=s[e+3],r=s[e+5],n+=(i-n)*t,i+=(r-i)*t,n+=(i-n)*t,_t(iT(i+(r+(s[e+7]-r)*t-i)*t-n,o)*nT)}function z0(s,e,t){t=rT(t)?1:Gm(t)||0,e=Gm(e)||0;var n=Math.max(0,~~(Mi(t-e)-1e-8)),i=cT(s);if(e>t&&(e=1-e,t=1-t,aT(i),i.totalLength=0),e<0||t<0){var r=Math.abs(~~Math.min(e,t))+1;e+=r,t+=r}i.totalLength||Ss(i);var o=t>1,a=Ym(i,e,sT,!0),l=Ym(i,t,oT),c=l.segment,u=a.segment,h=l.segIndex,d=a.segIndex,f=l.i,_=a.i,p=d===h,g=f===_&&p,m,v,y,x,E,w,b,T;if(o||n){for(m=h<d||p&&f<_||g&&l.t<a.t,Xm(i,d,_,a.t)&&(d++,m||(h++,g?(l.t=(l.t-a.t)/(1-a.t),f=0):p&&(f-=_))),Math.abs(1-(t-e))<1e-5?h=d-1:!l.t&&h?h--:Xm(i,h,f,l.t)&&m&&d++,a.t===1&&(d=(d+1)%i.length),E=[],w=i.length,b=1+w*n,T=d,b+=(w-d+h)%w,x=0;x<b;x++)lT(E,i[T++%w]);i=E}else if(y=l.t===1?6:bf(c,f,l.t),e!==t)for(v=bf(u,_,g?a.t/l.t:a.t),p&&(y+=v),c.splice(f+y+2),(v||_)&&u.splice(0,_+v),x=i.length;x--;)(x<d||x>h)&&i.splice(x,1);else c.angle=F0(c,f+y,0),f+=y,a=c[f],l=c[f+1],c.length=c.totalLength=0,c.totalPoints=i.totalPoints=8,c.push(a,l,a,l,a,l,a,l);return i.totalLength=0,i}function mT(s,e,t){e=e||0,s.samples||(s.samples=[],s.lookup=[]);var n=~~s.resolution||12,i=1/n,r=s.length,o=s[e],a=s[e+1],l=e?e/6*n:0,c=s.samples,u=s.lookup,h=(e?s.minLength:wf)||wf,d=c[l+t*n-1],f=e?c[l-1]:0,_,p,g,m,v,y,x,E,w,b,T,M,S,C,P,U,O;for(c.length=u.length=0,p=e+2;p<r;p+=6){if(g=s[p+4]-o,m=s[p+2]-o,v=s[p]-o,E=s[p+5]-a,w=s[p+3]-a,b=s[p+1]-a,y=x=T=M=0,Mi(g)<.01&&Mi(E)<.01&&Mi(v)+Mi(b)<.01)s.length>8&&(s.splice(p,6),p-=6,r-=6);else for(_=1;_<=n;_++)C=i*_,S=1-C,y=x-(x=(C*C*g+3*S*(C*m+S*v))*C),T=M-(M=(C*C*E+3*S*(C*w+S*b))*C),U=ir(T*T+y*y),U<h&&(h=U),f+=U,c[l++]=f;o+=g,a+=E}if(d)for(d-=f;l<c.length;l++)c[l]+=d;if(c.length&&h){if(s.totalLength=O=c[c.length-1]||0,s.minLength=h,O/h<9999)for(U=P=0,_=0;_<O;_+=h)u[U++]=c[P]<_?++P:P}else s.totalLength=c[0]=0;return e?f-c[e/2-1]:f}function Ss(s,e){var t,n,i;for(i=t=n=0;i<s.length;i++)s[i].resolution=~~e||12,t+=mT(s[i]),n+=s[i].length;return s.totalPoints=n,s.totalLength=t,s}function bf(s,e,t){if(t<=0||t>=1)return 0;var n=s[e],i=s[e+1],r=s[e+2],o=s[e+3],a=s[e+4],l=s[e+5],c=s[e+6],u=s[e+7],h=n+(r-n)*t,d=r+(a-r)*t,f=i+(o-i)*t,_=o+(l-o)*t,p=h+(d-h)*t,g=f+(_-f)*t,m=a+(c-a)*t,v=l+(u-l)*t;return d+=(m-d)*t,_+=(v-_)*t,s.splice(e+2,4,_t(h),_t(f),_t(p),_t(g),_t(p+(d-p)*t),_t(g+(_-g)*t),_t(d),_t(_),_t(m),_t(v)),s.samples&&s.samples.splice(e/6*s.resolution|0,0,0,0,0,0,0,0),6}function Ym(s,e,t,n){t=t||{},s.totalLength||Ss(s),(e<0||e>1)&&(e=U0(e));var i=0,r=s[0],o,a,l,c,u,h,d;if(!e)d=h=i=0,r=s[0];else if(e===1)d=1,i=s.length-1,r=s[i],h=r.length-8;else{if(s.length>1){for(l=s.totalLength*e,u=h=0;(u+=s[h++].totalLength)<l;)i=h;r=s[i],c=u-r.totalLength,e=(l-c)/(u-c)||0}o=r.samples,a=r.resolution,l=r.totalLength*e,h=r.lookup.length?r.lookup[~~(l/r.minLength)]||0:O0(o,l,e),c=h?o[h-1]:0,u=o[h],u<l&&(c=u,u=o[++h]),d=1/a*((l-c)/(u-c)+h%a),h=~~(h/a)*6,n&&d===1&&(h+6<r.length?(h+=6,d=0):i+1<s.length&&(h=d=0,r=s[++i]))}return t.t=d,t.i=h,t.path=s,t.segment=r,t.segIndex=i,t}function $m(s,e,t,n){var i=s[0],r=n||{},o,a,l,c,u,h,d,f,_;if((e<0||e>1)&&(e=U0(e)),i.lookup||Ss(s),s.length>1){for(l=s.totalLength*e,u=h=0;(u+=s[h++].totalLength)<l;)i=s[h];c=u-i.totalLength,e=(l-c)/(u-c)||0}return o=i.samples,a=i.resolution,l=i.totalLength*e,h=i.lookup.length?i.lookup[e<1?~~(l/i.minLength):i.lookup.length-1]||0:O0(o,l,e),c=h?o[h-1]:0,u=o[h],u<l&&(c=u,u=o[++h]),d=1/a*((l-c)/(u-c)+h%a)||0,_=1-d,h=~~(h/a)*6,f=i[h],r.x=_t((d*d*(i[h+6]-f)+3*_*(d*(i[h+4]-f)+_*(i[h+2]-f)))*d+f),r.y=_t((d*d*(i[h+7]-(f=i[h+1]))+3*_*(d*(i[h+5]-f)+_*(i[h+3]-f)))*d+f),t&&(r.angle=i.totalLength?F0(i,h,d>=1?1-1e-9:d||1e-9):i.angle||0),r}function xa(s,e,t,n,i,r,o){for(var a=s.length,l,c,u,h,d;--a>-1;)for(l=s[a],c=l.length,u=0;u<c;u+=2)h=l[u],d=l[u+1],l[u]=h*e+d*n+r,l[u+1]=h*t+d*i+o;return s._dirty=1,s}function gT(s,e,t,n,i,r,o,a,l){if(!(s===a&&e===l)){t=Mi(t),n=Mi(n);var c=i%360*tT,u=Zl(c),h=$l(c),d=Math.PI,f=d*2,_=(s-a)/2,p=(e-l)/2,g=u*_+h*p,m=-h*_+u*p,v=g*g,y=m*m,x=v/(t*t)+y/(n*n);x>1&&(t=ir(x)*t,n=ir(x)*n);var E=t*t,w=n*n,b=(E*w-E*y-w*v)/(E*y+w*v);b<0&&(b=0);var T=(r===o?-1:1)*ir(b),M=T*(t*m/n),S=T*-(n*g/t),C=(s+a)/2,P=(e+l)/2,U=C+(u*M-h*S),O=P+(h*M+u*S),F=(g-M)/t,z=(m-S)/n,W=(-g-M)/t,D=(-m-S)/n,q=F*F+z*z,I=(z<0?-1:1)*Math.acos(F/ir(q)),ne=(F*D-z*W<0?-1:1)*Math.acos((F*W+z*D)/ir(q*(W*W+D*D)));isNaN(ne)&&(ne=d),!o&&ne>0?ne-=f:o&&ne<0&&(ne+=f),I%=f,ne%=f;var _e=Math.ceil(Mi(ne)/(f/4)),Se=[],J=ne/_e,oe=4/3*$l(J/2)/(1+Zl(J/2)),ae=u*t,ie=h*t,ve=h*-n,we=u*n,xe;for(xe=0;xe<_e;xe++)i=I+xe*J,g=Zl(i),m=$l(i),F=Zl(i+=J),z=$l(i),Se.push(g-oe*m,m+oe*g,F+oe*z,z-oe*F,F,z);for(xe=0;xe<Se.length;xe+=2)g=Se[xe],m=Se[xe+1],Se[xe]=g*ae+m*ve+U,Se[xe+1]=g*ie+m*we+O;return Se[xe-2]=a,Se[xe-1]=l,Se}}function Hc(s){var e=(s+"").replace(QE,function(M){var S=+M;return S<1e-4&&S>-1e-4?0:S}).match(JE)||[],t=[],n=0,i=0,r=2/3,o=e.length,a=0,l="ERROR: malformed path: "+s,c,u,h,d,f,_,p,g,m,v,y,x,E,w,b,T=function(S,C,P,U){v=(P-S)/3,y=(U-C)/3,p.push(S+v,C+y,P-v,U-y,P,U)};if(!s||!isNaN(e[0])||isNaN(e[1]))return console.log(l),t;for(c=0;c<o;c++)if(E=f,isNaN(e[c])?(f=e[c].toUpperCase(),_=f!==e[c]):c--,h=+e[c+1],d=+e[c+2],_&&(h+=n,d+=i),c||(g=h,m=d),f==="M")p&&(p.length<8?t.length-=1:a+=p.length,Wm(p)),n=g=h,i=m=d,p=[h,d],t.push(p),c+=2,f="L";else if(f==="C")p||(p=[0,0]),_||(n=i=0),p.push(h,d,n+e[c+3]*1,i+e[c+4]*1,n+=e[c+5]*1,i+=e[c+6]*1),c+=6;else if(f==="S")v=n,y=i,(E==="C"||E==="S")&&(v+=n-p[p.length-4],y+=i-p[p.length-3]),_||(n=i=0),p.push(v,y,h,d,n+=e[c+3]*1,i+=e[c+4]*1),c+=4;else if(f==="Q")v=n+(h-n)*r,y=i+(d-i)*r,_||(n=i=0),n+=e[c+3]*1,i+=e[c+4]*1,p.push(v,y,n+(h-n)*r,i+(d-i)*r,n,i),c+=4;else if(f==="T")v=n-p[p.length-4],y=i-p[p.length-3],p.push(n+v,i+y,h+(n+v*1.5-h)*r,d+(i+y*1.5-d)*r,n=h,i=d),c+=2;else if(f==="H")T(n,i,n=h,i),c+=1;else if(f==="V")T(n,i,n,i=h+(_?i-n:0)),c+=1;else if(f==="L"||f==="Z")f==="Z"&&(h=g,d=m,p.closed=!0),(f==="L"||Mi(n-h)>.5||Mi(i-d)>.5)&&(T(n,i,h,d),f==="L"&&(c+=2)),n=h,i=d;else if(f==="A"){if(w=e[c+4],b=e[c+5],v=e[c+6],y=e[c+7],u=7,w.length>1&&(w.length<3?(y=v,v=b,u--):(y=b,v=w.substr(2),u-=2),b=w.charAt(1),w=w.charAt(0)),x=gT(n,i,+e[c+1],+e[c+2],+e[c+3],+w,+b,(_?n:0)+v*1,(_?i:0)+y*1),c+=u,x)for(u=0;u<x.length;u++)p.push(x[u]);n=p[p.length-2],i=p[p.length-1]}else console.log(l);return c=p.length,c<6?(t.pop(),c=0):Wm(p),t.totalPoints=a+c,t}function _T(s,e){e===void 0&&(e=1);for(var t=s[0],n=0,i=[t,n],r=2;r<s.length;r+=2)i.push(t,n,s[r],n=(s[r]-t)*e/2,t=s[r],-n);return i}function Ef(s,e){Mi(s[0]-s[2])<1e-4&&Mi(s[1]-s[3])<1e-4&&(s=s.slice(2));var t=s.length-2,n=+s[0],i=+s[1],r=+s[2],o=+s[3],a=[n,i,n,i],l=r-n,c=o-i,u=s.nonSmooth||[],h=Math.abs(s[t]-n)<.001&&Math.abs(s[t+1]-i)<.001,d,f,_,p,g,m,v,y,x,E,w,b,T,M,S;if(!t)return[n,i,n,i,n,i,n,i];for(h&&(s.push(r,o),r=n,o=i,n=s[t-2],i=s[t-1],s.unshift(n,i),t+=4,u=[0,0].concat(u)),e=e||e===0?+e:1,_=2;_<t;_+=2)if(d=n,f=i,n=r,i=o,r=+s[_+2],o=+s[_+3],!(n===r&&i===o)){if(p=l,g=c,l=r-n,c=o-i,u[_]){a.push(n-(n-d)/4,i-(i-f)/4,n,i,n+(r-n)/4,i+(o-i)/4);continue}m=ir(p*p+g*g),v=ir(l*l+c*c),y=ir(Math.pow(l/v+p/m,2)+Math.pow(c/v+g/m,2)),x=(m+v)*e*.25/y,E=n-(n-d)*(m?x/m:0),w=n+(r-n)*(v?x/v:0),b=n-(E+((w-E)*(m*3/(m+v)+.5)/4||0)),T=i-(i-f)*(m?x/m:0),M=i+(o-i)*(v?x/v:0),S=i-(T+((M-T)*(m*3/(m+v)+.5)/4||0)),a.push(_t(E+b),_t(T+S),_t(n),_t(i),_t(w+b),_t(M+S))}return n!==r||i!==o||a.length<4?a.push(_t(r),_t(o),_t(r),_t(o)):a.length-=2,a.length===2?a.push(n,i,n,i,n,i):h&&(a.splice(0,6),a.length-=6),a.closed=h,a}function B0(s){N0(s[0])&&(s=[s]);var e="",t=s.length,n,i,r,o;for(i=0;i<t;i++){for(o=s[i],e+="M"+_t(o[0])+","+_t(o[1])+" C",n=o.length,r=2;r<n;r++)e+=_t(o[r++])+","+_t(o[r++])+" "+_t(o[r++])+","+_t(o[r++])+" "+_t(o[r++])+","+_t(o[r])+" ";o.closed&&(e+="z")}return e}/*!
 * MotionPathPlugin 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var vT="x,translateX,left,marginLeft,xPercent".split(","),xT="y,translateY,top,marginTop,yPercent".split(","),yT=Math.PI/180,xi,k0,oo,Tf,sh,Zm,ST=function(){return xi||typeof window<"u"&&(xi=window.gsap)&&xi.registerPlugin&&xi},ca=function(e,t,n,i){for(var r=t.length,o=i===2?0:i,a=0;a<r;a++)e[o]=parseFloat(t[a][n]),i===2&&(e[o+1]=0),o+=2;return e},po=function(e,t,n){return parseFloat(e._gsap.get(e,t,n||"px"))||0},H0=function(e){var t=e[0],n=e[1],i;for(i=2;i<e.length;i+=2)t=e[i]+=t,n=e[i+1]+=n},Km=function(e,t,n,i,r,o,a,l,c){if(a.type==="cubic")t=[t];else{a.fromCurrent!==!1&&t.unshift(po(n,i,l),r?po(n,r,c):0),a.relative&&H0(t);var u=r?Ef:_T;t=[u(t,a.curviness)]}return t=o(V0(t,n,a)),Vc(e,n,i,t,"x",l),r&&Vc(e,n,r,t,"y",c),Ss(t,a.resolution||(a.curviness===0?20:12))},MT=function(e){return e},wT=/[-+\.]*\d+\.?(?:e-|e\+)?\d*/g,Jm=function(e,t,n){var i=wn(e),r=0,o=0,a;return(e.tagName+"").toLowerCase()==="svg"?(a=e.viewBox.baseVal,a.width||(a={width:+e.getAttribute("width"),height:+e.getAttribute("height")})):a=t&&e.getBBox&&e.getBBox(),t&&t!=="auto"&&(r=t.push?t[0]*(a?a.width:e.offsetWidth||0):t.x,o=t.push?t[1]*(a?a.height:e.offsetHeight||0):t.y),n.apply(r||o?i.apply({x:r,y:o}):{x:i.e,y:i.f})},Af=function(e,t,n,i){var r=wn(e.parentNode,!0,!0),o=r.clone().multiply(wn(t)),a=Jm(e,n,r),l=Jm(t,i,r),c=l.x,u=l.y,h;return o.e=o.f=0,i==="auto"&&t.getTotalLength&&t.tagName.toLowerCase()==="path"&&(h=t.getAttribute("d").match(wT)||[],h=o.apply({x:+h[0],y:+h[1]}),c+=h.x,u+=h.y),h&&(h=o.apply(t.getBBox()),c-=h.x,u-=h.y),o.e=c-a.x,o.f=u-a.y,o},V0=function(e,t,n){var i=n.align,r=n.matrix,o=n.offsetX,a=n.offsetY,l=n.alignOrigin,c=e[0][0],u=e[0][1],h=po(t,"x"),d=po(t,"y"),f,_,p;return!e||!e.length?mc("M0,0L0,0"):(i&&(i==="self"||(f=Tf(i)[0]||t)===t?xa(e,1,0,0,1,h-c,d-u):(l&&l[2]!==!1?xi.set(t,{transformOrigin:l[0]*100+"% "+l[1]*100+"%"}):l=[po(t,"xPercent")/-100,po(t,"yPercent")/-100],_=Af(t,f,l,"auto"),p=_.apply({x:c,y:u}),xa(e,_.a,_.b,_.c,_.d,h+_.e-(p.x-_.e),d+_.f-(p.y-_.f)))),r?xa(e,r.a,r.b,r.c,r.d,r.e,r.f):(o||a)&&xa(e,1,0,0,1,o||0,a||0),e)},Vc=function(e,t,n,i,r,o){var a=t._gsap,l=a.harness,c=l&&l.aliases&&l.aliases[n],u=c&&c.indexOf(",")<0?c:n,h=e._pt=new k0(e._pt,t,u,0,0,MT,0,a.set(t,u,e));h.u=oo(a.get(t,u,o))||0,h.path=i,h.pp=r,e._props.push(u)},bT=function(e,t){return function(n){return e||t!==1?z0(n,e,t):n}},G0={version:"3.15.1",name:"motionPath",register:function(e,t,n){xi=e,oo=xi.utils.getUnit,Tf=xi.utils.toArray,sh=xi.core.getStyleSaver,Zm=xi.core.reverting||function(){},k0=n},init:function(e,t,n){if(!xi)return console.warn("Please gsap.registerPlugin(MotionPathPlugin)"),!1;(!(typeof t=="object"&&!t.style)||!t.path)&&(t={path:t});var i=[],r=t,o=r.path,a=r.autoRotate,l=r.unitX,c=r.unitY,u=r.x,h=r.y,d=o[0],f=bT(t.start,"end"in t?t.end:1),_,p;if(this.rawPaths=i,this.target=e,this.tween=n,this.styles=sh&&sh(e,"transform"),(this.rotate=a||a===0)&&(this.rOffset=parseFloat(a)||0,this.radians=!!t.useRadians,this.rProp=t.rotation||"rotation",this.rSet=e._gsap.set(e,this.rProp,this),this.ru=oo(e._gsap.get(e,this.rProp))||0),Array.isArray(o)&&!("closed"in o)&&typeof d!="number"){for(p in d)!u&&~vT.indexOf(p)?u=p:!h&&~xT.indexOf(p)&&(h=p);u&&h?i.push(Km(this,ca(ca([],o,u,0),o,h,1),e,u,h,f,t,l||oo(o[0][u]),c||oo(o[0][h]))):u=h=0;for(p in d)p!==u&&p!==h&&i.push(Km(this,ca([],o,p,2),e,p,0,f,t,oo(o[0][p])))}else _=f(V0(mc(t.path),e,t)),Ss(_,t.resolution),i.push(_),Vc(this,e,t.x||"x",_,"x",t.unitX||"px"),Vc(this,e,t.y||"y",_,"y",t.unitY||"px");n.vars.immediateRender&&this.render(n.progress(),this)},render:function(e,t){var n=t.rawPaths,i=n.length,r=t._pt;if(t.tween._time||!Zm()){for(e>1?e=1:e<0&&(e=0);i--;)$m(n[i],e,!i&&t.rotate,n[i]);for(;r;)r.set(r.t,r.p,r.path[r.pp]+r.u,r.d,e),r=r._next;t.rotate&&t.rSet(t.target,t.rProp,n[0].angle*(t.radians?yT:1)+t.rOffset+t.ru,t,e)}else t.styles.revert()},getLength:function(e){return Ss(mc(e)).totalLength},sliceRawPath:z0,getRawPath:mc,pointsToSegment:Ef,stringToRawPath:Hc,rawPathToString:B0,transformRawPath:xa,getGlobalMatrix:wn,getPositionOnPath:$m,cacheRawPathMeasurements:Ss,convertToPath:function(e,t){return Tf(e).map(function(n){return pT(n,t!==!1)})},convertCoordinates:function(e,t,n){var i=wn(t,!0,!0).multiply(wn(e));return n?i.apply(n):i},getAlignMatrix:Af,getRelativePosition:function(e,t,n,i){var r=Af(e,t,n,i);return{x:r.e,y:r.f}},arrayToRawPath:function(e,t){t=t||{};var n=ca(ca([],e,t.x||"x",0),e,t.y||"y",1);return t.relative&&H0(n),[t.type==="cubic"?n:Ef(n,t.curviness)]}};ST()&&xi.registerPlugin(G0);Et.registerPlugin(Go,G0);function ET({root:s,brain:e,world:t,voice:n,onToast:i,onEmergencyTrigger:r,onPhonePing:o,reducedMotion:a}){var $;const l=s.querySelector("#perceive-list"),c=s.querySelector("#count-spoken"),u=s.querySelector("#count-detected"),h=s.querySelector("#count-silent"),d=s.querySelectorAll(".sim-tab-btn"),f=s.querySelectorAll(".sim-tab-panel"),_=s.querySelector("#narrator-feed-list"),p=s.querySelector("#sentinel-feed-list"),g=s.querySelector("#attention-saved-pct"),m=s.querySelector("#silence-log-list"),v=s.querySelector("#memory-query-input"),y=s.querySelector("#memory-ask-btn"),x=s.querySelector("#memory-answer"),E=s.querySelector("#pilot-uplink-btn"),w=s.querySelector("#pilot-anon-toggle"),b=s.querySelector("#pilot-status"),T=s.querySelector("#pilot-video-wrap"),M=s.querySelector("#pilot-chat-list"),S=s.querySelector("#pilot-handshake-dot"),C=s.querySelector("#health-sparkline-poly"),P=s.querySelector("#health-stress-demo"),U=s.querySelector("#health-alert-box"),O=s.querySelector("#silent-comm-modal"),F=s.querySelector("#silent-comm-input"),z=s.querySelector("#silent-comm-speak"),W=s.querySelector("#silent-comm-close"),D=s.querySelector("#help-modal"),q=s.querySelector("#help-modal-close"),I=[];s.querySelectorAll("[data-lenis-panel]").forEach(te=>{const Me=te.firstElementChild;Me&&I.push(Gx(te,Me,{reducedMotion:a}))});const ne=te=>{d.forEach(Me=>{const ue=Me.dataset.tab===te;Me.classList.toggle("is-active",ue),Me.setAttribute("aria-selected",String(ue))}),f.forEach(Me=>{const ue=Me.dataset.panel===te;Me.hidden=!ue}),I.forEach(Me=>Me.resize())};d.forEach(te=>{te.addEventListener("click",()=>ne(te.dataset.tab))});const _e={spoken:0,detected:0,silent:0,saved:98};let Se="";const J=Array(20).fill(72);let oe=0;const ae=te=>{if(a){c&&(c.textContent=`${te.spokenCount} SPOKEN`),u&&(u.textContent=`${te.detectedCount} DETECTED`),h&&(h.textContent=`${te.keptSilentCount} KEPT SILENT`),g&&(g.textContent=`${te.attentionSaved.toFixed(1)}%`);return}Et.to(_e,{spoken:te.spokenCount,detected:te.detectedCount,silent:te.keptSilentCount,saved:te.attentionSaved,duration:.45,snap:{spoken:1,detected:1,silent:1},overwrite:"auto",onUpdate:()=>{c&&(c.textContent=`${Math.round(_e.spoken)} SPOKEN`),u&&(u.textContent=`${Math.round(_e.detected)} DETECTED`),h&&(h.textContent=`${Math.round(_e.silent)} KEPT SILENT`),g&&(g.textContent=`${_e.saved.toFixed(1)}%`)}})},ie=(te,Me)=>{if(!l)return;const ue=te.map(V=>V.id).join(","),L=ue!==Se&&Se!=="";Se=ue;let A=null;L&&!a&&l.children.length>0&&(A=Go.getState(l.children));const k=new Map;Array.from(l.children).forEach(V=>k.set(V.dataset.eid,V));const se=te.map(V=>{let K=k.get(V.id);K||(K=document.createElement("li"),K.className="perceive-item",K.dataset.eid=V.id,K.innerHTML=`
          <div class="perceive-top">
            <span class="p-name"></span>
            <span class="p-meta"></span>
          </div>
          <div class="p-bar-track"><div class="p-bar-fill"></div></div>
        `),K.classList.toggle("is-winner",V.id===Me),K.classList.toggle("is-critical",V.id===Me&&V.isCritical),K.querySelector(".p-name").textContent=V.name,K.querySelector(".p-meta").textContent=`${V.dist.toFixed(1)}m · ${V.bearing} · ${V.category}`;const he=K.querySelector(".p-bar-fill");return he.style.width=`${Math.round(V.salience*100)}%`,K});l.replaceChildren(...se),A&&Go.from(A,{duration:.32,ease:"power2.out",absolute:!1})},ve=()=>{const te=(v==null?void 0:v.value)||"keys",Me=e.queryMemory(te);if(Me)x&&(x.textContent=Me.answer),t.highlightMemoryTarget(Me.position),n.speak(Me.answer),i==null||i(`Memory Palace: ${Me.answer}`);else{const ue=`No recent memory matching "${te}". Try "keys", "phone", "pills", or drop an item (M).`;x&&(x.textContent=ue),i==null||i(ue)}};y==null||y.addEventListener("click",ve),v==null||v.addEventListener("keydown",te=>{te.key==="Enter"&&ve()});let we=!0;w==null||w.addEventListener("click",()=>{we=!we,w.textContent=we?"FEED ANONYMIZED — face-blurred · no name · no face":"FEED STANDARD — anonymized protection paused",w.classList.toggle("is-active",we),T==null||T.classList.toggle("is-blurred",we)});const xe=()=>{ne("pilot"),b&&(b.textContent="UPLINKING TO TRUSTED PILOT NETWORK…"),T&&(T.hidden=!1),M&&(M.innerHTML=""),S&&!a&&(Et.set(S,{opacity:1}),Et.to(S,{duration:1.1,repeat:1,ease:"power1.inOut",motionPath:{path:"M 14 28 C 60 4, 140 52, 196 28",autoRotate:!1},onComplete:()=>Et.set(S,{opacity:0})}));const te=[{who:"PILOT",text:"Connected. Feed is anonymized — I only see spatial edges and crosswalk ahead."},{who:"PILOT",text:"Clear curb 2 meters left. Bus 22 is pulling up to the shelter."},{who:"SENTINEL",text:"Handing local salience back when crossing clears."}];window.clearTimeout(oe),oe=window.setTimeout(()=>{b&&(b.textContent="PILOT CONNECTED · ENCRYPTED ANONYMIZED STREAM"),n.speak("Remote pilot connected."),te.forEach((Me,ue)=>{window.setTimeout(()=>{if(!M)return;const L=document.createElement("div");L.className=`pilot-msg ${Me.who==="PILOT"?"is-pilot":"is-sys"}`,L.innerHTML=`<strong>${Me.who}:</strong> ${Me.text}`,M.appendChild(L)},ue*950)})},950)};E==null||E.addEventListener("click",xe),P==null||P.addEventListener("click",()=>{U&&(U.hidden=!1,U.textContent="STRESS / FALL SPIKE DETECTED — HR elevated. Tap twice to notify Remote Pilot or press F for exit."),r==null||r()}),($=s.querySelector("#help-phone-ping-btn"))==null||$.addEventListener("click",()=>o==null?void 0:o());const ze=()=>{O&&(O.hidden=!1,F==null||F.focus())},Ie=()=>{O&&(O.hidden=!0)};z==null||z.addEventListener("click",()=>{var Me;const te=(Me=F==null?void 0:F.value)==null?void 0:Me.trim();te&&(n.speak(te,{force:!0}),i==null||i(`Spoke out loud: "${te}"`),F&&(F.value=""))}),W==null||W.addEventListener("click",Ie);let ye=null;const N=()=>{D&&(ye=document.activeElement,D.hidden=!1,q==null||q.focus())},He=()=>{var te;D&&(D.hidden=!0,(te=ye==null?void 0:ye.focus)==null||te.call(ye))};q==null||q.addEventListener("click",He);const Le=te=>{if(te.key==="Escape"){O&&!O.hidden&&Ie(),D&&!D.hidden&&He();return}if(te.key==="Tab"&&D&&!D.hidden){const Me=D.querySelectorAll('button, [href], input, [tabindex]:not([tabindex="-1"])');if(!Me.length)return;const ue=Me[0],L=Me[Me.length-1];te.shiftKey&&document.activeElement===ue?(te.preventDefault(),L.focus()):!te.shiftKey&&document.activeElement===L&&(te.preventDefault(),ue.focus())}};return window.addEventListener("keydown",Le),{switchTab:ne,triggerPilotUplink:xe,openSilentModal:ze,closeSilentModal:Ie,isSilentModalOpen:()=>!!(O&&!O.hidden),openHelpModal:N,closeHelpModal:He,update(te){var Me;if(ie(te.entities,(Me=te.winner)==null?void 0:Me.id),ae(te.stats),_&&(_.innerHTML=te.narratorFeed.slice(0,6).map(ue=>`<li>${ue}</li>`).join("")),p&&(p.innerHTML=te.sentinelFeed.length?te.sentinelFeed.slice(0,4).map(ue=>`<li>${ue}</li>`).join(""):'<li class="is-quiet">… silent — monitoring world</li>'),m&&(m.innerHTML=te.silenceLog.slice(0,35).map(ue=>`
            <li class="log-row">
              <span class="log-ts">${ue.ts}</span>
              <span class="log-badge badge-${ue.decision.toLowerCase()}">${ue.decision}</span>
              <span class="log-entity">${ue.entity} (${ue.dist})</span>
              <span class="log-score">S:${ue.salience}</span>
              <span class="log-reason">${ue.reason}</span>
            </li>`).join("")),C){J.push(te.heartRate),J.length>20&&J.shift();const ue=J.map((L,A)=>{const k=A/19*180,se=40-Math.max(4,Math.min(36,(L-60)/70*32));return`${k.toFixed(1)},${se.toFixed(1)}`}).join(" ");C.setAttribute("points",ue)}},dispose(){window.clearTimeout(oe),window.removeEventListener("keydown",Le),I.forEach(te=>te.destroy())}}}function jm({onExitToDeck:s,cursor:e,reducedMotion:t}){const n=document.getElementById("sim-view");if(!n)return{unmount(){}};n.hidden=!1,document.body.classList.add("is-sim-active"),document.body.classList.remove("is-loading");const i=n.querySelector("#sim-viewport"),r=n.querySelector("#touch-joystick"),o=n.querySelector("#belt-visualizer"),a=n.querySelector("#hud-haptics"),l=n.querySelector("#scenario-title-card"),c=EE(i,{reducedMotion:t}),u=CE();u.seedMemories(c.entities);const h=RE(),d=UE({root:n,reducedMotion:t});d.playEntrance();const f=TE({canvasEl:i.querySelector("canvas"),joystickEl:r,colliders:c.colliders,onManualInput:()=>d.showToast("Manual control resumed"),reducedMotion:t});h.reset(f.position,f.getYaw());const _=PE({beltContainer:o,countEl:a,onToast:D=>d.showToast(D)});let p=null,g=null;const m=LE({onStatus:D=>{var q;(q=n.querySelector("#btn-sim-voice"))==null||q.classList.toggle("is-active",D)},onToast:D=>d.showToast(D),onCommand:D=>{if(D.includes("key"))p==null||p.runScenario(7);else if(D.includes("demo 6")||D.includes("bus"))p==null||p.runScenario(6);else if(D.includes("guide")||D.includes("tour"))p==null||p.toggleAutoTour();else if(D.includes("navigation")||D.includes("navigate"))p==null||p.toggleNavigation();else if(D.includes("emergency")||D.includes("fire"))p==null||p.toggleEmergency();else{const q=D.match(/demo\s*(\d)/);q&&(p==null||p.runScenario(Number(q[1])))}}});p=NE({world:c,player:f,brain:u,slam:h,haptics:_,voice:m,titleCardEl:l,onToast:D=>d.showToast(D),onEmergencyChange:D=>{n.classList.toggle("is-emergency",D)},onMemoryHighlight:D=>{const q=n.querySelector("#memory-answer");q&&D&&(q.textContent=D.answer)},reducedMotion:t}),g=ET({root:n,brain:u,world:c,voice:m,onToast:D=>d.showToast(D),onEmergencyTrigger:()=>p.toggleEmergency(),onPhonePing:()=>p.triggerPhonePing(),reducedMotion:t});const v=DE({overlayEl:n.querySelector("#camera-overlay"),videoEl:n.querySelector("#camera-video"),canvasEl:n.querySelector("#camera-canvas"),statusEl:n.querySelector("#camera-status"),closeBtn:n.querySelector("#camera-close"),onDepth:D=>h.ingestCameraDepth(D),onClose:()=>{var D;return(D=n.querySelector("#btn-sim-camera"))==null?void 0:D.classList.remove("is-active")}});let y=!1,x=!1;const E=[],w=(D,q)=>{const I=n.querySelector(D);I&&(I.addEventListener("click",q),E.push(()=>I.removeEventListener("click",q)))};w("#btn-sim-camera",async()=>{var q;const D=await v.start();(q=n.querySelector("#btn-sim-camera"))==null||q.classList.toggle("is-active",D)}),w("#btn-sim-voice",()=>m.toggleListening()),w("#btn-sim-privacy",()=>{var D;y=!y,c.setPrivacyShield(y),d.setPrivacyShield(y),(D=n.querySelector("#btn-sim-privacy"))==null||D.classList.toggle("is-active",y)}),w("#btn-sim-lowpower",()=>{var D;x=!x,c.setLowPower(x),(D=n.querySelector("#btn-sim-lowpower"))==null||D.classList.toggle("is-active",x),d.showToast(x?"Low-Power mode ON (bloom & high DPR off)":"Low-Power mode OFF")}),w("#btn-sim-help",()=>g.openHelpModal()),w("#btn-sim-exit",()=>s()),w("#hud-loc",()=>{const D=n.querySelector("#hud-loc-detail");D&&(D.hidden=!D.hidden)}),w("#act-tour",()=>p.toggleAutoTour()),w("#act-nav",()=>p.toggleNavigation()),w("#act-scan",()=>p.runScanMode()),w("#act-alarm",()=>p.toggleEmergency()),w("#act-drop",()=>p.dropCarriedObject()),w("#act-phone",()=>p.listenClapWhistle()),n.querySelectorAll("[data-scenario]").forEach(D=>{const q=()=>p.runScenario(Number(D.dataset.scenario));D.addEventListener("click",q),E.push(()=>D.removeEventListener("click",q))});let b=0;const T=D=>{if(D.target.closest("button, input, .sim-panel, .sim-modal"))return;const q=performance.now();q-b<380?(b=0,g.triggerPilotUplink()):b=q};i.addEventListener("pointerup",T),E.push(()=>i.removeEventListener("pointerup",T));let M=0;const S=D=>{if(D.target&&["INPUT","TEXTAREA","SELECT"].includes(D.target.tagName))return;const q=D.key.toLowerCase();if(/^[1-9]$/.test(q))p.runScenario(Number(q));else if(q==="0")p.toggleAutoTour();else if(q==="n")p.toggleNavigation();else if(q==="f")p.toggleEmergency();else if(q==="m")p.dropCarriedObject();else if(q==="r")p.runScanMode();else if(q==="c")p.listenClapWhistle();else if(q==="v")D.preventDefault(),g.isSilentModalOpen()?g.closeSilentModal():g.openSilentModal();else if(q==="b")_.pairBluetoothBelt();else if(q==="?")g.openHelpModal();else if(q==="d"){const I=performance.now();I-M<380?(M=0,g.triggerPilotUplink()):M=I}};window.addEventListener("keydown",S),E.push(()=>window.removeEventListener("keydown",S)),e==null||e.refreshCards(n);let C=0,P=performance.now(),U=0,O=null,F=!1;const z=D=>{if(F)return;C=requestAnimationFrame(z);const q=Math.min(.05,(D-P)/1e3);P=D,f.update(q);const I=h.update(f.position,f.getYaw(),q,c.entities,D);if(D-U>=100){if(U=D,O=u.tick({playerPos:f.position,playerYaw:f.getYaw(),playerVel:f.velocity,entities:c.entities,now:D}),O.action.haptic){const ne=O.action.haptic;_.pulse(ne.relAngle,ne.intensity,ne.pattern)}O.action.decision==="SPOKE"&&O.action.spokenLine?(d.showSpokenCaption(O.action.spokenLine),m.speak(O.action.spokenLine)):O.action.decision==="SILENT"&&d.pulseSilence(),I.loopClosed&&d.showToast("LOOP CLOSED — drift corrected via place memory"),d.updateTelemetry({heartRate:O.heartRate,slamState:I}),g.update(O)}c.isWebGL?c.update(q,f.position,f.getYaw(),f.getPitch(),O):c.update(q,f.position,f.getYaw(),O)},W=()=>{document.hidden?(F=!0,cancelAnimationFrame(C)):(F=!1,P=performance.now(),C=requestAnimationFrame(z))};return document.addEventListener("visibilitychange",W),E.push(()=>document.removeEventListener("visibilitychange",W)),C=requestAnimationFrame(z),{unmount(){cancelAnimationFrame(C),E.forEach(D=>D()),v.dispose(),p.dispose(),g.dispose(),d.dispose(),m.dispose(),_.dispose(),f.dispose(),c.dispose(),document.body.classList.remove("is-sim-active"),n.classList.remove("is-emergency","is-silent-emphasis"),n.hidden=!0}}}function TT({toSimulator:s,deckHandle:e,reducedMotion:t,onSwap:n}){var l,c;const i=document.getElementById("route-iris"),r=i==null?void 0:i.querySelector(".iris-core"),o=i==null?void 0:i.querySelector(".preloader-line");if(!i||t){n();return}i.classList.add("is-active"),s&&(e!=null&&e.lenisCtrl)&&e.lenisCtrl.pause();const a=Et.timeline({onComplete:()=>{i.classList.remove("is-active"),Et.set([i,r,o],{clearProps:"all"})}});if(s){const u=(l=e==null?void 0:e.sceneCtrl)==null?void 0:l.call(e);(c=u==null?void 0:u.uniforms)!=null&&c.uCollapse&&a.to(u.uniforms.uCollapse,{value:1,duration:.45,ease:"power2.in"},0),a.fromTo(r,{scale:0,opacity:0},{scale:1.8,opacity:1,duration:.35,ease:"power2.out"},.05).to(r,{scale:.1,opacity:0,duration:.25,ease:"power2.in"},.4).fromTo(i,{opacity:0},{opacity:1,duration:.35,ease:"power2.inOut"},.15).fromTo(o,{scaleX:0},{scaleX:1,duration:.5,ease:"power2.inOut"},.45).add(()=>n()).to(i,{opacity:0,duration:.45,ease:"power2.out"},"+=0.08")}else a.fromTo(i,{opacity:0},{opacity:1,duration:.35,ease:"power2.inOut"}).fromTo(o,{scaleX:0},{scaleX:1,duration:.4,ease:"power2.inOut"},.1).add(()=>n()).to(i,{opacity:0,duration:.45,ease:"power2.out"},"+=0.08")}function AT(){var l;const s=window.matchMedia("(prefers-reduced-motion: reduce)").matches,e=dx(s);let t=null,n=null,i=!1,r=!0;const o=fx(c=>{if(i)return;i=!0;const u=c==="/simulator";TT({toSimulator:u,deckHandle:t,reducedMotion:s,onSwap:()=>{u?(t==null||t.unmount(),t=null,n=jm({onExitToDeck:()=>o.navigate("/"),cursor:e,reducedMotion:s})):(n==null||n.unmount(),n=null,t=Cm({onLaunchSimulator:()=>o.navigate("/simulator"),cursor:e,reducedMotion:s,showPreloader:!1})),i=!1}})});o.getCurrent()==="/simulator"?((l=document.getElementById("preloader"))==null||l.classList.add("is-done"),n=jm({onExitToDeck:()=>o.navigate("/"),cursor:e,reducedMotion:s})):t=Cm({onLaunchSimulator:()=>o.navigate("/simulator"),cursor:e,reducedMotion:s,showPreloader:r}),r=!1;const a=()=>{t==null||t.unmount(),n==null||n.unmount(),o.destroy(),e.destroy()};window.addEventListener("beforeunload",a,{once:!0})}AT();
