const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/dist-DosBrW-l.js","assets/version-BgxZNi8T.js","assets/coco-ssd.es2017.esm.min-DzN24Yni.js"])))=>i.map(i=>d[i]);
var $_=Object.defineProperty;var Z_=(s,e,t)=>e in s?$_(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var Oe=(s,e,t)=>Z_(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();function nr(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function ig(s,e){s.prototype=Object.create(e.prototype),s.prototype.constructor=s,s.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var oi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Fa={duration:.5,overwrite:!1,delay:0},Rf,dn,Ft,yi=1e8,Pt=1/yi,ah=Math.PI*2,K_=ah/4,J_=0,rg=Math.sqrt,j_=Math.cos,Q_=Math.sin,ln=function(e){return typeof e=="string"},Gt=function(e){return typeof e=="function"},mr=function(e){return typeof e=="number"},Pf=function(e){return typeof e>"u"},Xi=function(e){return typeof e=="object"},Hn=function(e){return e!==!1},Lf=function(){return typeof window<"u"},Qa=function(e){return Gt(e)||ln(e)},sg=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Sn=Array.isArray,ev=/random\([^)]+\)/g,tv=/,\s*/g,Ld=/(?:-?\.?\d|\.)+/gi,og=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ao=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,tu=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,ag=/[+-]=-?[.\d]+/,nv=/[^,'"\[\]\s]+/gi,iv=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Bt,Ni,lh,Df,li={},_c={},lg,cg=function(e){return(_c=Co(e,li))&&qn},If=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},za=function(e,t){return!t&&console.warn(e)},ug=function(e,t){return e&&(li[e]=t)&&_c&&(_c[e]=t)||li},Ba=function(){return 0},rv={suppressEvents:!0,isStart:!0,kill:!1},Jl={suppressEvents:!0,kill:!1},sv={suppressEvents:!0},Nf={},Ir=[],ch={},hg,Qn={},nu={},Dd=30,jl=[],Uf="",Of=function(e){var t=e[0],n,i;if(Xi(t)||Gt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=jl.length;i--&&!jl[i].targetTest(t););n=jl[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Ig(e[i],n)))||e.splice(i,1);return e},ps=function(e){return e._gsap||Of(Si(e))[0]._gsap},fg=function(e,t,n){return(n=e[t])&&Gt(n)?e[t]():Pf(n)&&e.getAttribute&&e.getAttribute(t)||n},Vn=function(e,t){return(e=e.split(",")).forEach(t)||e},Wt=function(e){return Math.round(e*1e5)/1e5||0},zt=function(e){return Math.round(e*1e7)/1e7||0},mo=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},ov=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},vc=function(){var e=Ir.length,t=Ir.slice(0),n,i;for(ch={},Ir.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Ff=function(e){return!!(e._initted||e._startAt||e.add)},dg=function(e,t,n,i){Ir.length&&!dn&&vc(),e.render(t,n,!!(dn&&t<0&&Ff(e))),Ir.length&&!dn&&vc()},pg=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(nv).length<2?t:ln(e)?e.trim():e},mg=function(e){return e},ci=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},av=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},Co=function(e,t){for(var n in t)e[n]=t[n];return e},Id=function s(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Xi(t[n])?s(e[n]||(e[n]={}),t[n]):t[n]);return e},xc=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},Sa=function(e){var t=e.parent||Bt,n=e.keyframes?av(Sn(e.keyframes)):ci;if(Hn(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},lv=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},gg=function(e,t,n,i,r){var o=e[i],a;if(r)for(a=t[r];o&&o[r]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},Wc=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=t._prev,o=t._next;r?r._next=o:e[n]===t&&(e[n]=o),o?o._prev=r:e[i]===t&&(e[i]=r),t._next=t._prev=t.parent=null},Br=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},ms=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},cv=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},uh=function(e,t,n,i){return e._startAt&&(dn?e._startAt.revert(Jl):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},uv=function s(e){return!e||e._ts&&s(e.parent)},Nd=function(e){return e._repeat?Ro(e._tTime,e=e.duration()+e._rDelay)*e:0},Ro=function(e,t){var n=Math.floor(e=zt(e/t));return e&&n===e?n-1:n},yc=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Xc=function(e){return e._end=zt(e._start+(e._tDur/Math.abs(e._ts||e._rts||Pt)||0))},qc=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=zt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Xc(e),n._dirty||ms(n,e)),e},_g=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=yc(e.rawTime(),t),(!t._dur||Ja(0,t.totalDuration(),n)-t._tTime>Pt)&&t.render(n,!0)),ms(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Pt}},Fi=function(e,t,n,i){return t.parent&&Br(t),t._start=zt((mr(n)?n:!n&&Sc(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Bt?pi(e,n,t):e._time)+t._delay),t._end=zt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),gg(e,t,"_first","_last",e._sort?"_start":0),Sc(t)||(e._recent=t),i||_g(e,t),e._ts<0&&qc(e,e._tTime),e},vg=function(e,t){return(li.ScrollTrigger||If("scrollTrigger",t))&&li.ScrollTrigger.create(t,e)},xg=function(e,t,n,i,r){if(Bf(e,t,r),!e._initted)return 1;if(!n&&e._pt&&!dn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&hg!==ni.frame)return Ir.push(e),e._lazy=[r,i],1},hv=function s(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||s(t))},Sc=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},fv=function(e,t,n,i){var r=e.ratio,o=t<0||!t&&(!e._start&&hv(e)&&!(!e._initted&&Sc(e))||(e._ts<0||e._dp._ts<0)&&!Sc(e))?0:1,a=e._rDelay,l=0,c,u,h;if(a&&e._repeat&&(l=Ja(0,e._tDur,t),u=Ro(l,a),e._yoyo&&u&1&&(o=1-o),u!==Ro(e._tTime,a)&&(r=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==r||dn||i||e._zTime===Pt||!t&&e._zTime){if(!e._initted&&xg(e,t,i,n,l))return;for(h=e._zTime,e._zTime=t||(n?Pt:0),n||(n=t&&!h),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&uh(e,t,n,!0),e._onUpdate&&!n&&ri(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&ri(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Br(e,1),!n&&!dn&&(ri(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},dv=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},Po=function(e,t,n,i){var r=e._repeat,o=zt(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=r?r<0?1e10:zt(o*(r+1)+e._rDelay*r):o,a>0&&!i&&qc(e,e._tTime=e._tDur*a),e.parent&&Xc(e),n||ms(e.parent,e),e},Ud=function(e){return e instanceof Bn?ms(e):Po(e,e._dur)},pv={_start:0,endTime:Ba,totalDuration:Ba},pi=function s(e,t,n){var i=e.labels,r=e._recent||pv,o=e.duration()>=yi?r.endTime(!1):e._dur,a,l,c;return ln(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?r:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(Sn(n)?n[0]:n).totalDuration()),a>1?s(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},Ma=function(e,t,n){var i=mr(t[1]),r=(i?2:1)+(e<2?0:1),o=t[r],a,l;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Hn(l.vars.inherit)&&l.parent;o.immediateRender=Hn(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[r-1]}return new Kt(t[0],o,t[r+1])},Xr=function(e,t){return e||e===0?t(e):t},Ja=function(e,t,n){return n<e?e:n>t?t:n},vn=function(e,t){return!ln(e)||!(t=iv.exec(e))?"":t[1]},mv=function(e,t,n){return Xr(n,function(i){return Ja(e,t,i)})},hh=[].slice,yg=function(e,t){return e&&Xi(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Xi(e[0]))&&!e.nodeType&&e!==Ni},gv=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var r;return ln(i)&&!t||yg(i,1)?(r=n).push.apply(r,Si(i)):n.push(i)})||n},Si=function(e,t,n){return Ft&&!t&&Ft.selector?Ft.selector(e):ln(e)&&!n&&(lh||!Lo())?hh.call((t||Df).querySelectorAll(e),0):Sn(e)?gv(e,n):yg(e)?hh.call(e,0):e?[e]:[]},fh=function(e){return e=Si(e)[0]||za("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Si(t,n.querySelectorAll?n:n===e?za("Invalid scope")||Df.createElement("div"):e)}},Sg=function(e){return e.sort(function(){return .5-Math.random()})},Mg=function(e){if(Gt(e))return e;var t=Xi(e)?e:{each:e},n=gs(t.ease),i=t.from||0,r=parseFloat(t.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=t.axis,u=i,h=i;return ln(i)?u=h={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],h=i[1]),function(d,f,_){var g=(_||t).length,p=o[g],m,v,y,x,E,b,w,T,M;if(!p){if(M=t.grid==="auto"?0:(t.grid||[1,yi])[1],!M){for(w=-yi;w<(w=_[M++].getBoundingClientRect().left)&&M<g;);M<g&&M--}for(p=o[g]=[],m=l?Math.min(M,g)*u-.5:i%M,v=M===yi?0:l?g*h/M-.5:i/M|0,w=0,T=yi,b=0;b<g;b++)y=b%M-m,x=v-(b/M|0),p[b]=E=c?Math.abs(c==="y"?x:y):rg(y*y+x*x),E>w&&(w=E),E<T&&(T=E);i==="random"&&Sg(p),p.max=w-T,p.min=T,p.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(M>g?g-1:c?c==="y"?g/M:M:Math.max(M,g/M))||0)*(i==="edges"?-1:1),p.b=g<0?r-g:r,p.u=vn(t.amount||t.each)||0,n=n&&g<0?Rv(n):n}return g=(p[d]-p.min)/p.max||0,zt(p.b+(n?n(g):g)*p.v)+p.u}},dh=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=zt(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(mr(n)?0:vn(n))}},bg=function(e,t){var n=Sn(e),i,r;return!n&&Xi(e)&&(i=n=e.radius||yi,e.values?(e=Si(e.values),(r=!mr(e[0]))&&(i*=i)):e=dh(e.increment)),Xr(t,n?Gt(e)?function(o){return r=e(o),Math.abs(r-o)<=i?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=yi,u=0,h=e.length,d,f;h--;)r?(d=e[h].x-a,f=e[h].y-l,d=d*d+f*f):d=Math.abs(e[h]-a),d<c&&(c=d,u=h);return u=!i||c<=i?e[u]:o,r||u===o||mr(o)?u:u+vn(o)}:dh(e))},wg=function(e,t,n,i){return Xr(Sn(e)?!t:n===!0?!!(n=0):!i,function(){return Sn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},_v=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(r,o){return o(r)},i)}},vv=function(e,t){return function(n){return e(parseFloat(n))+(t||vn(n))}},xv=function(e,t,n){return Tg(e,t,0,1,n)},Eg=function(e,t,n){return Xr(n,function(i){return e[~~t(i)]})},yv=function s(e,t,n){var i=t-e;return Sn(e)?Eg(e,s(0,e.length),t):Xr(n,function(r){return(i+(r-e)%i)%i+e})},Sv=function s(e,t,n){var i=t-e,r=i*2;return Sn(e)?Eg(e,s(0,e.length-1),t):Xr(n,function(o){return o=(r+(o-e)%r)%r||0,e+(o>i?r-o:o)})},ka=function(e){return e.replace(ev,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(tv);return wg(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},Tg=function(e,t,n,i,r){var o=t-e,a=i-n;return Xr(r,function(l){return n+((l-e)/o*a||0)})},Mv=function s(e,t,n,i){var r=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!r){var o=ln(e),a={},l,c,u,h,d;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(Sn(e)&&!Sn(t)){for(u=[],h=e.length,d=h-2,c=1;c<h;c++)u.push(s(e[c-1],e[c]));h--,r=function(_){_*=h;var g=Math.min(d,~~_);return u[g](_-g)},n=t}else i||(e=Co(Sn(e)?[]:{},e));if(!u){for(l in t)zf.call(a,e,l,"get",t[l]);r=function(_){return Vf(_,a)||(o?e.p:e)}}}return Xr(n,r)},Od=function(e,t,n){var i=e.labels,r=yi,o,a,l;for(o in i)a=i[o]-t,a<0==!!n&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},ri=function(e,t,n){var i=e.vars,r=i[t],o=Ft,a=e._ctx,l,c,u;if(r)return l=i[t+"Params"],c=i.callbackScope||e,n&&Ir.length&&vc(),a&&(Ft=a),u=l?r.apply(c,l):r.call(c),Ft=o,u},ha=function(e){return Br(e),e.scrollTrigger&&e.scrollTrigger.kill(!!dn),e.progress()<1&&ri(e,"onInterrupt"),e},lo,Ag=[],Cg=function(e){if(e)if(e=!e.name&&e.default||e,Lf()||e.headless){var t=e.name,n=Gt(e),i=t&&!n&&e.init?function(){this._props=[]}:e,r={init:Ba,render:Vf,add:zf,kill:Bv,modifier:zv,rawVars:0},o={targetTest:0,get:0,getSetter:Hf,aliases:{},register:0};if(Lo(),e!==i){if(Qn[t])return;ci(i,ci(xc(e,r),o)),Co(i.prototype,Co(r,xc(e,o))),Qn[i.prop=t]=i,e.targetTest&&(jl.push(i),Nf[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}ug(t,i),e.register&&e.register(qn,i,Gn)}else Ag.push(e)},Lt=255,fa={aqua:[0,Lt,Lt],lime:[0,Lt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Lt],navy:[0,0,128],white:[Lt,Lt,Lt],olive:[128,128,0],yellow:[Lt,Lt,0],orange:[Lt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Lt,0,0],pink:[Lt,192,203],cyan:[0,Lt,Lt],transparent:[Lt,Lt,Lt,0]},iu=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Lt+.5|0},Rg=function(e,t,n){var i=e?mr(e)?[e>>16,e>>8&Lt,e&Lt]:0:fa.black,r,o,a,l,c,u,h,d,f,_;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),fa[e])i=fa[e];else if(e.charAt(0)==="#"){if(e.length<6&&(r=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+r+r+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Lt,i&Lt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Lt,e&Lt]}else if(e.substr(0,3)==="hsl"){if(i=_=e.match(Ld),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,r=u*2-o,i.length>3&&(i[3]*=1),i[0]=iu(l+1/3,r,o),i[1]=iu(l,r,o),i[2]=iu(l-1/3,r,o);else if(~e.indexOf("="))return i=e.match(og),n&&i.length<4&&(i[3]=1),i}else i=e.match(Ld)||fa.transparent;i=i.map(Number)}return t&&!_&&(r=i[0]/Lt,o=i[1]/Lt,a=i[2]/Lt,h=Math.max(r,o,a),d=Math.min(r,o,a),u=(h+d)/2,h===d?l=c=0:(f=h-d,c=u>.5?f/(2-h-d):f/(h+d),l=h===r?(o-a)/f+(o<a?6:0):h===o?(a-r)/f+2:(r-o)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},Pg=function(e){var t=[],n=[],i=-1;return e.split(Nr).forEach(function(r){var o=r.match(ao)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},Fd=function(e,t,n){var i="",r=(e+i).match(Nr),o=t?"hsla(":"rgba(",a=0,l,c,u,h;if(!r)return e;if(r=r.map(function(d){return(d=Rg(d,t,1))&&o+(t?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(u=Pg(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(Nr,"1").split(ao),h=c.length-1;a<h;a++)i+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(u.length?u:r.length?r:n).shift());if(!c)for(c=e.split(Nr),h=c.length-1;a<h;a++)i+=c[a]+r[a];return i+c[h]},Nr=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in fa)s+="|"+e+"\\b";return new RegExp(s+")","gi")})(),bv=/hsl[a]?\(/,Lg=function(e){var t=e.join(" "),n;if(Nr.lastIndex=0,Nr.test(t))return n=bv.test(t),e[1]=Fd(e[1],n),e[0]=Fd(e[0],n,Pg(e[1])),!0},Ha,ni=(function(){var s=Date.now,e=500,t=33,n=s(),i=n,r=1e3/240,o=r,a=[],l,c,u,h,d,f,_=function g(p){var m=s()-i,v=p===!0,y,x,E,b;if((m>e||m<0)&&(n+=m-t),i+=m,E=i-n,y=E-o,(y>0||v)&&(b=++h.frame,d=E-h.time*1e3,h.time=E=E/1e3,o+=y+(y>=r?0:r-y),x=1),v||(l=c(g)),x)for(f=0;f<a.length;f++)a[f](E,d,b,p)};return h={time:0,frame:0,tick:function(){_(!0)},deltaRatio:function(p){return d/(1e3/(p||60))},wake:function(){lg&&(!lh&&Lf()&&(Ni=lh=window,Df=Ni.document||{},li.gsap=qn,(Ni.gsapVersions||(Ni.gsapVersions=[])).push(qn.version),cg(_c||Ni.GreenSockGlobals||!Ni.gsap&&Ni||{}),Ag.forEach(Cg)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=u||function(p){return setTimeout(p,o-h.time*1e3+1|0)},Ha=1,_(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Ha=0,c=Ba},lagSmoothing:function(p,m){e=p||1/0,t=Math.min(m||33,e)},fps:function(p){r=1e3/(p||240),o=h.time*1e3+r},add:function(p,m,v){var y=m?function(x,E,b,w){p(x,E,b,w),h.remove(y)}:p;return h.remove(p),a[v?"unshift":"push"](y),Lo(),y},remove:function(p,m){~(m=a.indexOf(p))&&a.splice(m,1)&&f>=m&&f--},_listeners:a},h})(),Lo=function(){return!Ha&&ni.wake()},pt={},wv=/^[\d.\-M][\d.\-,\s]/,Ev=/["']/g,Tv=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],r=1,o=n.length,a,l,c;r<o;r++)l=n[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[i]=isNaN(c)?c.replace(Ev,"").trim():+c,i=l.substr(a+1).trim();return t},Av=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},Cv=function(e){var t=(e+"").split("("),n=pt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[Tv(t[1])]:Av(e).split(",").map(pg)):pt._CE&&wv.test(e)?pt._CE("",e):n},Rv=function(e){return function(t){return 1-e(1-t)}},gs=function(e,t){return e&&(Gt(e)?e:pt[e]||Cv(e))||t},Ps=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var r={easeIn:t,easeOut:n,easeInOut:i},o;return Vn(e,function(a){pt[a]=li[a]=r,pt[o=a.toLowerCase()]=n;for(var l in r)pt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=pt[a+"."+l]=r[l]}),r},Dg=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},ru=function s(e,t,n){var i=t>=1?t:1,r=(n||(e?.3:.45))/(t<1?t:1),o=r/ah*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*Q_((u-o)*r)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:Dg(a);return r=ah/r,l.config=function(c,u){return s(e,c,u)},l},su=function s(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(r){return 1-n(1-r)}:Dg(n);return i.config=function(r){return s(e,r)},i};Vn("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,e){var t=e<5?e+1:e;Ps(s+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});pt.Linear.easeNone=pt.none=pt.Linear.easeIn;Ps("Elastic",ru("in"),ru("out"),ru());(function(s,e){var t=1/e,n=2*t,i=2.5*t,r=function(a){return a<t?s*a*a:a<n?s*Math.pow(a-1.5/e,2)+.75:a<i?s*(a-=2.25/e)*a+.9375:s*Math.pow(a-2.625/e,2)+.984375};Ps("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);Ps("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});Ps("Circ",function(s){return-(rg(1-s*s)-1)});Ps("Sine",function(s){return s===1?1:-j_(s*K_)+1});Ps("Back",su("in"),su("out"),su());pt.SteppedEase=pt.steps=li.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),r=t?1:0,o=1-Pt;return function(a){return((i*Ja(0,o,a)|0)+r)*n}}};Fa.ease=pt["quad.out"];Vn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return Uf+=s+","+s+"Params,"});var Ig=function(e,t){this.id=J_++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:fg,this.set=t?t.getSetter:Hf},Va=(function(){function s(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Po(this,+t.duration,1,1),this.data=t.data,Ft&&(this._ctx=Ft,Ft.data.push(this)),Ha||ni.wake()}var e=s.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,Po(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(Lo(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(qc(this,n),!r._dp||r.parent||_g(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Fi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Pt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),dg(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Nd(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Nd(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?Ro(this._tTime,r)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Pt?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?yc(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Pt?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(Ja(-Math.abs(this._delay),a,r),i!==!1),Xc(this),cv(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Lo(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==Pt,o;if(r)for(this._tTime-=Pt,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+Pt){r=!1;break}o=o._next}this.totalTime(i,r)}return this},e.startTime=function(n){if(arguments.length){this._start=zt(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Fi(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Hn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?yc(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=sv);var i=dn;return dn=n,Ff(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),dn=i,this},e.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Ud(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Ud(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(pi(this,n),Hn(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Hn(i)),this._dur||(this._zTime=-Pt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Pt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Pt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-Pt)},e.eventCallback=function(n,i,r){var o=this.vars;return arguments.length>1?(i?(o[n]=i,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this,r=i._prom;return new Promise(function(o){var a=Gt(n)?n:mg,l=function(){var u=i.then;i.then=null,r&&r(),Gt(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=u),o(a),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){ha(this)},s})();ci(Va.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Pt,_prom:0,_ps:!1,_rts:1});var Bn=(function(s){ig(e,s);function e(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=Hn(n.sortChildren),Bt&&Fi(n.parent||Bt,nr(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&vg(nr(r),n.scrollTrigger),r}var t=e.prototype;return t.to=function(i,r,o){return Ma(0,arguments,this),this},t.from=function(i,r,o){return Ma(1,arguments,this),this},t.fromTo=function(i,r,o,a){return Ma(2,arguments,this),this},t.set=function(i,r,o){return r.duration=0,r.parent=this,Sa(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Kt(i,r,pi(this,o),1),this},t.call=function(i,r,o){return Fi(this,Kt.delayedCall(0,i,r),o)},t.staggerTo=function(i,r,o,a,l,c,u){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new Kt(i,o,pi(this,l)),this},t.staggerFrom=function(i,r,o,a,l,c,u){return o.runBackwards=1,Sa(o).immediateRender=Hn(o.immediateRender),this.staggerTo(i,r,o,a,l,c,u)},t.staggerFromTo=function(i,r,o,a,l,c,u,h){return a.startAt=o,Sa(a).immediateRender=Hn(a.immediateRender),this.staggerTo(i,r,a,l,c,u,h)},t.render=function(i,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:zt(i),h=this._zTime<0!=i<0&&(this._initted||!c),d,f,_,g,p,m,v,y,x,E,b,w;if(this!==Bt&&u>l&&i>=0&&(u=l),u!==this._tTime||o||h){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),d=u,x=this._start,y=this._ts,m=!y,h&&(c||(a=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(b=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,r,o);if(d=zt(u%p),u===l?(g=this._repeat,d=c):(E=zt(u/p),g=~~E,g&&g===E&&(d=c,g--),d>c&&(d=c)),E=Ro(this._tTime,p),!a&&this._tTime&&E!==g&&this._tTime-E*p-this._dur<=0&&(E=g),b&&g&1&&(d=c-d,w=1),g!==E&&!this._lock){var T=b&&E&1,M=T===(b&&g&1);if(g<E&&(T=!T),a=T?0:u%c?c:u,this._lock=1,this.render(a||(w?0:zt(g*p)),r,!c)._lock=0,this._tTime=u,!r&&this.parent&&ri(this,"onRepeat"),this.vars.repeatRefresh&&!w&&(this.invalidate()._lock=1,E=g),a&&a!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,M&&(this._lock=2,a=T?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!w&&this.invalidate()),this._lock=0,!this._ts&&!m)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=dv(this,zt(a),zt(d)),v&&(u-=d-(d=v._start))),this._tTime=u,this._time=d,this._act=!!y,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&c&&!r&&!E&&(ri(this,"onStart"),this._tTime!==u))return this;if(d>=a&&i>=0)for(f=this._first;f;){if(_=f._next,(f._act||d>=f._start)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,r,o);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,r,o),d!==this._time||!this._ts&&!m){v=0,_&&(u+=this._zTime=-Pt);break}}f=_}else{f=this._last;for(var S=i<0?i:d;f;){if(_=f._prev,(f._act||S<=f._end)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,r,o);if(f.render(f._ts>0?(S-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(S-f._start)*f._ts,r,o||dn&&Ff(f)),d!==this._time||!this._ts&&!m){v=0,_&&(u+=this._zTime=S?-Pt:Pt);break}}f=_}}if(v&&!r&&(this.pause(),v.render(d>=a?0:-Pt)._zTime=d>=a?1:-1,this._ts))return this._start=x,Xc(this),this.render(i,r,o);this._onUpdate&&!r&&ri(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(x===this._start||Math.abs(y)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Br(this,1),!r&&!(i<0&&!a)&&(u||a||!l)&&(ri(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,r){var o=this;if(mr(r)||(r=pi(this,r,i)),!(i instanceof Va)){if(Sn(i))return i.forEach(function(a){return o.add(a,r)}),this;if(ln(i))return this.addLabel(i,r);if(Gt(i))i=Kt.delayedCall(0,i);else return this}return this!==i?Fi(this,i,r):this},t.getChildren=function(i,r,o,a){i===void 0&&(i=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-yi);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Kt?r&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},t.getById=function(i){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===i)return r[o]},t.remove=function(i){return ln(i)?this.removeLabel(i):Gt(i)?this.killTweensOf(i):(i.parent===this&&Wc(this,i),i===this._recent&&(this._recent=this._last),ms(this))},t.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=zt(ni.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},t.addLabel=function(i,r){return this.labels[i]=pi(this,r),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,r,o){var a=Kt.delayedCall(0,r||Ba,o);return a.data="isPause",this._hasPause=1,Fi(this,a,pi(this,i))},t.removePause=function(i){var r=this._first;for(i=pi(this,i);r;)r._start===i&&r.data==="isPause"&&Br(r),r=r._next},t.killTweensOf=function(i,r,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)Cr!==a[l]&&a[l].kill(i,r);return this},t.getTweensOf=function(i,r){for(var o=[],a=Si(i),l=this._first,c=mr(r),u;l;)l instanceof Kt?ov(l._targets,a)&&(c?(!Cr||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(u=l.getTweensOf(a,r)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(i,r){r=r||{};var o=this,a=pi(o,i),l=r,c=l.startAt,u=l.onStart,h=l.onStartParams,d=l.immediateRender,f,_=Kt.to(o,ci({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Pt,onStart:function(){if(o.pause(),!f){var p=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());_._dur!==p&&Po(_,p,0,1).render(_._time,!0,!0),f=1}u&&u.apply(_,h||[])}},r));return d?_.render(0):_},t.tweenFromTo=function(i,r,o){return this.tweenTo(r,ci({startAt:{time:pi(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),Od(this,pi(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),Od(this,pi(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Pt)},t.shiftChildren=function(i,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=zt(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=i);return ms(this)},t.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),ms(this)},t.totalDuration=function(i){var r=0,o=this,a=o._last,l=yi,c,u,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(h=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Fi(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(r-=u,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=zt(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;Po(o,o===Bt&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(Bt._ts&&(dg(Bt,yc(i,Bt)),hg=ni.frame),ni.frame>=Dd){Dd+=oi.autoSleep||120;var r=Bt._first;if((!r||!r._ts)&&oi.autoSleep&&ni._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||ni.sleep()}}},e})(Va);ci(Bn.prototype,{_lock:0,_hasPause:0,_forcing:0});var Pv=function(e,t,n,i,r,o,a){var l=new Gn(this._pt,e,t,0,1,zg,null,r),c=0,u=0,h,d,f,_,g,p,m,v;for(l.b=n,l.e=i,n+="",i+="",(m=~i.indexOf("random("))&&(i=ka(i)),o&&(v=[n,i],o(v,e,t),n=v[0],i=v[1]),d=n.match(tu)||[];h=tu.exec(i);)_=h[0],g=i.substring(c,h.index),f?f=(f+1)%5:g.substr(-5)==="rgba("&&(f=1),_!==d[u++]&&(p=parseFloat(d[u-1])||0,l._pt={_next:l._pt,p:g||u===1?g:",",s:p,c:_.charAt(1)==="="?mo(p,_)-p:parseFloat(_)-p,m:f&&f<4?Math.round:0},c=tu.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(ag.test(i)||m)&&(l.e=0),this._pt=l,l},zf=function(e,t,n,i,r,o,a,l,c,u){Gt(i)&&(i=i(r||0,e,o));var h=e[t],d=n!=="get"?n:Gt(h)?c?e[t.indexOf("set")||!Gt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():h,f=Gt(h)?c?Uv:Og:kf,_;if(ln(i)&&(~i.indexOf("random(")&&(i=ka(i)),i.charAt(1)==="="&&(_=mo(d,i)+(vn(d)||0),(_||_===0)&&(i=_))),!u||d!==i||ph)return!isNaN(d*i)&&i!==""?(_=new Gn(this._pt,e,t,+d||0,i-(d||0),typeof h=="boolean"?Fv:Fg,0,f),c&&(_.fp=c),a&&_.modifier(a,this,e),this._pt=_):(!h&&!(t in e)&&If(t,i),Pv.call(this,e,t,d,i,f,l||oi.stringFilter,c))},Lv=function(e,t,n,i,r){if(Gt(e)&&(e=ba(e,r,t,n,i)),!Xi(e)||e.style&&e.nodeType||Sn(e)||sg(e))return ln(e)?ba(e,r,t,n,i):e;var o={},a;for(a in e)o[a]=ba(e[a],r,t,n,i);return o},Ng=function(e,t,n,i,r,o){var a,l,c,u;if(Qn[e]&&(a=new Qn[e]).init(r,a.rawVars?t[e]:Lv(t[e],i,r,o,n),n,i,o)!==!1&&(n._pt=l=new Gn(n._pt,r,e,0,1,a.render,a,0,a.priority),n!==lo))for(c=n._ptLookup[n._targets.indexOf(r)],u=a._props.length;u--;)c[a._props[u]]=l;return a},Cr,ph,Bf=function s(e,t,n){var i=e.vars,r=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,h=i.yoyoEase,d=i.keyframes,f=i.autoRevert,_=e._dur,g=e._startAt,p=e._targets,m=e.parent,v=m&&m.data==="nested"?m.vars.targets:p,y=e._overwrite==="auto"&&!Rf,x=e.timeline,E=i.easeReverse||h,b,w,T,M,S,A,L,N,U,z,B,q,P;if(x&&(!d||!r)&&(r="none"),e._ease=gs(r,Fa.ease),e._rEase=E&&(gs(E)||e._ease),e._from=!x&&!!i.runBackwards,e._from&&(e.ratio=1),!x||d&&!i.stagger){if(N=p[0]?ps(p[0]).harness:0,q=N&&i[N.prop],b=xc(i,Nf),g&&(g._zTime<0&&g.progress(1),t<0&&u&&a&&!f?g.render(-1,!0):g.revert(u&&_?Jl:rv),g._lazy=0),o){if(Br(e._startAt=Kt.set(p,ci({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!g&&Hn(l),startAt:null,delay:0,onUpdate:c&&function(){return ri(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(dn||!a&&!f)&&e._startAt.revert(Jl),a&&_&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&_&&!g){if(t&&(a=!1),T=ci({overwrite:!1,data:"isFromStart",lazy:a&&!g&&Hn(l),immediateRender:a,stagger:0,parent:m},b),q&&(T[N.prop]=q),Br(e._startAt=Kt.set(p,T)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(dn?e._startAt.revert(Jl):e._startAt.render(-1,!0)),e._zTime=t,!a)s(e._startAt,Pt,Pt);else if(!t)return}for(e._pt=e._ptCache=0,l=_&&Hn(l)||l&&!_,w=0;w<p.length;w++){if(S=p[w],L=S._gsap||Of(p)[w]._gsap,e._ptLookup[w]=z={},ch[L.id]&&Ir.length&&vc(),B=v===p?w:v.indexOf(S),N&&(U=new N).init(S,q||b,e,B,v)!==!1&&(e._pt=M=new Gn(e._pt,S,U.name,0,1,U.render,U,0,U.priority),U._props.forEach(function(F){z[F]=M}),U.priority&&(A=1)),!N||q)for(T in b)Qn[T]&&(U=Ng(T,b,e,B,S,v))?U.priority&&(A=1):z[T]=M=zf.call(e,S,T,"get",b[T],B,v,0,i.stringFilter);e._op&&e._op[w]&&e.kill(S,e._op[w]),y&&e._pt&&(Cr=e,Bt.killTweensOf(S,z,e.globalTime(t)),P=!e.parent,Cr=0),e._pt&&l&&(ch[L.id]=1)}A&&Bg(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!P,d&&t<=0&&x.render(yi,!0,!0)},Dv=function(e,t,n,i,r,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(u=d[f][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return ph=1,e.vars[t]="+=0",Bf(e,a),ph=0,l?za(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(f=c.length;f--;)h=c[f],u=h._pt||h,u.s=(i||i===0)&&!r?i:u.s+(i||0)+o*u.c,u.c=n-u.s,h.e&&(h.e=Wt(n)+vn(h.e)),h.b&&(h.b=u.s+vn(h.b))},Iv=function(e,t){var n=e[0]?ps(e[0]).harness:0,i=n&&n.aliases,r,o,a,l;if(!i)return t;r=Co({},t);for(o in i)if(o in r)for(l=i[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},Nv=function(e,t,n,i){var r=t.ease||i||"power1.inOut",o,a;if(Sn(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:r})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:r})},ba=function(e,t,n,i,r){return Gt(e)?e.call(t,n,i,r):ln(e)&&~e.indexOf("random(")?ka(e):e},Mc=Uf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Ug={};Vn(Mc+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return Ug[s]=1});Mc=Mc.split(",");var Kt=(function(s){ig(e,s);function e(n,i,r,o){var a;typeof i=="number"&&(r.duration=i,i=r,r=null),a=s.call(this,o?i:Sa(i))||this;var l=a.vars,c=l.duration,u=l.delay,h=l.immediateRender,d=l.stagger,f=l.overwrite,_=l.keyframes,g=l.defaults,p=l.scrollTrigger,m=i.parent||Bt,v=(Sn(n)||sg(n)?mr(n[0]):"length"in i)?[n]:Si(n),y,x,E,b,w,T,M,S;if(a._targets=v.length?Of(v):za("GSAP target "+n+" not found. https://gsap.com",!oi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,_||d||Qa(c)||Qa(u)){i=a.vars;var A=i.easeReverse||i.yoyoEase;if(y=a.timeline=new Bn({data:"nested",defaults:g||{},targets:m&&m.data==="nested"?m.vars.targets:v}),y.kill(),y.parent=y._dp=nr(a),y._start=0,d||Qa(c)||Qa(u)){if(b=v.length,M=d&&Mg(d),Xi(d))for(w in d)~Mc.indexOf(w)&&(S||(S={}),S[w]=d[w]);for(x=0;x<b;x++)E=xc(i,Ug),E.stagger=0,A&&(E.easeReverse=A),S&&Co(E,S),T=v[x],E.duration=+ba(c,nr(a),x,T,v),E.delay=(+ba(u,nr(a),x,T,v)||0)-a._delay,!d&&b===1&&E.delay&&(a._delay=u=E.delay,a._start+=u,E.delay=0),y.to(T,E,M?M(x,T,v):0),y._ease=pt.none;y.duration()?c=u=0:a.timeline=0}else if(_){Sa(ci(y.vars.defaults,{ease:"none"})),y._ease=gs(_.ease||i.ease||"none");var L=0,N,U,z;if(Sn(_))_.forEach(function(B){return y.to(v,B,">")}),y.duration();else{E={};for(w in _)w==="ease"||w==="easeEach"||Nv(w,_[w],E,_.easeEach);for(w in E)for(N=E[w].sort(function(B,q){return B.t-q.t}),L=0,x=0;x<N.length;x++)U=N[x],z={ease:U.e,duration:(U.t-(x?N[x-1].t:0))/100*c},z[w]=U.v,y.to(v,z,L),L+=z.duration;y.duration()<c&&y.to({},{duration:c-y.duration()})}}c||a.duration(c=y.duration())}else a.timeline=0;return f===!0&&!Rf&&(Cr=nr(a),Bt.killTweensOf(v),Cr=0),Fi(m,nr(a),r),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(h||!c&&!_&&a._start===zt(m._time)&&Hn(h)&&uv(nr(a))&&m.data!=="nested")&&(a._tTime=-Pt,a.render(Math.max(0,-u)||0)),p&&vg(nr(a),p),a}var t=e.prototype;return t.render=function(i,r,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,h=i>l-Pt&&!u?l:i<Pt?0:i,d,f,_,g,p,m,v,y;if(!c)fv(this,i,r,o);else if(h!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(d=h,y=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+i,r,o);if(d=zt(h%g),h===l?(_=this._repeat,d=c):(p=zt(h/g),_=~~p,_&&_===p?(d=c,_--):d>c&&(d=c)),m=this._yoyo&&_&1,m&&(d=c-d),p=Ro(this._tTime,g),d===a&&!o&&this._initted&&_===p)return this._tTime=h,this;_!==p&&this.vars.repeatRefresh&&!m&&!this._lock&&d!==g&&this._initted&&(this._lock=o=1,this.render(zt(g*_),!0).invalidate()._lock=0)}if(!this._initted){if(xg(this,u?i:d,o,r,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&_!==p))return this;if(c!==this._dur)return this.render(i,r,o)}if(this._rEase){var x=d<a;if(x!==this._inv){var E=x?a:c-a;this._inv=x,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=E?(x?-1:1)/E:0,this._invScale=x?-this.ratio:1-this.ratio,this._invEase=x?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(d/c);if(this._from&&(this.ratio=v=1-v),this._tTime=h,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&h&&!r&&!p&&(ri(this,"onStart"),this._tTime!==h))return this;for(f=this._pt;f;)f.r(v,f.d),f=f._next;y&&y.render(i<0?i:y._dur*y._ease(d/this._dur),r,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(u&&uh(this,i,r,o),ri(this,"onUpdate")),this._repeat&&_!==p&&this.vars.onRepeat&&!r&&this.parent&&ri(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&uh(this,i,!0,!0),(i||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&Br(this,1),!r&&!(u&&!a)&&(h||a||m)&&(ri(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},t.resetTo=function(i,r,o,a,l){Ha||ni.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Bf(this,c),u=this._ease(c/this._dur),Dv(this,i,r,o,a,u,c,l)?this.resetTo(i,r,o,a,1):(qc(this,0),this.parent||gg(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?ha(this):this.scrollTrigger&&this.scrollTrigger.kill(!!dn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Cr&&Cr.vars.overwrite!==!0)._first||ha(this),this.parent&&o!==this.timeline.totalDuration()&&Po(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Si(i):a,c=this._ptLookup,u=this._pt,h,d,f,_,g,p,m;if((!r||r==="all")&&lv(a,l))return r==="all"&&(this._pt=0),ha(this);for(h=this._op=this._op||[],r!=="all"&&(ln(r)&&(g={},Vn(r,function(v){return g[v]=1}),r=g),r=Iv(a,r)),m=a.length;m--;)if(~l.indexOf(a[m])){d=c[m],r==="all"?(h[m]=r,_=d,f={}):(f=h[m]=h[m]||{},_=r);for(g in _)p=d&&d[g],p&&((!("kill"in p.d)||p.d.kill(g)===!0)&&Wc(this,p,"_pt"),delete d[g]),f!=="all"&&(f[g]=1)}return this._initted&&!this._pt&&u&&ha(this),this},e.to=function(i,r){return new e(i,r,arguments[2])},e.from=function(i,r){return Ma(1,arguments)},e.delayedCall=function(i,r,o,a){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,r,o){return Ma(2,arguments)},e.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(i,r)},e.killTweensOf=function(i,r,o){return Bt.killTweensOf(i,r,o)},e})(Va);ci(Kt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Vn("staggerTo,staggerFrom,staggerFromTo",function(s){Kt[s]=function(){var e=new Bn,t=hh.call(arguments,0);return t.splice(s==="staggerFromTo"?5:4,0,0),e[s].apply(e,t)}});var kf=function(e,t,n){return e[t]=n},Og=function(e,t,n){return e[t](n)},Uv=function(e,t,n,i){return e[t](i.fp,n)},Ov=function(e,t,n){return e.setAttribute(t,n)},Hf=function(e,t){return Gt(e[t])?Og:Pf(e[t])&&e.setAttribute?Ov:kf},Fg=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Fv=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},zg=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},Vf=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},zv=function(e,t,n,i){for(var r=this._pt,o;r;)o=r._next,r.p===i&&r.modifier(e,t,n),r=o},Bv=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?Wc(this,t,"_pt"):t.dep||(n=1),t=i;return!n},kv=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},Bg=function(e){for(var t=e._pt,n,i,r,o;t;){for(n=t._next,i=r;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:r=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=r},Gn=(function(){function s(t,n,i,r,o,a,l,c,u){this.t=n,this.s=r,this.c=o,this.p=i,this.r=a||Fg,this.d=l||this,this.set=c||kf,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=s.prototype;return e.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=kv,this.m=n,this.mt=r,this.tween=i},s})();Vn(Uf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return Nf[s]=1});li.TweenMax=li.TweenLite=Kt;li.TimelineLite=li.TimelineMax=Bn;Bt=new Bn({sortChildren:!1,defaults:Fa,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});oi.stringFilter=Lg;var _s=[],Ql={},Hv=[],zd=0,Vv=0,ou=function(e){return(Ql[e]||Hv).map(function(t){return t()})},Ga=function(){var e=Date.now(),t=[];e-zd>2&&(ou("matchMediaInit"),_s.forEach(function(n){var i=n.queries,r=n.conditions,o,a,l,c;for(a in i)o=Ni.matchMedia(i[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),ou("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),zd=e,ou("matchMedia"))},kg=(function(){function s(t,n){this.selector=n&&fh(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Vv++,t&&this.add(t)}var e=s.prototype;return e.add=function(n,i,r){Gt(n)&&(r=i,i=n,n=Gt);var o=this,a=function(){var c=Ft,u=o.selector,h;return c&&c!==o&&c.data.push(o),r&&(o.selector=fh(r)),Ft=o,h=i.apply(o,arguments),Gt(h)&&o._r.push(h),Ft=c,o.selector=u,o.isReverted=!1,h};return o.last=a,n===Gt?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var i=Ft;Ft=null,n(this),Ft=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof Kt&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var r=this;if(n?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof Bn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Kt)&&c.revert&&c.revert(n);r._r.forEach(function(u){return u(n,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=_s.length;o--;)_s[o].id===this.id&&_s.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Ga):a.removeEventListener("change",Ga)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},s})(),Gv=(function(){function s(t){this.contexts=[],this.scope=t,Ft&&Ft.data.push(this)}var e=s.prototype;return e.add=function(n,i,r){Xi(n)||(n={matches:n});var o=new kg(0,r||this.scope),a=o.conditions={},l,c,u;Ft&&!o.selector&&(o.selector=Ft.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=Ni.matchMedia(n[c]),l&&(_s.indexOf(o)<0&&_s.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(Ga):l.addEventListener("change",Ga),(o._mqs||(o._mqs=[])).push(l)));return u&&i(o,function(h){return o.add(null,h)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),bc={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return Cg(i)})},timeline:function(e){return new Bn(e)},getTweensOf:function(e,t){return Bt.getTweensOf(e,t)},getProperty:function(e,t,n,i){ln(e)&&(e=Si(e)[0]);var r=ps(e||{}).get,o=n?mg:pg;return n==="native"&&(n=""),e&&(t?o((Qn[t]&&Qn[t].get||r)(e,t,n,i)):function(a,l,c){return o((Qn[a]&&Qn[a].get||r)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=Si(e),e.length>1){var i=e.map(function(u){return qn.quickSetter(u,t,n)}),r=i.length;return function(u){for(var h=r;h--;)i[h](u)}}e=e[0]||{};var o=Qn[t],a=ps(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var h=new o;lo._pt=0,h.init(e,n?u+n:u,lo,0,[e]),h.render(1,h),lo._pt&&Vf(1,lo)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var i,r=qn.to(e,ci((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,u){return r.resetTo(t,l,c,u)};return o.tween=r,o},isTweening:function(e){return Bt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=gs(e.ease,Fa.ease)),Id(Fa,e||{})},config:function(e){return Id(oi,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,r=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!Qn[a]&&!li[a]&&za(t+" effect requires "+a+" plugin.")}),nu[t]=function(a,l,c){return n(Si(a),ci(l||{},r),c)},o&&(Bn.prototype[t]=function(a,l,c){return this.add(nu[t](a,Xi(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){pt[e]=gs(t)},parseEase:function(e,t){return arguments.length?gs(e,t):pt},getById:function(e){return Bt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Bn(e),i,r;for(n.smoothChildTiming=Hn(e.smoothChildTiming),Bt.remove(n),n._dp=0,n._time=n._tTime=Bt._time,i=Bt._first;i;)r=i._next,(t||!(!i._dur&&i instanceof Kt&&i.vars.onComplete===i._targets[0]))&&Fi(n,i,i._start-i._delay),i=r;return Fi(Bt,n,0),n},context:function(e,t){return e?new kg(e,t):Ft},matchMedia:function(e){return new Gv(e)},matchMediaRefresh:function(){return _s.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||Ga()},addEventListener:function(e,t){var n=Ql[e]||(Ql[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Ql[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:yv,wrapYoyo:Sv,distribute:Mg,random:wg,snap:bg,normalize:xv,getUnit:vn,clamp:mv,splitColor:Rg,toArray:Si,selector:fh,mapRange:Tg,pipe:_v,unitize:vv,interpolate:Mv,shuffle:Sg},install:cg,effects:nu,ticker:ni,updateRoot:Bn.updateRoot,plugins:Qn,globalTimeline:Bt,core:{PropTween:Gn,globals:ug,Tween:Kt,Timeline:Bn,Animation:Va,getCache:ps,_removeLinkedListItem:Wc,reverting:function(){return dn},context:function(e){return e&&Ft&&(Ft.data.push(e),e._ctx=Ft),Ft},suppressOverwrites:function(e){return Rf=e}}};Vn("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return bc[s]=Kt[s]});ni.add(Bn.updateRoot);lo=bc.to({},{duration:0});var Wv=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},Xv=function(e,t){var n=e._targets,i,r,o;for(i in t)for(r=n.length;r--;)o=e._ptLookup[r][i],o&&(o=o.d)&&(o._pt&&(o=Wv(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[r],i))},au=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,r,o){o._onInit=function(a){var l,c;if(ln(r)&&(l={},Vn(r,function(u){return l[u]=1}),r=l),t){l={};for(c in r)l[c]=t(r[c]);r=l}Xv(a,r)}}}},qn=bc.registerPlugin({name:"attr",init:function(e,t,n,i,r){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],i,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)dn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},au("roundProps",dh),au("modifiers"),au("snap",bg))||bc;Kt.version=Bn.version=qn.version="3.15.1";lg=1;Lf()&&Lo();pt.Power0;pt.Power1;pt.Power2;pt.Power3;pt.Power4;pt.Linear;pt.Quad;pt.Cubic;pt.Quart;pt.Quint;pt.Strong;pt.Elastic;pt.Back;pt.SteppedEase;pt.Bounce;pt.Sine;pt.Expo;pt.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Bd,Rr,go,Gf,us,kd,Wf,qv=function(){return typeof window<"u"},gr={},ns=180/Math.PI,_o=Math.PI/180,Ns=Math.atan2,Hd=1e8,Xf=/([A-Z])/g,Yv=/(left|right|width|margin|padding|x)/i,$v=/[\s,\(]\S/,Bi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},mh=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Zv=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Kv=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Jv=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},jv=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Hg=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Vg=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},Qv=function(e,t,n){return e.style[t]=n},ex=function(e,t,n){return e.style.setProperty(t,n)},tx=function(e,t,n){return e._gsap[t]=n},nx=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},ix=function(e,t,n,i,r){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},rx=function(e,t,n,i,r){var o=e._gsap;o[t]=n,o.renderTransform(r,o)},kt="transform",Wn=kt+"Origin",sx=function s(e,t){var n=this,i=this.target,r=i.style,o=i._gsap;if(e in gr&&r){if(this.tfm=this.tfm||{},e!=="transform")e=Bi[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=ir(i,a)}):this.tfm[e]=o.x?o[e]:ir(i,e),e===Wn&&(this.tfm.zOrigin=o.zOrigin);else return Bi.transform.split(",").forEach(function(a){return s.call(n,a,t)});if(this.props.indexOf(kt)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Wn,t,"")),e=kt}(r||t)&&this.props.push(e,t,r[e])},Gg=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},ox=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,r,o;for(r=0;r<e.length;r+=3)e[r+1]?e[r+1]===2?t[e[r]](e[r+2]):t[e[r]]=e[r+2]:e[r+2]?n[e[r]]=e[r+2]:n.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(Xf,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),r=Wf(),(!r||!r.isStart)&&!n[kt]&&(Gg(n),i.zOrigin&&n[Wn]&&(n[Wn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Wg=function(e,t){var n={target:e,props:[],revert:ox,save:sx};return e._gsap||qn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},Xg,gh=function(e,t){var n=Rr.createElementNS?Rr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Rr.createElement(e);return n&&n.style?n:Rr.createElement(e)},si=function s(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Xf,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&s(e,Do(t)||t,1)||""},Vd="O,Moz,ms,Ms,Webkit".split(","),Do=function(e,t,n){var i=t||us,r=i.style,o=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(Vd[o]+e in r););return o<0?null:(o===3?"ms":o>=0?Vd[o]:"")+e},_h=function(){qv()&&window.document&&(Bd=window,Rr=Bd.document,go=Rr.documentElement,us=gh("div")||{style:{}},gh("div"),kt=Do(kt),Wn=kt+"Origin",us.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Xg=!!Do("perspective"),Wf=qn.core.reverting,Gf=1)},Gd=function(e){var t=e.ownerSVGElement,n=gh("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),r;i.style.display="block",n.appendChild(i),go.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),go.removeChild(n),r},Wd=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},qg=function(e){var t,n;try{t=e.getBBox()}catch{t=Gd(e),n=1}return t&&(t.width||t.height)||n||(t=Gd(e)),t&&!t.width&&!t.x&&!t.y?{x:+Wd(e,["x","cx","x1"])||0,y:+Wd(e,["y","cy","y1"])||0,width:0,height:0}:t},Yg=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&qg(e))},kr=function(e,t){if(t){var n=e.style,i;t in gr&&t!==Wn&&(t=kt),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Xf,"-$1").toLowerCase())):n.removeAttribute(t)}},Pr=function(e,t,n,i,r,o){var a=new Gn(e._pt,t,n,0,1,o?Vg:Hg);return e._pt=a,a.b=i,a.e=r,e._props.push(n),a},Xd={deg:1,rad:1,turn:1},ax={grid:1,flex:1},Hr=function s(e,t,n,i){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",a=us.style,l=Yv.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),h=100,d=i==="px",f=i==="%",_,g,p,m;if(i===o||!r||Xd[i]||Xd[o])return r;if(o!=="px"&&!d&&(r=s(e,t,n,"px")),m=e.getCTM&&Yg(e),(f||o==="%")&&(gr[t]||~t.indexOf("adius")))return _=m?e.getBBox()[l?"width":"height"]:e[u],Wt(f?r/_*h:r/100*_);if(a[l?"width":"height"]=h+(d?o:i),g=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,m&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===Rr||!g.appendChild)&&(g=Rr.body),p=g._gsap,p&&f&&p.width&&l&&p.time===ni.time&&!p.uncache)return Wt(r/p.width*h);if(f&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=h+i,_=e[u],v?e.style[t]=v:kr(e,t)}else(f||o==="%")&&!ax[si(g,"display")]&&(a.position=si(e,"position")),g===e&&(a.position="static"),g.appendChild(us),_=us[u],g.removeChild(us),a.position="absolute";return l&&f&&(p=ps(g),p.time=ni.time,p.width=g[u]),Wt(d?_*r/h:_&&r?h/_*r:0)},ir=function(e,t,n,i){var r;return Gf||_h(),t in Bi&&t!=="transform"&&(t=Bi[t],~t.indexOf(",")&&(t=t.split(",")[0])),gr[t]&&t!=="transform"?(r=Xa(e,i),r=t!=="transformOrigin"?r[t]:r.svg?r.origin:Ec(si(e,Wn))+" "+r.zOrigin+"px"):(r=e.style[t],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=wc[t]&&wc[t](e,t,n)||si(e,t)||fg(e,t)||(t==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?Hr(e,t,r,n)+n:r},lx=function(e,t,n,i){if(!n||n==="none"){var r=Do(t,e,1),o=r&&si(e,r,1);o&&o!==n?(t=r,n=o):t==="borderColor"&&(n=si(e,"borderTopColor"))}var a=new Gn(this._pt,e.style,t,0,1,zg),l=0,c=0,u,h,d,f,_,g,p,m,v,y,x,E;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=si(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(g=e.style[t],e.style[t]=i,i=si(e,t)||i,g?e.style[t]=g:kr(e,t)),u=[n,i],Lg(u),n=u[0],i=u[1],d=n.match(ao)||[],E=i.match(ao)||[],E.length){for(;h=ao.exec(i);)p=h[0],v=i.substring(l,h.index),_?_=(_+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(_=1),p!==(g=d[c++]||"")&&(f=parseFloat(g)||0,x=g.substr((f+"").length),p.charAt(1)==="="&&(p=mo(f,p)+x),m=parseFloat(p),y=p.substr((m+"").length),l=ao.lastIndex-y.length,y||(y=y||oi.units[t]||x,l===i.length&&(i+=y,a.e+=y)),x!==y&&(f=Hr(e,t,g,y)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:f,c:m-f,m:_&&_<4||t==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=t==="display"&&i==="none"?Vg:Hg;return ag.test(i)&&(a.e=0),this._pt=a,a},qd={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},cx=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=qd[n]||n,t[1]=qd[i]||i,t.join(" ")},ux=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,r=t.u,o=n._gsap,a,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],gr[a]&&(l=1,a=a==="transformOrigin"?Wn:kt),kr(n,a);l&&(kr(n,kt),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Xa(n,1),o.uncache=1,Gg(i)))}},wc={clearProps:function(e,t,n,i,r){if(r.data!=="isFromStart"){var o=e._pt=new Gn(e._pt,t,n,0,0,ux);return o.u=i,o.pr=-10,o.tween=r,e._props.push(n),1}}},Wa=[1,0,0,1,0,0],$g={},Zg=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Yd=function(e){var t=si(e,kt);return Zg(t)?Wa:t.substr(7).match(og).map(Wt)},qf=function(e,t){var n=e._gsap||ps(e),i=e.style,r=Yd(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Wa:r):(r===Wa&&!e.offsetParent&&e!==go&&!n.svg&&(l=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,go.appendChild(e)),r=Yd(e),l?i.display=l:kr(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):go.removeChild(e))),t&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},vh=function(e,t,n,i,r,o){var a=e._gsap,l=r||qf(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,h=a.xOffset||0,d=a.yOffset||0,f=l[0],_=l[1],g=l[2],p=l[3],m=l[4],v=l[5],y=t.split(" "),x=parseFloat(y[0])||0,E=parseFloat(y[1])||0,b,w,T,M;n?l!==Wa&&(w=f*p-_*g)&&(T=x*(p/w)+E*(-g/w)+(g*v-p*m)/w,M=x*(-_/w)+E*(f/w)-(f*v-_*m)/w,x=T,E=M):(b=qg(e),x=b.x+(~y[0].indexOf("%")?x/100*b.width:x),E=b.y+(~(y[1]||y[0]).indexOf("%")?E/100*b.height:E)),i||i!==!1&&a.smooth?(m=x-c,v=E-u,a.xOffset=h+(m*f+v*g)-m,a.yOffset=d+(m*_+v*p)-v):a.xOffset=a.yOffset=0,a.xOrigin=x,a.yOrigin=E,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[Wn]="0px 0px",o&&(Pr(o,a,"xOrigin",c,x),Pr(o,a,"yOrigin",u,E),Pr(o,a,"xOffset",h,a.xOffset),Pr(o,a,"yOffset",d,a.yOffset)),e.setAttribute("data-svg-origin",x+" "+E)},Xa=function(e,t){var n=e._gsap||new Ig(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,r=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=si(e,Wn)||"0",u,h,d,f,_,g,p,m,v,y,x,E,b,w,T,M,S,A,L,N,U,z,B,q,P,F,I,Q,le,fe,K,re;return u=h=d=g=p=m=v=y=x=0,f=_=1,n.svg=!!(e.getCTM&&Yg(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[kt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[kt]!=="none"?l[kt]:"")),i.scale=i.rotate=i.translate="none"),w=qf(e,n.svg),n.svg&&(n.uncache?(P=e.getBBox(),c=n.xOrigin-P.x+"px "+(n.yOrigin-P.y)+"px",q=""):q=!t&&e.getAttribute("data-svg-origin"),vh(e,q||c,!!q||n.originIsAbsolute,n.smooth!==!1,w)),E=n.xOrigin||0,b=n.yOrigin||0,w!==Wa&&(A=w[0],L=w[1],N=w[2],U=w[3],u=z=w[4],h=B=w[5],w.length===6?(f=Math.sqrt(A*A+L*L),_=Math.sqrt(U*U+N*N),g=A||L?Ns(L,A)*ns:0,v=N||U?Ns(N,U)*ns+g:0,v&&(_*=Math.abs(Math.cos(v*_o))),n.svg&&(u-=E-(E*A+b*N),h-=b-(E*L+b*U))):(re=w[6],fe=w[7],I=w[8],Q=w[9],le=w[10],K=w[11],u=w[12],h=w[13],d=w[14],T=Ns(re,le),p=T*ns,T&&(M=Math.cos(-T),S=Math.sin(-T),q=z*M+I*S,P=B*M+Q*S,F=re*M+le*S,I=z*-S+I*M,Q=B*-S+Q*M,le=re*-S+le*M,K=fe*-S+K*M,z=q,B=P,re=F),T=Ns(-N,le),m=T*ns,T&&(M=Math.cos(-T),S=Math.sin(-T),q=A*M-I*S,P=L*M-Q*S,F=N*M-le*S,K=U*S+K*M,A=q,L=P,N=F),T=Ns(L,A),g=T*ns,T&&(M=Math.cos(T),S=Math.sin(T),q=A*M+L*S,P=z*M+B*S,L=L*M-A*S,B=B*M-z*S,A=q,z=P),p&&Math.abs(p)+Math.abs(g)>359.9&&(p=g=0,m=180-m),f=Wt(Math.sqrt(A*A+L*L+N*N)),_=Wt(Math.sqrt(B*B+re*re)),T=Ns(z,B),v=Math.abs(T)>2e-4?T*ns:0,x=K?1/(K<0?-K:K):0),n.svg&&(q=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!Zg(si(e,kt)),q&&e.setAttribute("transform",q))),Math.abs(v)>90&&Math.abs(v)<270&&(r?(f*=-1,v+=g<=0?180:-180,g+=g<=0?180:-180):(_*=-1,v+=v<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=h-((n.yPercent=h&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=Wt(f),n.scaleY=Wt(_),n.rotation=Wt(g)+a,n.rotationX=Wt(p)+a,n.rotationY=Wt(m)+a,n.skewX=v+a,n.skewY=y+a,n.transformPerspective=x+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[Wn]=Ec(c)),n.xOffset=n.yOffset=0,n.force3D=oi.force3D,n.renderTransform=n.svg?fx:Xg?Kg:hx,n.uncache=0,n},Ec=function(e){return(e=e.split(" "))[0]+" "+e[1]},lu=function(e,t,n){var i=vn(t);return Wt(parseFloat(t)+parseFloat(Hr(e,"x",n+"px",i)))+i},hx=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Kg(e,t)},$r="0deg",$o="0px",Zr=") ",Kg=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,h=n.rotationX,d=n.skewX,f=n.skewY,_=n.scaleX,g=n.scaleY,p=n.transformPerspective,m=n.force3D,v=n.target,y=n.zOrigin,x="",E=m==="auto"&&e&&e!==1||m===!0;if(y&&(h!==$r||u!==$r)){var b=parseFloat(u)*_o,w=Math.sin(b),T=Math.cos(b),M;b=parseFloat(h)*_o,M=Math.cos(b),o=lu(v,o,w*M*-y),a=lu(v,a,-Math.sin(b)*-y),l=lu(v,l,T*M*-y+y)}p!==$o&&(x+="perspective("+p+Zr),(i||r)&&(x+="translate("+i+"%, "+r+"%) "),(E||o!==$o||a!==$o||l!==$o)&&(x+=l!==$o||E?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Zr),c!==$r&&(x+="rotate("+c+Zr),u!==$r&&(x+="rotateY("+u+Zr),h!==$r&&(x+="rotateX("+h+Zr),(d!==$r||f!==$r)&&(x+="skew("+d+", "+f+Zr),(_!==1||g!==1)&&(x+="scale("+_+", "+g+Zr),v.style[kt]=x||"translate(0, 0)"},fx=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,h=n.scaleX,d=n.scaleY,f=n.target,_=n.xOrigin,g=n.yOrigin,p=n.xOffset,m=n.yOffset,v=n.forceCSS,y=parseFloat(o),x=parseFloat(a),E,b,w,T,M;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=_o,c*=_o,E=Math.cos(l)*h,b=Math.sin(l)*h,w=Math.sin(l-c)*-d,T=Math.cos(l-c)*d,c&&(u*=_o,M=Math.tan(c-u),M=Math.sqrt(1+M*M),w*=M,T*=M,u&&(M=Math.tan(u),M=Math.sqrt(1+M*M),E*=M,b*=M)),E=Wt(E),b=Wt(b),w=Wt(w),T=Wt(T)):(E=h,T=d,b=w=0),(y&&!~(o+"").indexOf("px")||x&&!~(a+"").indexOf("px"))&&(y=Hr(f,"x",o,"px"),x=Hr(f,"y",a,"px")),(_||g||p||m)&&(y=Wt(y+_-(_*E+g*w)+p),x=Wt(x+g-(_*b+g*T)+m)),(i||r)&&(M=f.getBBox(),y=Wt(y+i/100*M.width),x=Wt(x+r/100*M.height)),M="matrix("+E+","+b+","+w+","+T+","+y+","+x+")",f.setAttribute("transform",M),v&&(f.style[kt]=M)},dx=function(e,t,n,i,r){var o=360,a=ln(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?ns:1),c=l-i,u=i+c+"deg",h,d;return a&&(h=r.split("_")[1],h==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),h==="cw"&&c<0?c=(c+o*Hd)%o-~~(c/o)*o:h==="ccw"&&c>0&&(c=(c-o*Hd)%o-~~(c/o)*o)),e._pt=d=new Gn(e._pt,t,n,i,c,Zv),d.e=u,d.u="deg",e._props.push(n),d},$d=function(e,t){for(var n in t)e[n]=t[n];return e},px=function(e,t,n){var i=$d({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,h,d,f,_;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[kt]=t,a=Xa(n,1),kr(n,kt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[kt],o[kt]=t,a=Xa(n,1),o[kt]=c);for(l in gr)c=i[l],u=a[l],c!==u&&r.indexOf(l)<0&&(f=vn(c),_=vn(u),h=f!==_?Hr(n,l,c,_):parseFloat(c),d=parseFloat(u),e._pt=new Gn(e._pt,a,l,h,d-h,mh),e._pt.u=_||0,e._props.push(l));$d(a,i)};Vn("padding,margin,Width,Radius",function(s,e){var t="Top",n="Right",i="Bottom",r="Left",o=(e<3?[t,n,i,r]:[t+r,t+n,i+n,i+r]).map(function(a){return e<2?s+a:"border"+a+s});wc[e>1?"border"+s:s]=function(a,l,c,u,h){var d,f;if(arguments.length<4)return d=o.map(function(_){return ir(a,_,c)}),f=d.join(" "),f.split(d[0]).length===5?d[0]:f;d=(u+"").split(" "),f={},o.forEach(function(_,g){return f[_]=d[g]=d[g]||d[(g-1)/2|0]}),a.init(l,f,h)}});var Jg={name:"css",register:_h,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,r){var o=this._props,a=e.style,l=n.vars.startAt,c,u,h,d,f,_,g,p,m,v,y,x,E,b,w,T,M;Gf||_h(),this.styles=this.styles||Wg(e),T=this.styles.props,this.tween=n;for(g in t)if(g!=="autoRound"&&(u=t[g],!(Qn[g]&&Ng(g,t,n,i,e,r)))){if(f=typeof u,_=wc[g],f==="function"&&(u=u.call(n,i,e,r),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=ka(u)),_)_(this,e,g,u,n)&&(w=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(g)+"").trim(),u+="",Nr.lastIndex=0,Nr.test(c)||(p=vn(c),m=vn(u),m?p!==m&&(c=Hr(e,g,c,m)+m):p&&(u+=p)),this.add(a,"setProperty",c,u,i,r,0,0,g),o.push(g),T.push(g,0,a[g]);else if(f!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,i,e,r):l[g],ln(c)&&~c.indexOf("random(")&&(c=ka(c)),vn(c+"")||c==="auto"||(c+=oi.units[g]||vn(ir(e,g))||""),(c+"").charAt(1)==="="&&(c=ir(e,g))):c=ir(e,g),d=parseFloat(c),v=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),h=parseFloat(u),g in Bi&&(g==="autoAlpha"&&(d===1&&ir(e,"visibility")==="hidden"&&h&&(d=0),T.push("visibility",0,a.visibility),Pr(this,a,"visibility",d?"inherit":"hidden",h?"inherit":"hidden",!h)),g!=="scale"&&g!=="transform"&&(g=Bi[g],~g.indexOf(",")&&(g=g.split(",")[0]))),y=g in gr,y){if(this.styles.save(g),M=u,f==="string"&&u.substring(0,6)==="var(--"){if(u=si(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var S=e.style.perspective;e.style.perspective=u,u=si(e,"perspective"),S?e.style.perspective=S:kr(e,"perspective")}h=parseFloat(u)}if(x||(E=e._gsap,E.renderTransform&&!t.parseTransform||Xa(e,t.parseTransform),b=t.smoothOrigin!==!1&&E.smooth,x=this._pt=new Gn(this._pt,a,kt,0,1,E.renderTransform,E,0,-1),x.dep=1),g==="scale")this._pt=new Gn(this._pt,E,"scaleY",E.scaleY,(v?mo(E.scaleY,v+h):h)-E.scaleY||0,mh),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){T.push(Wn,0,a[Wn]),u=cx(u),E.svg?vh(e,u,0,b,0,this):(m=parseFloat(u.split(" ")[2])||0,m!==E.zOrigin&&Pr(this,E,"zOrigin",E.zOrigin,m),Pr(this,a,g,Ec(c),Ec(u)));continue}else if(g==="svgOrigin"){vh(e,u,1,b,0,this);continue}else if(g in $g){dx(this,E,g,d,v?mo(d,v+u):u);continue}else if(g==="smoothOrigin"){Pr(this,E,"smooth",E.smooth,u);continue}else if(g==="force3D"){E[g]=u;continue}else if(g==="transform"){px(this,u,e);continue}}else g in a||(g=Do(g)||g);if(y||(h||h===0)&&(d||d===0)&&!$v.test(u)&&g in a)p=(c+"").substr((d+"").length),h||(h=0),m=vn(u)||(g in oi.units?oi.units[g]:p),p!==m&&(d=Hr(e,g,c,m)),this._pt=new Gn(this._pt,y?E:a,g,d,(v?mo(d,v+h):h)-d,!y&&(m==="px"||g==="zIndex")&&t.autoRound!==!1?jv:mh),this._pt.u=m||0,y&&M!==u?(this._pt.b=c,this._pt.e=M,this._pt.r=Jv):p!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=Kv);else if(g in a)lx.call(this,e,g,c,v?v+u:u);else if(g in e)this.add(e,g,c||e[g],v?v+u:u,i,r);else if(g!=="parseTransform"){If(g,u);continue}y||(g in a?T.push(g,0,a[g]):typeof e[g]=="function"?T.push(g,2,e[g]()):T.push(g,1,c||e[g])),o.push(g)}}w&&Bg(this)},render:function(e,t){if(t.tween._time||!Wf())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:ir,aliases:Bi,getSetter:function(e,t,n){var i=Bi[t];return i&&i.indexOf(",")<0&&(t=i),t in gr&&t!==Wn&&(e._gsap.x||ir(e,"x"))?n&&kd===n?t==="scale"?nx:tx:(kd=n||{})&&(t==="scale"?ix:rx):e.style&&!Pf(e.style[t])?Qv:~t.indexOf("-")?ex:Hf(e,t)},core:{_removeProperty:kr,_getMatrix:qf}};qn.utils.checkPrefix=Do;qn.core.getStyleSaver=Wg;(function(s,e,t,n){var i=Vn(s+","+e+","+t,function(r){gr[r]=1});Vn(e,function(r){oi.units[r]="deg",$g[r]=1}),Bi[i[13]]=s+","+e,Vn(n,function(r){var o=r.split(":");Bi[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Vn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){oi.units[s]="px"});qn.registerPlugin(Jg);var Et=qn.registerPlugin(Jg)||qn;Et.core.Tween;const ec="/".replace(/\/+$/,"");function Zd(s=window.location.pathname,e=window.location.hash){return e&&e.replace(/^#/,"").startsWith("/simulator")||(ec&&s.startsWith(ec)?s.slice(ec.length):s).startsWith("/simulator")?"/simulator":"/"}function mx(s){return`${ec}${s==="/simulator"?"/simulator":"/"}`||"/"}function gx(s){let e=Zd();const t=()=>{const n=Zd();if(n!==e){const i=e;e=n,s(n,i)}};return window.addEventListener("popstate",t),window.addEventListener("hashchange",t),{getCurrent:()=>e,navigate(n){const i=n==="/simulator"?"/simulator":"/";if(i===e)return;const r=e;e=i;const o=mx(i);try{window.history.pushState({route:i},"",o)}catch{window.location.hash=`#${i}`}s(i,r)},destroy(){window.removeEventListener("popstate",t),window.removeEventListener("hashchange",t)}}}function _x(s=!1){if(window.matchMedia("(hover: none), (pointer: coarse)").matches||s)return{refreshCards(){},destroy(){}};const t=document.querySelector(".cursor-dot"),n=document.querySelector(".cursor-ring"),i='.card, button, a, input, [role="tab"]';if(!t||!n)return{refreshCards(){},destroy(){}};let r=window.innerWidth/2,o=window.innerHeight/2,a=r,l=o,c=0,u=[];const h=g=>{var m,v;r=g.clientX,o=g.clientY,document.body.classList.add("has-cursor"),t.style.transform=`translate3d(${r}px, ${o}px, 0) translate(-50%, -50%)`;const p=!!((v=(m=g.target)==null?void 0:m.closest)!=null&&v.call(m,i));document.body.classList.toggle("cursor-hover",p)},d=()=>{document.body.classList.remove("has-cursor","cursor-hover")},f=()=>{a+=(r-a)*.16,l+=(o-l)*.16,n.style.transform=`translate3d(${a}px, ${l}px, 0) translate(-50%, -50%)`,c=requestAnimationFrame(f)};window.addEventListener("pointermove",h,{passive:!0}),document.addEventListener("mouseleave",d),f();const _=(g=document)=>{u.forEach(m=>m()),u=[],g.querySelectorAll(".glow-card").forEach(m=>{const v=x=>{const E=m.getBoundingClientRect();if(!E.width||!E.height)return;const b=(x.clientX-E.left)/E.width,w=(x.clientY-E.top)/E.height,T=(.5-w)*8,M=(b-.5)*8;m.style.setProperty("--mx",`${(b*100).toFixed(1)}%`),m.style.setProperty("--my",`${(w*100).toFixed(1)}%`),m.style.setProperty("--glow-opacity","1"),m.style.transform=`perspective(900px) rotateX(${T.toFixed(2)}deg) rotateY(${M.toFixed(2)}deg)`},y=()=>{m.style.setProperty("--glow-opacity","0"),m.style.transform=""};m.addEventListener("pointermove",v),m.addEventListener("pointerleave",y),u.push(()=>{m.removeEventListener("pointermove",v),m.removeEventListener("pointerleave",y)})})};return _(),{refreshCards:_,destroy(){cancelAnimationFrame(c),window.removeEventListener("pointermove",h),document.removeEventListener("mouseleave",d),u.forEach(g=>g()),u=[]}}}var Kd="1.3.30";function jg(s,e,t){return Math.max(s,Math.min(e,t))}function vx(s,e,t){return(1-t)*s+t*e}function xx(s,e,t,n){return vx(s,e,1-Math.exp(-t*n))}function yx(s,e){return(s%e+e)%e}const Sx=.05;var Mx=class{constructor(){Oe(this,"isRunning",!1);Oe(this,"value",0);Oe(this,"from",0);Oe(this,"to",0);Oe(this,"currentTime",0);Oe(this,"lerp");Oe(this,"duration");Oe(this,"easing");Oe(this,"onUpdate")}advance(s){var t;if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=s;const n=jg(0,this.currentTime/this.duration,1);e=n>=1;const i=e?1:this.easing(n);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=xx(this.value,this.to,this.lerp*60,s),Math.abs(this.to-this.value)<Sx&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),(t=this.onUpdate)==null||t.call(this,this.value,e)}stop(){this.isRunning=!1}fromTo(s,e,{lerp:t,duration:n,easing:i,onStart:r,onUpdate:o}){this.from=this.value=s,this.to=e,this.lerp=t,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,r==null||r(),this.onUpdate=o}};function bx(s,e){let t;return function(...n){clearTimeout(t),t=setTimeout(()=>{t=void 0,s.apply(this,n)},e)}}var wx=class{constructor(s,e,{autoResize:t=!0,debounce:n=250}={}){Oe(this,"wrapper");Oe(this,"content");Oe(this,"width",0);Oe(this,"height",0);Oe(this,"scrollHeight",0);Oe(this,"scrollWidth",0);Oe(this,"debouncedResize");Oe(this,"wrapperResizeObserver");Oe(this,"contentResizeObserver");Oe(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Oe(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Oe(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=s,this.content=e,t&&(this.debouncedResize=bx(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var s,e;(s=this.wrapperResizeObserver)==null||s.disconnect(),(e=this.contentResizeObserver)==null||e.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Qg=class{constructor(){Oe(this,"events",{})}emit(s,...e){var n;const t=this.events[s]||[];for(let i=0,r=t.length;i<r;i++)(n=t[i])==null||n.call(t,...e)}on(s,e){return this.events[s]?this.events[s].push(e):this.events[s]=[e],()=>{var t;this.events[s]=(t=this.events[s])==null?void 0:t.filter(n=>e!==n)}}off(s,e){var t;this.events[s]=(t=this.events[s])==null?void 0:t.filter(n=>e!==n)}destroy(){this.events={}}};const Ex=100/6,vr={passive:!1};function Jd(s,e){return s===1?Ex:s===2?e:1}var Tx=class{constructor(s,e={wheelMultiplier:1,touchMultiplier:1}){Oe(this,"element");Oe(this,"options");Oe(this,"touchStart",{x:0,y:0});Oe(this,"lastDelta",{x:0,y:0});Oe(this,"window",{width:0,height:0});Oe(this,"emitter",new Qg);Oe(this,"onTouchStart",s=>{const{clientX:e,clientY:t}=s.targetTouches?s.targetTouches[0]:s;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:s})});Oe(this,"onTouchMove",s=>{const{clientX:e,clientY:t}=s.targetTouches?s.targetTouches[0]:s,n=-(e-this.touchStart.x)*this.options.touchMultiplier,i=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:s})});Oe(this,"onTouchEnd",s=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:s})});Oe(this,"onWheel",s=>{let{deltaX:e,deltaY:t,deltaMode:n}=s;const i=Jd(n,this.window.width),r=Jd(n,this.window.height);e*=i,t*=r,e*=this.options.wheelMultiplier,t*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:t,event:s})});Oe(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=s,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,vr),this.element.addEventListener("touchstart",this.onTouchStart,vr),this.element.addEventListener("touchmove",this.onTouchMove,vr),this.element.addEventListener("touchend",this.onTouchEnd,vr)}on(s,e){return this.emitter.on(s,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,vr),this.element.removeEventListener("touchstart",this.onTouchStart,vr),this.element.removeEventListener("touchmove",this.onTouchMove,vr),this.element.removeEventListener("touchend",this.onTouchEnd,vr)}};const jd=s=>Math.min(1,1.001-2**(-10*s)),Zo=new WeakMap;var e0=class t0{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:i=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:u=.1,infinite:h=!1,orientation:d="vertical",gestureOrientation:f=d==="horizontal"?"both":"vertical",touchMultiplier:_=1,wheelMultiplier:g=1,autoResize:p=!0,prevent:m,virtualScroll:v,overscroll:y=!0,autoRaf:x=!1,anchors:E=!1,autoToggle:b=!1,allowNestedScroll:w=!1,__experimental__naiveDimensions:T=!1,naiveDimensions:M=T,stopInertiaOnNavigate:S=!1,respectReducedMotion:A=!0}={}){Oe(this,"_isScrolling",!1);Oe(this,"_isStopped",!1);Oe(this,"_isLocked",!1);Oe(this,"_isManuallyLocked",!1);Oe(this,"_preventNextNativeScrollEvent",!1);Oe(this,"_resetVelocityTimeout",null);Oe(this,"_rafId",null);Oe(this,"_isDraggingSelection",!1);Oe(this,"nestedInstances",new Set);Oe(this,"_nestedSweepFrame",0);Oe(this,"_adopter",null);Oe(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Oe(this,"isTouching");Oe(this,"isIos");Oe(this,"time",0);Oe(this,"userData",{});Oe(this,"lastVelocity",0);Oe(this,"velocity",0);Oe(this,"direction",0);Oe(this,"options");Oe(this,"targetScroll");Oe(this,"animatedScroll");Oe(this,"animate",new Mx);Oe(this,"emitter",new Qg);Oe(this,"dimensions");Oe(this,"virtualScroll");Oe(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});Oe(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Oe(this,"onTransitionEnd",e=>{var t;(t=e.propertyName)!=null&&t.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});Oe(this,"onClick",e=>{const t=e.composedPath().filter(i=>i instanceof HTMLAnchorElement&&i.href).map(i=>new URL(i.href)),n=new URL(window.location.href);if(this.options.anchors){const i=t.find(r=>n.host===r.host&&n.pathname===r.pathname&&r.hash);if(i){const r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,o=decodeURIComponent(i.hash);this.scrollTo(o,r);return}}if(this.options.stopInertiaOnNavigate&&t.some(i=>n.host===i.host&&n.pathname!==i.pathname)){this.internalReset();return}});Oe(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});Oe(this,"onVirtualScroll",e=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;const{deltaX:t,deltaY:n,event:i}=e;if(this.emitter.emit("virtual-scroll",{deltaX:t,deltaY:n,event:i}),i.ctrlKey||i.lenisStopPropagation)return;const r=i.type.includes("touch"),o=i.type.includes("wheel");if(r&&this.isIos&&(i.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(i)),this._isDraggingSelection)){i.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=i.type==="touchstart"||i.type==="touchmove";const a=t===0&&n===0;if(this.options.syncTouch&&r&&i.type==="touchstart"&&a&&!this.isStopped&&!this.isLocked){this.internalReset();return}const l=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&t===0,c=this.options.allowNestedScroll==="smooth";if(a||l&&!c)return;const u=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&u!==(this.isHorizontal?"horizontal":"vertical"))return;let h=i.composedPath();h=h.slice(0,h.indexOf(this.rootElement));const d=this.options.prevent,f=x=>{var E,b,w,T,M;return typeof d=="function"&&(d==null?void 0:d(x))||((E=x.hasAttribute)==null?void 0:E.call(x,"data-lenis-prevent"))||u==="vertical"&&((b=x.hasAttribute)==null?void 0:b.call(x,"data-lenis-prevent-vertical"))||u==="horizontal"&&((w=x.hasAttribute)==null?void 0:w.call(x,"data-lenis-prevent-horizontal"))||r&&((T=x.hasAttribute)==null?void 0:T.call(x,"data-lenis-prevent-touch"))||o&&((M=x.hasAttribute)==null?void 0:M.call(x,"data-lenis-prevent-wheel"))},_=h.find(x=>x instanceof HTMLElement&&(f(x)||this.options.allowNestedScroll&&this.hasNestedScroll(x,{deltaX:t,deltaY:n})));if(_){c&&(o&&this.options.smoothWheel||r&&this.options.syncTouch)&&!h.slice(h.indexOf(_)).some(x=>x instanceof HTMLElement&&f(x))&&this.isNestedAdoptable(_)&&this.adoptNestedScroller(_,e);return}if(l)return;const g=this.options.syncTouch&&r||this.options.smoothWheel&&o,p=!g&&i.type==="touchmove"&&!i.cancelable;if(this.isStopped||this.isLocked&&!p){i.cancelable&&i.preventDefault();return}if(!g){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),i.lenisStopPropagation=!0;return}let m=n;this.options.gestureOrientation==="both"?m=Math.abs(n)>Math.abs(t)?n:t:this.options.gestureOrientation==="horizontal"&&(m=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?m:n)>0||this.animatedScroll===this.limit&&(this._adopter?m:n)<0))&&(i.lenisStopPropagation=!0),i.cancelable&&i.preventDefault();const v=r&&this.options.syncTouch,y=r&&i.type==="touchend";y&&(m=Math.sign(m)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+m,{programmatic:!1,...v?{lerp:y?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Oe(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Oe(this,"raf",e=>{const t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(const n of this.nestedInstances)n.time=t,n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=Kd,window.lenis||(window.lenis={}),window.lenis.version=Kd,d==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=jd:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:i,syncTouch:r,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:u,infinite:h,gestureOrientation:f,orientation:d,touchMultiplier:_,wheelMultiplier:g,autoResize:p,prevent:m,virtualScroll:v,overscroll:y,autoRaf:x,anchors:E,autoToggle:b,allowNestedScroll:w,naiveDimensions:M,stopInertiaOnNavigate:S,respectReducedMotion:A},this.dimensions=new wx(e,t,{autoResize:p}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new Tx(n,{touchMultiplier:_,wheelMultiplier:g}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Zo.set(this.rootElement,this)}static get(e){return Zo.get(e)}destroy(){for(const e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),Zo.get(this.rootElement)===this&&Zo.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){const e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){const t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;const n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;const i=t.getRangeAt(0).getClientRects();if(i.length===0)return!1;const r=i[0],o=i[i.length-1],a=40,l=Math.hypot(n.clientX-r.left,n.clientY-r.top)<=a,c=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(const e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:n=!1,lock:i=!1,programmatic:r=!0,lerp:o=r?this.options.lerp:void 0,duration:a=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:u,force:h=!1,userData:d}={}){if(this.prefersReducedMotion&&(r?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!h)return;let f=e,_=t;if(typeof f=="string"&&["top","left","start","#"].includes(f))f=0;else if(typeof f=="string"&&["bottom","right","end"].includes(f))f=this.limit;else{let g=null;if(typeof f=="string"?(g=f.startsWith("#")?document.getElementById(f.slice(1)):document.querySelector(f),g||(f==="#top"?f=0:console.warn("Lenis: Target not found",f))):f instanceof Element&&(g=f),g){if(this.options.wrapper!==window){const E=this.rootElement.getBoundingClientRect();_-=this.isHorizontal?E.left:E.top}const p=g.getBoundingClientRect(),m=getComputedStyle(g),v=this.isHorizontal?Number.parseFloat(m.scrollMarginLeft):Number.parseFloat(m.scrollMarginTop),y=getComputedStyle(this.rootElement),x=this.isHorizontal?Number.parseFloat(y.scrollPaddingLeft):Number.parseFloat(y.scrollPaddingTop);f=(this.isHorizontal?p.left:p.top)+this.animatedScroll-(Number.isNaN(v)?0:v)-(Number.isNaN(x)?0:x)}}if(typeof f=="number"){if(f+=_,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;const g=f-this.animatedScroll;g>this.limit/2?f-=this.limit:g<-this.limit/2&&(f+=this.limit)}}else f=jg(0,f,this.limit);if(f===this.targetScroll){c==null||c(this),u==null||u(this);return}if(this.userData=d??{},n){this.animatedScroll=this.targetScroll=f,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),u==null||u(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=f),typeof a=="number"&&typeof l!="function"?l=jd:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,f,{duration:a,easing:l,lerp:o,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",c==null||c(this)},onUpdate:(g,p)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=g-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=g,this.setScroll(this.scroll),r&&(this.targetScroll=g),p||this.emit(),p&&(this.internalReset(),this.emit(),u==null||u(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(Zo.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){var c;const n=getComputedStyle(e),i=["auto","overlay","scroll"].includes(n.overflowX)&&e.scrollWidth>e.clientWidth,r=["auto","overlay","scroll"].includes(n.overflowY)&&e.scrollHeight>e.clientHeight,o=i&&!r?"horizontal":"vertical",a=(c=window.lenis)==null?void 0:c.horizontal,l=new t0({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:n}){const i=Date.now();e._lenis||(e._lenis={});const r=e._lenis;let o,a,l,c,u,h,d,f,_,g;if(i-(r.time??0)>2e3){r.time=Date.now();const w=window.getComputedStyle(e);if(r.computedStyle=w,o=["auto","overlay","scroll"].includes(w.overflowX),a=["auto","overlay","scroll"].includes(w.overflowY),u=["auto"].includes(w.overscrollBehaviorX),h=["auto"].includes(w.overscrollBehaviorY),r.hasOverflowX=o,r.hasOverflowY=a,!(o||a))return!1;d=e.scrollWidth,f=e.scrollHeight,_=e.clientWidth,g=e.clientHeight,l=d>_,c=f>g,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=d,r.scrollHeight=f,r.clientWidth=_,r.clientHeight=g,r.hasOverscrollBehaviorX=u,r.hasOverscrollBehaviorY=h}else l=r.isScrollableX,c=r.isScrollableY,o=r.hasOverflowX,a=r.hasOverflowY,d=r.scrollWidth,f=r.scrollHeight,_=r.clientWidth,g=r.clientHeight,u=r.hasOverscrollBehaviorX,h=r.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;const p=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical";let m,v,y,x,E,b;if(p==="horizontal")m=Math.round(e.scrollLeft),v=d-_,y=t,x=o,E=l,b=u;else if(p==="vertical")m=Math.round(e.scrollTop),v=f-g,y=n,x=a,E=c,b=h;else return!1;return!b&&(m>=v||m<=0)?!0:(y>0?m<v:m>0)&&x&&E}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?yx(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(const e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};function Ax(s,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(s,n.key,n)}}function Cx(s,e,t){return e&&Ax(s.prototype,e),s}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var fn,tc,kn,Lr,Dr,vo,n0,is,xo,i0,or,Ci,r0,s0=function(){return fn||typeof window<"u"&&(fn=window.gsap)&&fn.registerPlugin&&fn},o0=1,co=[],ht=[],Wi=[],wa=Date.now,xh=function(e,t){return t},Rx=function(){var e=xo.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,ht),i.push.apply(i,Wi),ht=n,Wi=i,xh=function(o,a){return t[o](a)}},Ur=function(e,t){return~Wi.indexOf(e)&&Wi[Wi.indexOf(e)+1][t]},Ea=function(e){return!!~i0.indexOf(e)},Cn=function(e,t,n,i,r){return e.addEventListener(t,n,{passive:i!==!1,capture:!!r})},Tn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},el="scrollLeft",tl="scrollTop",yh=function(){return or&&or.isPressed||ht.cache++},Tc=function(e,t){var n=function i(r){if(r||r===0){o0&&kn.history.scrollRestoration!=="manual"&&(kn.history.scrollRestoration="manual");var o=or&&or.isPressed;r=i.v=Math.round(r)||(or&&or.iOS?1:0),e(r),i.cacheID=ht.cache,o&&xh("ss",r)}else(t||ht.cache!==i.cacheID||xh("ref"))&&(i.cacheID=ht.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},In={s:el,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Tc(function(s){return arguments.length?kn.scrollTo(s,en.sc()):kn.pageXOffset||Lr[el]||Dr[el]||vo[el]||0})},en={s:tl,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:In,sc:Tc(function(s){return arguments.length?kn.scrollTo(In.sc(),s):kn.pageYOffset||Lr[tl]||Dr[tl]||vo[tl]||0})},Fn=function(e,t){return(t&&t._ctx&&t._ctx.selector||fn.utils.toArray)(e)[0]||(typeof e=="string"&&fn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},Px=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},Vr=function(e,t){var n=t.s,i=t.sc;Ea(e)&&(e=Lr.scrollingElement||Dr);var r=ht.indexOf(e),o=i===en.sc?1:2;!~r&&(r=ht.push(e)-1),ht[r+o]||Cn(e,"scroll",yh);var a=ht[r+o],l=a||(ht[r+o]=Tc(Ur(e,n),!0)||(Ea(e)?i:Tc(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,a||(l.smooth=fn.getProperty(e,"scrollBehavior")==="smooth"),l},Sh=function(e,t,n){var i=e,r=e,o=wa(),a=o,l=t||50,c=Math.max(500,l*3),u=function(_,g){var p=wa();g||p-o>l?(r=i,i=_,a=o,o=p):n?i+=_:i=r+(_-r)/(p-a)*(o-a)},h=function(){r=i=n?0:i,a=o=0},d=function(_){var g=a,p=r,m=wa();return(_||_===0)&&_!==i&&u(_),o===a||m-a>c?0:(i+(n?p:-p))/((n?m:o)-g)*1e3};return{update:u,reset:h,getVelocity:d}},Ko=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Qd=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},a0=function(){xo=fn.core.globals().ScrollTrigger,xo&&xo.core&&Rx()},l0=function(e){return fn=e||s0(),!tc&&fn&&typeof document<"u"&&document.body&&(kn=window,Lr=document,Dr=Lr.documentElement,vo=Lr.body,i0=[kn,Lr,Dr,vo],fn.utils.clamp,r0=fn.core.context||function(){},is="onpointerenter"in vo?"pointer":"mouse",n0=qt.isTouch=kn.matchMedia&&kn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in kn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Ci=qt.eventTypes=("ontouchstart"in Dr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Dr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return o0=0},500),tc=1),xo||a0(),tc};In.op=en;ht.cache=0;var qt=(function(){function s(t){this.init(t)}var e=s.prototype;return e.init=function(n){tc||l0(fn)||console.warn("Please gsap.registerPlugin(Observer)"),xo||a0();var i=n.tolerance,r=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,h=n.onStop,d=n.onStopDelay,f=n.ignore,_=n.wheelSpeed,g=n.event,p=n.onDragStart,m=n.onDragEnd,v=n.onDrag,y=n.onPress,x=n.onRelease,E=n.onRight,b=n.onLeft,w=n.onUp,T=n.onDown,M=n.onChangeX,S=n.onChangeY,A=n.onChange,L=n.onToggleX,N=n.onToggleY,U=n.onHover,z=n.onHoverEnd,B=n.onMove,q=n.ignoreCheck,P=n.isNormalizer,F=n.onGestureStart,I=n.onGestureEnd,Q=n.onWheel,le=n.onEnable,fe=n.onDisable,K=n.onClick,re=n.scrollSpeed,ae=n.capture,ie=n.allowClicks,_e=n.lockAxis,Se=n.onLockAxis;this.target=a=Fn(a)||Dr,this.vars=n,f&&(f=fn.utils.toArray(f)),i=i||1e-9,r=r||0,_=_||1,re=re||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(kn.getComputedStyle(vo).lineHeight)||22);var ve,Fe,Le,Me,O,Ne,De,$=this,ne=0,be=0,ue=n.passive||!u&&n.passive!==!1,D=Vr(a,In),C=Vr(a,en),H=D(),oe=C(),G=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Ci[0]==="pointerdown",J=Ea(a),de=a.ownerDocument||Lr,me=[0,0,0],xe=[0,0,0],qe=0,ce=function(){return qe=wa()},ye=function(ze,Je){return($.event=ze)&&f&&Px(ze.target,f)||Je&&G&&ze.pointerType!=="touch"||q&&q(ze,Je)},ke=function(){$._vx.reset(),$._vy.reset(),Fe.pause(),h&&h($)},we=function(){var ze=$.deltaX=Qd(me),Je=$.deltaY=Qd(xe),Ee=Math.abs(ze)>=i,$e=Math.abs(Je)>=i;A&&(Ee||$e)&&A($,ze,Je,me,xe),Ee&&(E&&$.deltaX>0&&E($),b&&$.deltaX<0&&b($),M&&M($),L&&$.deltaX<0!=ne<0&&L($),ne=$.deltaX,me[0]=me[1]=me[2]=0),$e&&(T&&$.deltaY>0&&T($),w&&$.deltaY<0&&w($),S&&S($),N&&$.deltaY<0!=be<0&&N($),be=$.deltaY,xe[0]=xe[1]=xe[2]=0),(Me||Le)&&(B&&B($),Le&&(p&&Le===1&&p($),v&&v($),Le=0),Me=!1),Ne&&!(Ne=!1)&&Se&&Se($),O&&(Q($),O=!1),ve=0},se=function(ze,Je,Ee){me[Ee]+=ze,xe[Ee]+=Je,$._vx.update(ze),$._vy.update(Je),c?ve||(ve=requestAnimationFrame(we)):we()},Ge=function(ze,Je){_e&&!De&&($.axis=De=Math.abs(ze)>Math.abs(Je)?"x":"y",Ne=!0),De!=="y"&&(me[2]+=ze,$._vx.update(ze,!0)),De!=="x"&&(xe[2]+=Je,$._vy.update(Je,!0)),c?ve||(ve=requestAnimationFrame(we)):we()},Ve=function(ze){if(!ye(ze,1)){ze=Ko(ze,u);var Je=ze.clientX,Ee=ze.clientY,$e=Je-$.x,Te=Ee-$.y,Ye=$.isDragging;$.x=Je,$.y=Ee,(Ye||($e||Te)&&(Math.abs($.startX-Je)>=r||Math.abs($.startY-Ee)>=r))&&(Le||(Le=Ye?2:1),Ye||($.isDragging=!0),Ge($e,Te))}},et=$.onPress=function(Ce){ye(Ce,1)||Ce&&Ce.button||($.axis=De=null,Fe.pause(),$.isPressed=!0,Ce=Ko(Ce),ne=be=0,$.startX=$.x=Ce.clientX,$.startY=$.y=Ce.clientY,$._vx.reset(),$._vy.reset(),Cn(P?a:de,Ci[1],Ve,ue,!0),$.deltaX=$.deltaY=0,y&&y($))},k=$.onRelease=function(Ce){if(!ye(Ce,1)){Tn(P?a:de,Ci[1],Ve,!0);var ze=!isNaN($.y-$.startY),Je=$.isDragging,Ee=Je&&(Math.abs($.x-$.startX)>3||Math.abs($.y-$.startY)>3),$e=Ko(Ce);!Ee&&ze&&($._vx.reset(),$._vy.reset(),u&&ie&&fn.delayedCall(.08,function(){if(wa()-qe>300&&!Ce.defaultPrevented){if(Ce.target.click)Ce.target.click();else if(de.createEvent){var Te=de.createEvent("MouseEvents");Te.initMouseEvent("click",!0,!0,kn,1,$e.screenX,$e.screenY,$e.clientX,$e.clientY,!1,!1,!1,!1,0,null),Ce.target.dispatchEvent(Te)}}})),$.isDragging=$.isGesturing=$.isPressed=!1,h&&Je&&!P&&Fe.restart(!0),Le&&we(),m&&Je&&m($),x&&x($,Ee)}},Z=function(ze){return ze.touches&&ze.touches.length>1&&($.isGesturing=!0)&&F(ze,$.isDragging)},W=function(){return($.isGesturing=!1)||I($)},ee=function(ze){if(!ye(ze)){var Je=D(),Ee=C();se((Je-H)*re,(Ee-oe)*re,1),H=Je,oe=Ee,h&&Fe.restart(!0)}},he=function(ze){if(!ye(ze)){ze=Ko(ze,u),Q&&(O=!0);var Je=(ze.deltaMode===1?l:ze.deltaMode===2?kn.innerHeight:1)*_;se(ze.deltaX*Je,ze.deltaY*Je,0),h&&!P&&Fe.restart(!0)}},ge=function(ze){if(!ye(ze)){var Je=ze.clientX,Ee=ze.clientY,$e=Je-$.x,Te=Ee-$.y;$.x=Je,$.y=Ee,Me=!0,h&&Fe.restart(!0),($e||Te)&&Ge($e,Te)}},He=function(ze){$.event=ze,U($)},at=function(ze){$.event=ze,z($)},At=function(ze){return ye(ze)||Ko(ze,u)&&K($)};Fe=$._dc=fn.delayedCall(d||.25,ke).pause(),$.deltaX=$.deltaY=0,$._vx=Sh(0,50,!0),$._vy=Sh(0,50,!0),$.scrollX=D,$.scrollY=C,$.isDragging=$.isGesturing=$.isPressed=!1,r0(this),$.enable=function(Ce){return $.isEnabled||(Cn(J?de:a,"scroll",yh),o.indexOf("scroll")>=0&&Cn(J?de:a,"scroll",ee,ue,ae),o.indexOf("wheel")>=0&&Cn(a,"wheel",he,ue,ae),(o.indexOf("touch")>=0&&n0||o.indexOf("pointer")>=0)&&(Cn(a,Ci[0],et,ue,ae),Cn(de,Ci[2],k),Cn(de,Ci[3],k),ie&&Cn(a,"click",ce,!0,!0),K&&Cn(a,"click",At),F&&Cn(de,"gesturestart",Z),I&&Cn(de,"gestureend",W),U&&Cn(a,is+"enter",He),z&&Cn(a,is+"leave",at),B&&Cn(a,is+"move",ge)),$.isEnabled=!0,$.isDragging=$.isGesturing=$.isPressed=Me=Le=!1,$._vx.reset(),$._vy.reset(),H=D(),oe=C(),Ce&&Ce.type&&et(Ce),le&&le($)),$},$.disable=function(){$.isEnabled&&(co.filter(function(Ce){return Ce!==$&&Ea(Ce.target)}).length||Tn(J?de:a,"scroll",yh),$.isPressed&&($._vx.reset(),$._vy.reset(),Tn(P?a:de,Ci[1],Ve,!0)),Tn(J?de:a,"scroll",ee,ae),Tn(a,"wheel",he,ae),Tn(a,Ci[0],et,ae),Tn(de,Ci[2],k),Tn(de,Ci[3],k),Tn(a,"click",ce,!0),Tn(a,"click",At),Tn(de,"gesturestart",Z),Tn(de,"gestureend",W),Tn(a,is+"enter",He),Tn(a,is+"leave",at),Tn(a,is+"move",ge),$.isEnabled=$.isPressed=$.isDragging=!1,fe&&fe($))},$.kill=$.revert=function(){$.disable();var Ce=co.indexOf($);Ce>=0&&co.splice(Ce,1),or===$&&(or=0)},co.push($),P&&Ea(a)&&(or=$),$.enable(g)},Cx(s,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),s})();qt.version="3.15.1";qt.create=function(s){return new qt(s)};qt.register=l0;qt.getAll=function(){return co.slice()};qt.getById=function(s){return co.filter(function(e){return e.vars.id===s})[0]};s0()&&fn.registerPlugin(qt);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Be,ro,ut,bt,ei,Mt,Yf,Ac,qa,Ta,da,nl,gn,Yc,Mh,Ln,ep,tp,so,c0,cu,u0,Pn,bh,h0,f0,Er,wh,$f,yo,Zf,Or,Eh,uu,il=1,_n=Date.now,hu=_n(),bi=0,pa=0,np=function(e,t,n){var i=jn(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},ip=function(e,t){return t&&(!jn(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},Lx=function s(){return pa&&requestAnimationFrame(s)},rp=function(){return Yc=1},sp=function(){return Yc=0},Ui=function(e){return e},ma=function(e){return Math.round(e*1e5)/1e5||0},d0=function(){return typeof window<"u"},p0=function(){return Be||d0()&&(Be=window.gsap)&&Be.registerPlugin&&Be},bs=function(e){return!!~Yf.indexOf(e)},m0=function(e){return(e==="Height"?Zf:ut["inner"+e])||ei["client"+e]||Mt["client"+e]},g0=function(e){return Ur(e,"getBoundingClientRect")||(bs(e)?function(){return oc.width=ut.innerWidth,oc.height=Zf,oc}:function(){return rr(e)})},Dx=function(e,t,n){var i=n.d,r=n.d2,o=n.a;return(o=Ur(e,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(t?m0(r):e["client"+r])||0}},Ix=function(e,t){return!t||~Wi.indexOf(e)?g0(e):function(){return oc}},ki=function(e,t){var n=t.s,i=t.d2,r=t.d,o=t.a;return Math.max(0,(n="scroll"+i)&&(o=Ur(e,n))?o()-g0(e)()[r]:bs(e)?(ei[n]||Mt[n])-m0(i):e[n]-e["offset"+i])},rl=function(e,t){for(var n=0;n<so.length;n+=3)(!t||~t.indexOf(so[n+1]))&&e(so[n],so[n+1],so[n+2])},jn=function(e){return typeof e=="string"},xn=function(e){return typeof e=="function"},ga=function(e){return typeof e=="number"},rs=function(e){return typeof e=="object"},Jo=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},Us=function(e,t,n){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);i&&i.totalTime&&(e.callbackAnimation=i)}},Os=Math.abs,_0="left",v0="top",Kf="right",Jf="bottom",vs="width",xs="height",Aa="Right",Ca="Left",Ra="Top",Pa="Bottom",Zt="padding",_i="margin",Io="Width",jf="Height",Qt="px",vi=function(e){return ut.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Nx=function(e){var t=vi(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},op=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},rr=function(e,t){var n=t&&vi(e)[Mh]!=="matrix(1, 0, 0, 1, 0, 0)"&&Be.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},Cc=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},x0=function(e){var t=[],n=e.labels,i=e.duration(),r;for(r in n)t.push(n[r]/i);return t},Ux=function(e){return function(t){return Be.utils.snap(x0(e),t)}},Qf=function(e){var t=Be.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,r){return i-r});return n?function(i,r,o){o===void 0&&(o=.001);var a;if(!r)return t(i);if(r>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,r,o){o===void 0&&(o=.001);var a=t(i);return!r||Math.abs(a-i)<o||a-i<0==r<0?a:t(r<0?i-e:i+e)}},Ox=function(e){return function(t,n){return Qf(x0(e))(t,n.direction)}},sl=function(e,t,n,i){return n.split(",").forEach(function(r){return e(t,r,i)})},an=function(e,t,n,i,r){return e.addEventListener(t,n,{passive:!i,capture:!!r})},on=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},ol=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},ap={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},al={toggleActions:"play",anticipatePin:0},Rc={top:0,left:0,center:.5,bottom:1,right:1},nc=function(e,t){if(jn(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in Rc?Rc[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},ll=function(e,t,n,i,r,o,a,l){var c=r.startColor,u=r.endColor,h=r.fontSize,d=r.indent,f=r.fontWeight,_=bt.createElement("div"),g=bs(n)||Ur(n,"pinType")==="fixed",p=e.indexOf("scroller")!==-1,m=g?Mt:n.tagName==="IFRAME"?n.contentDocument.body:n,v=e.indexOf("start")!==-1,y=v?c:u,x="border-color:"+y+";font-size:"+h+";color:"+y+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return x+="position:"+((p||l)&&g?"fixed;":"absolute;"),(p||l||!g)&&(x+=(i===en?Kf:Jf)+":"+(o+parseFloat(d))+"px;"),a&&(x+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),_._isStart=v,_.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),_.style.cssText=x,_.innerText=t||t===0?e+"-"+t:e,m.children[0]?m.insertBefore(_,m.children[0]):m.appendChild(_),_._offset=_["offset"+i.op.d2],ic(_,0,i,v),_},ic=function(e,t,n,i){var r={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];e._isFlipped=i,r[n.a+"Percent"]=i?-100:0,r[n.a]=i?"1px":0,r["border"+o+Io]=1,r["border"+a+Io]=0,r[n.p]=t+"px",Be.set(e,r)},ct=[],Th={},Ya,lp=function(){return _n()-bi>34&&(Ya||(Ya=requestAnimationFrame(hr)))},Fs=function(){(!Pn||!Pn.isPressed||Pn.startX>Mt.clientWidth)&&(ht.cache++,Pn?Ya||(Ya=requestAnimationFrame(hr)):hr(),bi||Es("scrollStart"),bi=_n())},fu=function(){f0=ut.innerWidth,h0=ut.innerHeight},_a=function(e){ht.cache++,(e===!0||!gn&&!u0&&!bt.fullscreenElement&&!bt.webkitFullscreenElement&&(!bh||f0!==ut.innerWidth||Math.abs(ut.innerHeight-h0)>ut.innerHeight*.25))&&Ac.restart(!0)},ws={},Fx=[],y0=function s(){return on(tt,"scrollEnd",s)||hs(!0)},Es=function(e){return ws[e]&&ws[e].map(function(t){return t()})||Fx},Jn=[],S0=function(e){for(var t=0;t<Jn.length;t+=5)(!e||Jn[t+4]&&Jn[t+4].query===e)&&(Jn[t].style.cssText=Jn[t+1],Jn[t].getBBox&&Jn[t].setAttribute("transform",Jn[t+2]||""),Jn[t+3].uncache=1)},M0=function(){ht.cache++,ht.forEach(function(e){return xn(e)&&(e.rec=e())})},ed=function(e,t){var n;for(Ln=0;Ln<ct.length;Ln++)n=ct[Ln],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Or=!0,t&&S0(t),t||Es("revert")},b0=function(e,t){ht.cache++,(t||!Dn)&&ht.forEach(function(n){return xn(n)&&n.cacheID++&&(n.rec=0)}),jn(e)&&($f=e,ut.history.scrollRestoration!==e&&(ut.history.scrollRestoration=e))},Dn,ys=0,cp,zx=function(){if(cp!==ys){var e=cp=ys;requestAnimationFrame(function(){return e===ys&&hs(!0)})}},w0=function(){Mt.appendChild(yo),Zf=!Pn&&yo.offsetHeight||ut.innerHeight,Mt.removeChild(yo)},up=function(e){return qa(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},hs=function(e,t){if(ei=bt.documentElement,Mt=bt.body,Yf=[ut,bt,ei,Mt],bi&&!e&&!Or){an(tt,"scrollEnd",y0);return}w0(),Dn=tt.isRefreshing=!0,Or||M0();var n=Es("refreshInit");c0&&tt.sort(),t||ed(),ht.forEach(function(i){xn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),ct.slice(0).forEach(function(i){return i.refresh()}),Or=!1,ct.forEach(function(i){if(i._subPinOffset&&i.pin){var r=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[r];i.revert(!0,1),i.adjustPinSpacing(i.pin[r]-o),i.refresh()}}),Eh=1,up(!0),ct.forEach(function(i){var r=ki(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>r,a=i._startClamp&&i.start>=r;(o||a)&&i.setPositions(a?r-1:i.start,o?Math.max(a?r:i.start+1,r):i.end,!0)}),up(!1),Eh=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),ht.forEach(function(i){xn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),b0($f,1),Ac.pause(),ys++,Dn=2,hr(2),ct.forEach(function(i){return xn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Dn=tt.isRefreshing=!1,Es("refresh")},Ah=0,rc=1,La,hr=function(e){if(e===2||!Dn&&!Or){tt.isUpdating=!0,La&&La.update(0);var t=ct.length,n=_n(),i=n-hu>=50,r=t&&ct[0].scroll();if(rc=Ah>r?-1:1,Dn||(Ah=r),i&&(bi&&!Yc&&n-bi>200&&(bi=0,Es("scrollEnd")),da=hu,hu=n),rc<0){for(Ln=t;Ln-- >0;)ct[Ln]&&ct[Ln].update(0,i);rc=1}else for(Ln=0;Ln<t;Ln++)ct[Ln]&&ct[Ln].update(0,i);tt.isUpdating=!1}Ya=0},Ch=[_0,v0,Jf,Kf,_i+Pa,_i+Aa,_i+Ra,_i+Ca,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],sc=Ch.concat([vs,xs,"boxSizing","max"+Io,"max"+jf,"position",_i,Zt,Zt+Ra,Zt+Aa,Zt+Pa,Zt+Ca]),Bx=function(e,t,n){So(n);var i=e._gsap;if(i.spacerIsNative)So(i.spacerState);else if(e._gsap.swappedIn){var r=t.parentNode;r&&(r.insertBefore(e,t),r.removeChild(t))}e._gsap.swappedIn=!1},du=function(e,t,n,i){if(!e._gsap.swappedIn){for(var r=Ch.length,o=t.style,a=e.style,l;r--;)l=Ch[r],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Jf]=a[Kf]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[vs]=Cc(e,In)+Qt,o[xs]=Cc(e,en)+Qt,o[Zt]=a[_i]=a[v0]=a[_0]="0",So(i),a[vs]=a["max"+Io]=n[vs],a[xs]=a["max"+jf]=n[xs],a[Zt]=n[Zt],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},kx=/([A-Z])/g,So=function(e){if(e){var t=e.t.style,n=e.length,i=0,r,o;for((e.t._gsap||Be.core.getCache(e.t)).uncache=1;i<n;i+=2)o=e[i+1],r=e[i],o?t[r]=o:t[r]&&t.removeProperty(r.replace(kx,"-$1").toLowerCase())}},cl=function(e){for(var t=sc.length,n=e.style,i=[],r=0;r<t;r++)i.push(sc[r],n[sc[r]]);return i.t=e,i},Hx=function(e,t,n){for(var i=[],r=e.length,o=n?8:0,a;o<r;o+=2)a=e[o],i.push(a,a in t?t[a]:e[o+1]);return i.t=e.t,i},oc={left:0,top:0},hp=function(e,t,n,i,r,o,a,l,c,u,h,d,f,_){xn(e)&&(e=e(l)),jn(e)&&e.substr(0,3)==="max"&&(e=d+(e.charAt(4)==="="?nc("0"+e.substr(3),n):0));var g=f?f.time():0,p,m,v;if(f&&f.seek(0),isNaN(e)||(e=+e),ga(e))f&&(e=Be.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,e)),a&&ic(a,n,i,!0);else{xn(t)&&(t=t(l));var y=(e||"0").split(" "),x,E,b,w;v=Fn(t,l)||Mt,x=rr(v)||{},(!x||!x.left&&!x.top)&&vi(v).display==="none"&&(w=v.style.display,v.style.display="block",x=rr(v),w?v.style.display=w:v.style.removeProperty("display")),E=nc(y[0],x[i.d]),b=nc(y[1]||"0",n),e=x[i.p]-c[i.p]-u+E+r-b,a&&ic(a,b,i,n-b<20||a._isStart&&b>20),n-=n-b}if(_&&(l[_]=e||-.001,e<0&&(e=0)),o){var T=e+n,M=o._isStart;p="scroll"+i.d2,ic(o,T,i,M&&T>20||!M&&(h?Math.max(Mt[p],ei[p]):o.parentNode[p])<=T+1),h&&(c=rr(a),h&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+Qt))}return f&&v&&(p=rr(v),f.seek(d),m=rr(v),f._caScrollDist=p[i.p]-m[i.p],e=e/f._caScrollDist*d),f&&f.seek(g),f?e:Math.round(e)},Vx=/(webkit|moz|length|cssText|inset)/i,fp=function(e,t,n,i){if(e.parentNode!==t){var r=e.style,o,a;if(t===Mt){e._stOrig=r.cssText,a=vi(e);for(o in a)!+o&&!Vx.test(o)&&a[o]&&typeof r[o]=="string"&&o!=="0"&&(r[o]=a[o]);r.top=n,r.left=i}else r.cssText=e._stOrig;Be.core.getCache(e).uncache=1,t.appendChild(e)}},E0=function(e,t,n){var i=t,r=i;return function(o){var a=Math.round(e());return a!==i&&a!==r&&Math.abs(a-i)>3&&Math.abs(a-r)>3&&(o=a,n&&n()),r=i,i=Math.round(o),i}},ul=function(e,t,n){var i={};i[t.p]="+="+n,Be.set(e,i)},dp=function(e,t){var n=Vr(e,t),i="_scroll"+t.p2,r=function o(a,l,c,u,h){var d=o.tween,f=l.onComplete,_={};c=c||n();var g=E0(n,c,function(){d.kill(),o.tween=0});return h=u&&h||0,u=u||a-c,d&&d.kill(),l[i]=a,l.inherit=!1,l.modifiers=_,_[i]=function(){return g(c+u*d.ratio+h*d.ratio*d.ratio)},l.onUpdate=function(){ht.cache++,o.tween&&hr()},l.onComplete=function(){o.tween=0,f&&f.call(d)},d=o.tween=Be.to(e,l),d};return e[i]=n,n.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},an(e,"wheel",n.wheelHandler),tt.isTouch&&an(e,"touchmove",n.wheelHandler),r},tt=(function(){function s(t,n){ro||s.register(Be)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),wh(this),this.init(t,n)}var e=s.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!pa){this.update=this.refresh=this.kill=Ui;return}n=op(jn(n)||ga(n)||n.nodeType?{trigger:n}:n,al);var r=n,o=r.onUpdate,a=r.toggleClass,l=r.id,c=r.onToggle,u=r.onRefresh,h=r.scrub,d=r.trigger,f=r.pin,_=r.pinSpacing,g=r.invalidateOnRefresh,p=r.anticipatePin,m=r.onScrubComplete,v=r.onSnapComplete,y=r.once,x=r.snap,E=r.pinReparent,b=r.pinSpacer,w=r.containerAnimation,T=r.fastScrollEnd,M=r.preventOverlaps,S=n.horizontal||n.containerAnimation&&n.horizontal!==!1?In:en,A=!h&&h!==0,L=Fn(n.scroller||ut),N=Be.core.getCache(L),U=bs(L),z=("pinType"in n?n.pinType:Ur(L,"pinType")||U&&"fixed")==="fixed",B=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],q=A&&n.toggleActions.split(" "),P="markers"in n?n.markers:al.markers,F=U?0:parseFloat(vi(L)["border"+S.p2+Io])||0,I=this,Q=n.onRefreshInit&&function(){return n.onRefreshInit(I)},le=Dx(L,U,S),fe=Ix(L,U),K=0,re=0,ae=0,ie=Vr(L,S),_e,Se,ve,Fe,Le,Me,O,Ne,De,$,ne,be,ue,D,C,H,oe,G,J,de,me,xe,qe,ce,ye,ke,we,se,Ge,Ve,et,k,Z,W,ee,he,ge,He,at;if(I._startClamp=I._endClamp=!1,I._dir=S,p*=45,I.scroller=L,I.scroll=w?w.time.bind(w):ie,Fe=ie(),Or&&ie.rec==null&&(ie.rec=Fe),I.vars=n,i=i||n.animation,"refreshPriority"in n&&(c0=1,n.refreshPriority===-9999&&(La=I)),N.tweenScroll=N.tweenScroll||{top:dp(L,en),left:dp(L,In)},I.tweenTo=_e=N.tweenScroll[S.p],I.scrubDuration=function(Ee){Z=ga(Ee)&&Ee,Z?k?k.duration(Ee):k=Be.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Z,paused:!0,onComplete:function(){return m&&m(I)}}):(k&&k.progress(1).kill(),k=0)},i&&(i.vars.lazy=!1,i._initted&&!I.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),I.animation=i.pause(),i.scrollTrigger=I,I.scrubDuration(h),Ve=0,l||(l=i.vars.id)),x&&((!rs(x)||x.push)&&(x={snapTo:x}),"scrollBehavior"in Mt.style&&Be.set(U?[Mt,ei]:L,{scrollBehavior:"auto"}),ht.forEach(function(Ee){return xn(Ee)&&Ee.target===(U?bt.scrollingElement||ei:L)&&(Ee.smooth=!1)}),ve=xn(x.snapTo)?x.snapTo:x.snapTo==="labels"?Ux(i):x.snapTo==="labelsDirectional"?Ox(i):x.directional!==!1?function(Ee,$e){return Qf(x.snapTo)(Ee,_n()-re<500?0:$e.direction)}:Be.utils.snap(x.snapTo),W=x.duration||{min:.1,max:2},W=rs(W)?Ta(W.min,W.max):Ta(W,W),ee=Be.delayedCall(x.delay||Z/2||.1,function(){var Ee=ie(),$e=_n()-re<500,Te=_e.tween;if(($e||Math.abs(I.getVelocity())<10)&&!Te&&!Yc&&K!==Ee){var Ye=(Ee-Me)/D,vt=i&&!A?i.totalProgress():Ye,it=$e?0:(vt-et)/(_n()-da)*1e3||0,Ct=Be.utils.clamp(-Ye,1-Ye,Os(it/2)*it/.185),Qe=Ye+(x.inertia===!1?0:Ct),je,st,xt=x,Yn=xt.onStart,It=xt.onInterrupt,wn=xt.onComplete;if(je=ve(Qe,I),ga(je)||(je=Qe),st=Math.max(0,Math.round(Me+je*D)),Ee<=O&&Ee>=Me&&st!==Ee){if(Te&&!Te._initted&&Te.data<=Os(st-Ee))return;x.inertia===!1&&(Ct=je-Ye),_e(st,{duration:W(Os(Math.max(Os(Qe-vt),Os(je-vt))*.185/it/.05||0)),ease:x.ease||"power3",data:Os(st-Ee),onInterrupt:function(){return ee.restart(!0)&&It&&Us(I,It)},onComplete:function(){I.update(),K=ie(),i&&!A&&(k?k.resetTo("totalProgress",je,i._tTime/i._tDur):i.progress(je)),Ve=et=i&&!A?i.totalProgress():I.progress,v&&v(I),wn&&Us(I,wn)}},Ee,Ct*D,st-Ee-Ct*D),Yn&&Us(I,Yn,_e.tween)}}else I.isActive&&K!==Ee&&ee.restart(!0)}).pause()),l&&(Th[l]=I),d=I.trigger=Fn(d||f!==!0&&f),at=d&&d._gsap&&d._gsap.stRevert,at&&(at=at(I)),f=f===!0?d:Fn(f),jn(a)&&(a={targets:d,className:a}),f&&(_===!1||_===_i||(_=!_&&f.parentNode&&f.parentNode.style&&vi(f.parentNode).display==="flex"?!1:Zt),I.pin=f,Se=Be.core.getCache(f),Se.spacer?C=Se.pinState:(b&&(b=Fn(b),b&&!b.nodeType&&(b=b.current||b.nativeElement),Se.spacerIsNative=!!b,b&&(Se.spacerState=cl(b))),Se.spacer=G=b||bt.createElement("div"),G.classList.add("pin-spacer"),l&&G.classList.add("pin-spacer-"+l),Se.pinState=C=cl(f)),n.force3D!==!1&&Be.set(f,{force3D:!0}),I.spacer=G=Se.spacer,Ge=vi(f),ce=Ge[_+S.os2],de=Be.getProperty(f),me=Be.quickSetter(f,S.a,Qt),du(f,G,Ge),oe=cl(f)),P){be=rs(P)?op(P,ap):ap,$=ll("scroller-start",l,L,S,be,0),ne=ll("scroller-end",l,L,S,be,0,$),J=$["offset"+S.op.d2];var At=Fn(Ur(L,"content")||L);Ne=this.markerStart=ll("start",l,At,S,be,J,0,w),De=this.markerEnd=ll("end",l,At,S,be,J,0,w),w&&(He=Be.quickSetter([Ne,De],S.a,Qt)),!z&&!(Wi.length&&Ur(L,"fixedMarkers")===!0)&&(Nx(U?Mt:L),Be.set([$,ne],{force3D:!0}),ke=Be.quickSetter($,S.a,Qt),se=Be.quickSetter(ne,S.a,Qt))}if(w){var Ce=w.vars.onUpdate,ze=w.vars.onUpdateParams;w.eventCallback("onUpdate",function(){I.update(0,0,1),Ce&&Ce.apply(w,ze||[])})}if(I.previous=function(){return ct[ct.indexOf(I)-1]},I.next=function(){return ct[ct.indexOf(I)+1]},I.revert=function(Ee,$e){if(!$e)return I.kill(!0);var Te=Ee!==!1||!I.enabled,Ye=gn;Te!==I.isReverted&&(Te&&(he=Math.max(ie(),I.scroll.rec||0),ae=I.progress,ge=i&&i.progress()),Ne&&[Ne,De,$,ne].forEach(function(vt){return vt.style.display=Te?"none":"block"}),Te&&(gn=I,I.update(Te)),f&&(!E||!I.isActive)&&(Te?Bx(f,G,C):du(f,G,vi(f),ye)),Te||I.update(Te),gn=Ye,I.isReverted=Te)},I.refresh=function(Ee,$e,Te,Ye){if(!((gn||!I.enabled)&&!$e)){if(f&&Ee&&bi){an(s,"scrollEnd",y0);return}!Dn&&Q&&Q(I),gn=I,_e.tween&&!Te&&(_e.tween.kill(),_e.tween=0),k&&k.pause(),g&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(rt){return rt.vars.immediateRender&&rt.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),I.isReverted||I.revert(!0,!0),I._subPinOffset=!1;var vt=le(),it=fe(),Ct=w?w.duration():ki(L,S),Qe=D<=.01||!D,je=0,st=Ye||0,xt=rs(Te)?Te.end:n.end,Yn=n.endTrigger||d,It=rs(Te)?Te.start:n.start||(n.start===0||!d?0:f?"0 0":"0 100%"),wn=I.pinnedContainer=n.pinnedContainer&&Fn(n.pinnedContainer,I),ui=d&&Math.max(0,ct.indexOf(I))||0,Jt=ui,jt,R,Y,te,j,X,pe,Re,Ue,Ie,Xe,Ke,We;for(P&&rs(Te)&&(Ke=Be.getProperty($,S.p),We=Be.getProperty(ne,S.p));Jt-- >0;)X=ct[Jt],X.end||X.refresh(0,1)||(gn=I),pe=X.pin,pe&&(pe===d||pe===f||pe===wn)&&!X.isReverted&&(Ie||(Ie=[]),Ie.unshift(X),X.revert(!0,!0)),X!==ct[Jt]&&(ui--,Jt--);for(xn(It)&&(It=It(I)),It=np(It,"start",I),Me=hp(It,d,vt,S,ie(),Ne,$,I,it,F,z,Ct,w,I._startClamp&&"_startClamp")||(f?-.001:0),xn(xt)&&(xt=xt(I)),jn(xt)&&!xt.indexOf("+=")&&(~xt.indexOf(" ")?xt=(jn(It)?It.split(" ")[0]:"")+xt:(je=nc(xt.substr(2),vt),xt=jn(It)?It:(w?Be.utils.mapRange(0,w.duration(),w.scrollTrigger.start,w.scrollTrigger.end,Me):Me)+je,Yn=d)),xt=np(xt,"end",I),O=Math.max(Me,hp(xt||(Yn?"100% 0":Ct),Yn,vt,S,ie()+je,De,ne,I,it,F,z,Ct,w,I._endClamp&&"_endClamp"))||-.001,je=0,Jt=ui;Jt--;)X=ct[Jt]||{},pe=X.pin,pe&&X.start-X._pinPush<=Me&&!w&&X.end>0&&(jt=X.end-(I._startClamp?Math.max(0,X.start):X.start),(pe===d&&X.start-X._pinPush<Me||pe===wn)&&isNaN(It)&&(je+=jt*(1-X.progress)),pe===f&&(st+=jt));if(Me+=je,O+=je,I._startClamp&&(I._startClamp+=je),I._endClamp&&!Dn&&(I._endClamp=O||-.001,O=Math.min(O,ki(L,S))),D=O-Me||(Me-=.01)&&.001,Qe&&(ae=Be.utils.clamp(0,1,Be.utils.normalize(Me,O,he))),I._pinPush=st,Ne&&je&&(jt={},jt[S.a]="+="+je,wn&&(jt[S.p]="-="+ie()),Be.set([Ne,De],jt)),f&&!(Eh&&I.end>=ki(L,S)))jt=vi(f),te=S===en,Y=ie(),xe=parseFloat(de(S.a))+st,!Ct&&O>1&&(Xe=(U?bt.scrollingElement||ei:L).style,Xe={style:Xe,value:Xe["overflow"+S.a.toUpperCase()]},U&&vi(Mt)["overflow"+S.a.toUpperCase()]!=="scroll"&&(Xe.style["overflow"+S.a.toUpperCase()]="scroll")),du(f,G,jt),oe=cl(f),R=rr(f,!0),Re=z&&Vr(L,te?In:en)(),_?(ye=[_+S.os2,D+st+Qt],ye.t=G,Jt=_===Zt?Cc(f,S)+D+st:0,Jt&&(ye.push(S.d,Jt+Qt),G.style.flexBasis!=="auto"&&(G.style.flexBasis=Jt+Qt)),So(ye),wn&&ct.forEach(function(rt){rt.pin===wn&&rt.vars.pinSpacing!==!1&&(rt._subPinOffset=!0)}),z&&ie(he)):(Jt=Cc(f,S),Jt&&G.style.flexBasis!=="auto"&&(G.style.flexBasis=Jt+Qt)),z&&(j={top:R.top+(te?Y-Me:Re)+Qt,left:R.left+(te?Re:Y-Me)+Qt,boxSizing:"border-box",position:"fixed"},j[vs]=j["max"+Io]=Math.ceil(R.width)+Qt,j[xs]=j["max"+jf]=Math.ceil(R.height)+Qt,j[_i]=j[_i+Ra]=j[_i+Aa]=j[_i+Pa]=j[_i+Ca]="0",j[Zt]=jt[Zt],j[Zt+Ra]=jt[Zt+Ra],j[Zt+Aa]=jt[Zt+Aa],j[Zt+Pa]=jt[Zt+Pa],j[Zt+Ca]=jt[Zt+Ca],H=Hx(C,j,E),Dn&&ie(0)),i?(Ue=i._initted,cu(1),i.render(i.duration(),!0,!0),qe=de(S.a)-xe+D+st,we=Math.abs(D-qe)>1,z&&we&&H.splice(H.length-2,2),i.render(0,!0,!0),Ue||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),cu(0)):qe=D,Xe&&(Xe.value?Xe.style["overflow"+S.a.toUpperCase()]=Xe.value:Xe.style.removeProperty("overflow-"+S.a));else if(d&&ie()&&!w)for(R=d.parentNode;R&&R!==Mt;)R._pinOffset&&(Me-=R._pinOffset,O-=R._pinOffset),R=R.parentNode;Ie&&Ie.forEach(function(rt){return rt.revert(!1,!0)}),I.start=Me,I.end=O,Fe=Le=Dn?he:ie(),!w&&!Dn&&!Or&&(Fe<he&&ie(he),I.scroll.rec=0),I.revert(!1,!0),re=_n(),ee&&(K=-1,ee.restart(!0)),gn=0,i&&A&&(i._initted||ge)&&i.progress()!==ge&&i.progress(ge||0,!0).render(i.time(),!0,!0),(Qe||ae!==I.progress||w||g||i&&!i._initted)&&(i&&!A&&(i._initted||ae||i.vars.immediateRender!==!1)&&i.totalProgress(w&&Me<-.001&&!ae?Be.utils.normalize(Me,O,0):ae,!0),I.progress=Qe||(Fe-Me)/D===ae?0:ae),f&&_&&(G._pinOffset=Math.round(I.progress*qe)),k&&k.invalidate(),isNaN(Ke)||(Ke-=Be.getProperty($,S.p),We-=Be.getProperty(ne,S.p),ul($,S,Ke),ul(Ne,S,Ke-(Ye||0)),ul(ne,S,We),ul(De,S,We-(Ye||0))),Qe&&!Dn&&I.update(),u&&!Dn&&!ue&&(ue=!0,u(I),ue=!1)}},I.getVelocity=function(){return(ie()-Le)/(_n()-da)*1e3||0},I.endAnimation=function(){Jo(I.callbackAnimation),i&&(k?k.progress(1):i.paused()?A||Jo(i,I.direction<0,1):Jo(i,i.reversed()))},I.labelToScroll=function(Ee){return i&&i.labels&&(Me||I.refresh()||Me)+i.labels[Ee]/i.duration()*D||0},I.getTrailing=function(Ee){var $e=ct.indexOf(I),Te=I.direction>0?ct.slice(0,$e).reverse():ct.slice($e+1);return(jn(Ee)?Te.filter(function(Ye){return Ye.vars.preventOverlaps===Ee}):Te).filter(function(Ye){return I.direction>0?Ye.end<=Me:Ye.start>=O})},I.update=function(Ee,$e,Te){if(!(w&&!Te&&!Ee)){var Ye=Dn===!0?he:I.scroll(),vt=Ee?0:(Ye-Me)/D,it=vt<0?0:vt>1?1:vt||0,Ct=I.progress,Qe,je,st,xt,Yn,It,wn,ui;if($e&&(Le=Fe,Fe=w?ie():Ye,x&&(et=Ve,Ve=i&&!A?i.totalProgress():it)),p&&f&&!gn&&!il&&bi&&(!it&&Me<Ye+(Ye-Le)/(_n()-da)*p?it=1e-4:it===1&&O>Ye+(Ye-Le)/(_n()-da)*p&&(it=.9999)),it!==Ct&&I.enabled){if(Qe=I.isActive=!!it&&it<1,je=!!Ct&&Ct<1,It=Qe!==je,Yn=It||!!it!=!!Ct,I.direction=it>Ct?1:-1,I.progress=it,Yn&&!gn&&(st=it&&!Ct?0:it===1?1:Ct===1?2:3,A&&(xt=!It&&q[st+1]!=="none"&&q[st+1]||q[st],ui=i&&(xt==="complete"||xt==="reset"||xt in i))),M&&(It||ui)&&(ui||h||!i)&&(xn(M)?M(I):I.getTrailing(M).forEach(function(Y){return Y.endAnimation()})),A||(k&&!gn&&!il?(k._dp._time-k._start!==k._time&&k.render(k._dp._time-k._start),k.resetTo?k.resetTo("totalProgress",it,i._tTime/i._tDur):(k.vars.totalProgress=it,k.invalidate().restart())):i&&i.totalProgress(it,!!(gn&&(re||Ee)))),f){if(Ee&&_&&(G.style[_+S.os2]=ce),!z)me(ma(xe+qe*it));else if(Yn){if(wn=!Ee&&it>Ct&&O+1>Ye&&Ye+1>=ki(L,S),E)if(!Ee&&(Qe||wn)){var Jt=rr(f,!0),jt=Ye-Me;fp(f,Mt,Jt.top+(S===en?jt:0)+Qt,Jt.left+(S===en?0:jt)+Qt)}else fp(f,G);So(Qe||wn?H:oe),we&&it<1&&Qe||me(xe+(it===1&&!wn?qe:0))}}x&&!_e.tween&&!gn&&!il&&ee.restart(!0),a&&(It||y&&it&&(it<1||!uu))&&qa(a.targets).forEach(function(Y){return Y.classList[Qe||y?"add":"remove"](a.className)}),o&&!A&&!Ee&&o(I),Yn&&!gn?(A&&(ui&&(xt==="complete"?i.pause().totalProgress(1):xt==="reset"?i.restart(!0).pause():xt==="restart"?i.restart(!0):i[xt]()),o&&o(I)),(It||!uu)&&(c&&It&&Us(I,c),B[st]&&Us(I,B[st]),y&&(it===1?I.kill(!1,1):B[st]=0),It||(st=it===1?1:3,B[st]&&Us(I,B[st]))),T&&!Qe&&Math.abs(I.getVelocity())>(ga(T)?T:2500)&&(Jo(I.callbackAnimation),k?k.progress(1):Jo(i,xt==="reverse"?1:!it,1))):A&&o&&!gn&&o(I)}if(se){var R=w?Ye/w.duration()*(w._caScrollDist||0):Ye;ke(R+($._isFlipped?1:0)),se(R)}He&&He(-Ye/w.duration()*(w._caScrollDist||0))}},I.enable=function(Ee,$e){I.enabled||(I.enabled=!0,an(L,"resize",_a),U||an(L,"scroll",Fs),Q&&an(s,"refreshInit",Q),Ee!==!1&&(I.progress=ae=0,Fe=Le=K=ie()),$e!==!1&&I.refresh())},I.getTween=function(Ee){return Ee&&_e?_e.tween:k},I.setPositions=function(Ee,$e,Te,Ye){if(w){var vt=w.scrollTrigger,it=w.duration(),Ct=vt.end-vt.start;Ee=vt.start+Ct*Ee/it,$e=vt.start+Ct*$e/it}I.refresh(!1,!1,{start:ip(Ee,Te&&!!I._startClamp),end:ip($e,Te&&!!I._endClamp)},Ye),I.update()},I.adjustPinSpacing=function(Ee){if(ye&&Ee){var $e=ye.indexOf(S.d)+1;ye[$e]=parseFloat(ye[$e])+Ee+Qt,ye[1]=parseFloat(ye[1])+Ee+Qt,So(ye)}},I.disable=function(Ee,$e){if(Ee!==!1&&I.revert(!0,!0),I.enabled&&(I.enabled=I.isActive=!1,$e||k&&k.pause(),he=0,Se&&(Se.uncache=1),Q&&on(s,"refreshInit",Q),ee&&(ee.pause(),_e.tween&&_e.tween.kill()&&(_e.tween=0)),!U)){for(var Te=ct.length;Te--;)if(ct[Te].scroller===L&&ct[Te]!==I)return;on(L,"resize",_a),U||on(L,"scroll",Fs)}},I.kill=function(Ee,$e){I.disable(Ee,$e),k&&!$e&&k.kill(),l&&delete Th[l];var Te=ct.indexOf(I);Te>=0&&ct.splice(Te,1),Te===Ln&&rc>0&&Ln--,Te=0,ct.forEach(function(Ye){return Ye.scroller===I.scroller&&(Te=1)}),Te||Dn||Or||(I.scroll.rec=0),i&&(i.scrollTrigger=null,Ee&&i.revert({kill:!1}),$e||i.kill()),Ne&&[Ne,De,$,ne].forEach(function(Ye){return Ye.parentNode&&Ye.parentNode.removeChild(Ye)}),La===I&&(La=0),f&&(Se&&(Se.uncache=1),Te=0,ct.forEach(function(Ye){return Ye.pin===f&&Te++}),Te||(Se.spacer=0)),n.onKill&&n.onKill(I)},ct.push(I),I.enable(!1,!1),at&&at(I),i&&i.add&&!D){var Je=I.update;I.update=function(){I.update=Je,ht.cache++,Me||O||I.refresh()},Be.delayedCall(.01,I.update),D=.01,Me=O=0}else I.refresh();f&&zx()},s.register=function(n){return ro||(Be=n||p0(),d0()&&window.document&&s.enable(),ro=pa),ro},s.defaults=function(n){if(n)for(var i in n)al[i]=n[i];return al},s.disable=function(n,i){pa=0,ct.forEach(function(o){return o[i?"kill":"disable"](n)}),on(ut,"wheel",Fs),on(bt,"scroll",Fs),clearInterval(nl),on(bt,"touchcancel",Ui),on(Mt,"touchstart",Ui),sl(on,bt,"pointerdown,touchstart,mousedown",rp),sl(on,bt,"pointerup,touchend,mouseup",sp),Ac.kill(),rl(on);for(var r=0;r<ht.length;r+=3)ol(on,ht[r],ht[r+1]),ol(on,ht[r],ht[r+2])},s.enable=function(){if(ut=window,bt=document,ei=bt.documentElement,Mt=bt.body,Be){if(qa=Be.utils.toArray,Ta=Be.utils.clamp,wh=Be.core.context||Ui,cu=Be.core.suppressOverwrites||Ui,$f=ut.history.scrollRestoration||"auto",Ah=ut.pageYOffset||0,Be.core.globals("ScrollTrigger",s),Mt){pa=1,yo=document.createElement("div"),yo.style.height="100vh",yo.style.position="absolute",w0(),Lx(),qt.register(Be),s.isTouch=qt.isTouch,Er=qt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),bh=qt.isTouch===1,an(ut,"wheel",Fs),Yf=[ut,bt,ei,Mt],Be.matchMedia?(s.matchMedia=function(u){var h=Be.matchMedia(),d;for(d in u)h.add(d,u[d]);return h},Be.addEventListener("matchMediaInit",function(){M0(),ed()}),Be.addEventListener("matchMediaRevert",function(){return S0()}),Be.addEventListener("matchMedia",function(){hs(0,1),Es("matchMedia")}),Be.matchMedia().add("(orientation: portrait)",function(){return fu(),fu})):console.warn("Requires GSAP 3.11.0 or later"),fu(),an(bt,"scroll",Fs);var n=Mt.hasAttribute("style"),i=Mt.style,r=i.borderTopStyle,o=Be.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=rr(Mt),en.m=Math.round(a.top+en.sc())||0,In.m=Math.round(a.left+In.sc())||0,r?i.borderTopStyle=r:i.removeProperty("border-top-style"),n||(Mt.setAttribute("style",""),Mt.removeAttribute("style")),nl=setInterval(lp,250),Be.delayedCall(.5,function(){return il=0}),an(bt,"touchcancel",Ui),an(Mt,"touchstart",Ui),sl(an,bt,"pointerdown,touchstart,mousedown",rp),sl(an,bt,"pointerup,touchend,mouseup",sp),Mh=Be.utils.checkPrefix("transform"),sc.push(Mh),ro=_n(),Ac=Be.delayedCall(.2,hs).pause(),so=[bt,"visibilitychange",function(){var u=ut.innerWidth,h=ut.innerHeight;bt.hidden?(ep=u,tp=h):(ep!==u||tp!==h)&&_a()},bt,"DOMContentLoaded",hs,ut,"load",hs,ut,"resize",_a],rl(an),ct.forEach(function(u){return u.enable(0,1)}),l=0;l<ht.length;l+=3)ol(on,ht[l],ht[l+1]),ol(on,ht[l],ht[l+2])}else if(bt){var c=function u(){s.enable(),bt.removeEventListener("DOMContentLoaded",u)};bt.addEventListener("DOMContentLoaded",c)}}},s.config=function(n){"limitCallbacks"in n&&(uu=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(nl)||(nl=i)&&setInterval(lp,i),"ignoreMobileResize"in n&&(bh=s.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(rl(on)||rl(an,n.autoRefreshEvents||"none"),u0=(n.autoRefreshEvents+"").indexOf("resize")===-1)},s.scrollerProxy=function(n,i){var r=Fn(n),o=ht.indexOf(r),a=bs(r);~o&&ht.splice(o,a?6:2),i&&(a?Wi.unshift(ut,i,Mt,i,ei,i):Wi.unshift(r,i))},s.clearMatchMedia=function(n){ct.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},s.isInViewport=function(n,i,r){var o=(jn(n)?Fn(n):n).getBoundingClientRect(),a=o[r?vs:xs]*i||0;return r?o.right-a>0&&o.left+a<ut.innerWidth:o.bottom-a>0&&o.top+a<ut.innerHeight},s.positionInViewport=function(n,i,r){jn(n)&&(n=Fn(n));var o=n.getBoundingClientRect(),a=o[r?vs:xs],l=i==null?a/2:i in Rc?Rc[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return r?(o.left+l)/ut.innerWidth:(o.top+l)/ut.innerHeight},s.killAll=function(n){if(ct.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),n!==!0){var i=ws.killAll||[];ws={},i.forEach(function(r){return r()})}},s})();tt.version="3.15.1";tt.saveStyles=function(s){return s?qa(s).forEach(function(e){if(e&&e.style){var t=Jn.indexOf(e);t>=0&&Jn.splice(t,5),Jn.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Be.core.getCache(e),wh())}}):Jn};tt.revert=function(s,e){return ed(!s,e)};tt.create=function(s,e){return new tt(s,e)};tt.refresh=function(s){return s?_a(!0):(ro||tt.register())&&hs(!0)};tt.update=function(s){return++ht.cache&&hr(s===!0?2:0)};tt.clearScrollMemory=b0;tt.maxScroll=function(s,e){return ki(s,e?In:en)};tt.getScrollFunc=function(s,e){return Vr(Fn(s),e?In:en)};tt.getById=function(s){return Th[s]};tt.getAll=function(){return ct.filter(function(s){return s.vars.id!=="ScrollSmoother"})};tt.isScrolling=function(){return!!bi};tt.snapDirectional=Qf;tt.addEventListener=function(s,e){var t=ws[s]||(ws[s]=[]);~t.indexOf(e)||t.push(e)};tt.removeEventListener=function(s,e){var t=ws[s],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};tt.batch=function(s,e){var t=[],n={},i=e.interval||.016,r=e.batchMax||1e9,o=function(c,u){var h=[],d=[],f=Be.delayedCall(i,function(){u(h,d),h=[],d=[]}).pause();return function(_){h.length||f.restart(!0),h.push(_.trigger),d.push(_),r<=h.length&&f.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&xn(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return xn(r)&&(r=r(),an(tt,"refresh",function(){return r=e.batchMax()})),qa(s).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,t.push(tt.create(c))}),t};var pp=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},pu=function s(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(qt.isTouch?" pinch-zoom":""):"none",e===ei&&s(Mt,t)},hl={auto:1,scroll:1},Gx=function(e){var t=e.event,n=e.target,i=e.axis,r=(t.changedTouches?t.changedTouches[0]:t).target,o=r._gsap||Be.core.getCache(r),a=_n(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;r&&r!==Mt&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(hl[(l=vi(r)).overflowY]||hl[l.overflowX]));)r=r.parentNode;o._isScroll=r&&r!==n&&!bs(r)&&(hl[(l=vi(r)).overflowY]||hl[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},T0=function(e,t,n,i){return qt.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&Gx,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&an(bt,qt.eventTypes[0],gp,!1,!0)},onDisable:function(){return on(bt,qt.eventTypes[0],gp,!0)}})},Wx=/(input|label|select|textarea)/i,mp,gp=function(e){var t=Wx.test(e.target.tagName);(t||mp)&&(e._gsapAllow=!0,mp=t)},Xx=function(e){rs(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,r=t.allowNestedScroll,o=t.onRelease,a,l,c=Fn(e.target)||ei,u=Be.core.globals().ScrollSmoother,h=u&&u.get(),d=Er&&(e.content&&Fn(e.content)||h&&e.content!==!1&&!h.smooth()&&h.content()),f=Vr(c,en),_=Vr(c,In),g=1,p=(qt.isTouch&&ut.visualViewport?ut.visualViewport.scale*ut.visualViewport.width:ut.outerWidth)/ut.innerWidth,m=0,v=xn(i)?function(){return i(a)}:function(){return i||2.8},y,x,E=T0(c,e.type,!0,r),b=function(){return x=!1},w=Ui,T=Ui,M=function(){l=ki(c,en),T=Ta(Er?1:0,l),n&&(w=Ta(0,ki(c,In))),y=ys},S=function(){d._gsap.y=ma(parseFloat(d._gsap.y)+f.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},A=function(){if(x){requestAnimationFrame(b);var P=ma(a.deltaY/2),F=T(f.v-P);if(d&&F!==f.v+f.offset){f.offset=F-f.v;var I=ma((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+I+", 0, 1)",d._gsap.y=I+"px",f.cacheID=ht.cache,hr()}return!0}f.offset&&S(),x=!0},L,N,U,z,B=function(){M(),L.isActive()&&L.vars.scrollY>l&&(f()>l?L.progress(1)&&f(l):L.resetTo("scrollY",l))};return d&&Be.set(d,{y:"+=0"}),e.ignoreCheck=function(q){return Er&&q.type==="touchmove"&&A()||g>1.05&&q.type!=="touchstart"||a.isGesturing||q.touches&&q.touches.length>1},e.onPress=function(){x=!1;var q=g;g=ma((ut.visualViewport&&ut.visualViewport.scale||1)/p),L.pause(),q!==g&&pu(c,g>1.01?!0:n?!1:"x"),N=_(),U=f(),M(),y=ys},e.onRelease=e.onGestureStart=function(q,P){if(f.offset&&S(),!P)z.restart(!0);else{ht.cache++;var F=v(),I,Q;n&&(I=_(),Q=I+F*.05*-q.velocityX/.227,F*=pp(_,I,Q,ki(c,In)),L.vars.scrollX=w(Q)),I=f(),Q=I+F*.05*-q.velocityY/.227,F*=pp(f,I,Q,ki(c,en)),L.vars.scrollY=T(Q),L.invalidate().duration(F).play(.01),(Er&&L.vars.scrollY>=l||I>=l-1)&&Be.to({},{onUpdate:B,duration:F})}o&&o(q)},e.onWheel=function(){L._ts&&L.pause(),_n()-m>1e3&&(y=0,m=_n())},e.onChange=function(q,P,F,I,Q){if(ys!==y&&M(),P&&n&&_(w(I[2]===P?N+(q.startX-q.x):_()+P-I[1])),F){f.offset&&S();var le=Q[2]===F,fe=le?U+q.startY-q.y:f()+F-Q[1],K=T(fe);le&&fe!==K&&(U+=K-fe),f(K)}(F||P)&&hr()},e.onEnable=function(){pu(c,n?!1:"x"),tt.addEventListener("refresh",B),an(ut,"resize",B),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=_.smooth=!1),E.enable()},e.onDisable=function(){pu(c,!0),on(ut,"resize",B),tt.removeEventListener("refresh",B),E.kill()},e.lockAxis=e.lockAxis!==!1,a=new qt(e),a.iOS=Er,Er&&!f()&&f(1),Er&&Be.ticker.add(Ui),z=a._dc,L=Be.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:E0(f,f(),function(){return L.pause()})},onUpdate:hr,onComplete:z.vars.onComplete}),a};tt.sort=function(s){if(xn(s))return ct.sort(s);var e=ut.pageYOffset||0;return tt.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+ut.innerHeight}),ct.sort(s||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};tt.observe=function(s){return new qt(s)};tt.normalizeScroll=function(s){if(typeof s>"u")return Pn;if(s===!0&&Pn)return Pn.enable();if(s===!1){Pn&&Pn.kill(),Pn=s;return}var e=s instanceof qt?s:Xx(s);return Pn&&Pn.target===e.target&&Pn.kill(),bs(e.target)&&(Pn=e),e};tt.core={_getVelocityProp:Sh,_inputObserver:T0,_scrollers:ht,_proxies:Wi,bridge:{ss:function(){bi||Es("scrollStart"),bi=_n()},ref:function(){return gn}}};p0()&&Be.registerPlugin(tt);Et.registerPlugin(tt);function qx({reducedMotion:s=!1}={}){if(s)return{lenis:null,pause(){},resume(){},scrollTo(n){typeof n=="number"?window.scrollTo({top:n,behavior:"auto"}):n instanceof HTMLElement&&n.scrollIntoView({behavior:"auto"})},destroy(){}};const e=new e0({lerp:.08,smoothWheel:!0,syncTouch:!1});e.on("scroll",tt.update);const t=n=>{e.raf(n*1e3)};return Et.ticker.add(t),Et.ticker.lagSmoothing(0),{lenis:e,pause(){e.stop()},resume(){e.start()},scrollTo(n){e.scrollTo(n,{duration:1.05,easing:i=>1-Math.pow(1-i,3)})},destroy(){Et.ticker.remove(t),e.destroy()}}}function Yx(s,e,{reducedMotion:t=!1}={}){if(!s||!e||t)return{resize(){},pause(){},resume(){},scrollToTop(){s&&(s.scrollTop=0)},destroy(){}};const n=new e0({wrapper:s,content:e,lerp:.12,smoothWheel:!0,syncTouch:!1,eventsTarget:s}),i=r=>{n.raf(r*1e3)};return Et.ticker.add(i),{resize:()=>n.resize(),pause:()=>n.stop(),resume:()=>n.start(),scrollToTop:()=>n.scrollTo(0,{immediate:!0}),destroy(){Et.ticker.remove(i),n.destroy()}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const td="174",$x=0,_p=1,Zx=2,A0=1,Kx=2,tr=3,Gr=0,Xn=1,Nn=2,fr=0,Mo=1,Ri=2,vp=3,xp=4,Jx=5,ls=100,jx=101,Qx=102,ey=103,ty=104,ny=200,iy=201,ry=202,sy=203,Rh=204,Ph=205,oy=206,ay=207,ly=208,cy=209,uy=210,hy=211,fy=212,dy=213,py=214,Lh=0,Dh=1,Ih=2,No=3,Nh=4,Uh=5,Oh=6,Fh=7,C0=0,my=1,gy=2,Fr=0,R0=1,P0=2,L0=3,D0=4,I0=5,N0=6,U0=7,O0=300,Uo=301,Oo=302,zh=303,Bh=304,$c=306,kh=1e3,fs=1001,Hh=1002,ai=1003,_y=1004,fl=1005,Hi=1006,mu=1007,ds=1008,_r=1009,F0=1010,z0=1011,$a=1012,nd=1013,Ts=1014,Vi=1015,dr=1016,id=1017,rd=1018,Fo=1020,B0=35902,k0=1021,H0=1022,Pi=1023,V0=1024,G0=1025,bo=1026,zo=1027,sd=1028,od=1029,W0=1030,ad=1031,ld=1033,ac=33776,lc=33777,cc=33778,uc=33779,Vh=35840,Gh=35841,Wh=35842,Xh=35843,qh=36196,Yh=37492,$h=37496,Zh=37808,Kh=37809,Jh=37810,jh=37811,Qh=37812,ef=37813,tf=37814,nf=37815,rf=37816,sf=37817,of=37818,af=37819,lf=37820,cf=37821,hc=36492,uf=36494,hf=36495,X0=36283,ff=36284,df=36285,pf=36286,vy=3200,xy=3201,q0=0,yy=1,Tr="",gi="srgb",Bo="srgb-linear",Pc="linear",wt="srgb",zs=7680,yp=519,Sy=512,My=513,by=514,Y0=515,wy=516,Ey=517,Ty=518,Ay=519,mf=35044,Sp="300 es",ar=2e3,Lc=2001;class Wo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fc=Math.PI/180,gf=180/Math.PI;function zr(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[s&255]+pn[s>>8&255]+pn[s>>16&255]+pn[s>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function ft(s,e,t){return Math.max(e,Math.min(t,s))}function Cy(s,e){return(s%e+e)%e}function gu(s,e,t){return(1-t)*s+t*e}function zi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Rt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Ae{constructor(e=0,t=0){Ae.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ot{constructor(e,t,n,i,r,o,a,l,c){ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],_=n[8],g=i[0],p=i[3],m=i[6],v=i[1],y=i[4],x=i[7],E=i[2],b=i[5],w=i[8];return r[0]=o*g+a*v+l*E,r[3]=o*p+a*y+l*b,r[6]=o*m+a*x+l*w,r[1]=c*g+u*v+h*E,r[4]=c*p+u*y+h*b,r[7]=c*m+u*x+h*w,r[2]=d*g+f*v+_*E,r[5]=d*p+f*y+_*b,r[8]=d*m+f*x+_*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,_=t*h+n*d+i*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=h*g,e[1]=(i*c-u*n)*g,e[2]=(a*n-i*o)*g,e[3]=d*g,e[4]=(u*t-i*l)*g,e[5]=(i*r-a*t)*g,e[6]=f*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(_u.makeScale(e,t)),this}rotate(e){return this.premultiply(_u.makeRotation(-e)),this}translate(e,t){return this.premultiply(_u.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const _u=new ot;function $0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Dc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ry(){const s=Dc("canvas");return s.style.display="block",s}const Mp={};function ss(s){s in Mp||(Mp[s]=!0,console.warn(s))}function Py(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Ly(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Dy(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const bp=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wp=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Iy(){const s={enabled:!0,workingColorSpace:Bo,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===wt&&(i.r=pr(i.r),i.g=pr(i.g),i.b=pr(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(i.r=wo(i.r),i.g=wo(i.g),i.b=wo(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Tr?Pc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Bo]:{primaries:e,whitePoint:n,transfer:Pc,toXYZ:bp,fromXYZ:wp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gi},outputColorSpaceConfig:{drawingBufferColorSpace:gi}},[gi]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:bp,fromXYZ:wp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gi}}}),s}const mt=Iy();function pr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function wo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Bs;class Ny{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Bs===void 0&&(Bs=Dc("canvas")),Bs.width=e.width,Bs.height=e.height;const n=Bs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Bs}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Dc("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=pr(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pr(t[n]/255)*255):t[n]=pr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Uy=0;class cd{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uy++}),this.uuid=zr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(vu(i[o].image)):r.push(vu(i[o]))}else r=vu(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function vu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ny.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Oy=0;class Mn extends Wo{constructor(e=Mn.DEFAULT_IMAGE,t=Mn.DEFAULT_MAPPING,n=fs,i=fs,r=Hi,o=ds,a=Pi,l=_r,c=Mn.DEFAULT_ANISOTROPY,u=Tr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Oy++}),this.uuid=zr(),this.name="",this.source=new cd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==O0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kh:e.x=e.x-Math.floor(e.x);break;case fs:e.x=e.x<0?0:1;break;case Hh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kh:e.y=e.y-Math.floor(e.y);break;case fs:e.y=e.y<0?0:1;break;case Hh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=O0;Mn.DEFAULT_ANISOTROPY=1;class Xt{constructor(e=0,t=0,n=0,i=1){Xt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],_=l[9],g=l[2],p=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-g)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+g)<.1&&Math.abs(_+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,x=(f+1)/2,E=(m+1)/2,b=(u+d)/4,w=(h+g)/4,T=(_+p)/4;return y>x&&y>E?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=b/n,r=w/n):x>E?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=b/i,r=T/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=w/r,i=T/r),this.set(n,i,r,t),this}let v=Math.sqrt((p-_)*(p-_)+(h-g)*(h-g)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(p-_)/v,this.y=(h-g)/v,this.z=(d-u)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Fy extends Wo{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Mn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new cd(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Di extends Fy{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Z0 extends Mn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ai,this.minFilter=ai,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class zy extends Mn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ai,this.minFilter=ai,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ja{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3];const d=r[o+0],f=r[o+1],_=r[o+2],g=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=_,e[t+3]=g;return}if(h!==g||l!==d||c!==f||u!==_){let p=1-a;const m=l*d+c*f+u*_+h*g,v=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const E=Math.sqrt(y),b=Math.atan2(E,m*v);p=Math.sin(p*b)/E,a=Math.sin(a*b)/E}const x=a*v;if(l=l*p+d*x,c=c*p+f*x,u=u*p+_*x,h=h*p+g*x,p===1-a){const E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],d=r[o+1],f=r[o+2],_=r[o+3];return e[t]=a*_+u*h+l*f-c*d,e[t+1]=l*_+u*d+c*h-a*f,e[t+2]=c*_+u*f+a*d-l*h,e[t+3]=u*_-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),d=l(n/2),f=l(i/2),_=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h-d*f*_;break;case"YXZ":this._x=d*u*h+c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h+d*f*_;break;case"ZXY":this._x=d*u*h-c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h-d*f*_;break;case"ZYX":this._x=d*u*h-c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h+d*f*_;break;case"YZX":this._x=d*u*h+c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h-d*f*_;break;case"XZY":this._x=d*u*h-c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h+d*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{constructor(e=0,t=0,n=0){V.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ep.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ep.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xu.copy(this).projectOnVector(e),this.sub(xu)}reflect(e){return this.sub(xu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xu=new V,Ep=new ja;class Ls{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ei):Ei.fromBufferAttribute(r,o),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dl.copy(n.boundingBox)),dl.applyMatrix4(e.matrixWorld),this.union(dl)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jo),pl.subVectors(this.max,jo),ks.subVectors(e.a,jo),Hs.subVectors(e.b,jo),Vs.subVectors(e.c,jo),xr.subVectors(Hs,ks),yr.subVectors(Vs,Hs),Kr.subVectors(ks,Vs);let t=[0,-xr.z,xr.y,0,-yr.z,yr.y,0,-Kr.z,Kr.y,xr.z,0,-xr.x,yr.z,0,-yr.x,Kr.z,0,-Kr.x,-xr.y,xr.x,0,-yr.y,yr.x,0,-Kr.y,Kr.x,0];return!yu(t,ks,Hs,Vs,pl)||(t=[1,0,0,0,1,0,0,0,1],!yu(t,ks,Hs,Vs,pl))?!1:(ml.crossVectors(xr,yr),t=[ml.x,ml.y,ml.z],yu(t,ks,Hs,Vs,pl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const $i=[new V,new V,new V,new V,new V,new V,new V,new V],Ei=new V,dl=new Ls,ks=new V,Hs=new V,Vs=new V,xr=new V,yr=new V,Kr=new V,jo=new V,pl=new V,ml=new V,Jr=new V;function yu(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Jr.fromArray(s,r);const a=i.x*Math.abs(Jr.x)+i.y*Math.abs(Jr.y)+i.z*Math.abs(Jr.z),l=e.dot(Jr),c=t.dot(Jr),u=n.dot(Jr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const By=new Ls,Qo=new V,Su=new V;class Ds{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):By.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qo.subVectors(e,this.center);const t=Qo.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Qo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Su.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qo.copy(e.center).add(Su)),this.expandByPoint(Qo.copy(e.center).sub(Su))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Zi=new V,Mu=new V,gl=new V,Sr=new V,bu=new V,_l=new V,wu=new V;class ud{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Mu.copy(e).add(t).multiplyScalar(.5),gl.copy(t).sub(e).normalize(),Sr.copy(this.origin).sub(Mu);const r=e.distanceTo(t)*.5,o=-this.direction.dot(gl),a=Sr.dot(this.direction),l=-Sr.dot(gl),c=Sr.lengthSq(),u=Math.abs(1-o*o);let h,d,f,_;if(u>0)if(h=o*l-a,d=o*a-l,_=r*u,h>=0)if(d>=-_)if(d<=_){const g=1/u;h*=g,d*=g,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-_?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=_?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Mu).addScaledVector(gl,d),f}intersectSphere(e,t){Zi.subVectors(e.center,this.origin);const n=Zi.dot(this.direction),i=Zi.dot(Zi)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,n,i,r){bu.subVectors(t,e),_l.subVectors(n,e),wu.crossVectors(bu,_l);let o=this.direction.dot(wu),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Sr.subVectors(this.origin,e);const l=a*this.direction.dot(_l.crossVectors(Sr,_l));if(l<0)return null;const c=a*this.direction.dot(bu.cross(Sr));if(c<0||l+c>o)return null;const u=-a*Sr.dot(wu);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Tt{constructor(e,t,n,i,r,o,a,l,c,u,h,d,f,_,g,p){Tt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,h,d,f,_,g,p)}set(e,t,n,i,r,o,a,l,c,u,h,d,f,_,g,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=_,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Gs.setFromMatrixColumn(e,0).length(),r=1/Gs.setFromMatrixColumn(e,1).length(),o=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=o*u,f=o*h,_=a*u,g=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+_*c,t[5]=d-g*c,t[9]=-a*l,t[2]=g-d*c,t[6]=_+f*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,_=c*u,g=c*h;t[0]=d+g*a,t[4]=_*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-_,t[6]=g+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,_=c*u,g=c*h;t[0]=d-g*a,t[4]=-o*h,t[8]=_+f*a,t[1]=f+_*a,t[5]=o*u,t[9]=g-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,f=o*h,_=a*u,g=a*h;t[0]=l*u,t[4]=_*c-f,t[8]=d*c+g,t[1]=l*h,t[5]=g*c+d,t[9]=f*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*c,_=a*l,g=a*c;t[0]=l*u,t[4]=g-d*h,t[8]=_*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+_,t[10]=d-g*h}else if(e.order==="XZY"){const d=o*l,f=o*c,_=a*l,g=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+g,t[5]=o*u,t[9]=f*h-_,t[2]=_*h-f,t[6]=a*u,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ky,e,Hy)}lookAt(e,t,n){const i=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Mr.crossVectors(n,Zn),Mr.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Mr.crossVectors(n,Zn)),Mr.normalize(),vl.crossVectors(Zn,Mr),i[0]=Mr.x,i[4]=vl.x,i[8]=Zn.x,i[1]=Mr.y,i[5]=vl.y,i[9]=Zn.y,i[2]=Mr.z,i[6]=vl.z,i[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],_=n[2],g=n[6],p=n[10],m=n[14],v=n[3],y=n[7],x=n[11],E=n[15],b=i[0],w=i[4],T=i[8],M=i[12],S=i[1],A=i[5],L=i[9],N=i[13],U=i[2],z=i[6],B=i[10],q=i[14],P=i[3],F=i[7],I=i[11],Q=i[15];return r[0]=o*b+a*S+l*U+c*P,r[4]=o*w+a*A+l*z+c*F,r[8]=o*T+a*L+l*B+c*I,r[12]=o*M+a*N+l*q+c*Q,r[1]=u*b+h*S+d*U+f*P,r[5]=u*w+h*A+d*z+f*F,r[9]=u*T+h*L+d*B+f*I,r[13]=u*M+h*N+d*q+f*Q,r[2]=_*b+g*S+p*U+m*P,r[6]=_*w+g*A+p*z+m*F,r[10]=_*T+g*L+p*B+m*I,r[14]=_*M+g*N+p*q+m*Q,r[3]=v*b+y*S+x*U+E*P,r[7]=v*w+y*A+x*z+E*F,r[11]=v*T+y*L+x*B+E*I,r[15]=v*M+y*N+x*q+E*Q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],_=e[3],g=e[7],p=e[11],m=e[15];return _*(+r*l*h-i*c*h-r*a*d+n*c*d+i*a*f-n*l*f)+g*(+t*l*f-t*c*d+r*o*d-i*o*f+i*c*u-r*l*u)+p*(+t*c*h-t*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+m*(-i*a*u-t*l*h+t*a*d+i*o*h-n*o*d+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],_=e[12],g=e[13],p=e[14],m=e[15],v=h*p*c-g*d*c+g*l*f-a*p*f-h*l*m+a*d*m,y=_*d*c-u*p*c-_*l*f+o*p*f+u*l*m-o*d*m,x=u*g*c-_*h*c+_*a*f-o*g*f-u*a*m+o*h*m,E=_*h*l-u*g*l-_*a*d+o*g*d+u*a*p-o*h*p,b=t*v+n*y+i*x+r*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/b;return e[0]=v*w,e[1]=(g*d*r-h*p*r-g*i*f+n*p*f+h*i*m-n*d*m)*w,e[2]=(a*p*r-g*l*r+g*i*c-n*p*c-a*i*m+n*l*m)*w,e[3]=(h*l*r-a*d*r-h*i*c+n*d*c+a*i*f-n*l*f)*w,e[4]=y*w,e[5]=(u*p*r-_*d*r+_*i*f-t*p*f-u*i*m+t*d*m)*w,e[6]=(_*l*r-o*p*r-_*i*c+t*p*c+o*i*m-t*l*m)*w,e[7]=(o*d*r-u*l*r+u*i*c-t*d*c-o*i*f+t*l*f)*w,e[8]=x*w,e[9]=(_*h*r-u*g*r-_*n*f+t*g*f+u*n*m-t*h*m)*w,e[10]=(o*g*r-_*a*r+_*n*c-t*g*c-o*n*m+t*a*m)*w,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*f-t*a*f)*w,e[12]=E*w,e[13]=(u*g*i-_*h*i+_*n*d-t*g*d-u*n*p+t*h*p)*w,e[14]=(_*a*i-o*g*i-_*n*l+t*g*l+o*n*p-t*a*p)*w,e[15]=(o*h*i-u*a*i+u*n*l-t*h*l-o*n*d+t*a*d)*w,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,_=r*h,g=o*u,p=o*h,m=a*h,v=l*c,y=l*u,x=l*h,E=n.x,b=n.y,w=n.z;return i[0]=(1-(g+m))*E,i[1]=(f+x)*E,i[2]=(_-y)*E,i[3]=0,i[4]=(f-x)*b,i[5]=(1-(d+m))*b,i[6]=(p+v)*b,i[7]=0,i[8]=(_+y)*w,i[9]=(p-v)*w,i[10]=(1-(d+g))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Gs.set(i[0],i[1],i[2]).length();const o=Gs.set(i[4],i[5],i[6]).length(),a=Gs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Ti.copy(this);const c=1/r,u=1/o,h=1/a;return Ti.elements[0]*=c,Ti.elements[1]*=c,Ti.elements[2]*=c,Ti.elements[4]*=u,Ti.elements[5]*=u,Ti.elements[6]*=u,Ti.elements[8]*=h,Ti.elements[9]*=h,Ti.elements[10]*=h,t.setFromRotationMatrix(Ti),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=ar){const l=this.elements,c=2*r/(t-e),u=2*r/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i);let f,_;if(a===ar)f=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Lc)f=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=ar){const l=this.elements,c=1/(t-e),u=1/(n-i),h=1/(o-r),d=(t+e)*c,f=(n+i)*u;let _,g;if(a===ar)_=(o+r)*h,g=-2*h;else if(a===Lc)_=r*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Gs=new V,Ti=new Tt,ky=new V(0,0,0),Hy=new V(1,1,1),Mr=new V,vl=new V,Zn=new V,Tp=new Tt,Ap=new ja;class qi{constructor(e=0,t=0,n=0,i=qi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ap.setFromEuler(this),this.setFromQuaternion(Ap,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qi.DEFAULT_ORDER="XYZ";class K0{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Vy=0;const Cp=new V,Ws=new ja,Ki=new Tt,xl=new V,ea=new V,Gy=new V,Wy=new ja,Rp=new V(1,0,0),Pp=new V(0,1,0),Lp=new V(0,0,1),Dp={type:"added"},Xy={type:"removed"},Xs={type:"childadded",child:null},Eu={type:"childremoved",child:null};class tn extends Wo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vy++}),this.uuid=zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=tn.DEFAULT_UP.clone();const e=new V,t=new qi,n=new ja,i=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Tt},normalMatrix:{value:new ot}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new K0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(Rp,e)}rotateY(e){return this.rotateOnAxis(Pp,e)}rotateZ(e){return this.rotateOnAxis(Lp,e)}translateOnAxis(e,t){return Cp.copy(e).applyQuaternion(this.quaternion),this.position.add(Cp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rp,e)}translateY(e){return this.translateOnAxis(Pp,e)}translateZ(e){return this.translateOnAxis(Lp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xl.copy(e):xl.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(ea,xl,this.up):Ki.lookAt(xl,ea,this.up),this.quaternion.setFromRotationMatrix(Ki),i&&(Ki.extractRotation(i.matrixWorld),Ws.setFromRotationMatrix(Ki),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dp),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xy),Eu.child=e,this.dispatchEvent(Eu),Eu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dp),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,e,Gy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,Wy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=i,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}tn.DEFAULT_UP=new V(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ai=new V,Ji=new V,Tu=new V,ji=new V,qs=new V,Ys=new V,Ip=new V,Au=new V,Cu=new V,Ru=new V,Pu=new Xt,Lu=new Xt,Du=new Xt;class ii{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ai.subVectors(e,t),i.cross(Ai);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Ai.subVectors(i,t),Ji.subVectors(n,t),Tu.subVectors(e,t);const o=Ai.dot(Ai),a=Ai.dot(Ji),l=Ai.dot(Tu),c=Ji.dot(Ji),u=Ji.dot(Tu),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(c*l-a*u)*d,_=(o*u-a*l)*d;return r.set(1-f-_,_,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ji.x),l.addScaledVector(o,ji.y),l.addScaledVector(a,ji.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Pu.setScalar(0),Lu.setScalar(0),Du.setScalar(0),Pu.fromBufferAttribute(e,t),Lu.fromBufferAttribute(e,n),Du.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Pu,r.x),o.addScaledVector(Lu,r.y),o.addScaledVector(Du,r.z),o}static isFrontFacing(e,t,n,i){return Ai.subVectors(n,t),Ji.subVectors(e,t),Ai.cross(Ji).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),Ai.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ii.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ii.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return ii.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return ii.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ii.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;qs.subVectors(i,n),Ys.subVectors(r,n),Au.subVectors(e,n);const l=qs.dot(Au),c=Ys.dot(Au);if(l<=0&&c<=0)return t.copy(n);Cu.subVectors(e,i);const u=qs.dot(Cu),h=Ys.dot(Cu);if(u>=0&&h<=u)return t.copy(i);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(qs,o);Ru.subVectors(e,r);const f=qs.dot(Ru),_=Ys.dot(Ru);if(_>=0&&f<=_)return t.copy(r);const g=f*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(n).addScaledVector(Ys,a);const p=u*_-f*h;if(p<=0&&h-u>=0&&f-_>=0)return Ip.subVectors(r,i),a=(h-u)/(h-u+(f-_)),t.copy(i).addScaledVector(Ip,a);const m=1/(p+g+d);return o=g*m,a=d*m,t.copy(n).addScaledVector(qs,o).addScaledVector(Ys,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const J0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},br={h:0,s:0,l:0},yl={h:0,s:0,l:0};function Iu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class nt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=mt.workingColorSpace){if(e=Cy(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Iu(o,r,e+1/3),this.g=Iu(o,r,e),this.b=Iu(o,r,e-1/3)}return mt.toWorkingColorSpace(this,i),this}setStyle(e,t=gi){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gi){const n=J0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}copyLinearToSRGB(e){return this.r=wo(e.r),this.g=wo(e.g),this.b=wo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gi){return mt.fromWorkingColorSpace(mn.copy(this),e),Math.round(ft(mn.r*255,0,255))*65536+Math.round(ft(mn.g*255,0,255))*256+Math.round(ft(mn.b*255,0,255))}getHexString(e=gi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.fromWorkingColorSpace(mn.copy(this),t);const n=mn.r,i=mn.g,r=mn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.fromWorkingColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=gi){mt.fromWorkingColorSpace(mn.copy(this),e);const t=mn.r,n=mn.g,i=mn.b;return e!==gi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(br),this.setHSL(br.h+e,br.s+t,br.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(br),e.getHSL(yl);const n=gu(br.h,yl.h,t),i=gu(br.s,yl.s,t),r=gu(br.l,yl.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mn=new nt;nt.NAMES=J0;let qy=0;class qr extends Wo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qy++}),this.uuid=zr(),this.name="",this.type="Material",this.blending=Mo,this.side=Gr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rh,this.blendDst=Ph,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=No,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Mo&&(n.blending=this.blending),this.side!==Gr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Rh&&(n.blendSrc=this.blendSrc),this.blendDst!==Ph&&(n.blendDst=this.blendDst),this.blendEquation!==ls&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==No&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yp&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class un extends qr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=C0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const $t=new V,Sl=new Ae;let Yy=0;class Vt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=mf,this.updateRanges=[],this.gpuType=Vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sl.fromBufferAttribute(this,t),Sl.applyMatrix3(e),this.setXY(t,Sl.x,Sl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=zi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=zi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=zi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=zi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=zi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array),r=Rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==mf&&(e.usage=this.usage),e}}class j0 extends Vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Q0 extends Vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class dt extends Vt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let $y=0;const di=new Tt,Nu=new tn,$s=new V,Kn=new Ls,ta=new Ls,sn=new V;class Ut extends Wo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$y++}),this.uuid=zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($0(e)?Q0:j0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,t,n){return di.makeTranslation(e,t,n),this.applyMatrix4(di),this}scale(e,t,n){return di.makeScale(e,t,n),this.applyMatrix4(di),this}lookAt(e){return Nu.lookAt(e),Nu.updateMatrix(),this.applyMatrix4(Nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new dt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ls);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ds);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];ta.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Kn.min,ta.min),Kn.expandByPoint(sn),sn.addVectors(Kn.max,ta.max),Kn.expandByPoint(sn)):(Kn.expandByPoint(ta.min),Kn.expandByPoint(ta.max))}Kn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)sn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(sn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)sn.fromBufferAttribute(a,c),l&&($s.fromBufferAttribute(e,c),sn.add($s)),i=Math.max(i,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new V,l[T]=new V;const c=new V,u=new V,h=new V,d=new Ae,f=new Ae,_=new Ae,g=new V,p=new V;function m(T,M,S){c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,S),d.fromBufferAttribute(r,T),f.fromBufferAttribute(r,M),_.fromBufferAttribute(r,S),u.sub(c),h.sub(c),f.sub(d),_.sub(d);const A=1/(f.x*_.y-_.x*f.y);isFinite(A)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(h,-f.y).multiplyScalar(A),p.copy(h).multiplyScalar(f.x).addScaledVector(u,-_.x).multiplyScalar(A),a[T].add(g),a[M].add(g),a[S].add(g),l[T].add(p),l[M].add(p),l[S].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let T=0,M=v.length;T<M;++T){const S=v[T],A=S.start,L=S.count;for(let N=A,U=A+L;N<U;N+=3)m(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const y=new V,x=new V,E=new V,b=new V;function w(T){E.fromBufferAttribute(i,T),b.copy(E);const M=a[T];y.copy(M),y.sub(E.multiplyScalar(E.dot(M))).normalize(),x.crossVectors(b,M);const A=x.dot(l[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,A)}for(let T=0,M=v.length;T<M;++T){const S=v[T],A=S.start,L=S.count;for(let N=A,U=A+L;N<U;N+=3)w(e.getX(N+0)),w(e.getX(N+1)),w(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new V,r=new V,o=new V,a=new V,l=new V,c=new V,u=new V,h=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){const _=e.getX(d+0),g=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,_),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let f=0,_=0;for(let g=0,p=l.length;g<p;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*u;for(let m=0;m<u;m++)d[_++]=c[f++]}return new Vt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ut,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Np=new Tt,jr=new ud,Ml=new Ds,Up=new V,bl=new V,wl=new V,El=new V,Uu=new V,Tl=new V,Op=new V,Al=new V;class Dt extends tn{constructor(e=new Ut,t=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){Tl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(Uu.fromBufferAttribute(h,e),o?Tl.addScaledVector(Uu,u):Tl.addScaledVector(Uu.sub(t),u))}t.add(Tl)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ml.copy(n.boundingSphere),Ml.applyMatrix4(r),jr.copy(e.ray).recast(e.near),!(Ml.containsPoint(jr.origin)===!1&&(jr.intersectSphere(Ml,Up)===null||jr.origin.distanceToSquared(Up)>(e.far-e.near)**2))&&(Np.copy(r).invert(),jr.copy(e.ray).applyMatrix4(Np),!(n.boundingBox!==null&&jr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,jr)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){const p=d[_],m=o[p.materialIndex],v=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let x=v,E=y;x<E;x+=3){const b=a.getX(x),w=a.getX(x+1),T=a.getX(x+2);i=Cl(this,m,e,n,c,u,h,b,w,T),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const _=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let p=_,m=g;p<m;p+=3){const v=a.getX(p),y=a.getX(p+1),x=a.getX(p+2);i=Cl(this,o,e,n,c,u,h,v,y,x),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){const p=d[_],m=o[p.materialIndex],v=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let x=v,E=y;x<E;x+=3){const b=x,w=x+1,T=x+2;i=Cl(this,m,e,n,c,u,h,b,w,T),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const _=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let p=_,m=g;p<m;p+=3){const v=p,y=p+1,x=p+2;i=Cl(this,o,e,n,c,u,h,v,y,x),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function Zy(s,e,t,n,i,r,o,a){let l;if(e.side===Xn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Gr,a),l===null)return null;Al.copy(a),Al.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Al);return c<t.near||c>t.far?null:{distance:c,point:Al.clone(),object:s}}function Cl(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,bl),s.getVertexPosition(l,wl),s.getVertexPosition(c,El);const u=Zy(s,e,t,n,bl,wl,El,Op);if(u){const h=new V;ii.getBarycoord(Op,bl,wl,El,h),i&&(u.uv=ii.getInterpolatedAttribute(i,a,l,c,h,new Ae)),r&&(u.uv1=ii.getInterpolatedAttribute(r,a,l,c,h,new Ae)),o&&(u.normal=ii.getInterpolatedAttribute(o,a,l,c,h,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new V,materialIndex:0};ii.getNormal(bl,wl,El,d.normal),u.face=d,u.barycoord=h}return u}class Gi extends Ut{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,f=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,i,o,2),_("x","z","y",1,-1,e,n,-t,i,o,3),_("x","y","z",1,-1,e,t,n,i,r,4),_("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(h,2));function _(g,p,m,v,y,x,E,b,w,T,M){const S=x/w,A=E/T,L=x/2,N=E/2,U=b/2,z=w+1,B=T+1;let q=0,P=0;const F=new V;for(let I=0;I<B;I++){const Q=I*A-N;for(let le=0;le<z;le++){const fe=le*S-L;F[g]=fe*v,F[p]=Q*y,F[m]=U,c.push(F.x,F.y,F.z),F[g]=0,F[p]=0,F[m]=b>0?1:-1,u.push(F.x,F.y,F.z),h.push(le/w),h.push(1-I/T),q+=1}}for(let I=0;I<T;I++)for(let Q=0;Q<w;Q++){const le=d+Q+z*I,fe=d+Q+z*(I+1),K=d+(Q+1)+z*(I+1),re=d+(Q+1)+z*I;l.push(le,fe,re),l.push(fe,K,re),P+=6}a.addGroup(f,P,M),f+=P,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ko(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Rn(s){const e={};for(let t=0;t<s.length;t++){const n=ko(s[t]);for(const i in n)e[i]=n[i]}return e}function Ky(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function e_(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}const Za={clone:ko,merge:Rn};var Jy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yn extends qr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jy,this.fragmentShader=jy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ko(e.uniforms),this.uniformsGroups=Ky(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class t_ extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=ar}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const wr=new V,Fp=new Ae,zp=new Ae;class ti extends t_{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=gf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(fc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gf*2*Math.atan(Math.tan(fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wr.x,wr.y).multiplyScalar(-e/wr.z),wr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wr.x,wr.y).multiplyScalar(-e/wr.z)}getViewSize(e,t){return this.getViewBounds(e,Fp,zp),t.subVectors(zp,Fp)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(fc*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Zs=-90,Ks=1;class Qy extends tn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new ti(Zs,Ks,e,t);i.layers=this.layers,this.add(i);const r=new ti(Zs,Ks,e,t);r.layers=this.layers,this.add(r);const o=new ti(Zs,Ks,e,t);o.layers=this.layers,this.add(o);const a=new ti(Zs,Ks,e,t);a.layers=this.layers,this.add(a);const l=new ti(Zs,Ks,e,t);l.layers=this.layers,this.add(l);const c=new ti(Zs,Ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===ar)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Lc)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class n_ extends Mn{constructor(e,t,n,i,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Uo,super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class eS extends Di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new n_(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Hi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Gi(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:ko(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xn,blending:fr});r.uniforms.tEquirect.value=t;const o=new Dt(i,r),a=t.minFilter;return t.minFilter===ds&&(t.minFilter=Hi),new Qy(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class zn extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tS={type:"move"};class Ou{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const g of e.hand.values()){const p=t.getJointPose(g,n),m=this._getHandJoint(c,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tS)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new zn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Zc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new nt(e),this.density=t}clone(){return new Zc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class i_ extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class nS{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=mf,this.updateRanges=[],this.version=0,this.uuid=zr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const An=new V;class Ic{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=zi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=zi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=zi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=zi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=zi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array),r=Rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ic(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class _f extends qr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Js;const na=new V,js=new V,Qs=new V,eo=new Ae,ia=new Ae,r_=new Tt,Rl=new V,ra=new V,Pl=new V,Bp=new Ae,Fu=new Ae,kp=new Ae;class Hp extends tn{constructor(e=new _f){if(super(),this.isSprite=!0,this.type="Sprite",Js===void 0){Js=new Ut;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new nS(t,5);Js.setIndex([0,1,2,0,2,3]),Js.setAttribute("position",new Ic(n,3,0,!1)),Js.setAttribute("uv",new Ic(n,2,3,!1))}this.geometry=Js,this.material=e,this.center=new Ae(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),js.setFromMatrixScale(this.matrixWorld),r_.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&js.multiplyScalar(-Qs.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Ll(Rl.set(-.5,-.5,0),Qs,o,js,i,r),Ll(ra.set(.5,-.5,0),Qs,o,js,i,r),Ll(Pl.set(.5,.5,0),Qs,o,js,i,r),Bp.set(0,0),Fu.set(1,0),kp.set(1,1);let a=e.ray.intersectTriangle(Rl,ra,Pl,!1,na);if(a===null&&(Ll(ra.set(-.5,.5,0),Qs,o,js,i,r),Fu.set(0,1),a=e.ray.intersectTriangle(Rl,Pl,ra,!1,na),a===null))return;const l=e.ray.origin.distanceTo(na);l<e.near||l>e.far||t.push({distance:l,point:na.clone(),uv:ii.getInterpolation(na,Rl,ra,Pl,Bp,Fu,kp,new Ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ll(s,e,t,n,i,r){eo.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(ia.x=r*eo.x-i*eo.y,ia.y=i*eo.x+r*eo.y):ia.copy(eo),s.copy(e),s.x+=ia.x,s.y+=ia.y,s.applyMatrix4(r_)}class iS extends Mn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=ai,u=ai,h,d){super(null,o,a,l,c,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vp extends Vt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const to=new Tt,Gp=new Tt,Dl=[],Wp=new Ls,rS=new Tt,sa=new Dt,oa=new Ds;class zu extends Dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vp(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,rS)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ls),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,to),Wp.copy(e.boundingBox).applyMatrix4(to),this.boundingBox.union(Wp)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ds),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,to),oa.copy(e.boundingSphere).applyMatrix4(to),this.boundingSphere.union(oa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(sa.geometry=this.geometry,sa.material=this.material,sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oa.copy(this.boundingSphere),oa.applyMatrix4(n),e.ray.intersectsSphere(oa)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,to),Gp.multiplyMatrices(n,to),sa.matrixWorld=Gp,sa.raycast(e,Dl);for(let o=0,a=Dl.length;o<a;o++){const l=Dl[o];l.instanceId=r,l.object=this,t.push(l)}Dl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vp(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new iS(new Float32Array(i*this.count),i,this.count,sd,Vi));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Bu=new V,sS=new V,oS=new ot;class os{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Bu.subVectors(n,t).cross(sS.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Bu),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||oS.getNormalMatrix(e),i=this.coplanarPoint(Bu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qr=new Ds,Il=new V;class s_{constructor(e=new os,t=new os,n=new os,i=new os,r=new os,o=new os){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ar){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],h=i[6],d=i[7],f=i[8],_=i[9],g=i[10],p=i[11],m=i[12],v=i[13],y=i[14],x=i[15];if(n[0].setComponents(l-r,d-c,p-f,x-m).normalize(),n[1].setComponents(l+r,d+c,p+f,x+m).normalize(),n[2].setComponents(l+o,d+u,p+_,x+v).normalize(),n[3].setComponents(l-o,d-u,p-_,x-v).normalize(),n[4].setComponents(l-a,d-h,p-g,x-y).normalize(),t===ar)n[5].setComponents(l+a,d+h,p+g,x+y).normalize();else if(t===Lc)n[5].setComponents(a,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qr)}intersectsSprite(e){return Qr.center.set(0,0,0),Qr.radius=.7071067811865476,Qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qr)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Il.x=i.normal.x>0?e.max.x:e.min.x,Il.y=i.normal.y>0?e.max.y:e.min.y,Il.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Il)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class lr extends qr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Nc=new V,Uc=new V,Xp=new Tt,aa=new ud,Nl=new Ds,ku=new V,qp=new V;class Oc extends tn{constructor(e=new Ut,t=new lr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Nc.fromBufferAttribute(t,i-1),Uc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Nc.distanceTo(Uc);e.setAttribute("lineDistance",new dt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nl.copy(n.boundingSphere),Nl.applyMatrix4(i),Nl.radius+=r,e.ray.intersectsSphere(Nl)===!1)return;Xp.copy(i).invert(),aa.copy(e.ray).applyMatrix4(Xp);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let g=f,p=_-1;g<p;g+=c){const m=u.getX(g),v=u.getX(g+1),y=Ul(this,e,aa,l,m,v,g);y&&t.push(y)}if(this.isLineLoop){const g=u.getX(_-1),p=u.getX(f),m=Ul(this,e,aa,l,g,p,_-1);m&&t.push(m)}}else{const f=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let g=f,p=_-1;g<p;g+=c){const m=Ul(this,e,aa,l,g,g+1,g);m&&t.push(m)}if(this.isLineLoop){const g=Ul(this,e,aa,l,_-1,f,_-1);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ul(s,e,t,n,i,r,o){const a=s.geometry.attributes.position;if(Nc.fromBufferAttribute(a,i),Uc.fromBufferAttribute(a,r),t.distanceSqToSegment(Nc,Uc,ku,qp)>n)return;ku.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(ku);if(!(c<e.near||c>e.far))return{distance:c,point:qp.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const Yp=new V,$p=new V;class Eo extends Oc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Yp.fromBufferAttribute(t,i),$p.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Yp.distanceTo($p);e.setAttribute("lineDistance",new dt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class o_ extends qr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Zp=new Tt,vf=new ud,Ol=new Ds,Fl=new V;class a_ extends tn{constructor(e=new Ut,t=new o_){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ol.copy(n.boundingSphere),Ol.applyMatrix4(i),Ol.radius+=r,e.ray.intersectsSphere(Ol)===!1)return;Zp.copy(i).invert(),vf.copy(e.ray).applyMatrix4(Zp);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let _=d,g=f;_<g;_++){const p=c.getX(_);Fl.fromBufferAttribute(h,p),Kp(Fl,p,l,i,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let _=d,g=f;_<g;_++)Fl.fromBufferAttribute(h,_),Kp(Fl,_,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Kp(s,e,t,n,i,r,o){const a=vf.distanceSqToPoint(s);if(a<t){const l=new V;vf.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class aS extends Mn{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class l_ extends Mn{constructor(e,t,n,i,r,o,a,l,c,u=bo){if(u!==bo&&u!==zo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===bo&&(n=Ts),n===void 0&&u===zo&&(n=Fo),super(null,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ai,this.minFilter=l!==void 0?l:ai,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cd(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Yi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const u=n[i],d=n[i+1]-u,f=(o-u)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new Ae:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new V,i=[],r=[],o=[],a=new V,l=new Tt;for(let f=0;f<=e;f++){const _=f/e;i[f]=this.getTangentAt(_,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(ft(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,_))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(ft(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(i[_],f*_)),o[_].crossVectors(i[_],r[_])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class hd extends Yi{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ae){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class lS extends hd{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function fd(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const zl=new V,Hu=new fd,Vu=new fd,Gu=new fd;class cS extends Yi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new V){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(zl.subVectors(i[0],i[1]).add(i[0]),c=zl);const h=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(zl.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=zl),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(u),f);g<1e-4&&(g=1),_<1e-4&&(_=g),p<1e-4&&(p=g),Hu.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,_,g,p),Vu.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,_,g,p),Gu.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,_,g,p)}else this.curveType==="catmullrom"&&(Hu.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Vu.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Gu.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Hu.calc(l),Vu.calc(l),Gu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new V().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Jp(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function uS(s,e){const t=1-s;return t*t*e}function hS(s,e){return 2*(1-s)*s*e}function fS(s,e){return s*s*e}function Da(s,e,t,n){return uS(s,e)+hS(s,t)+fS(s,n)}function dS(s,e){const t=1-s;return t*t*t*e}function pS(s,e){const t=1-s;return 3*t*t*s*e}function mS(s,e){return 3*(1-s)*s*s*e}function gS(s,e){return s*s*s*e}function Ia(s,e,t,n,i){return dS(s,e)+pS(s,t)+mS(s,n)+gS(s,i)}class c_ extends Yi{constructor(e=new Ae,t=new Ae,n=new Ae,i=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ae){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ia(e,i.x,r.x,o.x,a.x),Ia(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class _S extends Yi{constructor(e=new V,t=new V,n=new V,i=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new V){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ia(e,i.x,r.x,o.x,a.x),Ia(e,i.y,r.y,o.y,a.y),Ia(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class u_ extends Yi{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class vS extends Yi{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class h_ extends Yi{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Da(e,i.x,r.x,o.x),Da(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xS extends Yi{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Da(e,i.x,r.x,o.x),Da(e,i.y,r.y,o.y),Da(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class f_ extends Yi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(Jp(a,l.x,c.x,u.x,h.x),Jp(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new Ae().fromArray(i))}return this}}var jp=Object.freeze({__proto__:null,ArcCurve:lS,CatmullRomCurve3:cS,CubicBezierCurve:c_,CubicBezierCurve3:_S,EllipseCurve:hd,LineCurve:u_,LineCurve3:vS,QuadraticBezierCurve:h_,QuadraticBezierCurve3:xS,SplineCurve:f_});class yS extends Yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jp[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new jp[i.type]().fromJSON(i))}return this}}class SS extends yS{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new u_(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new h_(this.currentPoint.clone(),new Ae(e,t),new Ae(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new c_(this.currentPoint.clone(),new Ae(e,t),new Ae(n,i),new Ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new f_(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){const c=new hd(e,t,n,i,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class dd extends Ut{constructor(e=[new Ae(0,-.5),new Ae(.5,0),new Ae(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ft(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/t,h=new V,d=new Ae,f=new V,_=new V,g=new V;let p=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(_)}for(let v=0;v<=t;v++){const y=n+v*u*i,x=Math.sin(y),E=Math.cos(y);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*x,h.y=e[b].y,h.z=e[b].x*E,o.push(h.x,h.y,h.z),d.x=v/t,d.y=b/(e.length-1),a.push(d.x,d.y);const w=l[3*b+0]*x,T=l[3*b+1],M=l[3*b+0]*E;c.push(w,T,M)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){const x=y+v*e.length,E=x,b=x+e.length,w=x+e.length+1,T=x+1;r.push(E,b,T),r.push(w,T,b)}this.setIndex(r),this.setAttribute("position",new dt(o,3)),this.setAttribute("uv",new dt(a,2)),this.setAttribute("normal",new dt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dd(e.points,e.segments,e.phiStart,e.phiLength)}}class pd extends dd{constructor(e=1,t=1,n=4,i=8){const r=new SS;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new pd(e.radius,e.length,e.capSegments,e.radialSegments)}}class md extends Ut{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const u=[],h=[],d=[],f=[];let _=0;const g=[],p=n/2;let m=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new dt(h,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(f,2));function v(){const x=new V,E=new V;let b=0;const w=(t-e)/n;for(let T=0;T<=r;T++){const M=[],S=T/r,A=S*(t-e)+e;for(let L=0;L<=i;L++){const N=L/i,U=N*l+a,z=Math.sin(U),B=Math.cos(U);E.x=A*z,E.y=-S*n+p,E.z=A*B,h.push(E.x,E.y,E.z),x.set(z,w,B).normalize(),d.push(x.x,x.y,x.z),f.push(N,1-S),M.push(_++)}g.push(M)}for(let T=0;T<i;T++)for(let M=0;M<r;M++){const S=g[M][T],A=g[M+1][T],L=g[M+1][T+1],N=g[M][T+1];(e>0||M!==0)&&(u.push(S,A,N),b+=3),(t>0||M!==r-1)&&(u.push(A,L,N),b+=3)}c.addGroup(m,b,0),m+=b}function y(x){const E=_,b=new Ae,w=new V;let T=0;const M=x===!0?e:t,S=x===!0?1:-1;for(let L=1;L<=i;L++)h.push(0,p*S,0),d.push(0,S,0),f.push(.5,.5),_++;const A=_;for(let L=0;L<=i;L++){const U=L/i*l+a,z=Math.cos(U),B=Math.sin(U);w.x=M*B,w.y=p*S,w.z=M*z,h.push(w.x,w.y,w.z),d.push(0,S,0),b.x=z*.5+.5,b.y=B*.5*S+.5,f.push(b.x,b.y),_++}for(let L=0;L<i;L++){const N=E+L,U=A+L;x===!0?u.push(U,U+1,N):u.push(U+1,U,N),T+=3}c.addGroup(m,T,x===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new md(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class gd extends md{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new gd(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class _d extends Ut{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),c(n),u(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new V,x=new V,E=new V;for(let b=0;b<t.length;b+=3)f(t[b+0],y),f(t[b+1],x),f(t[b+2],E),l(y,x,E,v)}function l(v,y,x,E){const b=E+1,w=[];for(let T=0;T<=b;T++){w[T]=[];const M=v.clone().lerp(x,T/b),S=y.clone().lerp(x,T/b),A=b-T;for(let L=0;L<=A;L++)L===0&&T===b?w[T][L]=M:w[T][L]=M.clone().lerp(S,L/A)}for(let T=0;T<b;T++)for(let M=0;M<2*(b-T)-1;M++){const S=Math.floor(M/2);M%2===0?(d(w[T][S+1]),d(w[T+1][S]),d(w[T][S])):(d(w[T][S+1]),d(w[T+1][S+1]),d(w[T+1][S]))}}function c(v){const y=new V;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(v),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function u(){const v=new V;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];const x=p(v)/2/Math.PI+.5,E=m(v)/Math.PI+.5;o.push(x,1-E)}_(),h()}function h(){for(let v=0;v<o.length;v+=6){const y=o[v+0],x=o[v+2],E=o[v+4],b=Math.max(y,x,E),w=Math.min(y,x,E);b>.9&&w<.1&&(y<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,y){const x=v*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function _(){const v=new V,y=new V,x=new V,E=new V,b=new Ae,w=new Ae,T=new Ae;for(let M=0,S=0;M<r.length;M+=9,S+=6){v.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),b.set(o[S+0],o[S+1]),w.set(o[S+2],o[S+3]),T.set(o[S+4],o[S+5]),E.copy(v).add(y).add(x).divideScalar(3);const A=p(E);g(b,S+0,v,A),g(w,S+2,y,A),g(T,S+4,x,A)}}function g(v,y,x,E){E<0&&v.x===1&&(o[y]=v.x-1),x.x===0&&x.z===0&&(o[y]=E/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _d(e.vertices,e.indices,e.radius,e.details)}}const Bl=new V,kl=new V,Wu=new V,Hl=new ii;class dc extends Ut{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const i=Math.pow(10,4),r=Math.cos(fc*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),d={},f=[];for(let _=0;_<l;_+=3){o?(c[0]=o.getX(_),c[1]=o.getX(_+1),c[2]=o.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);const{a:g,b:p,c:m}=Hl;if(g.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),Hl.getNormal(Wu),h[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,h[1]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,h[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let v=0;v<3;v++){const y=(v+1)%3,x=h[v],E=h[y],b=Hl[u[v]],w=Hl[u[y]],T=`${x}_${E}`,M=`${E}_${x}`;M in d&&d[M]?(Wu.dot(d[M].normal)<=r&&(f.push(b.x,b.y,b.z),f.push(w.x,w.y,w.z)),d[M]=null):T in d||(d[T]={index0:c[v],index1:c[y],normal:Wu.clone()})}}for(const _ in d)if(d[_]){const{index0:g,index1:p}=d[_];Bl.fromBufferAttribute(a,g),kl.fromBufferAttribute(a,p),f.push(Bl.x,Bl.y,Bl.z),f.push(kl.x,kl.y,kl.z)}this.setAttribute("position",new dt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class vd extends _d{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new vd(e.radius,e.detail)}}class Wr extends Ut{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,d=t/l,f=[],_=[],g=[],p=[];for(let m=0;m<u;m++){const v=m*d-o;for(let y=0;y<c;y++){const x=y*h-r;_.push(x,-v,0),g.push(0,0,1),p.push(y/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){const y=v+c*m,x=v+c*(m+1),E=v+1+c*(m+1),b=v+1+c*m;f.push(y,x,b),f.push(x,E,b)}this.setIndex(f),this.setAttribute("position",new dt(_,3)),this.setAttribute("normal",new dt(g,3)),this.setAttribute("uv",new dt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wr(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ho extends Ut{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],u=[];let h=e;const d=(t-e)/i,f=new V,_=new Ae;for(let g=0;g<=i;g++){for(let p=0;p<=n;p++){const m=r+p/n*o;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),_.x=(f.x/t+1)/2,_.y=(f.y/t+1)/2,u.push(_.x,_.y)}h+=d}for(let g=0;g<i;g++){const p=g*(n+1);for(let m=0;m<n;m++){const v=m+p,y=v,x=v+n+1,E=v+n+2,b=v+1;a.push(y,x,b),a.push(x,E,b)}}this.setIndex(a),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ho(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class To extends Ut{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new V,d=new V,f=[],_=[],g=[],p=[];for(let m=0;m<=n;m++){const v=[],y=m/n;let x=0;m===0&&o===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){const b=E/t;h.x=-e*Math.cos(i+b*r)*Math.sin(o+y*a),h.y=e*Math.cos(o+y*a),h.z=e*Math.sin(i+b*r)*Math.sin(o+y*a),_.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),p.push(b+x,1-y),v.push(c++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){const y=u[m][v+1],x=u[m][v],E=u[m+1][v],b=u[m+1][v+1];(m!==0||o>0)&&f.push(y,x,b),(m!==n-1||l<Math.PI)&&f.push(x,E,b)}this.setIndex(f),this.setAttribute("position",new dt(_,3)),this.setAttribute("normal",new dt(g,3)),this.setAttribute("uv",new dt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new To(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class xd extends Ut{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],u=new V,h=new V,d=new V;for(let f=0;f<=n;f++)for(let _=0;_<=i;_++){const g=_/i*r,p=f/n*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(g),h.y=(e+t*Math.cos(p))*Math.sin(g),h.z=t*Math.sin(p),a.push(h.x,h.y,h.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(_/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let _=1;_<=i;_++){const g=(i+1)*f+_-1,p=(i+1)*(f-1)+_-1,m=(i+1)*(f-1)+_,v=(i+1)*f+_;o.push(g,p,v),o.push(p,m,v)}this.setIndex(o),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xd(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class MS extends yn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Vl extends qr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=q0,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class bS extends qr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class wS extends qr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ES extends tn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class d_ extends t_{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class TS extends ES{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class AS extends ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class p_{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Qp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Qp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Qp(){return performance.now()}class CS extends Eo{constructor(e=10,t=10,n=4473924,i=8947848){n=new nt(n),i=new nt(i);const r=t/2,o=e/t,a=e/2,l=[],c=[];for(let d=0,f=0,_=-a;d<=t;d++,_+=o){l.push(-a,0,_,a,0,_),l.push(_,0,-a,_,0,a);const g=d===r?n:i;g.toArray(c,f),f+=3,g.toArray(c,f),f+=3,g.toArray(c,f),f+=3,g.toArray(c,f),f+=3}const u=new Ut;u.setAttribute("position",new dt(l,3)),u.setAttribute("color",new dt(c,3));const h=new lr({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function em(s,e,t,n){const i=RS(n);switch(t){case k0:return s*e;case V0:return s*e;case G0:return s*e*2;case sd:return s*e/i.components*i.byteLength;case od:return s*e/i.components*i.byteLength;case W0:return s*e*2/i.components*i.byteLength;case ad:return s*e*2/i.components*i.byteLength;case H0:return s*e*3/i.components*i.byteLength;case Pi:return s*e*4/i.components*i.byteLength;case ld:return s*e*4/i.components*i.byteLength;case ac:case lc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case cc:case uc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Gh:case Xh:return Math.max(s,16)*Math.max(e,8)/4;case Vh:case Wh:return Math.max(s,8)*Math.max(e,8)/2;case qh:case Yh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case $h:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Zh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Kh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Jh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case jh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Qh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ef:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case tf:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case nf:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case rf:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case sf:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case of:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case af:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case lf:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case cf:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case hc:case uf:case hf:return Math.ceil(s/4)*Math.ceil(e/4)*16;case X0:case ff:return Math.ceil(s/4)*Math.ceil(e/4)*8;case df:case pf:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function RS(s){switch(s){case _r:case F0:return{byteLength:1,components:1};case $a:case z0:case dr:return{byteLength:2,components:1};case id:case rd:return{byteLength:2,components:4};case Ts:case nd:case Vi:return{byteLength:4,components:1};case B0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:td}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=td);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function m_(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function PS(s){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,u);else{h.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<h.length;f++){const _=h[d],g=h[f];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,h[d]=g)}h.length=d+1;for(let f=0,_=h.length;f<_;f++){const g=h[f];s.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var LS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,DS=`#ifdef USE_ALPHAHASH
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
#endif`,IS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,NS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,US=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,OS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,FS=`#ifdef USE_AOMAP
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
#endif`,zS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,BS=`#ifdef USE_BATCHING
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
#endif`,kS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,HS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,VS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,GS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,WS=`#ifdef USE_IRIDESCENCE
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
#endif`,XS=`#ifdef USE_BUMPMAP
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
#endif`,qS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,YS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$S=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ZS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,KS=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,JS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,QS=`#if defined( USE_COLOR_ALPHA )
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
#endif`,eM=`#define PI 3.141592653589793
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
} // validated`,tM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nM=`vec3 transformedNormal = objectNormal;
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
#endif`,iM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,oM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,aM="gl_FragColor = linearToOutputTexel( gl_FragColor );",lM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cM=`#ifdef USE_ENVMAP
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
#endif`,uM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hM=`#ifdef USE_ENVMAP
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
#endif`,fM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dM=`#ifdef USE_ENVMAP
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
#endif`,pM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_M=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vM=`#ifdef USE_GRADIENTMAP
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
}`,xM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,SM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,MM=`uniform bool receiveShadow;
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
#endif`,bM=`#ifdef USE_ENVMAP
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
#endif`,wM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,EM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,TM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,AM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,CM=`PhysicalMaterial material;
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
#endif`,RM=`struct PhysicalMaterial {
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
}`,PM=`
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
#endif`,LM=`#if defined( RE_IndirectDiffuse )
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
#endif`,DM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,IM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,NM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,UM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,OM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,FM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,BM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kM=`#if defined( USE_POINTS_UV )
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
#endif`,HM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,VM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,GM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,WM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,XM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qM=`#ifdef USE_MORPHTARGETS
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
#endif`,YM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$M=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ZM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,KM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,JM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,QM=`#ifdef USE_NORMALMAP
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
#endif`,e1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,m1=`float getShadowMask() {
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
}`,g1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_1=`#ifdef USE_SKINNING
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
#endif`,v1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x1=`#ifdef USE_SKINNING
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
#endif`,y1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,w1=`#ifdef USE_TRANSMISSION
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
#endif`,E1=`#ifdef USE_TRANSMISSION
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const P1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L1=`uniform sampler2D t2D;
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
}`,D1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,N1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O1=`#include <common>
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
}`,F1=`#if DEPTH_PACKING == 3200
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
}`,z1=`#define DISTANCE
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
}`,B1=`#define DISTANCE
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
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V1=`uniform float scale;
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
}`,G1=`uniform vec3 diffuse;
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
}`,W1=`#include <common>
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
}`,X1=`uniform vec3 diffuse;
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
}`,q1=`#define LAMBERT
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
}`,Y1=`#define LAMBERT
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
}`,$1=`#define MATCAP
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
}`,Z1=`#define MATCAP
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
}`,K1=`#define NORMAL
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
}`,J1=`#define NORMAL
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
}`,j1=`#define PHONG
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
}`,Q1=`#define PHONG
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
}`,eb=`#define STANDARD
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
}`,tb=`#define STANDARD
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
}`,nb=`#define TOON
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
}`,ib=`#define TOON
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
}`,rb=`uniform float size;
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
}`,sb=`uniform vec3 diffuse;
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
}`,ob=`#include <common>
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
}`,ab=`uniform vec3 color;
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
}`,lb=`uniform float rotation;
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
}`,cb=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:LS,alphahash_pars_fragment:DS,alphamap_fragment:IS,alphamap_pars_fragment:NS,alphatest_fragment:US,alphatest_pars_fragment:OS,aomap_fragment:FS,aomap_pars_fragment:zS,batching_pars_vertex:BS,batching_vertex:kS,begin_vertex:HS,beginnormal_vertex:VS,bsdfs:GS,iridescence_fragment:WS,bumpmap_pars_fragment:XS,clipping_planes_fragment:qS,clipping_planes_pars_fragment:YS,clipping_planes_pars_vertex:$S,clipping_planes_vertex:ZS,color_fragment:KS,color_pars_fragment:JS,color_pars_vertex:jS,color_vertex:QS,common:eM,cube_uv_reflection_fragment:tM,defaultnormal_vertex:nM,displacementmap_pars_vertex:iM,displacementmap_vertex:rM,emissivemap_fragment:sM,emissivemap_pars_fragment:oM,colorspace_fragment:aM,colorspace_pars_fragment:lM,envmap_fragment:cM,envmap_common_pars_fragment:uM,envmap_pars_fragment:hM,envmap_pars_vertex:fM,envmap_physical_pars_fragment:bM,envmap_vertex:dM,fog_vertex:pM,fog_pars_vertex:mM,fog_fragment:gM,fog_pars_fragment:_M,gradientmap_pars_fragment:vM,lightmap_pars_fragment:xM,lights_lambert_fragment:yM,lights_lambert_pars_fragment:SM,lights_pars_begin:MM,lights_toon_fragment:wM,lights_toon_pars_fragment:EM,lights_phong_fragment:TM,lights_phong_pars_fragment:AM,lights_physical_fragment:CM,lights_physical_pars_fragment:RM,lights_fragment_begin:PM,lights_fragment_maps:LM,lights_fragment_end:DM,logdepthbuf_fragment:IM,logdepthbuf_pars_fragment:NM,logdepthbuf_pars_vertex:UM,logdepthbuf_vertex:OM,map_fragment:FM,map_pars_fragment:zM,map_particle_fragment:BM,map_particle_pars_fragment:kM,metalnessmap_fragment:HM,metalnessmap_pars_fragment:VM,morphinstance_vertex:GM,morphcolor_vertex:WM,morphnormal_vertex:XM,morphtarget_pars_vertex:qM,morphtarget_vertex:YM,normal_fragment_begin:$M,normal_fragment_maps:ZM,normal_pars_fragment:KM,normal_pars_vertex:JM,normal_vertex:jM,normalmap_pars_fragment:QM,clearcoat_normal_fragment_begin:e1,clearcoat_normal_fragment_maps:t1,clearcoat_pars_fragment:n1,iridescence_pars_fragment:i1,opaque_fragment:r1,packing:s1,premultiplied_alpha_fragment:o1,project_vertex:a1,dithering_fragment:l1,dithering_pars_fragment:c1,roughnessmap_fragment:u1,roughnessmap_pars_fragment:h1,shadowmap_pars_fragment:f1,shadowmap_pars_vertex:d1,shadowmap_vertex:p1,shadowmask_pars_fragment:m1,skinbase_vertex:g1,skinning_pars_vertex:_1,skinning_vertex:v1,skinnormal_vertex:x1,specularmap_fragment:y1,specularmap_pars_fragment:S1,tonemapping_fragment:M1,tonemapping_pars_fragment:b1,transmission_fragment:w1,transmission_pars_fragment:E1,uv_pars_fragment:T1,uv_pars_vertex:A1,uv_vertex:C1,worldpos_vertex:R1,background_vert:P1,background_frag:L1,backgroundCube_vert:D1,backgroundCube_frag:I1,cube_vert:N1,cube_frag:U1,depth_vert:O1,depth_frag:F1,distanceRGBA_vert:z1,distanceRGBA_frag:B1,equirect_vert:k1,equirect_frag:H1,linedashed_vert:V1,linedashed_frag:G1,meshbasic_vert:W1,meshbasic_frag:X1,meshlambert_vert:q1,meshlambert_frag:Y1,meshmatcap_vert:$1,meshmatcap_frag:Z1,meshnormal_vert:K1,meshnormal_frag:J1,meshphong_vert:j1,meshphong_frag:Q1,meshphysical_vert:eb,meshphysical_frag:tb,meshtoon_vert:nb,meshtoon_frag:ib,points_vert:rb,points_frag:sb,shadow_vert:ob,shadow_frag:ab,sprite_vert:lb,sprite_frag:cb},Pe={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Oi={basic:{uniforms:Rn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:Rn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new nt(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:Rn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:Rn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:Rn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new nt(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:Rn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:Rn([Pe.points,Pe.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:Rn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:Rn([Pe.common,Pe.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:Rn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:Rn([Pe.sprite,Pe.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:Rn([Pe.common,Pe.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:Rn([Pe.lights,Pe.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Oi.physical={uniforms:Rn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};const Gl={r:0,b:0,g:0},es=new qi,ub=new Tt;function hb(s,e,t,n,i,r,o){const a=new nt(0);let l=r===!0?0:1,c,u,h=null,d=0,f=null;function _(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function g(y){let x=!1;const E=_(y);E===null?m(a,l):E&&E.isColor&&(m(E,1),x=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(y,x){const E=_(x);E&&(E.isCubeTexture||E.mapping===$c)?(u===void 0&&(u=new Dt(new Gi(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:ko(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),es.copy(x.backgroundRotation),es.x*=-1,es.y*=-1,es.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ub.makeRotationFromEuler(es)),u.material.toneMapped=mt.getTransfer(E.colorSpace)!==wt,(h!==E||d!==E.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,h=E,d=E.version,f=s.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Dt(new Wr(2,2),new yn({name:"BackgroundMaterial",uniforms:ko(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Gr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=mt.getTransfer(E.colorSpace)!==wt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||d!==E.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=E,d=E.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,x){y.getRGB(Gl,e_(s)),n.buffers.color.setClear(Gl.r,Gl.g,Gl.b,x,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:g,addToRenderList:p,dispose:v}}function fb(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(S,A,L,N,U){let z=!1;const B=h(N,L,A);r!==B&&(r=B,c(r.object)),z=f(S,N,L,U),z&&_(S,N,L,U),U!==null&&e.update(U,s.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,x(S,A,L,N),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function u(S){return s.deleteVertexArray(S)}function h(S,A,L){const N=L.wireframe===!0;let U=n[S.id];U===void 0&&(U={},n[S.id]=U);let z=U[A.id];z===void 0&&(z={},U[A.id]=z);let B=z[N];return B===void 0&&(B=d(l()),z[N]=B),B}function d(S){const A=[],L=[],N=[];for(let U=0;U<t;U++)A[U]=0,L[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:L,attributeDivisors:N,object:S,attributes:{},index:null}}function f(S,A,L,N){const U=r.attributes,z=A.attributes;let B=0;const q=L.getAttributes();for(const P in q)if(q[P].location>=0){const I=U[P];let Q=z[P];if(Q===void 0&&(P==="instanceMatrix"&&S.instanceMatrix&&(Q=S.instanceMatrix),P==="instanceColor"&&S.instanceColor&&(Q=S.instanceColor)),I===void 0||I.attribute!==Q||Q&&I.data!==Q.data)return!0;B++}return r.attributesNum!==B||r.index!==N}function _(S,A,L,N){const U={},z=A.attributes;let B=0;const q=L.getAttributes();for(const P in q)if(q[P].location>=0){let I=z[P];I===void 0&&(P==="instanceMatrix"&&S.instanceMatrix&&(I=S.instanceMatrix),P==="instanceColor"&&S.instanceColor&&(I=S.instanceColor));const Q={};Q.attribute=I,I&&I.data&&(Q.data=I.data),U[P]=Q,B++}r.attributes=U,r.attributesNum=B,r.index=N}function g(){const S=r.newAttributes;for(let A=0,L=S.length;A<L;A++)S[A]=0}function p(S){m(S,0)}function m(S,A){const L=r.newAttributes,N=r.enabledAttributes,U=r.attributeDivisors;L[S]=1,N[S]===0&&(s.enableVertexAttribArray(S),N[S]=1),U[S]!==A&&(s.vertexAttribDivisor(S,A),U[S]=A)}function v(){const S=r.newAttributes,A=r.enabledAttributes;for(let L=0,N=A.length;L<N;L++)A[L]!==S[L]&&(s.disableVertexAttribArray(L),A[L]=0)}function y(S,A,L,N,U,z,B){B===!0?s.vertexAttribIPointer(S,A,L,U,z):s.vertexAttribPointer(S,A,L,N,U,z)}function x(S,A,L,N){g();const U=N.attributes,z=L.getAttributes(),B=A.defaultAttributeValues;for(const q in z){const P=z[q];if(P.location>=0){let F=U[q];if(F===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(F=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(F=S.instanceColor)),F!==void 0){const I=F.normalized,Q=F.itemSize,le=e.get(F);if(le===void 0)continue;const fe=le.buffer,K=le.type,re=le.bytesPerElement,ae=K===s.INT||K===s.UNSIGNED_INT||F.gpuType===nd;if(F.isInterleavedBufferAttribute){const ie=F.data,_e=ie.stride,Se=F.offset;if(ie.isInstancedInterleavedBuffer){for(let ve=0;ve<P.locationSize;ve++)m(P.location+ve,ie.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ve=0;ve<P.locationSize;ve++)p(P.location+ve);s.bindBuffer(s.ARRAY_BUFFER,fe);for(let ve=0;ve<P.locationSize;ve++)y(P.location+ve,Q/P.locationSize,K,I,_e*re,(Se+Q/P.locationSize*ve)*re,ae)}else{if(F.isInstancedBufferAttribute){for(let ie=0;ie<P.locationSize;ie++)m(P.location+ie,F.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let ie=0;ie<P.locationSize;ie++)p(P.location+ie);s.bindBuffer(s.ARRAY_BUFFER,fe);for(let ie=0;ie<P.locationSize;ie++)y(P.location+ie,Q/P.locationSize,K,I,Q*re,Q/P.locationSize*ie*re,ae)}}else if(B!==void 0){const I=B[q];if(I!==void 0)switch(I.length){case 2:s.vertexAttrib2fv(P.location,I);break;case 3:s.vertexAttrib3fv(P.location,I);break;case 4:s.vertexAttrib4fv(P.location,I);break;default:s.vertexAttrib1fv(P.location,I)}}}}v()}function E(){T();for(const S in n){const A=n[S];for(const L in A){const N=A[L];for(const U in N)u(N[U].object),delete N[U];delete A[L]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;const A=n[S.id];for(const L in A){const N=A[L];for(const U in N)u(N[U].object),delete N[U];delete A[L]}delete n[S.id]}function w(S){for(const A in n){const L=n[A];if(L[S.id]===void 0)continue;const N=L[S.id];for(const U in N)u(N[U].object),delete N[U];delete L[S.id]}}function T(){M(),o=!0,r!==i&&(r=i,c(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:T,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:p,disableUnusedAttributes:v}}function db(s,e,t){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(s.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let _=0;_<h;_++)f+=u[_];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<c.length;_++)o(c[_],u[_],d[_]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let _=0;for(let g=0;g<h;g++)_+=u[g]*d[g];t.update(_,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function pb(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==Pi&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const T=w===dr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==_r&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Vi&&!T)}function l(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=_>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:E,maxSamples:b}}function mb(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new os,a=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const _=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,m=s.get(h);if(!i||_===null||_.length===0||r&&!p)r?u(null):c();else{const v=r?0:n,y=v*4;let x=m.clippingState||null;l.value=x,x=u(_,d,y,f);for(let E=0;E!==y;++E)x[E]=t[E];m.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,_){const g=h!==null?h.length:0;let p=null;if(g!==0){if(p=l.value,_!==!0||p===null){const m=f+g*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,x=f;y!==g;++y,x+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function gb(s){let e=new WeakMap;function t(o,a){return a===zh?o.mapping=Uo:a===Bh&&(o.mapping=Oo),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===zh||a===Bh)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new eS(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const uo=4,tm=[.125,.215,.35,.446,.526,.582],cs=20,Xu=new d_,nm=new nt;let qu=null,Yu=0,$u=0,Zu=!1;const as=(1+Math.sqrt(5))/2,no=1/as,im=[new V(-as,no,0),new V(as,no,0),new V(-no,0,as),new V(no,0,as),new V(0,as,-no),new V(0,as,no),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],_b=new V;class rm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){const{size:o=256,position:a=_b}=r;qu=this._renderer.getRenderTarget(),Yu=this._renderer.getActiveCubeFace(),$u=this._renderer.getActiveMipmapLevel(),Zu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=am(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=om(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qu,Yu,$u),this._renderer.xr.enabled=Zu,e.scissorTest=!1,Wl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Uo||e.mapping===Oo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qu=this._renderer.getRenderTarget(),Yu=this._renderer.getActiveCubeFace(),$u=this._renderer.getActiveMipmapLevel(),Zu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Hi,minFilter:Hi,generateMipmaps:!1,type:dr,format:Pi,colorSpace:Bo,depthBuffer:!1},i=sm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sm(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vb(r)),this._blurMaterial=xb(r,e,t)}return i}_compileMaterial(e){const t=new Dt(this._lodPlanes[0],e);this._renderer.compile(t,Xu)}_sceneToCubeUV(e,t,n,i,r){const l=new ti(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(nm),h.toneMapping=Fr,h.autoClear=!1;const _=new un({name:"PMREM.Background",side:Xn,depthWrite:!1,depthTest:!1}),g=new Dt(new Gi,_);let p=!1;const m=e.background;m?m.isColor&&(_.color.copy(m),e.background=null,p=!0):(_.color.copy(nm),p=!0);for(let v=0;v<6;v++){const y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[v],r.y,r.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[v]));const x=this._cubeSize;Wl(i,y*x,v>2?x:0,x,x),h.setRenderTarget(i),p&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Uo||e.mapping===Oo;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=am()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=om());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Dt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Wl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Xu)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=im[(i-r-1)%im.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Dt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*cs-1),g=r/_,p=isFinite(r)?1+Math.floor(u*g):cs;p>cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${cs}`);const m=[];let v=0;for(let w=0;w<cs;++w){const T=w/g,M=Math.exp(-T*T/2);m.push(M),w===0?v+=M:w<p&&(v+=2*M)}for(let w=0;w<m.length;w++)m[w]=m[w]/v;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=_,d.mipInt.value=y-n;const x=this._sizeLods[i],E=3*x*(i>y-uo?i-y+uo:0),b=4*(this._cubeSize-x);Wl(t,E,b,3*x,2*x),l.setRenderTarget(t),l.render(h,Xu)}}function vb(s){const e=[],t=[],n=[];let i=s;const r=s-uo+1+tm.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>s-uo?l=tm[o-s+uo-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,_=6,g=3,p=2,m=1,v=new Float32Array(g*_*f),y=new Float32Array(p*_*f),x=new Float32Array(m*_*f);for(let b=0;b<f;b++){const w=b%3*2/3-1,T=b>2?0:-1,M=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];v.set(M,g*_*b),y.set(d,p*_*b);const S=[b,b,b,b,b,b];x.set(S,m*_*b)}const E=new Ut;E.setAttribute("position",new Vt(v,g)),E.setAttribute("uv",new Vt(y,p)),E.setAttribute("faceIndex",new Vt(x,m)),e.push(E),i>uo&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function sm(s,e,t){const n=new Di(s,e,t);return n.texture.mapping=$c,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wl(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function xb(s,e,t){const n=new Float32Array(cs),i=new V(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:yd(),fragmentShader:`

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
		`,blending:fr,depthTest:!1,depthWrite:!1})}function om(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yd(),fragmentShader:`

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
		`,blending:fr,depthTest:!1,depthWrite:!1})}function am(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fr,depthTest:!1,depthWrite:!1})}function yd(){return`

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
	`}function yb(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===zh||l===Bh,u=l===Uo||l===Oo;if(c||u){let h=e.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new rm(s)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return c&&f&&f.height>0||u&&f&&i(f)?(t===null&&(t=new rm(s)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Sb(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&ss("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Mb(s,e,t,n){const i={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const f in d)e.update(d[f],s.ARRAY_BUFFER)}function c(h){const d=[],f=h.index,_=h.attributes.position;let g=0;if(f!==null){const v=f.array;g=f.version;for(let y=0,x=v.length;y<x;y+=3){const E=v[y+0],b=v[y+1],w=v[y+2];d.push(E,b,b,w,w,E)}}else if(_!==void 0){const v=_.array;g=_.version;for(let y=0,x=v.length/3-1;y<x;y+=3){const E=y+0,b=y+1,w=y+2;d.push(E,b,b,w,w,E)}}else return;const p=new($0(d)?Q0:j0)(d,1);p.version=g;const m=r.get(h);m&&e.remove(m),r.set(h,p)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function bb(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,_){_!==0&&(s.drawElementsInstanced(n,f,r,d*o,_),t.update(f,n,_))}function u(d,f,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,_);let p=0;for(let m=0;m<_;m++)p+=f[m];t.update(p,n,1)}function h(d,f,_,g){if(_===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],g[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,g,0,_);let m=0;for(let v=0;v<_;v++)m+=f[v]*g[v];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function wb(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Eb(s,e,t){const n=new WeakMap,i=new Xt;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let M=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let y=0;f===!0&&(y=1),_===!0&&(y=2),g===!0&&(y=3);let x=a.attributes.position.count*y,E=1;x>e.maxTextureSize&&(E=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const b=new Float32Array(x*E*4*h),w=new Z0(b,x,E,h);w.type=Vi,w.needsUpdate=!0;const T=y*4;for(let S=0;S<h;S++){const A=p[S],L=m[S],N=v[S],U=x*E*4*S;for(let z=0;z<A.count;z++){const B=z*T;f===!0&&(i.fromBufferAttribute(A,z),b[U+B+0]=i.x,b[U+B+1]=i.y,b[U+B+2]=i.z,b[U+B+3]=0),_===!0&&(i.fromBufferAttribute(L,z),b[U+B+4]=i.x,b[U+B+5]=i.y,b[U+B+6]=i.z,b[U+B+7]=0),g===!0&&(i.fromBufferAttribute(N,z),b[U+B+8]=i.x,b[U+B+9]=i.y,b[U+B+10]=i.z,b[U+B+11]=N.itemSize===4?i.w:1)}}d={count:h,texture:w,size:new Ae(x,E)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];const _=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Tb(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return h}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const g_=new Mn,lm=new l_(1,1),__=new Z0,v_=new zy,x_=new n_,cm=[],um=[],hm=new Float32Array(16),fm=new Float32Array(9),dm=new Float32Array(4);function Xo(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=cm[i];if(r===void 0&&(r=new Float32Array(i),cm[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function nn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function rn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Kc(s,e){let t=um[e];t===void 0&&(t=new Int32Array(e),um[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Ab(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Cb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2fv(this.addr,e),rn(t,e)}}function Rb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;s.uniform3fv(this.addr,e),rn(t,e)}}function Pb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4fv(this.addr,e),rn(t,e)}}function Lb(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;dm.set(n),s.uniformMatrix2fv(this.addr,!1,dm),rn(t,n)}}function Db(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;fm.set(n),s.uniformMatrix3fv(this.addr,!1,fm),rn(t,n)}}function Ib(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;hm.set(n),s.uniformMatrix4fv(this.addr,!1,hm),rn(t,n)}}function Nb(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Ub(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2iv(this.addr,e),rn(t,e)}}function Ob(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;s.uniform3iv(this.addr,e),rn(t,e)}}function Fb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4iv(this.addr,e),rn(t,e)}}function zb(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Bb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2uiv(this.addr,e),rn(t,e)}}function kb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;s.uniform3uiv(this.addr,e),rn(t,e)}}function Hb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4uiv(this.addr,e),rn(t,e)}}function Vb(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(lm.compareFunction=Y0,r=lm):r=g_,t.setTexture2D(e||r,i)}function Gb(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||v_,i)}function Wb(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||x_,i)}function Xb(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||__,i)}function qb(s){switch(s){case 5126:return Ab;case 35664:return Cb;case 35665:return Rb;case 35666:return Pb;case 35674:return Lb;case 35675:return Db;case 35676:return Ib;case 5124:case 35670:return Nb;case 35667:case 35671:return Ub;case 35668:case 35672:return Ob;case 35669:case 35673:return Fb;case 5125:return zb;case 36294:return Bb;case 36295:return kb;case 36296:return Hb;case 35678:case 36198:case 36298:case 36306:case 35682:return Vb;case 35679:case 36299:case 36307:return Gb;case 35680:case 36300:case 36308:case 36293:return Wb;case 36289:case 36303:case 36311:case 36292:return Xb}}function Yb(s,e){s.uniform1fv(this.addr,e)}function $b(s,e){const t=Xo(e,this.size,2);s.uniform2fv(this.addr,t)}function Zb(s,e){const t=Xo(e,this.size,3);s.uniform3fv(this.addr,t)}function Kb(s,e){const t=Xo(e,this.size,4);s.uniform4fv(this.addr,t)}function Jb(s,e){const t=Xo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function jb(s,e){const t=Xo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Qb(s,e){const t=Xo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function ew(s,e){s.uniform1iv(this.addr,e)}function tw(s,e){s.uniform2iv(this.addr,e)}function nw(s,e){s.uniform3iv(this.addr,e)}function iw(s,e){s.uniform4iv(this.addr,e)}function rw(s,e){s.uniform1uiv(this.addr,e)}function sw(s,e){s.uniform2uiv(this.addr,e)}function ow(s,e){s.uniform3uiv(this.addr,e)}function aw(s,e){s.uniform4uiv(this.addr,e)}function lw(s,e,t){const n=this.cache,i=e.length,r=Kc(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||g_,r[o])}function cw(s,e,t){const n=this.cache,i=e.length,r=Kc(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||v_,r[o])}function uw(s,e,t){const n=this.cache,i=e.length,r=Kc(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||x_,r[o])}function hw(s,e,t){const n=this.cache,i=e.length,r=Kc(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||__,r[o])}function fw(s){switch(s){case 5126:return Yb;case 35664:return $b;case 35665:return Zb;case 35666:return Kb;case 35674:return Jb;case 35675:return jb;case 35676:return Qb;case 5124:case 35670:return ew;case 35667:case 35671:return tw;case 35668:case 35672:return nw;case 35669:case 35673:return iw;case 5125:return rw;case 36294:return sw;case 36295:return ow;case 36296:return aw;case 35678:case 36198:case 36298:case 36306:case 35682:return lw;case 35679:case 36299:case 36307:return cw;case 35680:case 36300:case 36308:case 36293:return uw;case 36289:case 36303:case 36311:case 36292:return hw}}class dw{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qb(t.type)}}class pw{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fw(t.type)}}class mw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Ku=/(\w+)(\])?(\[|\.)?/g;function pm(s,e){s.seq.push(e),s.map[e.id]=e}function gw(s,e,t){const n=s.name,i=n.length;for(Ku.lastIndex=0;;){const r=Ku.exec(n),o=Ku.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){pm(t,c===void 0?new dw(a,s,e):new pw(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new mw(a),pm(t,h)),t=h}}}class pc{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);gw(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function mm(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const _w=37297;let vw=0;function xw(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const gm=new ot;function yw(s){mt._getMatrix(gm,mt.workingColorSpace,s);const e=`mat3( ${gm.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(s)){case Pc:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function _m(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+xw(s.getShaderSource(e),o)}else return i}function Sw(s,e){const t=yw(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Mw(s,e){let t;switch(e){case R0:t="Linear";break;case P0:t="Reinhard";break;case L0:t="Cineon";break;case D0:t="ACESFilmic";break;case N0:t="AgX";break;case U0:t="Neutral";break;case I0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Xl=new V;function bw(){mt.getLuminanceCoefficients(Xl);const s=Xl.x.toFixed(4),e=Xl.y.toFixed(4),t=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ww(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(va).join(`
`)}function Ew(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Tw(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function va(s){return s!==""}function vm(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Aw=/^[ \t]*#include +<([\w\d./]+)>/gm;function xf(s){return s.replace(Aw,Rw)}const Cw=new Map;function Rw(s,e){let t=lt[e];if(t===void 0){const n=Cw.get(e);if(n!==void 0)t=lt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return xf(t)}const Pw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ym(s){return s.replace(Pw,Lw)}function Lw(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Sm(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Dw(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===A0?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Kx?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===tr&&(e="SHADOWMAP_TYPE_VSM"),e}function Iw(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Uo:case Oo:e="ENVMAP_TYPE_CUBE";break;case $c:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Nw(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Oo:e="ENVMAP_MODE_REFRACTION";break}return e}function Uw(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case C0:e="ENVMAP_BLENDING_MULTIPLY";break;case my:e="ENVMAP_BLENDING_MIX";break;case gy:e="ENVMAP_BLENDING_ADD";break}return e}function Ow(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Fw(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Dw(t),c=Iw(t),u=Nw(t),h=Uw(t),d=Ow(t),f=ww(t),_=Ew(r),g=i.createProgram();let p,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(va).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(va).join(`
`),m.length>0&&(m+=`
`)):(p=[Sm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(va).join(`
`),m=[Sm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fr?"#define TONE_MAPPING":"",t.toneMapping!==Fr?lt.tonemapping_pars_fragment:"",t.toneMapping!==Fr?Mw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,Sw("linearToOutputTexel",t.outputColorSpace),bw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(va).join(`
`)),o=xf(o),o=vm(o,t),o=xm(o,t),a=xf(a),a=vm(a,t),a=xm(a,t),o=ym(o),a=ym(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Sp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=v+p+o,x=v+m+a,E=mm(i,i.VERTEX_SHADER,y),b=mm(i,i.FRAGMENT_SHADER,x);i.attachShader(g,E),i.attachShader(g,b),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function w(A){if(s.debug.checkShaderErrors){const L=i.getProgramInfoLog(g).trim(),N=i.getShaderInfoLog(E).trim(),U=i.getShaderInfoLog(b).trim();let z=!0,B=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,E,b);else{const q=_m(i,E,"vertex"),P=_m(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+q+`
`+P)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(N===""||U==="")&&(B=!1);B&&(A.diagnostics={runnable:z,programLog:L,vertexShader:{log:N,prefix:p},fragmentShader:{log:U,prefix:m}})}i.deleteShader(E),i.deleteShader(b),T=new pc(i,g),M=Tw(i,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(g,_w)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vw++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=b,this}let zw=0;class Bw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new kw(e),t.set(e,n)),n}}class kw{constructor(e){this.id=zw++,this.code=e,this.usedTimes=0}}function Hw(s,e,t,n,i,r,o){const a=new K0,l=new Bw,c=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,S,A,L,N){const U=L.fog,z=N.geometry,B=M.isMeshStandardMaterial?L.environment:null,q=(M.isMeshStandardMaterial?t:e).get(M.envMap||B),P=q&&q.mapping===$c?q.image.height:null,F=_[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const I=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Q=I!==void 0?I.length:0;let le=0;z.morphAttributes.position!==void 0&&(le=1),z.morphAttributes.normal!==void 0&&(le=2),z.morphAttributes.color!==void 0&&(le=3);let fe,K,re,ae;if(F){const Ce=Oi[F];fe=Ce.vertexShader,K=Ce.fragmentShader}else fe=M.vertexShader,K=M.fragmentShader,l.update(M),re=l.getVertexShaderID(M),ae=l.getFragmentShaderID(M);const ie=s.getRenderTarget(),_e=s.state.buffers.depth.getReversed(),Se=N.isInstancedMesh===!0,ve=N.isBatchedMesh===!0,Fe=!!M.map,Le=!!M.matcap,Me=!!q,O=!!M.aoMap,Ne=!!M.lightMap,De=!!M.bumpMap,$=!!M.normalMap,ne=!!M.displacementMap,be=!!M.emissiveMap,ue=!!M.metalnessMap,D=!!M.roughnessMap,C=M.anisotropy>0,H=M.clearcoat>0,oe=M.dispersion>0,G=M.iridescence>0,J=M.sheen>0,de=M.transmission>0,me=C&&!!M.anisotropyMap,xe=H&&!!M.clearcoatMap,qe=H&&!!M.clearcoatNormalMap,ce=H&&!!M.clearcoatRoughnessMap,ye=G&&!!M.iridescenceMap,ke=G&&!!M.iridescenceThicknessMap,we=J&&!!M.sheenColorMap,se=J&&!!M.sheenRoughnessMap,Ge=!!M.specularMap,Ve=!!M.specularColorMap,et=!!M.specularIntensityMap,k=de&&!!M.transmissionMap,Z=de&&!!M.thicknessMap,W=!!M.gradientMap,ee=!!M.alphaMap,he=M.alphaTest>0,ge=!!M.alphaHash,He=!!M.extensions;let at=Fr;M.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(at=s.toneMapping);const At={shaderID:F,shaderType:M.type,shaderName:M.name,vertexShader:fe,fragmentShader:K,defines:M.defines,customVertexShaderID:re,customFragmentShaderID:ae,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:ve,batchingColor:ve&&N._colorsTexture!==null,instancing:Se,instancingColor:Se&&N.instanceColor!==null,instancingMorph:Se&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?s.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Bo,alphaToCoverage:!!M.alphaToCoverage,map:Fe,matcap:Le,envMap:Me,envMapMode:Me&&q.mapping,envMapCubeUVHeight:P,aoMap:O,lightMap:Ne,bumpMap:De,normalMap:$,displacementMap:d&&ne,emissiveMap:be,normalMapObjectSpace:$&&M.normalMapType===yy,normalMapTangentSpace:$&&M.normalMapType===q0,metalnessMap:ue,roughnessMap:D,anisotropy:C,anisotropyMap:me,clearcoat:H,clearcoatMap:xe,clearcoatNormalMap:qe,clearcoatRoughnessMap:ce,dispersion:oe,iridescence:G,iridescenceMap:ye,iridescenceThicknessMap:ke,sheen:J,sheenColorMap:we,sheenRoughnessMap:se,specularMap:Ge,specularColorMap:Ve,specularIntensityMap:et,transmission:de,transmissionMap:k,thicknessMap:Z,gradientMap:W,opaque:M.transparent===!1&&M.blending===Mo&&M.alphaToCoverage===!1,alphaMap:ee,alphaTest:he,alphaHash:ge,combine:M.combine,mapUv:Fe&&g(M.map.channel),aoMapUv:O&&g(M.aoMap.channel),lightMapUv:Ne&&g(M.lightMap.channel),bumpMapUv:De&&g(M.bumpMap.channel),normalMapUv:$&&g(M.normalMap.channel),displacementMapUv:ne&&g(M.displacementMap.channel),emissiveMapUv:be&&g(M.emissiveMap.channel),metalnessMapUv:ue&&g(M.metalnessMap.channel),roughnessMapUv:D&&g(M.roughnessMap.channel),anisotropyMapUv:me&&g(M.anisotropyMap.channel),clearcoatMapUv:xe&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:qe&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:we&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:se&&g(M.sheenRoughnessMap.channel),specularMapUv:Ge&&g(M.specularMap.channel),specularColorMapUv:Ve&&g(M.specularColorMap.channel),specularIntensityMapUv:et&&g(M.specularIntensityMap.channel),transmissionMapUv:k&&g(M.transmissionMap.channel),thicknessMapUv:Z&&g(M.thicknessMap.channel),alphaMapUv:ee&&g(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&($||C),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(Fe||ee),fog:!!U,useFog:M.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:_e,skinning:N.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:le,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:at,decodeVideoTexture:Fe&&M.map.isVideoTexture===!0&&mt.getTransfer(M.map.colorSpace)===wt,decodeVideoTextureEmissive:be&&M.emissiveMap.isVideoTexture===!0&&mt.getTransfer(M.emissiveMap.colorSpace)===wt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Nn,flipSided:M.side===Xn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:He&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&M.extensions.multiDraw===!0||ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return At.vertexUv1s=c.has(1),At.vertexUv2s=c.has(2),At.vertexUv3s=c.has(3),c.clear(),At}function m(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const A in M.defines)S.push(A),S.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(v(S,M),y(S,M),S.push(s.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function v(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function y(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){const S=_[M.type];let A;if(S){const L=Oi[S];A=Za.clone(L.uniforms)}else A=M.uniforms;return A}function E(M,S){let A;for(let L=0,N=u.length;L<N;L++){const U=u[L];if(U.cacheKey===S){A=U,++A.usedTimes;break}}return A===void 0&&(A=new Fw(s,S,M,r),u.push(A)),A}function b(M){if(--M.usedTimes===0){const S=u.indexOf(M);u[S]=u[u.length-1],u.pop(),M.destroy()}}function w(M){l.remove(M)}function T(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:E,releaseProgram:b,releaseShaderCache:w,programs:u,dispose:T}}function Vw(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Gw(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Mm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function bm(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,d,f,_,g,p){let m=s[e];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:_,renderOrder:h.renderOrder,z:g,group:p},s[e]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=_,m.renderOrder=h.renderOrder,m.z=g,m.group=p),e++,m}function a(h,d,f,_,g,p){const m=o(h,d,f,_,g,p);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):t.push(m)}function l(h,d,f,_,g,p){const m=o(h,d,f,_,g,p);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):t.unshift(m)}function c(h,d){t.length>1&&t.sort(h||Gw),n.length>1&&n.sort(d||Mm),i.length>1&&i.sort(d||Mm)}function u(){for(let h=e,d=s.length;h<d;h++){const f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:u,sort:c}}function Ww(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new bm,s.set(n,[o])):i>=r.length?(o=new bm,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Xw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new nt};break;case"SpotLight":t={position:new V,direction:new V,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new V,halfWidth:new V,halfHeight:new V};break}return s[e.id]=t,t}}}function qw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Yw=0;function $w(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Zw(s){const e=new Xw,t=qw(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);const i=new V,r=new Tt,o=new Tt;function a(c){let u=0,h=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,_=0,g=0,p=0,m=0,v=0,y=0,x=0,E=0,b=0,w=0;c.sort($w);for(let M=0,S=c.length;M<S;M++){const A=c[M],L=A.color,N=A.intensity,U=A.distance,z=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=L.r*N,h+=L.g*N,d+=L.b*N;else if(A.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(A.sh.coefficients[B],N);w++}else if(A.isDirectionalLight){const B=e.get(A);if(B.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const q=A.shadow,P=t.get(A);P.shadowIntensity=q.intensity,P.shadowBias=q.bias,P.shadowNormalBias=q.normalBias,P.shadowRadius=q.radius,P.shadowMapSize=q.mapSize,n.directionalShadow[f]=P,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=A.shadow.matrix,v++}n.directional[f]=B,f++}else if(A.isSpotLight){const B=e.get(A);B.position.setFromMatrixPosition(A.matrixWorld),B.color.copy(L).multiplyScalar(N),B.distance=U,B.coneCos=Math.cos(A.angle),B.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),B.decay=A.decay,n.spot[g]=B;const q=A.shadow;if(A.map&&(n.spotLightMap[E]=A.map,E++,q.updateMatrices(A),A.castShadow&&b++),n.spotLightMatrix[g]=q.matrix,A.castShadow){const P=t.get(A);P.shadowIntensity=q.intensity,P.shadowBias=q.bias,P.shadowNormalBias=q.normalBias,P.shadowRadius=q.radius,P.shadowMapSize=q.mapSize,n.spotShadow[g]=P,n.spotShadowMap[g]=z,x++}g++}else if(A.isRectAreaLight){const B=e.get(A);B.color.copy(L).multiplyScalar(N),B.halfWidth.set(A.width*.5,0,0),B.halfHeight.set(0,A.height*.5,0),n.rectArea[p]=B,p++}else if(A.isPointLight){const B=e.get(A);if(B.color.copy(A.color).multiplyScalar(A.intensity),B.distance=A.distance,B.decay=A.decay,A.castShadow){const q=A.shadow,P=t.get(A);P.shadowIntensity=q.intensity,P.shadowBias=q.bias,P.shadowNormalBias=q.normalBias,P.shadowRadius=q.radius,P.shadowMapSize=q.mapSize,P.shadowCameraNear=q.camera.near,P.shadowCameraFar=q.camera.far,n.pointShadow[_]=P,n.pointShadowMap[_]=z,n.pointShadowMatrix[_]=A.shadow.matrix,y++}n.point[_]=B,_++}else if(A.isHemisphereLight){const B=e.get(A);B.skyColor.copy(A.color).multiplyScalar(N),B.groundColor.copy(A.groundColor).multiplyScalar(N),n.hemi[m]=B,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const T=n.hash;(T.directionalLength!==f||T.pointLength!==_||T.spotLength!==g||T.rectAreaLength!==p||T.hemiLength!==m||T.numDirectionalShadows!==v||T.numPointShadows!==y||T.numSpotShadows!==x||T.numSpotMaps!==E||T.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=p,n.point.length=_,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+E-b,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=w,T.directionalLength=f,T.pointLength=_,T.spotLength=g,T.rectAreaLength=p,T.hemiLength=m,T.numDirectionalShadows=v,T.numPointShadows=y,T.numSpotShadows=x,T.numSpotMaps=E,T.numLightProbes=w,n.version=Yw++)}function l(c,u){let h=0,d=0,f=0,_=0,g=0;const p=u.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){const y=c[m];if(y.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),h++}else if(y.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),f++}else if(y.isRectAreaLight){const x=n.rectArea[_];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){const x=n.hemi[g];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:n}}function wm(s){const e=new Zw(s),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Kw(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new wm(s),e.set(i,[a])):r>=o.length?(a=new wm(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Jw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jw=`uniform sampler2D shadow_pass;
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
}`;function Qw(s,e,t){let n=new s_;const i=new Ae,r=new Ae,o=new Xt,a=new bS({depthPacking:xy}),l=new wS,c={},u=t.maxTextureSize,h={[Gr]:Xn,[Xn]:Gr,[Nn]:Nn},d=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:Jw,fragmentShader:jw}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const _=new Ut;_.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Dt(_,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=A0;let m=this.type;this.render=function(b,w,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;const M=s.getRenderTarget(),S=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),L=s.state;L.setBlending(fr),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const N=m!==tr&&this.type===tr,U=m===tr&&this.type!==tr;for(let z=0,B=b.length;z<B;z++){const q=b[z],P=q.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;i.copy(P.mapSize);const F=P.getFrameExtents();if(i.multiply(F),r.copy(P.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/F.x),i.x=r.x*F.x,P.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/F.y),i.y=r.y*F.y,P.mapSize.y=r.y)),P.map===null||N===!0||U===!0){const Q=this.type!==tr?{minFilter:ai,magFilter:ai}:{};P.map!==null&&P.map.dispose(),P.map=new Di(i.x,i.y,Q),P.map.texture.name=q.name+".shadowMap",P.camera.updateProjectionMatrix()}s.setRenderTarget(P.map),s.clear();const I=P.getViewportCount();for(let Q=0;Q<I;Q++){const le=P.getViewport(Q);o.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),L.viewport(o),P.updateMatrices(q,Q),n=P.getFrustum(),x(w,T,P.camera,q,this.type)}P.isPointLightShadow!==!0&&this.type===tr&&v(P,T),P.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(M,S,A)};function v(b,w){const T=e.update(g);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Di(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(w,null,T,d,g,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(w,null,T,f,g,null)}function y(b,w,T,M){let S=null;const A=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)S=A;else if(S=T.isPointLight===!0?l:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const L=S.uuid,N=w.uuid;let U=c[L];U===void 0&&(U={},c[L]=U);let z=U[N];z===void 0&&(z=S.clone(),U[N]=z,w.addEventListener("dispose",E)),S=z}if(S.visible=w.visible,S.wireframe=w.wireframe,M===tr?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:h[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const L=s.properties.get(S);L.light=T}return S}function x(b,w,T,M,S){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===tr)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);const N=e.update(b),U=b.material;if(Array.isArray(U)){const z=N.groups;for(let B=0,q=z.length;B<q;B++){const P=z[B],F=U[P.materialIndex];if(F&&F.visible){const I=y(b,F,M,S);b.onBeforeShadow(s,b,w,T,N,I,P),s.renderBufferDirect(T,null,N,I,b,P),b.onAfterShadow(s,b,w,T,N,I,P)}}}else if(U.visible){const z=y(b,U,M,S);b.onBeforeShadow(s,b,w,T,N,z,null),s.renderBufferDirect(T,null,N,z,b,null),b.onAfterShadow(s,b,w,T,N,z,null)}}const L=b.children;for(let N=0,U=L.length;N<U;N++)x(L[N],w,T,M,S)}function E(b){b.target.removeEventListener("dispose",E);for(const T in c){const M=c[T],S=b.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const eE={[Lh]:Dh,[Ih]:Oh,[Nh]:Fh,[No]:Uh,[Dh]:Lh,[Oh]:Ih,[Fh]:Nh,[Uh]:No};function tE(s,e){function t(){let k=!1;const Z=new Xt;let W=null;const ee=new Xt(0,0,0,0);return{setMask:function(he){W!==he&&!k&&(s.colorMask(he,he,he,he),W=he)},setLocked:function(he){k=he},setClear:function(he,ge,He,at,At){At===!0&&(he*=at,ge*=at,He*=at),Z.set(he,ge,He,at),ee.equals(Z)===!1&&(s.clearColor(he,ge,He,at),ee.copy(Z))},reset:function(){k=!1,W=null,ee.set(-1,0,0,0)}}}function n(){let k=!1,Z=!1,W=null,ee=null,he=null;return{setReversed:function(ge){if(Z!==ge){const He=e.get("EXT_clip_control");Z?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT);const at=he;he=null,this.setClear(at)}Z=ge},getReversed:function(){return Z},setTest:function(ge){ge?ie(s.DEPTH_TEST):_e(s.DEPTH_TEST)},setMask:function(ge){W!==ge&&!k&&(s.depthMask(ge),W=ge)},setFunc:function(ge){if(Z&&(ge=eE[ge]),ee!==ge){switch(ge){case Lh:s.depthFunc(s.NEVER);break;case Dh:s.depthFunc(s.ALWAYS);break;case Ih:s.depthFunc(s.LESS);break;case No:s.depthFunc(s.LEQUAL);break;case Nh:s.depthFunc(s.EQUAL);break;case Uh:s.depthFunc(s.GEQUAL);break;case Oh:s.depthFunc(s.GREATER);break;case Fh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ee=ge}},setLocked:function(ge){k=ge},setClear:function(ge){he!==ge&&(Z&&(ge=1-ge),s.clearDepth(ge),he=ge)},reset:function(){k=!1,W=null,ee=null,he=null,Z=!1}}}function i(){let k=!1,Z=null,W=null,ee=null,he=null,ge=null,He=null,at=null,At=null;return{setTest:function(Ce){k||(Ce?ie(s.STENCIL_TEST):_e(s.STENCIL_TEST))},setMask:function(Ce){Z!==Ce&&!k&&(s.stencilMask(Ce),Z=Ce)},setFunc:function(Ce,ze,Je){(W!==Ce||ee!==ze||he!==Je)&&(s.stencilFunc(Ce,ze,Je),W=Ce,ee=ze,he=Je)},setOp:function(Ce,ze,Je){(ge!==Ce||He!==ze||at!==Je)&&(s.stencilOp(Ce,ze,Je),ge=Ce,He=ze,at=Je)},setLocked:function(Ce){k=Ce},setClear:function(Ce){At!==Ce&&(s.clearStencil(Ce),At=Ce)},reset:function(){k=!1,Z=null,W=null,ee=null,he=null,ge=null,He=null,at=null,At=null}}}const r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],_=null,g=!1,p=null,m=null,v=null,y=null,x=null,E=null,b=null,w=new nt(0,0,0),T=0,M=!1,S=null,A=null,L=null,N=null,U=null;const z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,q=0;const P=s.getParameter(s.VERSION);P.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(P)[1]),B=q>=1):P.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),B=q>=2);let F=null,I={};const Q=s.getParameter(s.SCISSOR_BOX),le=s.getParameter(s.VIEWPORT),fe=new Xt().fromArray(Q),K=new Xt().fromArray(le);function re(k,Z,W,ee){const he=new Uint8Array(4),ge=s.createTexture();s.bindTexture(k,ge),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let He=0;He<W;He++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(Z,0,s.RGBA,1,1,ee,0,s.RGBA,s.UNSIGNED_BYTE,he):s.texImage2D(Z+He,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,he);return ge}const ae={};ae[s.TEXTURE_2D]=re(s.TEXTURE_2D,s.TEXTURE_2D,1),ae[s.TEXTURE_CUBE_MAP]=re(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[s.TEXTURE_2D_ARRAY]=re(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ae[s.TEXTURE_3D]=re(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(s.DEPTH_TEST),o.setFunc(No),De(!1),$(_p),ie(s.CULL_FACE),O(fr);function ie(k){u[k]!==!0&&(s.enable(k),u[k]=!0)}function _e(k){u[k]!==!1&&(s.disable(k),u[k]=!1)}function Se(k,Z){return h[k]!==Z?(s.bindFramebuffer(k,Z),h[k]=Z,k===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=Z),k===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=Z),!0):!1}function ve(k,Z){let W=f,ee=!1;if(k){W=d.get(Z),W===void 0&&(W=[],d.set(Z,W));const he=k.textures;if(W.length!==he.length||W[0]!==s.COLOR_ATTACHMENT0){for(let ge=0,He=he.length;ge<He;ge++)W[ge]=s.COLOR_ATTACHMENT0+ge;W.length=he.length,ee=!0}}else W[0]!==s.BACK&&(W[0]=s.BACK,ee=!0);ee&&s.drawBuffers(W)}function Fe(k){return _!==k?(s.useProgram(k),_=k,!0):!1}const Le={[ls]:s.FUNC_ADD,[jx]:s.FUNC_SUBTRACT,[Qx]:s.FUNC_REVERSE_SUBTRACT};Le[ey]=s.MIN,Le[ty]=s.MAX;const Me={[ny]:s.ZERO,[iy]:s.ONE,[ry]:s.SRC_COLOR,[Rh]:s.SRC_ALPHA,[uy]:s.SRC_ALPHA_SATURATE,[ly]:s.DST_COLOR,[oy]:s.DST_ALPHA,[sy]:s.ONE_MINUS_SRC_COLOR,[Ph]:s.ONE_MINUS_SRC_ALPHA,[cy]:s.ONE_MINUS_DST_COLOR,[ay]:s.ONE_MINUS_DST_ALPHA,[hy]:s.CONSTANT_COLOR,[fy]:s.ONE_MINUS_CONSTANT_COLOR,[dy]:s.CONSTANT_ALPHA,[py]:s.ONE_MINUS_CONSTANT_ALPHA};function O(k,Z,W,ee,he,ge,He,at,At,Ce){if(k===fr){g===!0&&(_e(s.BLEND),g=!1);return}if(g===!1&&(ie(s.BLEND),g=!0),k!==Jx){if(k!==p||Ce!==M){if((m!==ls||x!==ls)&&(s.blendEquation(s.FUNC_ADD),m=ls,x=ls),Ce)switch(k){case Mo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ri:s.blendFunc(s.ONE,s.ONE);break;case vp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xp:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Mo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ri:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case vp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xp:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}v=null,y=null,E=null,b=null,w.set(0,0,0),T=0,p=k,M=Ce}return}he=he||Z,ge=ge||W,He=He||ee,(Z!==m||he!==x)&&(s.blendEquationSeparate(Le[Z],Le[he]),m=Z,x=he),(W!==v||ee!==y||ge!==E||He!==b)&&(s.blendFuncSeparate(Me[W],Me[ee],Me[ge],Me[He]),v=W,y=ee,E=ge,b=He),(at.equals(w)===!1||At!==T)&&(s.blendColor(at.r,at.g,at.b,At),w.copy(at),T=At),p=k,M=!1}function Ne(k,Z){k.side===Nn?_e(s.CULL_FACE):ie(s.CULL_FACE);let W=k.side===Xn;Z&&(W=!W),De(W),k.blending===Mo&&k.transparent===!1?O(fr):O(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const ee=k.stencilWrite;a.setTest(ee),ee&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),be(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ie(s.SAMPLE_ALPHA_TO_COVERAGE):_e(s.SAMPLE_ALPHA_TO_COVERAGE)}function De(k){S!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),S=k)}function $(k){k!==$x?(ie(s.CULL_FACE),k!==A&&(k===_p?s.cullFace(s.BACK):k===Zx?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):_e(s.CULL_FACE),A=k}function ne(k){k!==L&&(B&&s.lineWidth(k),L=k)}function be(k,Z,W){k?(ie(s.POLYGON_OFFSET_FILL),(N!==Z||U!==W)&&(s.polygonOffset(Z,W),N=Z,U=W)):_e(s.POLYGON_OFFSET_FILL)}function ue(k){k?ie(s.SCISSOR_TEST):_e(s.SCISSOR_TEST)}function D(k){k===void 0&&(k=s.TEXTURE0+z-1),F!==k&&(s.activeTexture(k),F=k)}function C(k,Z,W){W===void 0&&(F===null?W=s.TEXTURE0+z-1:W=F);let ee=I[W];ee===void 0&&(ee={type:void 0,texture:void 0},I[W]=ee),(ee.type!==k||ee.texture!==Z)&&(F!==W&&(s.activeTexture(W),F=W),s.bindTexture(k,Z||ae[k]),ee.type=k,ee.texture=Z)}function H(){const k=I[F];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function oe(){try{s.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function G(){try{s.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{s.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function de(){try{s.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function me(){try{s.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xe(){try{s.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function qe(){try{s.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ce(){try{s.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ye(){try{s.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ke(){try{s.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function we(k){fe.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),fe.copy(k))}function se(k){K.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),K.copy(k))}function Ge(k,Z){let W=c.get(Z);W===void 0&&(W=new WeakMap,c.set(Z,W));let ee=W.get(k);ee===void 0&&(ee=s.getUniformBlockIndex(Z,k.name),W.set(k,ee))}function Ve(k,Z){const ee=c.get(Z).get(k);l.get(Z)!==ee&&(s.uniformBlockBinding(Z,ee,k.__bindingPointIndex),l.set(Z,ee))}function et(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},F=null,I={},h={},d=new WeakMap,f=[],_=null,g=!1,p=null,m=null,v=null,y=null,x=null,E=null,b=null,w=new nt(0,0,0),T=0,M=!1,S=null,A=null,L=null,N=null,U=null,fe.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:_e,bindFramebuffer:Se,drawBuffers:ve,useProgram:Fe,setBlending:O,setMaterial:Ne,setFlipSided:De,setCullFace:$,setLineWidth:ne,setPolygonOffset:be,setScissorTest:ue,activeTexture:D,bindTexture:C,unbindTexture:H,compressedTexImage2D:oe,compressedTexImage3D:G,texImage2D:ye,texImage3D:ke,updateUBOMapping:Ge,uniformBlockBinding:Ve,texStorage2D:qe,texStorage3D:ce,texSubImage2D:J,texSubImage3D:de,compressedTexSubImage2D:me,compressedTexSubImage3D:xe,scissor:we,viewport:se,reset:et}}function nE(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(D,C){return f?new OffscreenCanvas(D,C):Dc("canvas")}function g(D,C,H){let oe=1;const G=ue(D);if((G.width>H||G.height>H)&&(oe=H/Math.max(G.width,G.height)),oe<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const J=Math.floor(oe*G.width),de=Math.floor(oe*G.height);h===void 0&&(h=_(J,de));const me=C?_(J,de):h;return me.width=J,me.height=de,me.getContext("2d").drawImage(D,0,0,J,de),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+G.width+"x"+G.height+") to ("+J+"x"+de+")."),me}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+G.width+"x"+G.height+")."),D;return D}function p(D){return D.generateMipmaps}function m(D){s.generateMipmap(D)}function v(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(D,C,H,oe,G=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let J=C;if(C===s.RED&&(H===s.FLOAT&&(J=s.R32F),H===s.HALF_FLOAT&&(J=s.R16F),H===s.UNSIGNED_BYTE&&(J=s.R8)),C===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(J=s.R8UI),H===s.UNSIGNED_SHORT&&(J=s.R16UI),H===s.UNSIGNED_INT&&(J=s.R32UI),H===s.BYTE&&(J=s.R8I),H===s.SHORT&&(J=s.R16I),H===s.INT&&(J=s.R32I)),C===s.RG&&(H===s.FLOAT&&(J=s.RG32F),H===s.HALF_FLOAT&&(J=s.RG16F),H===s.UNSIGNED_BYTE&&(J=s.RG8)),C===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(J=s.RG8UI),H===s.UNSIGNED_SHORT&&(J=s.RG16UI),H===s.UNSIGNED_INT&&(J=s.RG32UI),H===s.BYTE&&(J=s.RG8I),H===s.SHORT&&(J=s.RG16I),H===s.INT&&(J=s.RG32I)),C===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(J=s.RGB8UI),H===s.UNSIGNED_SHORT&&(J=s.RGB16UI),H===s.UNSIGNED_INT&&(J=s.RGB32UI),H===s.BYTE&&(J=s.RGB8I),H===s.SHORT&&(J=s.RGB16I),H===s.INT&&(J=s.RGB32I)),C===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),H===s.UNSIGNED_INT&&(J=s.RGBA32UI),H===s.BYTE&&(J=s.RGBA8I),H===s.SHORT&&(J=s.RGBA16I),H===s.INT&&(J=s.RGBA32I)),C===s.RGB&&H===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),C===s.RGBA){const de=G?Pc:mt.getTransfer(oe);H===s.FLOAT&&(J=s.RGBA32F),H===s.HALF_FLOAT&&(J=s.RGBA16F),H===s.UNSIGNED_BYTE&&(J=de===wt?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(D,C){let H;return D?C===null||C===Ts||C===Fo?H=s.DEPTH24_STENCIL8:C===Vi?H=s.DEPTH32F_STENCIL8:C===$a&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ts||C===Fo?H=s.DEPTH_COMPONENT24:C===Vi?H=s.DEPTH_COMPONENT32F:C===$a&&(H=s.DEPTH_COMPONENT16),H}function E(D,C){return p(D)===!0||D.isFramebufferTexture&&D.minFilter!==ai&&D.minFilter!==Hi?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function b(D){const C=D.target;C.removeEventListener("dispose",b),T(C),C.isVideoTexture&&u.delete(C)}function w(D){const C=D.target;C.removeEventListener("dispose",w),S(C)}function T(D){const C=n.get(D);if(C.__webglInit===void 0)return;const H=D.source,oe=d.get(H);if(oe){const G=oe[C.__cacheKey];G.usedTimes--,G.usedTimes===0&&M(D),Object.keys(oe).length===0&&d.delete(H)}n.remove(D)}function M(D){const C=n.get(D);s.deleteTexture(C.__webglTexture);const H=D.source,oe=d.get(H);delete oe[C.__cacheKey],o.memory.textures--}function S(D){const C=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(C.__webglFramebuffer[oe]))for(let G=0;G<C.__webglFramebuffer[oe].length;G++)s.deleteFramebuffer(C.__webglFramebuffer[oe][G]);else s.deleteFramebuffer(C.__webglFramebuffer[oe]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[oe])}else{if(Array.isArray(C.__webglFramebuffer))for(let oe=0;oe<C.__webglFramebuffer.length;oe++)s.deleteFramebuffer(C.__webglFramebuffer[oe]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let oe=0;oe<C.__webglColorRenderbuffer.length;oe++)C.__webglColorRenderbuffer[oe]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[oe]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const H=D.textures;for(let oe=0,G=H.length;oe<G;oe++){const J=n.get(H[oe]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(H[oe])}n.remove(D)}let A=0;function L(){A=0}function N(){const D=A;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),A+=1,D}function U(D){const C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function z(D,C){const H=n.get(D);if(D.isVideoTexture&&ne(D),D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){const oe=D.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(H,D,C);return}}t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+C)}function B(D,C){const H=n.get(D);if(D.version>0&&H.__version!==D.version){K(H,D,C);return}t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+C)}function q(D,C){const H=n.get(D);if(D.version>0&&H.__version!==D.version){K(H,D,C);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+C)}function P(D,C){const H=n.get(D);if(D.version>0&&H.__version!==D.version){re(H,D,C);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+C)}const F={[kh]:s.REPEAT,[fs]:s.CLAMP_TO_EDGE,[Hh]:s.MIRRORED_REPEAT},I={[ai]:s.NEAREST,[_y]:s.NEAREST_MIPMAP_NEAREST,[fl]:s.NEAREST_MIPMAP_LINEAR,[Hi]:s.LINEAR,[mu]:s.LINEAR_MIPMAP_NEAREST,[ds]:s.LINEAR_MIPMAP_LINEAR},Q={[Sy]:s.NEVER,[Ay]:s.ALWAYS,[My]:s.LESS,[Y0]:s.LEQUAL,[by]:s.EQUAL,[Ty]:s.GEQUAL,[wy]:s.GREATER,[Ey]:s.NOTEQUAL};function le(D,C){if(C.type===Vi&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Hi||C.magFilter===mu||C.magFilter===fl||C.magFilter===ds||C.minFilter===Hi||C.minFilter===mu||C.minFilter===fl||C.minFilter===ds)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,F[C.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,F[C.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,F[C.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,I[C.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,I[C.minFilter]),C.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,Q[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===ai||C.minFilter!==fl&&C.minFilter!==ds||C.type===Vi&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function fe(D,C){let H=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",b));const oe=C.source;let G=d.get(oe);G===void 0&&(G={},d.set(oe,G));const J=U(C);if(J!==D.__cacheKey){G[J]===void 0&&(G[J]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),G[J].usedTimes++;const de=G[D.__cacheKey];de!==void 0&&(G[D.__cacheKey].usedTimes--,de.usedTimes===0&&M(C)),D.__cacheKey=J,D.__webglTexture=G[J].texture}return H}function K(D,C,H){let oe=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(oe=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(oe=s.TEXTURE_3D);const G=fe(D,C),J=C.source;t.bindTexture(oe,D.__webglTexture,s.TEXTURE0+H);const de=n.get(J);if(J.version!==de.__version||G===!0){t.activeTexture(s.TEXTURE0+H);const me=mt.getPrimaries(mt.workingColorSpace),xe=C.colorSpace===Tr?null:mt.getPrimaries(C.colorSpace),qe=C.colorSpace===Tr||me===xe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let ce=g(C.image,!1,i.maxTextureSize);ce=be(C,ce);const ye=r.convert(C.format,C.colorSpace),ke=r.convert(C.type);let we=y(C.internalFormat,ye,ke,C.colorSpace,C.isVideoTexture);le(oe,C);let se;const Ge=C.mipmaps,Ve=C.isVideoTexture!==!0,et=de.__version===void 0||G===!0,k=J.dataReady,Z=E(C,ce);if(C.isDepthTexture)we=x(C.format===zo,C.type),et&&(Ve?t.texStorage2D(s.TEXTURE_2D,1,we,ce.width,ce.height):t.texImage2D(s.TEXTURE_2D,0,we,ce.width,ce.height,0,ye,ke,null));else if(C.isDataTexture)if(Ge.length>0){Ve&&et&&t.texStorage2D(s.TEXTURE_2D,Z,we,Ge[0].width,Ge[0].height);for(let W=0,ee=Ge.length;W<ee;W++)se=Ge[W],Ve?k&&t.texSubImage2D(s.TEXTURE_2D,W,0,0,se.width,se.height,ye,ke,se.data):t.texImage2D(s.TEXTURE_2D,W,we,se.width,se.height,0,ye,ke,se.data);C.generateMipmaps=!1}else Ve?(et&&t.texStorage2D(s.TEXTURE_2D,Z,we,ce.width,ce.height),k&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ce.width,ce.height,ye,ke,ce.data)):t.texImage2D(s.TEXTURE_2D,0,we,ce.width,ce.height,0,ye,ke,ce.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Ve&&et&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Z,we,Ge[0].width,Ge[0].height,ce.depth);for(let W=0,ee=Ge.length;W<ee;W++)if(se=Ge[W],C.format!==Pi)if(ye!==null)if(Ve){if(k)if(C.layerUpdates.size>0){const he=em(se.width,se.height,C.format,C.type);for(const ge of C.layerUpdates){const He=se.data.subarray(ge*he/se.data.BYTES_PER_ELEMENT,(ge+1)*he/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,ge,se.width,se.height,1,ye,He)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,se.width,se.height,ce.depth,ye,se.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,we,se.width,se.height,ce.depth,0,se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?k&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,se.width,se.height,ce.depth,ye,ke,se.data):t.texImage3D(s.TEXTURE_2D_ARRAY,W,we,se.width,se.height,ce.depth,0,ye,ke,se.data)}else{Ve&&et&&t.texStorage2D(s.TEXTURE_2D,Z,we,Ge[0].width,Ge[0].height);for(let W=0,ee=Ge.length;W<ee;W++)se=Ge[W],C.format!==Pi?ye!==null?Ve?k&&t.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,se.width,se.height,ye,se.data):t.compressedTexImage2D(s.TEXTURE_2D,W,we,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?k&&t.texSubImage2D(s.TEXTURE_2D,W,0,0,se.width,se.height,ye,ke,se.data):t.texImage2D(s.TEXTURE_2D,W,we,se.width,se.height,0,ye,ke,se.data)}else if(C.isDataArrayTexture)if(Ve){if(et&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Z,we,ce.width,ce.height,ce.depth),k)if(C.layerUpdates.size>0){const W=em(ce.width,ce.height,C.format,C.type);for(const ee of C.layerUpdates){const he=ce.data.subarray(ee*W/ce.data.BYTES_PER_ELEMENT,(ee+1)*W/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ee,ce.width,ce.height,1,ye,ke,he)}C.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,ye,ke,ce.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,we,ce.width,ce.height,ce.depth,0,ye,ke,ce.data);else if(C.isData3DTexture)Ve?(et&&t.texStorage3D(s.TEXTURE_3D,Z,we,ce.width,ce.height,ce.depth),k&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,ye,ke,ce.data)):t.texImage3D(s.TEXTURE_3D,0,we,ce.width,ce.height,ce.depth,0,ye,ke,ce.data);else if(C.isFramebufferTexture){if(et)if(Ve)t.texStorage2D(s.TEXTURE_2D,Z,we,ce.width,ce.height);else{let W=ce.width,ee=ce.height;for(let he=0;he<Z;he++)t.texImage2D(s.TEXTURE_2D,he,we,W,ee,0,ye,ke,null),W>>=1,ee>>=1}}else if(Ge.length>0){if(Ve&&et){const W=ue(Ge[0]);t.texStorage2D(s.TEXTURE_2D,Z,we,W.width,W.height)}for(let W=0,ee=Ge.length;W<ee;W++)se=Ge[W],Ve?k&&t.texSubImage2D(s.TEXTURE_2D,W,0,0,ye,ke,se):t.texImage2D(s.TEXTURE_2D,W,we,ye,ke,se);C.generateMipmaps=!1}else if(Ve){if(et){const W=ue(ce);t.texStorage2D(s.TEXTURE_2D,Z,we,W.width,W.height)}k&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ye,ke,ce)}else t.texImage2D(s.TEXTURE_2D,0,we,ye,ke,ce);p(C)&&m(oe),de.__version=J.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function re(D,C,H){if(C.image.length!==6)return;const oe=fe(D,C),G=C.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+H);const J=n.get(G);if(G.version!==J.__version||oe===!0){t.activeTexture(s.TEXTURE0+H);const de=mt.getPrimaries(mt.workingColorSpace),me=C.colorSpace===Tr?null:mt.getPrimaries(C.colorSpace),xe=C.colorSpace===Tr||de===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);const qe=C.isCompressedTexture||C.image[0].isCompressedTexture,ce=C.image[0]&&C.image[0].isDataTexture,ye=[];for(let ee=0;ee<6;ee++)!qe&&!ce?ye[ee]=g(C.image[ee],!0,i.maxCubemapSize):ye[ee]=ce?C.image[ee].image:C.image[ee],ye[ee]=be(C,ye[ee]);const ke=ye[0],we=r.convert(C.format,C.colorSpace),se=r.convert(C.type),Ge=y(C.internalFormat,we,se,C.colorSpace),Ve=C.isVideoTexture!==!0,et=J.__version===void 0||oe===!0,k=G.dataReady;let Z=E(C,ke);le(s.TEXTURE_CUBE_MAP,C);let W;if(qe){Ve&&et&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Z,Ge,ke.width,ke.height);for(let ee=0;ee<6;ee++){W=ye[ee].mipmaps;for(let he=0;he<W.length;he++){const ge=W[he];C.format!==Pi?we!==null?Ve?k&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,he,0,0,ge.width,ge.height,we,ge.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,he,Ge,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?k&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,he,0,0,ge.width,ge.height,we,se,ge.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,he,Ge,ge.width,ge.height,0,we,se,ge.data)}}}else{if(W=C.mipmaps,Ve&&et){W.length>0&&Z++;const ee=ue(ye[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Z,Ge,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ce){Ve?k&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ye[ee].width,ye[ee].height,we,se,ye[ee].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ge,ye[ee].width,ye[ee].height,0,we,se,ye[ee].data);for(let he=0;he<W.length;he++){const He=W[he].image[ee].image;Ve?k&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,he+1,0,0,He.width,He.height,we,se,He.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,he+1,Ge,He.width,He.height,0,we,se,He.data)}}else{Ve?k&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,we,se,ye[ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ge,we,se,ye[ee]);for(let he=0;he<W.length;he++){const ge=W[he];Ve?k&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,he+1,0,0,we,se,ge.image[ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,he+1,Ge,we,se,ge.image[ee])}}}p(C)&&m(s.TEXTURE_CUBE_MAP),J.__version=G.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function ae(D,C,H,oe,G,J){const de=r.convert(H.format,H.colorSpace),me=r.convert(H.type),xe=y(H.internalFormat,de,me,H.colorSpace),qe=n.get(C),ce=n.get(H);if(ce.__renderTarget=C,!qe.__hasExternalTextures){const ye=Math.max(1,C.width>>J),ke=Math.max(1,C.height>>J);G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?t.texImage3D(G,J,xe,ye,ke,C.depth,0,de,me,null):t.texImage2D(G,J,xe,ye,ke,0,de,me,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),$(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,oe,G,ce.__webglTexture,0,De(C)):(G===s.TEXTURE_2D||G>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,oe,G,ce.__webglTexture,J),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ie(D,C,H){if(s.bindRenderbuffer(s.RENDERBUFFER,D),C.depthBuffer){const oe=C.depthTexture,G=oe&&oe.isDepthTexture?oe.type:null,J=x(C.stencilBuffer,G),de=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=De(C);$(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me,J,C.width,C.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,me,J,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,J,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,D)}else{const oe=C.textures;for(let G=0;G<oe.length;G++){const J=oe[G],de=r.convert(J.format,J.colorSpace),me=r.convert(J.type),xe=y(J.internalFormat,de,me,J.colorSpace),qe=De(C);H&&$(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,qe,xe,C.width,C.height):$(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qe,xe,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,xe,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function _e(D,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const oe=n.get(C.depthTexture);oe.__renderTarget=C,(!oe.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),z(C.depthTexture,0);const G=oe.__webglTexture,J=De(C);if(C.depthTexture.format===bo)$(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,G,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,G,0);else if(C.depthTexture.format===zo)$(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,G,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,G,0);else throw new Error("Unknown depthTexture format")}function Se(D){const C=n.get(D),H=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){const oe=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),oe){const G=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,oe.removeEventListener("dispose",G)};oe.addEventListener("dispose",G),C.__depthDisposeCallback=G}C.__boundDepthTexture=oe}if(D.depthTexture&&!C.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");_e(C.__webglFramebuffer,D)}else if(H){C.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[oe]),C.__webglDepthbuffer[oe]===void 0)C.__webglDepthbuffer[oe]=s.createRenderbuffer(),ie(C.__webglDepthbuffer[oe],D,!1);else{const G=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=C.__webglDepthbuffer[oe];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,G,s.RENDERBUFFER,J)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),ie(C.__webglDepthbuffer,D,!1);else{const oe=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,G=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,G),s.framebufferRenderbuffer(s.FRAMEBUFFER,oe,s.RENDERBUFFER,G)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ve(D,C,H){const oe=n.get(D);C!==void 0&&ae(oe.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Se(D)}function Fe(D){const C=D.texture,H=n.get(D),oe=n.get(C);D.addEventListener("dispose",w);const G=D.textures,J=D.isWebGLCubeRenderTarget===!0,de=G.length>1;if(de||(oe.__webglTexture===void 0&&(oe.__webglTexture=s.createTexture()),oe.__version=C.version,o.memory.textures++),J){H.__webglFramebuffer=[];for(let me=0;me<6;me++)if(C.mipmaps&&C.mipmaps.length>0){H.__webglFramebuffer[me]=[];for(let xe=0;xe<C.mipmaps.length;xe++)H.__webglFramebuffer[me][xe]=s.createFramebuffer()}else H.__webglFramebuffer[me]=s.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){H.__webglFramebuffer=[];for(let me=0;me<C.mipmaps.length;me++)H.__webglFramebuffer[me]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(de)for(let me=0,xe=G.length;me<xe;me++){const qe=n.get(G[me]);qe.__webglTexture===void 0&&(qe.__webglTexture=s.createTexture(),o.memory.textures++)}if(D.samples>0&&$(D)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let me=0;me<G.length;me++){const xe=G[me];H.__webglColorRenderbuffer[me]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[me]);const qe=r.convert(xe.format,xe.colorSpace),ce=r.convert(xe.type),ye=y(xe.internalFormat,qe,ce,xe.colorSpace,D.isXRRenderTarget===!0),ke=De(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,ke,ye,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,H.__webglColorRenderbuffer[me])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),ie(H.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){t.bindTexture(s.TEXTURE_CUBE_MAP,oe.__webglTexture),le(s.TEXTURE_CUBE_MAP,C);for(let me=0;me<6;me++)if(C.mipmaps&&C.mipmaps.length>0)for(let xe=0;xe<C.mipmaps.length;xe++)ae(H.__webglFramebuffer[me][xe],D,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,xe);else ae(H.__webglFramebuffer[me],D,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);p(C)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(de){for(let me=0,xe=G.length;me<xe;me++){const qe=G[me],ce=n.get(qe);t.bindTexture(s.TEXTURE_2D,ce.__webglTexture),le(s.TEXTURE_2D,qe),ae(H.__webglFramebuffer,D,qe,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,0),p(qe)&&m(s.TEXTURE_2D)}t.unbindTexture()}else{let me=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(me=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(me,oe.__webglTexture),le(me,C),C.mipmaps&&C.mipmaps.length>0)for(let xe=0;xe<C.mipmaps.length;xe++)ae(H.__webglFramebuffer[xe],D,C,s.COLOR_ATTACHMENT0,me,xe);else ae(H.__webglFramebuffer,D,C,s.COLOR_ATTACHMENT0,me,0);p(C)&&m(me),t.unbindTexture()}D.depthBuffer&&Se(D)}function Le(D){const C=D.textures;for(let H=0,oe=C.length;H<oe;H++){const G=C[H];if(p(G)){const J=v(D),de=n.get(G).__webglTexture;t.bindTexture(J,de),m(J),t.unbindTexture()}}}const Me=[],O=[];function Ne(D){if(D.samples>0){if($(D)===!1){const C=D.textures,H=D.width,oe=D.height;let G=s.COLOR_BUFFER_BIT;const J=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=n.get(D),me=C.length>1;if(me)for(let xe=0;xe<C.length;xe++)t.bindFramebuffer(s.FRAMEBUFFER,de.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,de.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let xe=0;xe<C.length;xe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(G|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(G|=s.STENCIL_BUFFER_BIT)),me){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,de.__webglColorRenderbuffer[xe]);const qe=n.get(C[xe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,qe,0)}s.blitFramebuffer(0,0,H,oe,0,0,H,oe,G,s.NEAREST),l===!0&&(Me.length=0,O.length=0,Me.push(s.COLOR_ATTACHMENT0+xe),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Me.push(J),O.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,O)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Me))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),me)for(let xe=0;xe<C.length;xe++){t.bindFramebuffer(s.FRAMEBUFFER,de.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,de.__webglColorRenderbuffer[xe]);const qe=n.get(C[xe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,de.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.TEXTURE_2D,qe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const C=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function De(D){return Math.min(i.maxSamples,D.samples)}function $(D){const C=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ne(D){const C=o.render.frame;u.get(D)!==C&&(u.set(D,C),D.update())}function be(D,C){const H=D.colorSpace,oe=D.format,G=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||H!==Bo&&H!==Tr&&(mt.getTransfer(H)===wt?(oe!==Pi||G!==_r)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),C}function ue(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=L,this.setTexture2D=z,this.setTexture2DArray=B,this.setTexture3D=q,this.setTextureCube=P,this.rebindTextures=ve,this.setupRenderTarget=Fe,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=$}function iE(s,e){function t(n,i=Tr){let r;const o=mt.getTransfer(i);if(n===_r)return s.UNSIGNED_BYTE;if(n===id)return s.UNSIGNED_SHORT_4_4_4_4;if(n===rd)return s.UNSIGNED_SHORT_5_5_5_1;if(n===B0)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===F0)return s.BYTE;if(n===z0)return s.SHORT;if(n===$a)return s.UNSIGNED_SHORT;if(n===nd)return s.INT;if(n===Ts)return s.UNSIGNED_INT;if(n===Vi)return s.FLOAT;if(n===dr)return s.HALF_FLOAT;if(n===k0)return s.ALPHA;if(n===H0)return s.RGB;if(n===Pi)return s.RGBA;if(n===V0)return s.LUMINANCE;if(n===G0)return s.LUMINANCE_ALPHA;if(n===bo)return s.DEPTH_COMPONENT;if(n===zo)return s.DEPTH_STENCIL;if(n===sd)return s.RED;if(n===od)return s.RED_INTEGER;if(n===W0)return s.RG;if(n===ad)return s.RG_INTEGER;if(n===ld)return s.RGBA_INTEGER;if(n===ac||n===lc||n===cc||n===uc)if(o===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ac)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ac)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vh||n===Gh||n===Wh||n===Xh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qh||n===Yh||n===$h)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qh||n===Yh)return o===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$h)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zh||n===Kh||n===Jh||n===jh||n===Qh||n===ef||n===tf||n===nf||n===rf||n===sf||n===of||n===af||n===lf||n===cf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ef)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tf)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nf)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rf)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sf)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===of)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===af)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lf)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cf)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hc||n===uf||n===hf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===hc)return o===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===X0||n===ff||n===df||n===pf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===hc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ff)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===df)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fo?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const rE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sE=`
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

}`;class oE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Mn,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new yn({vertexShader:rE,fragmentShader:sE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new Wr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class aE extends Wo{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,_=null;const g=new oE,p=t.getContextAttributes();let m=null,v=null;const y=[],x=[],E=new Ae;let b=null;const w=new ti;w.viewport=new Xt;const T=new ti;T.viewport=new Xt;const M=[w,T],S=new AS;let A=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let re=y[K];return re===void 0&&(re=new Ou,y[K]=re),re.getTargetRaySpace()},this.getControllerGrip=function(K){let re=y[K];return re===void 0&&(re=new Ou,y[K]=re),re.getGripSpace()},this.getHand=function(K){let re=y[K];return re===void 0&&(re=new Ou,y[K]=re),re.getHandSpace()};function N(K){const re=x.indexOf(K.inputSource);if(re===-1)return;const ae=y[re];ae!==void 0&&(ae.update(K.inputSource,K.frame,c||o),ae.dispatchEvent({type:K.type,data:K.inputSource}))}function U(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",z);for(let K=0;K<y.length;K++){const re=x[K];re!==null&&(x[K]=null,y[K].disconnect(re))}A=null,L=null,g.reset(),e.setRenderTarget(m),f=null,d=null,h=null,i=null,v=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",U),i.addEventListener("inputsourceschange",z),p.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(E),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,ie=null,_e=null;p.depth&&(_e=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=p.stencil?zo:bo,ie=p.stencil?Fo:Ts);const Se={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};h=new XRWebGLBinding(i,t),d=h.createProjectionLayer(Se),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Di(d.textureWidth,d.textureHeight,{format:Pi,type:_r,depthTexture:new l_(d.textureWidth,d.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ae={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ae),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Di(f.framebufferWidth,f.framebufferHeight,{format:Pi,type:_r,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),fe.setContext(i),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(K){for(let re=0;re<K.removed.length;re++){const ae=K.removed[re],ie=x.indexOf(ae);ie>=0&&(x[ie]=null,y[ie].disconnect(ae))}for(let re=0;re<K.added.length;re++){const ae=K.added[re];let ie=x.indexOf(ae);if(ie===-1){for(let Se=0;Se<y.length;Se++)if(Se>=x.length){x.push(ae),ie=Se;break}else if(x[Se]===null){x[Se]=ae,ie=Se;break}if(ie===-1)break}const _e=y[ie];_e&&_e.connect(ae)}}const B=new V,q=new V;function P(K,re,ae){B.setFromMatrixPosition(re.matrixWorld),q.setFromMatrixPosition(ae.matrixWorld);const ie=B.distanceTo(q),_e=re.projectionMatrix.elements,Se=ae.projectionMatrix.elements,ve=_e[14]/(_e[10]-1),Fe=_e[14]/(_e[10]+1),Le=(_e[9]+1)/_e[5],Me=(_e[9]-1)/_e[5],O=(_e[8]-1)/_e[0],Ne=(Se[8]+1)/Se[0],De=ve*O,$=ve*Ne,ne=ie/(-O+Ne),be=ne*-O;if(re.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(be),K.translateZ(ne),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),_e[10]===-1)K.projectionMatrix.copy(re.projectionMatrix),K.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const ue=ve+ne,D=Fe+ne,C=De-be,H=$+(ie-be),oe=Le*Fe/D*ue,G=Me*Fe/D*ue;K.projectionMatrix.makePerspective(C,H,oe,G,ue,D),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function F(K,re){re===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(re.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let re=K.near,ae=K.far;g.texture!==null&&(g.depthNear>0&&(re=g.depthNear),g.depthFar>0&&(ae=g.depthFar)),S.near=T.near=w.near=re,S.far=T.far=w.far=ae,(A!==S.near||L!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),A=S.near,L=S.far),w.layers.mask=K.layers.mask|2,T.layers.mask=K.layers.mask|4,S.layers.mask=w.layers.mask|T.layers.mask;const ie=K.parent,_e=S.cameras;F(S,ie);for(let Se=0;Se<_e.length;Se++)F(_e[Se],ie);_e.length===2?P(S,w,T):S.projectionMatrix.copy(w.projectionMatrix),I(K,S,ie)};function I(K,re,ae){ae===null?K.matrix.copy(re.matrixWorld):(K.matrix.copy(ae.matrixWorld),K.matrix.invert(),K.matrix.multiply(re.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(re.projectionMatrix),K.projectionMatrixInverse.copy(re.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=gf*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(S)};let Q=null;function le(K,re){if(u=re.getViewerPose(c||o),_=re,u!==null){const ae=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let ie=!1;ae.length!==S.cameras.length&&(S.cameras.length=0,ie=!0);for(let ve=0;ve<ae.length;ve++){const Fe=ae[ve];let Le=null;if(f!==null)Le=f.getViewport(Fe);else{const O=h.getViewSubImage(d,Fe);Le=O.viewport,ve===0&&(e.setRenderTargetTextures(v,O.colorTexture,d.ignoreDepthValues?void 0:O.depthStencilTexture),e.setRenderTarget(v))}let Me=M[ve];Me===void 0&&(Me=new ti,Me.layers.enable(ve),Me.viewport=new Xt,M[ve]=Me),Me.matrix.fromArray(Fe.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(Fe.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(Le.x,Le.y,Le.width,Le.height),ve===0&&(S.matrix.copy(Me.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ie===!0&&S.cameras.push(Me)}const _e=i.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&h){const ve=h.getDepthInformation(ae[0]);ve&&ve.isValid&&ve.texture&&g.init(e,ve,i.renderState)}}for(let ae=0;ae<y.length;ae++){const ie=x[ae],_e=y[ae];ie!==null&&_e!==void 0&&_e.update(ie,re,c||o)}Q&&Q(K,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),_=null}const fe=new m_;fe.setAnimationLoop(le),this.setAnimationLoop=function(K){Q=K},this.dispose=function(){}}}const ts=new qi,lE=new Tt;function cE(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,e_(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,v,y,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),_(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),g(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,v,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Xn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Xn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const v=e.get(m),y=v.envMap,x=v.envMapRotation;y&&(p.envMap.value=y,ts.copy(x),ts.x*=-1,ts.y*=-1,ts.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),p.envMapRotation.value.setFromMatrix4(lE.makeRotationFromEuler(ts)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=y*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){const v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function uE(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){const x=y.program;n.uniformBlockBinding(v,x)}function c(v,y){let x=i[v.id];x===void 0&&(_(v),x=u(v),i[v.id]=x,v.addEventListener("dispose",p));const E=y.program;n.updateUBOMapping(v,E);const b=e.render.frame;r[v.id]!==b&&(d(v),r[v.id]=b)}function u(v){const y=h();v.__bindingPointIndex=y;const x=s.createBuffer(),E=v.__size,b=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,E,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,x),x}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const y=i[v.id],x=v.uniforms,E=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let b=0,w=x.length;b<w;b++){const T=Array.isArray(x[b])?x[b]:[x[b]];for(let M=0,S=T.length;M<S;M++){const A=T[M];if(f(A,b,M,E)===!0){const L=A.__offset,N=Array.isArray(A.value)?A.value:[A.value];let U=0;for(let z=0;z<N.length;z++){const B=N[z],q=g(B);typeof B=="number"||typeof B=="boolean"?(A.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,L+U,A.__data)):B.isMatrix3?(A.__data[0]=B.elements[0],A.__data[1]=B.elements[1],A.__data[2]=B.elements[2],A.__data[3]=0,A.__data[4]=B.elements[3],A.__data[5]=B.elements[4],A.__data[6]=B.elements[5],A.__data[7]=0,A.__data[8]=B.elements[6],A.__data[9]=B.elements[7],A.__data[10]=B.elements[8],A.__data[11]=0):(B.toArray(A.__data,U),U+=q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,A.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,y,x,E){const b=v.value,w=y+"_"+x;if(E[w]===void 0)return typeof b=="number"||typeof b=="boolean"?E[w]=b:E[w]=b.clone(),!0;{const T=E[w];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return E[w]=b,!0}else if(T.equals(b)===!1)return T.copy(b),!0}return!1}function _(v){const y=v.uniforms;let x=0;const E=16;for(let w=0,T=y.length;w<T;w++){const M=Array.isArray(y[w])?y[w]:[y[w]];for(let S=0,A=M.length;S<A;S++){const L=M[S],N=Array.isArray(L.value)?L.value:[L.value];for(let U=0,z=N.length;U<z;U++){const B=N[U],q=g(B),P=x%E,F=P%q.boundary,I=P+F;x+=F,I!==0&&E-I<q.storage&&(x+=E-I),L.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=q.storage}}}const b=x%E;return b>0&&(x+=E-b),v.__size=x,v.__cache={},this}function g(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function p(v){const y=v.target;y.removeEventListener("dispose",p);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function m(){for(const v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:l,update:c,dispose:m}}class y_{constructor(e={}){const{canvas:t=Ry(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const _=new Uint32Array(4),g=new Int32Array(4);let p=null,m=null;const v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=gi,this.toneMapping=Fr,this.toneMappingExposure=1;const x=this;let E=!1,b=0,w=0,T=null,M=-1,S=null;const A=new Xt,L=new Xt;let N=null;const U=new nt(0);let z=0,B=t.width,q=t.height,P=1,F=null,I=null;const Q=new Xt(0,0,B,q),le=new Xt(0,0,B,q);let fe=!1;const K=new s_;let re=!1,ae=!1;this.transmissionResolutionScale=1;const ie=new Tt,_e=new Tt,Se=new V,ve=new Xt,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Le=!1;function Me(){return T===null?P:1}let O=n;function Ne(R,Y){return t.getContext(R,Y)}try{const R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${td}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",ge,!1),O===null){const Y="webgl2";if(O=Ne(Y,R),O===null)throw Ne(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let De,$,ne,be,ue,D,C,H,oe,G,J,de,me,xe,qe,ce,ye,ke,we,se,Ge,Ve,et,k;function Z(){De=new Sb(O),De.init(),Ve=new iE(O,De),$=new pb(O,De,e,Ve),ne=new tE(O,De),$.reverseDepthBuffer&&d&&ne.buffers.depth.setReversed(!0),be=new wb(O),ue=new Vw,D=new nE(O,De,ne,ue,$,Ve,be),C=new gb(x),H=new yb(x),oe=new PS(O),et=new fb(O,oe),G=new Mb(O,oe,be,et),J=new Tb(O,G,oe,be),we=new Eb(O,$,D),ce=new mb(ue),de=new Hw(x,C,H,De,$,et,ce),me=new cE(x,ue),xe=new Ww,qe=new Kw(De),ke=new hb(x,C,H,ne,J,f,l),ye=new Qw(x,J,$),k=new uE(O,be,$,ne),se=new db(O,De,be),Ge=new bb(O,De,be),be.programs=de.programs,x.capabilities=$,x.extensions=De,x.properties=ue,x.renderLists=xe,x.shadowMap=ye,x.state=ne,x.info=be}Z();const W=new aE(x,O);this.xr=W,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const R=De.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=De.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(R){R!==void 0&&(P=R,this.setSize(B,q,!1))},this.getSize=function(R){return R.set(B,q)},this.setSize=function(R,Y,te=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=R,q=Y,t.width=Math.floor(R*P),t.height=Math.floor(Y*P),te===!0&&(t.style.width=R+"px",t.style.height=Y+"px"),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(B*P,q*P).floor()},this.setDrawingBufferSize=function(R,Y,te){B=R,q=Y,P=te,t.width=Math.floor(R*te),t.height=Math.floor(Y*te),this.setViewport(0,0,R,Y)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(Q)},this.setViewport=function(R,Y,te,j){R.isVector4?Q.set(R.x,R.y,R.z,R.w):Q.set(R,Y,te,j),ne.viewport(A.copy(Q).multiplyScalar(P).round())},this.getScissor=function(R){return R.copy(le)},this.setScissor=function(R,Y,te,j){R.isVector4?le.set(R.x,R.y,R.z,R.w):le.set(R,Y,te,j),ne.scissor(L.copy(le).multiplyScalar(P).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(R){ne.setScissorTest(fe=R)},this.setOpaqueSort=function(R){F=R},this.setTransparentSort=function(R){I=R},this.getClearColor=function(R){return R.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(R=!0,Y=!0,te=!0){let j=0;if(R){let X=!1;if(T!==null){const pe=T.texture.format;X=pe===ld||pe===ad||pe===od}if(X){const pe=T.texture.type,Re=pe===_r||pe===Ts||pe===$a||pe===Fo||pe===id||pe===rd,Ue=ke.getClearColor(),Ie=ke.getClearAlpha(),Xe=Ue.r,Ke=Ue.g,We=Ue.b;Re?(_[0]=Xe,_[1]=Ke,_[2]=We,_[3]=Ie,O.clearBufferuiv(O.COLOR,0,_)):(g[0]=Xe,g[1]=Ke,g[2]=We,g[3]=Ie,O.clearBufferiv(O.COLOR,0,g))}else j|=O.COLOR_BUFFER_BIT}Y&&(j|=O.DEPTH_BUFFER_BIT),te&&(j|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),ke.dispose(),xe.dispose(),qe.dispose(),ue.dispose(),C.dispose(),H.dispose(),J.dispose(),et.dispose(),k.dispose(),de.dispose(),W.dispose(),W.removeEventListener("sessionstart",Ee),W.removeEventListener("sessionend",$e),Te.stop()};function ee(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const R=be.autoReset,Y=ye.enabled,te=ye.autoUpdate,j=ye.needsUpdate,X=ye.type;Z(),be.autoReset=R,ye.enabled=Y,ye.autoUpdate=te,ye.needsUpdate=j,ye.type=X}function ge(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function He(R){const Y=R.target;Y.removeEventListener("dispose",He),at(Y)}function at(R){At(R),ue.remove(R)}function At(R){const Y=ue.get(R).programs;Y!==void 0&&(Y.forEach(function(te){de.releaseProgram(te)}),R.isShaderMaterial&&de.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,te,j,X,pe){Y===null&&(Y=Fe);const Re=X.isMesh&&X.matrixWorld.determinant()<0,Ue=Yn(R,Y,te,j,X);ne.setMaterial(j,Re);let Ie=te.index,Xe=1;if(j.wireframe===!0){if(Ie=G.getWireframeAttribute(te),Ie===void 0)return;Xe=2}const Ke=te.drawRange,We=te.attributes.position;let rt=Ke.start*Xe,yt=(Ke.start+Ke.count)*Xe;pe!==null&&(rt=Math.max(rt,pe.start*Xe),yt=Math.min(yt,(pe.start+pe.count)*Xe)),Ie!==null?(rt=Math.max(rt,0),yt=Math.min(yt,Ie.count)):We!=null&&(rt=Math.max(rt,0),yt=Math.min(yt,We.count));const Yt=yt-rt;if(Yt<0||Yt===1/0)return;et.setup(X,j,Ue,te,Ie);let Ht,gt=se;if(Ie!==null&&(Ht=oe.get(Ie),gt=Ge,gt.setIndex(Ht)),X.isMesh)j.wireframe===!0?(ne.setLineWidth(j.wireframeLinewidth*Me()),gt.setMode(O.LINES)):gt.setMode(O.TRIANGLES);else if(X.isLine){let Ze=j.linewidth;Ze===void 0&&(Ze=1),ne.setLineWidth(Ze*Me()),X.isLineSegments?gt.setMode(O.LINES):X.isLineLoop?gt.setMode(O.LINE_LOOP):gt.setMode(O.LINE_STRIP)}else X.isPoints?gt.setMode(O.POINTS):X.isSprite&&gt.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ss("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(De.get("WEBGL_multi_draw"))gt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Ze=X._multiDrawStarts,cn=X._multiDrawCounts,St=X._multiDrawCount,wi=Ie?oe.get(Ie).bytesPerElement:1,Is=ue.get(j).currentProgram.getUniforms();for(let $n=0;$n<St;$n++)Is.setValue(O,"_gl_DrawID",$n),gt.render(Ze[$n]/wi,cn[$n])}else if(X.isInstancedMesh)gt.renderInstances(rt,Yt,X.count);else if(te.isInstancedBufferGeometry){const Ze=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,cn=Math.min(te.instanceCount,Ze);gt.renderInstances(rt,Yt,cn)}else gt.render(rt,Yt)};function Ce(R,Y,te){R.transparent===!0&&R.side===Nn&&R.forceSinglePass===!1?(R.side=Xn,R.needsUpdate=!0,je(R,Y,te),R.side=Gr,R.needsUpdate=!0,je(R,Y,te),R.side=Nn):je(R,Y,te)}this.compile=function(R,Y,te=null){te===null&&(te=R),m=qe.get(te),m.init(Y),y.push(m),te.traverseVisible(function(X){X.isLight&&X.layers.test(Y.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),R!==te&&R.traverseVisible(function(X){X.isLight&&X.layers.test(Y.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights();const j=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const pe=X.material;if(pe)if(Array.isArray(pe))for(let Re=0;Re<pe.length;Re++){const Ue=pe[Re];Ce(Ue,te,X),j.add(Ue)}else Ce(pe,te,X),j.add(pe)}),m=y.pop(),j},this.compileAsync=function(R,Y,te=null){const j=this.compile(R,Y,te);return new Promise(X=>{function pe(){if(j.forEach(function(Re){ue.get(Re).currentProgram.isReady()&&j.delete(Re)}),j.size===0){X(R);return}setTimeout(pe,10)}De.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let ze=null;function Je(R){ze&&ze(R)}function Ee(){Te.stop()}function $e(){Te.start()}const Te=new m_;Te.setAnimationLoop(Je),typeof self<"u"&&Te.setContext(self),this.setAnimationLoop=function(R){ze=R,W.setAnimationLoop(R),R===null?Te.stop():Te.start()},W.addEventListener("sessionstart",Ee),W.addEventListener("sessionend",$e),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(Y),Y=W.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,Y,T),m=qe.get(R,y.length),m.init(Y),y.push(m),_e.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),K.setFromProjectionMatrix(_e),ae=this.localClippingEnabled,re=ce.init(this.clippingPlanes,ae),p=xe.get(R,v.length),p.init(),v.push(p),W.enabled===!0&&W.isPresenting===!0){const pe=x.xr.getDepthSensingMesh();pe!==null&&Ye(pe,Y,-1/0,x.sortObjects)}Ye(R,Y,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(F,I),Le=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Le&&ke.addToRenderList(p,R),this.info.render.frame++,re===!0&&ce.beginShadows();const te=m.state.shadowsArray;ye.render(te,R,Y),re===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=p.opaque,X=p.transmissive;if(m.setupLights(),Y.isArrayCamera){const pe=Y.cameras;if(X.length>0)for(let Re=0,Ue=pe.length;Re<Ue;Re++){const Ie=pe[Re];it(j,X,R,Ie)}Le&&ke.render(R);for(let Re=0,Ue=pe.length;Re<Ue;Re++){const Ie=pe[Re];vt(p,R,Ie,Ie.viewport)}}else X.length>0&&it(j,X,R,Y),Le&&ke.render(R),vt(p,R,Y);T!==null&&w===0&&(D.updateMultisampleRenderTarget(T),D.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(x,R,Y),et.resetDefaultState(),M=-1,S=null,y.pop(),y.length>0?(m=y[y.length-1],re===!0&&ce.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function Ye(R,Y,te,j){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)te=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||K.intersectsSprite(R)){j&&ve.setFromMatrixPosition(R.matrixWorld).applyMatrix4(_e);const Re=J.update(R),Ue=R.material;Ue.visible&&p.push(R,Re,Ue,te,ve.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||K.intersectsObject(R))){const Re=J.update(R),Ue=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ve.copy(R.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),ve.copy(Re.boundingSphere.center)),ve.applyMatrix4(R.matrixWorld).applyMatrix4(_e)),Array.isArray(Ue)){const Ie=Re.groups;for(let Xe=0,Ke=Ie.length;Xe<Ke;Xe++){const We=Ie[Xe],rt=Ue[We.materialIndex];rt&&rt.visible&&p.push(R,Re,rt,te,ve.z,We)}}else Ue.visible&&p.push(R,Re,Ue,te,ve.z,null)}}const pe=R.children;for(let Re=0,Ue=pe.length;Re<Ue;Re++)Ye(pe[Re],Y,te,j)}function vt(R,Y,te,j){const X=R.opaque,pe=R.transmissive,Re=R.transparent;m.setupLightsView(te),re===!0&&ce.setGlobalState(x.clippingPlanes,te),j&&ne.viewport(A.copy(j)),X.length>0&&Ct(X,Y,te),pe.length>0&&Ct(pe,Y,te),Re.length>0&&Ct(Re,Y,te),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function it(R,Y,te,j){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[j.id]===void 0&&(m.state.transmissionRenderTarget[j.id]=new Di(1,1,{generateMipmaps:!0,type:De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float")?dr:_r,minFilter:ds,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));const pe=m.state.transmissionRenderTarget[j.id],Re=j.viewport||A;pe.setSize(Re.z*x.transmissionResolutionScale,Re.w*x.transmissionResolutionScale);const Ue=x.getRenderTarget();x.setRenderTarget(pe),x.getClearColor(U),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear(),Le&&ke.render(te);const Ie=x.toneMapping;x.toneMapping=Fr;const Xe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),m.setupLightsView(j),re===!0&&ce.setGlobalState(x.clippingPlanes,j),Ct(R,te,j),D.updateMultisampleRenderTarget(pe),D.updateRenderTargetMipmap(pe),De.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let We=0,rt=Y.length;We<rt;We++){const yt=Y[We],Yt=yt.object,Ht=yt.geometry,gt=yt.material,Ze=yt.group;if(gt.side===Nn&&Yt.layers.test(j.layers)){const cn=gt.side;gt.side=Xn,gt.needsUpdate=!0,Qe(Yt,te,j,Ht,gt,Ze),gt.side=cn,gt.needsUpdate=!0,Ke=!0}}Ke===!0&&(D.updateMultisampleRenderTarget(pe),D.updateRenderTargetMipmap(pe))}x.setRenderTarget(Ue),x.setClearColor(U,z),Xe!==void 0&&(j.viewport=Xe),x.toneMapping=Ie}function Ct(R,Y,te){const j=Y.isScene===!0?Y.overrideMaterial:null;for(let X=0,pe=R.length;X<pe;X++){const Re=R[X],Ue=Re.object,Ie=Re.geometry,Xe=j===null?Re.material:j,Ke=Re.group;Ue.layers.test(te.layers)&&Qe(Ue,Y,te,Ie,Xe,Ke)}}function Qe(R,Y,te,j,X,pe){R.onBeforeRender(x,Y,te,j,X,pe),R.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(x,Y,te,j,R,pe),X.transparent===!0&&X.side===Nn&&X.forceSinglePass===!1?(X.side=Xn,X.needsUpdate=!0,x.renderBufferDirect(te,Y,j,X,R,pe),X.side=Gr,X.needsUpdate=!0,x.renderBufferDirect(te,Y,j,X,R,pe),X.side=Nn):x.renderBufferDirect(te,Y,j,X,R,pe),R.onAfterRender(x,Y,te,j,X,pe)}function je(R,Y,te){Y.isScene!==!0&&(Y=Fe);const j=ue.get(R),X=m.state.lights,pe=m.state.shadowsArray,Re=X.state.version,Ue=de.getParameters(R,X.state,pe,Y,te),Ie=de.getProgramCacheKey(Ue);let Xe=j.programs;j.environment=R.isMeshStandardMaterial?Y.environment:null,j.fog=Y.fog,j.envMap=(R.isMeshStandardMaterial?H:C).get(R.envMap||j.environment),j.envMapRotation=j.environment!==null&&R.envMap===null?Y.environmentRotation:R.envMapRotation,Xe===void 0&&(R.addEventListener("dispose",He),Xe=new Map,j.programs=Xe);let Ke=Xe.get(Ie);if(Ke!==void 0){if(j.currentProgram===Ke&&j.lightsStateVersion===Re)return xt(R,Ue),Ke}else Ue.uniforms=de.getUniforms(R),R.onBeforeCompile(Ue,x),Ke=de.acquireProgram(Ue,Ie),Xe.set(Ie,Ke),j.uniforms=Ue.uniforms;const We=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(We.clippingPlanes=ce.uniform),xt(R,Ue),j.needsLights=wn(R),j.lightsStateVersion=Re,j.needsLights&&(We.ambientLightColor.value=X.state.ambient,We.lightProbe.value=X.state.probe,We.directionalLights.value=X.state.directional,We.directionalLightShadows.value=X.state.directionalShadow,We.spotLights.value=X.state.spot,We.spotLightShadows.value=X.state.spotShadow,We.rectAreaLights.value=X.state.rectArea,We.ltc_1.value=X.state.rectAreaLTC1,We.ltc_2.value=X.state.rectAreaLTC2,We.pointLights.value=X.state.point,We.pointLightShadows.value=X.state.pointShadow,We.hemisphereLights.value=X.state.hemi,We.directionalShadowMap.value=X.state.directionalShadowMap,We.directionalShadowMatrix.value=X.state.directionalShadowMatrix,We.spotShadowMap.value=X.state.spotShadowMap,We.spotLightMatrix.value=X.state.spotLightMatrix,We.spotLightMap.value=X.state.spotLightMap,We.pointShadowMap.value=X.state.pointShadowMap,We.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=Ke,j.uniformsList=null,Ke}function st(R){if(R.uniformsList===null){const Y=R.currentProgram.getUniforms();R.uniformsList=pc.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function xt(R,Y){const te=ue.get(R);te.outputColorSpace=Y.outputColorSpace,te.batching=Y.batching,te.batchingColor=Y.batchingColor,te.instancing=Y.instancing,te.instancingColor=Y.instancingColor,te.instancingMorph=Y.instancingMorph,te.skinning=Y.skinning,te.morphTargets=Y.morphTargets,te.morphNormals=Y.morphNormals,te.morphColors=Y.morphColors,te.morphTargetsCount=Y.morphTargetsCount,te.numClippingPlanes=Y.numClippingPlanes,te.numIntersection=Y.numClipIntersection,te.vertexAlphas=Y.vertexAlphas,te.vertexTangents=Y.vertexTangents,te.toneMapping=Y.toneMapping}function Yn(R,Y,te,j,X){Y.isScene!==!0&&(Y=Fe),D.resetTextureUnits();const pe=Y.fog,Re=j.isMeshStandardMaterial?Y.environment:null,Ue=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Bo,Ie=(j.isMeshStandardMaterial?H:C).get(j.envMap||Re),Xe=j.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Ke=!!te.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),We=!!te.morphAttributes.position,rt=!!te.morphAttributes.normal,yt=!!te.morphAttributes.color;let Yt=Fr;j.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Yt=x.toneMapping);const Ht=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,gt=Ht!==void 0?Ht.length:0,Ze=ue.get(j),cn=m.state.lights;if(re===!0&&(ae===!0||R!==S)){const En=R===S&&j.id===M;ce.setState(j,R,En)}let St=!1;j.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==cn.state.version||Ze.outputColorSpace!==Ue||X.isBatchedMesh&&Ze.batching===!1||!X.isBatchedMesh&&Ze.batching===!0||X.isBatchedMesh&&Ze.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ze.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ze.instancing===!1||!X.isInstancedMesh&&Ze.instancing===!0||X.isSkinnedMesh&&Ze.skinning===!1||!X.isSkinnedMesh&&Ze.skinning===!0||X.isInstancedMesh&&Ze.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ze.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ze.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ze.instancingMorph===!1&&X.morphTexture!==null||Ze.envMap!==Ie||j.fog===!0&&Ze.fog!==pe||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==ce.numPlanes||Ze.numIntersection!==ce.numIntersection)||Ze.vertexAlphas!==Xe||Ze.vertexTangents!==Ke||Ze.morphTargets!==We||Ze.morphNormals!==rt||Ze.morphColors!==yt||Ze.toneMapping!==Yt||Ze.morphTargetsCount!==gt)&&(St=!0):(St=!0,Ze.__version=j.version);let wi=Ze.currentProgram;St===!0&&(wi=je(j,Y,X));let Is=!1,$n=!1,Yo=!1;const Ot=wi.getUniforms(),hi=Ze.uniforms;if(ne.useProgram(wi.program)&&(Is=!0,$n=!0,Yo=!0),j.id!==M&&(M=j.id,$n=!0),Is||S!==R){ne.buffers.depth.getReversed()?(ie.copy(R.projectionMatrix),Ly(ie),Dy(ie),Ot.setValue(O,"projectionMatrix",ie)):Ot.setValue(O,"projectionMatrix",R.projectionMatrix),Ot.setValue(O,"viewMatrix",R.matrixWorldInverse);const Un=Ot.map.cameraPosition;Un!==void 0&&Un.setValue(O,Se.setFromMatrixPosition(R.matrixWorld)),$.logarithmicDepthBuffer&&Ot.setValue(O,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ot.setValue(O,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,$n=!0,Yo=!0)}if(X.isSkinnedMesh){Ot.setOptional(O,X,"bindMatrix"),Ot.setOptional(O,X,"bindMatrixInverse");const En=X.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),Ot.setValue(O,"boneTexture",En.boneTexture,D))}X.isBatchedMesh&&(Ot.setOptional(O,X,"batchingTexture"),Ot.setValue(O,"batchingTexture",X._matricesTexture,D),Ot.setOptional(O,X,"batchingIdTexture"),Ot.setValue(O,"batchingIdTexture",X._indirectTexture,D),Ot.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&Ot.setValue(O,"batchingColorTexture",X._colorsTexture,D));const fi=te.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&we.update(X,te,wi),($n||Ze.receiveShadow!==X.receiveShadow)&&(Ze.receiveShadow=X.receiveShadow,Ot.setValue(O,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(hi.envMap.value=Ie,hi.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&Y.environment!==null&&(hi.envMapIntensity.value=Y.environmentIntensity),$n&&(Ot.setValue(O,"toneMappingExposure",x.toneMappingExposure),Ze.needsLights&&It(hi,Yo),pe&&j.fog===!0&&me.refreshFogUniforms(hi,pe),me.refreshMaterialUniforms(hi,j,P,q,m.state.transmissionRenderTarget[R.id]),pc.upload(O,st(Ze),hi,D)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(pc.upload(O,st(Ze),hi,D),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ot.setValue(O,"center",X.center),Ot.setValue(O,"modelViewMatrix",X.modelViewMatrix),Ot.setValue(O,"normalMatrix",X.normalMatrix),Ot.setValue(O,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const En=j.uniformsGroups;for(let Un=0,eu=En.length;Un<eu;Un++){const Yr=En[Un];k.update(Yr,wi),k.bind(Yr,wi)}}return wi}function It(R,Y){R.ambientLightColor.needsUpdate=Y,R.lightProbe.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function wn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,Y,te){ue.get(R.texture).__webglTexture=Y,ue.get(R.depthTexture).__webglTexture=te;const j=ue.get(R);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=te===void 0,j.__autoAllocateDepthBuffer||De.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,Y){const te=ue.get(R);te.__webglFramebuffer=Y,te.__useDefaultFramebuffer=Y===void 0};const ui=O.createFramebuffer();this.setRenderTarget=function(R,Y=0,te=0){T=R,b=Y,w=te;let j=!0,X=null,pe=!1,Re=!1;if(R){const Ie=ue.get(R);if(Ie.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(O.FRAMEBUFFER,null),j=!1;else if(Ie.__webglFramebuffer===void 0)D.setupRenderTarget(R);else if(Ie.__hasExternalTextures)D.rebindTextures(R,ue.get(R.texture).__webglTexture,ue.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const We=R.depthTexture;if(Ie.__boundDepthTexture!==We){if(We!==null&&ue.has(We)&&(R.width!==We.image.width||R.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(R)}}const Xe=R.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Re=!0);const Ke=ue.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ke[Y])?X=Ke[Y][te]:X=Ke[Y],pe=!0):R.samples>0&&D.useMultisampledRTT(R)===!1?X=ue.get(R).__webglMultisampledFramebuffer:Array.isArray(Ke)?X=Ke[te]:X=Ke,A.copy(R.viewport),L.copy(R.scissor),N=R.scissorTest}else A.copy(Q).multiplyScalar(P).floor(),L.copy(le).multiplyScalar(P).floor(),N=fe;if(te!==0&&(X=ui),ne.bindFramebuffer(O.FRAMEBUFFER,X)&&j&&ne.drawBuffers(R,X),ne.viewport(A),ne.scissor(L),ne.setScissorTest(N),pe){const Ie=ue.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ie.__webglTexture,te)}else if(Re){const Ie=ue.get(R.texture),Xe=Y;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ie.__webglTexture,te,Xe)}else if(R!==null&&te!==0){const Ie=ue.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ie.__webglTexture,te)}M=-1},this.readRenderTargetPixels=function(R,Y,te,j,X,pe,Re){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&(Ue=Ue[Re]),Ue){ne.bindFramebuffer(O.FRAMEBUFFER,Ue);try{const Ie=R.texture,Xe=Ie.format,Ke=Ie.type;if(!$.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-j&&te>=0&&te<=R.height-X&&O.readPixels(Y,te,j,X,Ve.convert(Xe),Ve.convert(Ke),pe)}finally{const Ie=T!==null?ue.get(T).__webglFramebuffer:null;ne.bindFramebuffer(O.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(R,Y,te,j,X,pe,Re){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&(Ue=Ue[Re]),Ue){const Ie=R.texture,Xe=Ie.format,Ke=Ie.type;if(!$.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=R.width-j&&te>=0&&te<=R.height-X){ne.bindFramebuffer(O.FRAMEBUFFER,Ue);const We=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,We),O.bufferData(O.PIXEL_PACK_BUFFER,pe.byteLength,O.STREAM_READ),O.readPixels(Y,te,j,X,Ve.convert(Xe),Ve.convert(Ke),0);const rt=T!==null?ue.get(T).__webglFramebuffer:null;ne.bindFramebuffer(O.FRAMEBUFFER,rt);const yt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Py(O,yt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,We),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,pe),O.deleteBuffer(We),O.deleteSync(yt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,Y=null,te=0){R.isTexture!==!0&&(ss("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,R=arguments[1]);const j=Math.pow(2,-te),X=Math.floor(R.image.width*j),pe=Math.floor(R.image.height*j),Re=Y!==null?Y.x:0,Ue=Y!==null?Y.y:0;D.setTexture2D(R,0),O.copyTexSubImage2D(O.TEXTURE_2D,te,0,0,Re,Ue,X,pe),ne.unbindTexture()};const Jt=O.createFramebuffer(),jt=O.createFramebuffer();this.copyTextureToTexture=function(R,Y,te=null,j=null,X=0,pe=null){R.isTexture!==!0&&(ss("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,R=arguments[1],Y=arguments[2],pe=arguments[3]||0,te=null),pe===null&&(X!==0?(ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=X,X=0):pe=0);let Re,Ue,Ie,Xe,Ke,We,rt,yt,Yt;const Ht=R.isCompressedTexture?R.mipmaps[pe]:R.image;if(te!==null)Re=te.max.x-te.min.x,Ue=te.max.y-te.min.y,Ie=te.isBox3?te.max.z-te.min.z:1,Xe=te.min.x,Ke=te.min.y,We=te.isBox3?te.min.z:0;else{const fi=Math.pow(2,-X);Re=Math.floor(Ht.width*fi),Ue=Math.floor(Ht.height*fi),R.isDataArrayTexture?Ie=Ht.depth:R.isData3DTexture?Ie=Math.floor(Ht.depth*fi):Ie=1,Xe=0,Ke=0,We=0}j!==null?(rt=j.x,yt=j.y,Yt=j.z):(rt=0,yt=0,Yt=0);const gt=Ve.convert(Y.format),Ze=Ve.convert(Y.type);let cn;Y.isData3DTexture?(D.setTexture3D(Y,0),cn=O.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(D.setTexture2DArray(Y,0),cn=O.TEXTURE_2D_ARRAY):(D.setTexture2D(Y,0),cn=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,Y.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,Y.unpackAlignment);const St=O.getParameter(O.UNPACK_ROW_LENGTH),wi=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Is=O.getParameter(O.UNPACK_SKIP_PIXELS),$n=O.getParameter(O.UNPACK_SKIP_ROWS),Yo=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Ht.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ht.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Xe),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ke),O.pixelStorei(O.UNPACK_SKIP_IMAGES,We);const Ot=R.isDataArrayTexture||R.isData3DTexture,hi=Y.isDataArrayTexture||Y.isData3DTexture;if(R.isDepthTexture){const fi=ue.get(R),En=ue.get(Y),Un=ue.get(fi.__renderTarget),eu=ue.get(En.__renderTarget);ne.bindFramebuffer(O.READ_FRAMEBUFFER,Un.__webglFramebuffer),ne.bindFramebuffer(O.DRAW_FRAMEBUFFER,eu.__webglFramebuffer);for(let Yr=0;Yr<Ie;Yr++)Ot&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ue.get(R).__webglTexture,X,We+Yr),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ue.get(Y).__webglTexture,pe,Yt+Yr)),O.blitFramebuffer(Xe,Ke,Re,Ue,rt,yt,Re,Ue,O.DEPTH_BUFFER_BIT,O.NEAREST);ne.bindFramebuffer(O.READ_FRAMEBUFFER,null),ne.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||ue.has(R)){const fi=ue.get(R),En=ue.get(Y);ne.bindFramebuffer(O.READ_FRAMEBUFFER,Jt),ne.bindFramebuffer(O.DRAW_FRAMEBUFFER,jt);for(let Un=0;Un<Ie;Un++)Ot?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,fi.__webglTexture,X,We+Un):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,fi.__webglTexture,X),hi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,En.__webglTexture,pe,Yt+Un):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,En.__webglTexture,pe),X!==0?O.blitFramebuffer(Xe,Ke,Re,Ue,rt,yt,Re,Ue,O.COLOR_BUFFER_BIT,O.NEAREST):hi?O.copyTexSubImage3D(cn,pe,rt,yt,Yt+Un,Xe,Ke,Re,Ue):O.copyTexSubImage2D(cn,pe,rt,yt,Xe,Ke,Re,Ue);ne.bindFramebuffer(O.READ_FRAMEBUFFER,null),ne.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else hi?R.isDataTexture||R.isData3DTexture?O.texSubImage3D(cn,pe,rt,yt,Yt,Re,Ue,Ie,gt,Ze,Ht.data):Y.isCompressedArrayTexture?O.compressedTexSubImage3D(cn,pe,rt,yt,Yt,Re,Ue,Ie,gt,Ht.data):O.texSubImage3D(cn,pe,rt,yt,Yt,Re,Ue,Ie,gt,Ze,Ht):R.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,pe,rt,yt,Re,Ue,gt,Ze,Ht.data):R.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,pe,rt,yt,Ht.width,Ht.height,gt,Ht.data):O.texSubImage2D(O.TEXTURE_2D,pe,rt,yt,Re,Ue,gt,Ze,Ht);O.pixelStorei(O.UNPACK_ROW_LENGTH,St),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,wi),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Is),O.pixelStorei(O.UNPACK_SKIP_ROWS,$n),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Yo),pe===0&&Y.generateMipmaps&&O.generateMipmap(cn),ne.unbindTexture()},this.copyTextureToTexture3D=function(R,Y,te=null,j=null,X=0){return R.isTexture!==!0&&(ss("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,j=arguments[1]||null,R=arguments[2],Y=arguments[3],X=arguments[4]||0),ss('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,Y,te,j,X)},this.initRenderTarget=function(R){ue.get(R).__webglFramebuffer===void 0&&D.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?D.setTextureCube(R,0):R.isData3DTexture?D.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?D.setTexture2DArray(R,0):D.setTexture2D(R,0),ne.unbindTexture()},this.resetState=function(){b=0,w=0,T=null,ne.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ar}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}const S_={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class qo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const hE=new d_(-1,1,1,-1,0,1);class fE extends Ut{constructor(){super(),this.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new dt([0,2,0,0,2,0],2))}}const dE=new fE;class Sd{constructor(e){this._mesh=new Dt(dE,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,hE)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class M_ extends qo{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof yn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Za.clone(e.uniforms),this.material=new yn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Sd(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Em extends qo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class pE extends qo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class b_{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Ae);this._width=n.width,this._height=n.height,t=new Di(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:dr}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new M_(S_),this.copyPass.material.blending=fr,this.clock=new p_}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Em!==void 0&&(o instanceof Em?n=!0:o instanceof pE&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class w_ extends qo{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new nt}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}}const mE={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new nt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class As extends qo{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Ae(e.x,e.y):new Ae(256,256),this.clearColor=new nt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Di(r,o,{type:dr}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new Di(r,o,{type:dr});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new Di(r,o,{type:dr});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=mE;this.highPassUniforms=Za.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new yn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ae(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=S_;this.copyUniforms=Za.clone(u.uniforms),this.blendMaterial=new yn({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Ri,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new nt,this.oldClearAlpha=1,this.basic=new un,this.fsQuad=new Sd(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Ae(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=As.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=As.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new yn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ae(.5,.5)},direction:{value:new Ae(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}}As.BlurDirectionX=new Ae(1,0);As.BlurDirectionY=new Ae(0,1);const gE={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class E_ extends qo{constructor(){super();const e=gE;this.uniforms=Za.clone(e.uniforms),this.material=new MS({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Sd(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},mt.getTransfer(this._outputColorSpace)===wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===R0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===P0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===L0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===D0?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===N0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===U0?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===I0&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const On={desktopParticles:4e3,mobileParticles:1500,bokehCount:42,bloomStrength:.58,bloomRadius:.45,bloomThreshold:.22,maxDPR:2,parallaxStrength:.55,parallaxLerp:.05,orbBaseScale:.65},la={bg:461589,teal:new nt("#00E5C3"),amber:new nt("#FFB45E"),violet:new nt("#8B7CFF")};function mi(s,e){const t=Math.sin(s*127.1+e*311.7)*43758.5453123;return t-Math.floor(t)}function _E(s,e){const t=Math.floor(s),n=Math.floor(e),i=s-t,r=e-n,o=i*i*(3-2*i),a=r*r*(3-2*r),l=mi(t,n),c=mi(t+1,n),u=mi(t,n+1),h=mi(t+1,n+1);return l+(c-l)*o+(u-l)*a+(l-c-u+h)*o*a}function Tm(s,e){let t=0,n=.5,i=1;for(let r=0;r<3;r++)t+=n*(_E(s*i,e*i)*2-1),i*=2.05,n*=.5;return t}function Am(s,e){const n=document.createElement("canvas");n.width=128,n.height=128;const i=n.getContext("2d"),r=i.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);r.addColorStop(0,s),r.addColorStop(.4,e),r.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=r,i.fillRect(0,0,128,128);const o=new aS(n);return o.needsUpdate=!0,o}const vE=`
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
`,xE=`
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
`;function yE(s,{reducedMotion:e=!1}={}){const t=window.innerWidth<768,n=t?On.mobileParticles:On.desktopParticles;let i;try{i=new y_({canvas:s,antialias:!t,alpha:!0,powerPreference:"high-performance"}),s.style.display="block"}catch{return s.style.display="none",{uniforms:{uNoise:{value:0},uCalm:{value:1},uHue:{value:0},uProgress:{value:0},uCollapse:{value:0}},cameraState:{x:0,y:0,z:12,lookX:0,lookY:0,lookZ:-4},setNarratorMode(){},resize(){},dispose(){}}}const r=Math.min(window.devicePixelRatio||1,On.maxDPR);i.setPixelRatio(r),i.setSize(window.innerWidth,window.innerHeight,!1),i.setClearColor(la.bg,1);const o=new i_;o.fog=new Zc(la.bg,.028);const a=new ti(54,window.innerWidth/window.innerHeight,.1,140);a.position.set(0,.6,12);const l=new b_(i),c=new w_(o,a),u=new As(new Ae(window.innerWidth,window.innerHeight),On.bloomStrength,On.bloomRadius,On.bloomThreshold),h=new E_;l.addPass(c),l.addPass(u),l.addPass(h);const d={uTime:{value:0},uNoise:{value:.9},uCalm:{value:.1},uHue:{value:0},uProgress:{value:0},uPixelRatio:{value:r},uCollapse:{value:0}},f={x:0,y:.6,z:12.5,lookX:0,lookY:0,lookZ:-4};let _=!1;const g=[],p=Z=>(g.push(Z),Z),m=new Float32Array(n*3),v=new Float32Array(n*3),y=new Float32Array(n*3),x=new Float32Array(n*3),E=new Float32Array(n*3),b=new Float32Array(n*3),w=new Float32Array(n),T=new Float32Array(n),M=[-5.4,-2.4,1.4,4.8],S=Math.ceil(Math.sqrt(n));for(let Z=0;Z<n;Z++){const W=Z*3,ee=mi(Z,1.13),he=mi(Z,7.41),ge=mi(Z,19.7);if(b[W]=ee,b[W+1]=he,b[W+2]=ge,Z%3!==0){const vt=Z%4-1.5;m[W]=vt*3.1+(ee-.5)*.9,m[W+1]=-2.2+(he-.5)*.55,m[W+2]=(ge-.5)*56}else{const vt=ee*Math.PI*2,it=3.6+he*7.5;m[W]=Math.cos(vt)*it,m[W+1]=Math.sin(vt)*it*.65+.4,m[W+2]=(ge-.5)*56}const at=Z%4;w[Z]=at,v[W]=M[at]+(ee-.5)*.28,v[W+1]=-1.6+(he-.5)*.14,v[W+2]=(ge-.5)*44;const At=(Z%S/S-.5)*20,Ce=(Math.floor(Z/S)/S-.5)*20-2,ze=Tm(At*.28,Ce*.28)*1.9-1.5;y[W]=At,y[W+1]=ze,y[W+2]=Ce;const Je=1-Z/(n-1)*2,Ee=Math.sqrt(Math.max(0,1-Je*Je)),$e=Z*2.399963229728653,Te=4.25;x[W]=Math.cos($e)*Ee*Te,x[W+1]=Je*Te,x[W+2]=Math.sin($e)*Ee*Te-1.5;const Ye=Math.atan2(x[W+2]+1.5,x[W]);T[Z]=Ye<0?Ye+Math.PI*2:Ye,E[W]=(ee-.5)*42,E[W+1]=(he-.5)*24,E[W+2]=-4-ge*36}const A=p(new Ut);A.setAttribute("position",new Vt(m,3)),A.setAttribute("aLanePos",new Vt(v,3)),A.setAttribute("aTerrainPos",new Vt(y,3)),A.setAttribute("aGlobePos",new Vt(x,3)),A.setAttribute("aStarPos",new Vt(E,3)),A.setAttribute("aSeed",new Vt(b,3)),A.setAttribute("aLaneGroup",new Vt(w,1)),A.setAttribute("aGlobeAngle",new Vt(T,1));const L=p(new yn({uniforms:d,vertexShader:vE,fragmentShader:xE,transparent:!0,depthWrite:!1,blending:Ri})),N=new a_(A,L);o.add(N);const U=new zn,z=p(new Ut),B=[];for(let Z=-9;Z<=9;Z+=3)B.push(Z,-2.35,-30,Z,-2.35,16);for(let Z=-30;Z<=16;Z+=4)B.push(-9,-2.35,Z,9,-2.35,Z);z.setAttribute("position",new dt(B,3));const q=p(new lr({color:58819,transparent:!0,opacity:.14,blending:Ri}));U.add(new Eo(z,q)),o.add(U);const P=p(Am("rgba(255,180,94,0.8)","rgba(255,90,101,0.18)")),F=new zn,I=[];for(let Z=0;Z<On.bokehCount;Z++){const W=p(new _f({map:P,transparent:!0,opacity:.35,blending:Ri,depthWrite:!1})),ee=new Hp(W),he=.8+mi(Z,3.3)*2.2;ee.scale.set(he,he,1),ee.position.set((mi(Z,9.1)-.5)*20,(mi(Z,12.7)-.5)*10,(mi(Z,21.4)-.5)*22-4),ee.userData.phase=mi(Z,5.5)*Math.PI*2,F.add(ee),I.push(ee)}o.add(F);const Q=new zn;Q.position.set(0,.25,-1.5);const le=p(new vd(On.orbBaseScale,2)),fe=p(new un({color:58819,wireframe:!0,transparent:!0,opacity:.85})),K=new Dt(le,fe);Q.add(K);const re=p(new To(On.orbBaseScale*.52,24,24)),ae=p(new un({color:58819,transparent:!0,opacity:.9}));Q.add(new Dt(re,ae));const ie=p(Am("rgba(0,229,195,0.65)","rgba(139,124,255,0.18)")),_e=p(new _f({map:ie,transparent:!0,opacity:.65,blending:Ri,depthWrite:!1})),Se=new Hp(_e);Se.scale.set(4.5,4.5,1),Q.add(Se),o.add(Q);const ve=new zn;ve.position.copy(Q.position);const Fe=[58819,16757854,9412796,9141503].map((Z,W)=>{const ee=p(new Ho(1.1+W*.55,1.15+W*.55,64)),he=p(new un({color:Z,side:Nn,transparent:!0,opacity:0,blending:Ri})),ge=new Dt(ee,he);return ve.add(ge),ge});o.add(ve);const Le=new zn,Me=[{color:9141503,offset:0},{color:58819,offset:Math.PI*2/3},{color:16757854,offset:Math.PI*4/3}].map(Z=>{const W=p(new To(.32,20,20)),ee=p(new un({color:Z.color,transparent:!0,opacity:0})),he=new Dt(W,ee);return he.userData.offset=Z.offset,Le.add(he),he});o.add(Le);const O=new zn,Ne=p(new Wr(20,20,38,38));Ne.rotateX(-Math.PI/2);const De=Ne.attributes.position;for(let Z=0;Z<De.count;Z++){const W=De.getX(Z),ee=De.getZ(Z)-2;De.setZ(Z,ee),De.setY(Z,Tm(W*.28,ee*.28)*1.9-1.5)}Ne.computeVertexNormals();const $=p(new un({color:58819,wireframe:!0,transparent:!0,opacity:0}));O.add(new Dt(Ne,$));const ne=[{x:-3.2,y:-.4,z:-2,w:1.2,h:1.6,d:1.2,color:58819},{x:2.4,y:-.6,z:-3.5,w:1.8,h:1.2,d:2.2,color:16757854},{x:.3,y:-.5,z:-6,w:1,h:1.8,d:1,color:9141503},{x:-4.8,y:-.7,z:-5.4,w:1.5,h:1.1,d:1.5,color:58819}].map((Z,W)=>{const ee=p(new Gi(Z.w,Z.h,Z.d)),he=p(new dc(ee)),ge=p(new lr({color:Z.color,transparent:!0,opacity:0})),He=new Eo(he,ge);return He.position.set(Z.x,Z.y,Z.z),He.userData.phase=W*1.3,O.add(He),He}),be=p(new Wr(20,.16));be.rotateX(-Math.PI/2);const ue=p(new un({color:58819,side:Nn,transparent:!0,opacity:0,blending:Ri})),D=new Dt(be,ue);O.add(D),o.add(O);const C=new zn;C.rotation.x=-Math.PI*.36,C.position.set(0,-.4,-1.5);const H=[58819,16757854,9141503].map((Z,W)=>{const ee=p(new Ho(1.5,1.58,72)),he=p(new un({color:Z,side:Nn,transparent:!0,opacity:0,blending:Ri})),ge=new Dt(ee,he);return ge.userData.offset=W*.33,C.add(ge),ge});o.add(C);const oe=new zn;oe.position.copy(Q.position),oe.rotation.set(.55,.2,0);const G=p(new xd(2.35,.025,12,72)),J=p(new un({color:16757854,transparent:!0,opacity:0}));oe.add(new Dt(G,J));const de=[];for(let Z=0;Z<8;Z++){const W=Z/8*Math.PI*2,ee=p(new To(.11,14,14)),he=p(new un({color:Z===2?58819:16757854,transparent:!0,opacity:0})),ge=new Dt(ee,he);ge.position.set(Math.cos(W)*2.35,Math.sin(W)*2.35,0),oe.add(ge),de.push(ge)}o.add(oe);const me=p(new Ut);me.setAttribute("position",new dt([-24,3.6,-10,24,3.6,-10],3));const xe=p(new lr({color:58819,transparent:!0,opacity:0}));o.add(new Oc(me,xe));const qe={x:0,y:0},ce={x:0,y:0},ye=Z=>{qe.x=Z.clientX/window.innerWidth*2-1,qe.y=-(Z.clientY/window.innerHeight)*2+1};window.addEventListener("pointermove",ye,{passive:!0});const ke=()=>{const Z=window.innerWidth,W=window.innerHeight,ee=Math.min(window.devicePixelRatio||1,On.maxDPR);d.uPixelRatio.value=ee,a.aspect=Z/W,a.updateProjectionMatrix(),i.setPixelRatio(ee),i.setSize(Z,W,!1),l.setSize(Z,W),u.setSize(Z,W)};window.addEventListener("resize",ke);const we=(Z,W,ee=.75)=>Math.max(0,1-Math.abs(Z-W)/ee);let se=0,Ge=!1;const Ve=new p_,et=()=>{if(Ge)return;se=requestAnimationFrame(et);const Z=e?0:Ve.getElapsedTime();d.uTime.value=Z;const W=d.uProgress.value,ee=we(W,0,.85),he=we(W,1,.85),ge=we(W,2,.85),He=we(W,3,.85),at=we(W,4,.85),At=we(W,5,.85),Ce=we(W,6,.85),ze=Math.max(0,Math.min(1,(W-6.15)/.85));e||(ce.x+=(qe.x-ce.x)*On.parallaxLerp,ce.y+=(qe.y-ce.y)*On.parallaxLerp);const Je=e?0:f.x+ce.x*On.parallaxStrength,Ee=e?.6:f.y+ce.y*On.parallaxStrength*.6,$e=e?12.5:f.z;a.position.set(Je,Ee,$e),a.lookAt(f.lookX,f.lookY,f.lookZ);const Te=1-d.uCollapse.value;q.opacity=Math.max(0,(1-He-at-ze)*.14)*Te;const Ye=Math.max(ee*.35,_?.42:0)*Te;if(F.visible=Ye>.01,F.visible)for(let Qe=0;Qe<I.length;Qe++){const je=I[Qe];je.material.opacity=Ye*(.6+.4*Math.sin(Z*4.5+je.userData.phase))}const vt=la.teal.clone().lerp(la.violet,d.uHue.value*.9);_&&vt.lerp(la.amber,.65),fe.color.copy(vt),ae.color.copy(vt),K.rotation.y=Z*.35,K.rotation.x=Z*.2;const it=1+Math.sin(Z*(ze>.3?1.1:2.2))*.06,Ct=Math.max(.08,1-d.uCollapse.value*.88);if(Q.scale.setScalar(it*(1-at*.45)*Ct),Q.visible=at<.85||d.uCollapse.value>.1,ve.visible=he>.02&&!_&&Te>.1,ve.visible)for(let Qe=0;Qe<Fe.length;Qe++){const je=Math.max(0,Math.sin(Z*2.2-Qe*.9));Fe[Qe].material.opacity=he*(.18+je*.45)*Te;const st=1+je*.12;Fe[Qe].scale.set(st,st,1)}if(Le.visible=ge>.02&&Te>.1,Le.visible)for(let Qe=0;Qe<Me.length;Qe++){const je=Me[Qe],st=Z*.45+je.userData.offset;je.position.set(Math.cos(st)*3.4,Math.sin(st*.8)*.85,Math.sin(st)*3.4-1.5),je.material.opacity=ge*.88*Te}if(O.visible=He>.02&&Te>.1,O.visible){$.opacity=He*.28*Te,ue.opacity=He*.65*Te,D.position.set(0,-.8,Z*3.5%18-10);for(let Qe=0;Qe<ne.length;Qe++){const je=ne[Qe];je.material.opacity=He*(Math.sin(Z*4.2+je.userData.phase)>-.2?.85:.2)*Te}}if(N.rotation.y=at*Z*.14,C.visible=At>.02&&Te>.1,C.visible)for(let Qe=0;Qe<H.length;Qe++){const je=H[Qe],st=(Z*.35+je.userData.offset)%1;je.scale.set(.6+st*2.8,.6+st*2.8,1),je.material.opacity=At*(1-st)*.72*Te}if(oe.visible=Ce>.02&&Te>.1,oe.visible){J.opacity=Ce*.45*Te,oe.rotation.z=Z*.25;for(let Qe=0;Qe<de.length;Qe++){const je=de[Qe],st=Math.max(.25,Math.sin(Z*4-Qe*.75));je.material.opacity=Ce*(.4+st*.6)*Te,je.scale.setScalar(.85+st*.55)}}xe.opacity=ze*.55*Te,_&&(d.uNoise.value=1,d.uCalm.value=.05),l.render()},k=()=>{document.hidden?(Ge=!0,cancelAnimationFrame(se)):(Ge=!1,Ve.getDelta(),et())};return document.addEventListener("visibilitychange",k),et(),{uniforms:d,cameraState:f,setNarratorMode(Z){_=Z,d.uNoise.value=Z?1:.06,d.uCalm.value=Z?.05:1},resize:ke,dispose(){cancelAnimationFrame(se),window.removeEventListener("pointermove",ye),window.removeEventListener("resize",ke),document.removeEventListener("visibilitychange",k);for(const Z of g)typeof Z.dispose=="function"&&Z.dispose();l.dispose(),i.dispose()}}}Et.registerPlugin(tt);const SE=["1  events = yolo.detect(frame)","2  depths = midas.estimateMeters(frame, events)","3  scored = events.map(e => imminence * actionability * redundancy)","4  top    = scored.filter(s => s > THRESHOLD).pickTop()","5  if (top) belt.pulse(top.bearing, top.urgency)","6  if (top) voice.speakOneLine(top.cue)","7  else     memoryLog.recordSilently(events)"];function ME(s){s.querySelectorAll("[data-count]").forEach(t=>{if(t.dataset.counted==="true")return;t.dataset.counted="true";const n=parseFloat(t.dataset.count),i=parseInt(t.dataset.decimals||"0",10),r=t.dataset.prefix||"",o=t.dataset.suffix||"",a=i>0?Math.pow(10,-i):1,l={val:0};Et.to(l,{val:n,duration:1.25,ease:"power2.out",snap:{val:a},onUpdate:()=>{const c=i>0?l.val.toFixed(i):Math.round(l.val).toString();t.textContent=`${r}${c}${o}`}})})}function Cm(s,e){const t=s.querySelector("code");if(!t||s.dataset.typed==="true")return;s.dataset.typed="true";const n=SE.join(`
`);if(e){t.textContent=n;return}let i=0;t.innerHTML='<span class="code-cursor" aria-hidden="true"></span>';const r=()=>{i+=3,t.textContent=n.slice(0,i);const o=document.createElement("span");o.className="code-cursor",o.setAttribute("aria-hidden","true"),t.appendChild(o),i<n.length&&window.setTimeout(r,18)};r()}function bE(s){const e=document.getElementById("preloader"),t=e==null?void 0:e.querySelector(".preloader-line");if(!e||!t){document.body.classList.remove("is-loading"),s==null||s();return}Et.to(t,{scaleX:1,duration:.7,ease:"power2.inOut",onComplete:()=>{e.classList.add("is-done"),document.body.classList.remove("is-loading"),s==null||s()}})}function wE({sceneCtrl:s,lenisCtrl:e,reducedMotion:t}){const n=Et.utils.toArray(".deck-section"),i=Et.utils.toArray(".dot-btn"),r=document.getElementById("top-progress-bar"),o=document.getElementById("section-counter"),a=document.getElementById("salience-code");let l=0;const c=_=>{l=_;const g=String(_+1).padStart(2,"0");o&&(o.textContent=`${g} / 08`),i.forEach((p,m)=>{const v=m===_;p.classList.toggle("is-active",v),v?p.setAttribute("aria-current","true"):p.removeAttribute("aria-current")})};if(t){a&&Cm(a,!0);const _=document.getElementById("roadmap-line");return _&&Et.set(_,{scaleX:1}),n.forEach((g,p)=>{tt.create({trigger:g,start:"top 55%",end:"bottom 55%",onEnter:()=>c(p),onEnterBack:()=>c(p)})}),tt.create({trigger:"#deck",start:"top top",end:"bottom bottom",onUpdate:g=>{r&&(r.style.transform=`scaleX(${g.progress})`)}}),{playFirstSection(){},getActiveIndex:()=>l,scrollToSection(g){const p=Math.max(0,Math.min(n.length-1,g));e.scrollTo(n[p])},destroy:()=>tt.getAll().forEach(g=>g.kill())}}const u=Et.matchMedia(),h=[],d=(_,g)=>{if(_.dataset.entered==="true")return;_.dataset.entered="true";const p=_.querySelectorAll(".title-line > span"),m=_.querySelector(".section-sub"),v=_.querySelector(".pipeline"),y=_.querySelectorAll(".card, .status-chip"),x=_.querySelector(".section-banner, .section-footer-row"),E=_.querySelectorAll(".close-thanks-block"),b=Et.timeline();p.length&&b.fromTo(p,{y:40,opacity:0,clipPath:"inset(0 0 100% 0)"},{y:0,opacity:1,clipPath:"inset(0 0 0% 0)",duration:.72,stagger:.1,ease:"power3.out"}),m&&b.fromTo(m,{y:20,opacity:0},{y:0,opacity:1,duration:.55,ease:"power2.out"},"-=0.42"),v&&b.fromTo(v.children,{y:16,opacity:0},{y:0,opacity:1,duration:.4,stagger:.045,ease:"power2.out"},"-=0.35"),y.length&&b.fromTo(y,{y:30,opacity:0},{y:0,opacity:1,duration:.58,stagger:.08,ease:"power3.out"},"-=0.32"),E.length&&b.fromTo(E,{y:24,opacity:0},{y:0,opacity:1,duration:.6,ease:"power2.out"},"-=0.38"),x&&b.fromTo(x,{y:18,opacity:0},{y:0,opacity:1,duration:.5,ease:"power2.out"},"-=0.28"),ME(_),g===3&&a&&Cm(a,!1)};return Et.timeline({scrollTrigger:{trigger:"#deck",start:"top top",end:"bottom bottom",scrub:.6,onUpdate:_=>{r&&(r.style.transform=`scaleX(${_.progress})`)}}}).to(s.uniforms.uProgress,{value:1,duration:1,ease:"none"},0).to(s.uniforms.uNoise,{value:.06,duration:.7,ease:"power2.out"},.25).to(s.uniforms.uCalm,{value:1,duration:.7,ease:"power2.out"},.25).to(s.uniforms.uHue,{value:.85,duration:.8,ease:"sine.inOut"},.2).to(s.cameraState,{x:0,y:.8,z:10.2,lookY:0,duration:1,ease:"none"},0).to(s.uniforms.uProgress,{value:2,duration:1,ease:"none"},1).to(s.uniforms.uHue,{value:.3,duration:.8},1).to(s.cameraState,{x:2.1,y:1,z:9.8,lookY:0,duration:.5,ease:"sine.inOut"},1).to(s.cameraState,{x:-1.8,y:.9,z:10,duration:.5,ease:"sine.inOut"},1.5).to(s.uniforms.uProgress,{value:3,duration:1,ease:"none"},2).to(s.uniforms.uHue,{value:0,duration:.6},2).to(s.cameraState,{x:0,y:3.4,z:10.8,lookY:-.9,duration:1,ease:"none"},2).to(s.uniforms.uProgress,{value:4,duration:1,ease:"none"},3).to(s.cameraState,{x:0,y:.35,z:12.2,lookY:0,duration:1,ease:"none"},3).to(s.uniforms.uProgress,{value:5,duration:1,ease:"none"},4).to(s.cameraState,{x:0,y:2.3,z:14.8,lookY:-.2,duration:1,ease:"none"},4).to(s.uniforms.uProgress,{value:6,duration:1,ease:"none"},5).to(s.cameraState,{x:.6,y:1.15,z:9.4,lookY:.1,duration:1,ease:"none"},5).to(s.uniforms.uProgress,{value:7,duration:1,ease:"none"},6).to(s.cameraState,{x:0,y:.4,z:13.6,lookY:.2,duration:1,ease:"none"},6),u.add("(min-width: 961px)",()=>(h.length=0,n.forEach((_,g)=>{const p=_.querySelector(".section-inner");g>0&&tt.create({trigger:_,start:"top 76%",onEnter:()=>d(_,g)});const m=Et.timeline({scrollTrigger:{trigger:_,start:"top top",end:g===n.length-1?"+=45%":"+=90%",pin:!0,scrub:.6,onEnter:()=>{c(g),d(_,g)},onEnterBack:()=>c(g)}});if(g===1){const v=_.querySelectorAll(".pipe-chip");m.to({},{duration:.65,onUpdate:function(){const y=Math.min(v.length-1,Math.floor(this.progress()*v.length));v.forEach((x,E)=>x.classList.toggle("is-pulse",E===y))}},.02)}if(g===5){const v=document.getElementById("roadmap-line");v&&m.fromTo(v,{scaleX:0},{scaleX:1,duration:.55,ease:"none"},.05)}g<n.length-1&&p&&m.to(p,{y:-28,opacity:0,duration:.28,ease:"none"},.72),h.push(m.scrollTrigger)}),()=>{h.length=0})),u.add("(max-width: 960px)",()=>{const _=document.getElementById("roadmap-line");_&&Et.set(_,{scaleX:1}),n.forEach((g,p)=>{tt.create({trigger:g,start:"top 72%",end:"bottom 45%",onEnter:()=>{c(p),d(g,p)},onEnterBack:()=>c(p)})})}),{playFirstSection(){d(n[0],0)},getActiveIndex:()=>l,scrollToSection(_){const g=Math.max(0,Math.min(n.length-1,_)),p=h[g];p?e.scrollTo(p.start+6):e.scrollTo(n[g])},destroy(){u.revert(),tt.getAll().forEach(_=>_.kill())}}}function Rm({onLaunchSimulator:s,cursor:e,reducedMotion:t,showPreloader:n}){const i=document.getElementById("deck-view"),r=document.getElementById("bg-canvas");if(!i)return{unmount(){},collapseScene:()=>Promise.resolve()};i.hidden=!1,document.body.classList.remove("is-sim-active"),window.scrollTo(0,0);const o=document.getElementById("deck-qr-url");o&&(o.textContent=`${window.location.host}/simulator`),n&&!t&&document.body.classList.add("is-loading");const a=qx({reducedMotion:t});let l={uniforms:{uNoise:{value:.9},uCalm:{value:.1},uHue:{value:0},uProgress:{value:0},uCollapse:{value:0}},cameraState:{x:0,y:.6,z:12.5,lookX:0,lookY:0,lookZ:-4},setNarratorMode(){},dispose(){}},c=null;const u=[];i.querySelectorAll("[data-launch-sim]").forEach(g=>{const p=m=>{m.preventDefault(),s()};g.addEventListener("click",p),u.push(()=>g.removeEventListener("click",p))});const h=document.getElementById("btn-narrator"),d=document.getElementById("btn-sentinel"),f=document.getElementById("mode-feed");if(h&&d&&f){const g=v=>{h.classList.toggle("is-active",v),d.classList.toggle("is-active",!v),h.setAttribute("aria-pressed",String(v)),d.setAttribute("aria-pressed",String(!v)),f.classList.toggle("is-narrator",v),l.setNarratorMode(v)},p=()=>g(!0),m=()=>g(!1);h.addEventListener("click",p),d.addEventListener("click",m),u.push(()=>{h.removeEventListener("click",p),d.removeEventListener("click",m)})}const _=requestAnimationFrame(()=>{var m;r&&(l=yE(r,{reducedMotion:t})),c=wE({sceneCtrl:l,lenisCtrl:a,reducedMotion:t}),e==null||e.refreshCards(i),i.querySelectorAll(".dot-btn").forEach((v,y)=>{const x=()=>c==null?void 0:c.scrollToSection(y);v.addEventListener("click",x),u.push(()=>v.removeEventListener("click",x))});const p=v=>{c&&(v.target&&["INPUT","TEXTAREA","SELECT"].includes(v.target.tagName)||(v.key==="ArrowDown"||v.key==="PageDown"?(v.preventDefault(),c.scrollToSection(c.getActiveIndex()+1)):(v.key==="ArrowUp"||v.key==="PageUp")&&(v.preventDefault(),c.scrollToSection(c.getActiveIndex()-1))))};window.addEventListener("keydown",p),u.push(()=>window.removeEventListener("keydown",p)),n&&!t?bE(()=>{var v;return(v=c==null?void 0:c.playFirstSection)==null?void 0:v.call(c)}):(document.body.classList.remove("is-loading"),(m=c==null?void 0:c.playFirstSection)==null||m.call(c))});return{lenisCtrl:a,sceneCtrl:()=>l,unmount(){cancelAnimationFrame(_),u.forEach(g=>g()),c==null||c.destroy(),a.destroy(),l.dispose(),i.querySelectorAll(".deck-section").forEach(g=>{delete g.dataset.entered;const p=g.querySelector(".section-inner");p&&p.removeAttribute("style")}),i.hidden=!0}}}class EE extends tn{constructor(e=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=e,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new Ae(.5,.5),this.addEventListener("removed",function(){this.traverse(function(t){t.element instanceof t.element.ownerDocument.defaultView.Element&&t.element.parentNode!==null&&t.element.remove()})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this.center=e.center,this}}const io=new V,Pm=new Tt,Lm=new Tt,Dm=new V,Im=new V;class TE{constructor(e={}){const t=this;let n,i,r,o;const a={objects:new WeakMap},l=e.element!==void 0?e.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.getSize=function(){return{width:n,height:i}},this.render=function(_,g){_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),g.parent===null&&g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),Pm.copy(g.matrixWorldInverse),Lm.multiplyMatrices(g.projectionMatrix,Pm),u(_,_,g),f(_)},this.setSize=function(_,g){n=_,i=g,r=n/2,o=i/2,l.style.width=_+"px",l.style.height=g+"px"};function c(_){_.isCSS2DObject&&(_.element.style.display="none");for(let g=0,p=_.children.length;g<p;g++)c(_.children[g])}function u(_,g,p){if(_.visible===!1){c(_);return}if(_.isCSS2DObject){io.setFromMatrixPosition(_.matrixWorld),io.applyMatrix4(Lm);const m=io.z>=-1&&io.z<=1&&_.layers.test(p.layers)===!0,v=_.element;v.style.display=m===!0?"":"none",m===!0&&(_.onBeforeRender(t,g,p),v.style.transform="translate("+-100*_.center.x+"%,"+-100*_.center.y+"%)translate("+(io.x*r+r)+"px,"+(-io.y*o+o)+"px)",v.parentNode!==l&&l.appendChild(v),_.onAfterRender(t,g,p));const y={distanceToCameraSquared:h(p,_)};a.objects.set(_,y)}for(let m=0,v=_.children.length;m<v;m++)u(_.children[m],g,p)}function h(_,g){return Dm.setFromMatrixPosition(_.matrixWorld),Im.setFromMatrixPosition(g.matrixWorld),Dm.distanceToSquared(Im)}function d(_){const g=[];return _.traverseVisible(function(p){p.isCSS2DObject&&g.push(p)}),g}function f(_){const g=d(_).sort(function(m,v){if(m.renderOrder!==v.renderOrder)return v.renderOrder-m.renderOrder;const y=a.objects.get(m).distanceToCameraSquared,x=a.objects.get(v).distanceToCameraSquared;return y-x}),p=g.length;for(let m=0,v=g.length;m<v;m++)g[m].element.style.zIndex=p-m}}}const AE={uniforms:{tDiffuse:{value:null},uTime:{value:0},uGrain:{value:.035},uEmergency:{value:0}},vertexShader:`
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
  `};function T_(){return{colliders:[{minX:-7.5,maxX:-5.5,minZ:1.4,maxZ:2.6},{minX:4.5,maxX:6.5,minZ:-4.6,maxZ:-3.4},{minX:-3.7,maxX:-2.3,minZ:-2.7,maxZ:-1.3},{minX:-9.6,maxX:-8.4,minZ:-8.6,maxZ:-7.4},{minX:8.4,maxX:9.6,minZ:-8.6,maxZ:-7.4},{minX:-9.6,maxX:-8.4,minZ:5.4,maxZ:6.6},{minX:8.4,maxX:9.6,minZ:5.4,maxZ:6.6}],entities:[{id:"car-1",name:"Approaching Car",category:"vehicle",position:{x:-16,y:.7,z:-3.2},velocity:{x:4.6,y:0,z:0},size:{w:3.4,h:1.4,d:1.8},isStatic:!1,isHazard:!0,actionable:1,cue:"Vehicle approaching crossing, stop now.",active:!0},{id:"bus-22",name:"Bus 22",category:"vehicle",position:{x:14,y:1.35,z:-6.2},velocity:{x:-2.2,y:0,z:0},size:{w:5.6,h:2.7,d:2.2},isStatic:!1,isHazard:!1,actionable:.78,cue:"Bus 22 arriving, doors 10 meters ahead.",active:!0},{id:"manhole",name:"Open Manhole",category:"hazard",position:{x:1.2,y:.08,z:7.5},velocity:{x:0,y:0,z:0},size:{w:1.3,h:.2,d:1.3},isStatic:!0,isHazard:!0,actionable:.96,cue:"Open kerb drop 1.5 meters ahead, step left.",active:!0},{id:"overhead-beam",name:"Low Overhead",category:"hazard",position:{x:-4.2,y:1.9,z:2.2},velocity:{x:0,y:0,z:0},size:{w:2.8,h:.5,d:.8},isStatic:!0,isHazard:!0,actionable:.94,cue:"Low overhead obstacle ahead, duck or veer right.",active:!0},{id:"stairs",name:"Stairs Down",category:"hazard",position:{x:3.8,y:-.35,z:4.2},velocity:{x:0,y:0,z:0},size:{w:2.6,h:.8,d:3},isStatic:!0,isHazard:!0,actionable:.92,cue:"Stairs descending ahead, slow down.",active:!0},{id:"ped-1",name:"Pedestrian",category:"pedestrian",position:{x:-2,y:.9,z:5},velocity:{x:.8,y:0,z:-1.1},size:{w:.7,h:1.75,d:.7},isStatic:!1,isHazard:!0,actionable:.72,cue:"Pedestrian crossing ahead left.",active:!0},{id:"ped-2",name:"Crowd Walker",category:"pedestrian",position:{x:2.2,y:.9,z:1.5},velocity:{x:-.7,y:0,z:.9},size:{w:.7,h:1.75,d:.7},isStatic:!1,isHazard:!0,actionable:.7,cue:"Crowd ahead, bear right.",active:!0},{id:"person-intent",name:"Approaching Person",category:"pedestrian",position:{x:.4,y:.9,z:3},velocity:{x:0,y:0,z:.8},size:{w:.75,h:1.8,d:.75},isStatic:!1,isHazard:!0,actionable:.82,intent:"waving",cue:"Person waving ahead, friendly intent.",active:!1},{id:"keys",name:"House Keys",category:"object",position:{x:-3,y:.86,z:-2},velocity:{x:0,y:0,z:0},size:{w:.35,h:.2,d:.35},isStatic:!0,isHazard:!1,actionable:.35,rememberedLocation:"on the bench table, 4 m left",cue:"Keys located on table ahead left.",active:!0},{id:"phone",name:"Phone",category:"object",position:{x:-6.3,y:.56,z:2},velocity:{x:0,y:0,z:0},size:{w:.3,h:.16,d:.3},isStatic:!0,isHazard:!1,actionable:.3,rememberedLocation:"on the left bench, 6 m west",cue:"Phone pinging on bench to your left.",active:!0},{id:"pills",name:"Medication Bottle",category:"object",position:{x:-2.7,y:.88,z:-1.8},velocity:{x:0,y:0,z:0},size:{w:.28,h:.32,d:.28},isStatic:!0,isHazard:!1,actionable:.28,rememberedLocation:"on the table next to keys",cue:"Medication bottle: Metformin 500mg.",active:!0},{id:"fire-alarm",name:"Fire Alarm Panel",category:"landmark",position:{x:8.2,y:1.4,z:-7.8},velocity:{x:0,y:0,z:0},size:{w:.6,h:.8,d:.4},isStatic:!0,isHazard:!1,actionable:.32,rememberedLocation:"on north-east pillar",cue:"Fire alarm panel.",active:!0},{id:"exit-door",name:"Exit Doorway",category:"exit",position:{x:0,y:1.4,z:-15.5},velocity:{x:0,y:0,z:0},size:{w:2.6,h:2.8,d:.6},isStatic:!0,isHazard:!1,actionable:.3,rememberedLocation:"north plaza exit",cue:"Emergency exit straight ahead, follow route.",active:!0},{id:"bench-1",name:"Plaza Bench",category:"landmark",position:{x:-6.5,y:.4,z:2},velocity:{x:0,y:0,z:0},size:{w:2,h:.8,d:.9},isStatic:!0,isHazard:!1,actionable:.25,rememberedLocation:"west walkway bench",active:!0},{id:"bus-stop",name:"Bus Stop Shelter",category:"landmark",position:{x:5.5,y:1.3,z:-4},velocity:{x:0,y:0,z:0},size:{w:2.2,h:2.6,d:1.3},isStatic:!0,isHazard:!1,actionable:.28,rememberedLocation:"east crossing shelter",active:!0}]}}function CE(s){const{colliders:e,entities:t}=T_(),n=document.createElement("canvas");n.className="sim-fallback-2d",s.appendChild(n);const i=n.getContext("2d");let r=!1,o=null,a=null,l=!1,c=0;const u=()=>{n.width=s.clientWidth||window.innerWidth,n.height=s.clientHeight||window.innerHeight};return u(),window.addEventListener("resize",u),{isWebGL:!1,colliders:e,entities:t,addDynamicObject(h){t.push(h)},setPrivacyShield(h){r=!!h},setLowPower(){},setEmergency(h){l=!!h},setRoute(h){o=h},highlightMemoryTarget(h){a=h},update(h,d,f,_){var w;c=(c+h*.9)%1;const g=n.width,p=n.height,m=Math.min(g,p)/42,v=g/2,y=p/2;i.fillStyle="#070B15",i.fillRect(0,0,g,p),i.strokeStyle=l?"rgba(255,92,108,0.18)":"rgba(0,229,195,0.1)",i.lineWidth=1;for(let T=-18;T<=18;T+=3)i.beginPath(),i.moveTo(v+T*m,y-18*m),i.lineTo(v+T*m,y+18*m),i.stroke();for(let T=-18;T<=18;T+=3)i.beginPath(),i.moveTo(v-18*m,y+T*m),i.lineTo(v+18*m,y+T*m),i.stroke();r&&(i.strokeStyle=`rgba(0,229,195,${(1-c)*.65})`,i.lineWidth=2,i.beginPath(),i.arc(v+d.x*m,y+d.z*m,c*16*m,0,Math.PI*2),i.stroke()),o!=null&&o.length&&(i.strokeStyle=l?"#FF5C6C":"#00E5C3",i.lineWidth=3,i.beginPath(),o.forEach((T,M)=>{const S=v+T.x*m,A=y+T.z*m;M===0?i.moveTo(S,A):i.lineTo(S,A)}),i.stroke()),a&&(i.strokeStyle="#8B7CFF",i.lineWidth=2,i.beginPath(),i.moveTo(v+d.x*m,y+d.z*m),i.lineTo(v+a.x*m,y+a.z*m),i.stroke());const x=(w=_==null?void 0:_.winner)==null?void 0:w.id;t.forEach(T=>{var U,z;if(!T.active)return;const M=v+T.position.x*m,S=y+T.position.z*m,A=T.id===x;i.strokeStyle=A?_.winner.isCritical?"#FF5C6C":"#FFB45E":"#00E5C3",i.lineWidth=A?2.5:1.2;const L=(((U=T.size)==null?void 0:U.w)||1)*m,N=(((z=T.size)==null?void 0:z.d)||1)*m;i.strokeRect(M-L/2,S-N/2,L,N),i.fillStyle=A?"#FFB45E":"#8FA0BC",i.font="10px monospace",i.fillText(T.name,M+L/2+4,S+3)});const E=v+d.x*m,b=y+d.z*m;i.save(),i.translate(E,b),i.rotate(-f),i.fillStyle="#00E5C3",i.beginPath(),i.moveTo(0,-10),i.lineTo(7,8),i.lineTo(-7,8),i.closePath(),i.fill(),i.restore()},dispose(){window.removeEventListener("resize",u),n.remove()}}}function RE(s,{reducedMotion:e=!1}={}){const{colliders:t,entities:n}=T_(),i=window.innerWidth<768;let r;try{r=new y_({antialias:!i,powerPreference:"high-performance"})}catch{return CE(s)}const o=Math.min(window.devicePixelRatio||1,2);r.setPixelRatio(o),r.setSize(s.clientWidth||window.innerWidth,s.clientHeight||window.innerHeight),r.setClearColor(263692,1),r.domElement.className="sim-canvas",s.appendChild(r.domElement);const a=new TE;a.setSize(s.clientWidth||window.innerWidth,s.clientHeight||window.innerHeight),a.domElement.className="sim-labels",s.appendChild(a.domElement);const l=new i_;l.fog=new Zc(263692,.055);const c=new ti(62,(s.clientWidth||window.innerWidth)/(s.clientHeight||window.innerHeight),.1,90),u=new b_(r),h=new w_(l,c),d=new As(new Ae(s.clientWidth||window.innerWidth,s.clientHeight||window.innerHeight),e?.15:.38,.4,.35),f=new M_(AE);f.uniforms.uGrain.value=e?0:.035;const _=new E_;u.addPass(h),u.addPass(d),u.addPass(f),u.addPass(_);const g=[],p=G=>(g.push(G),G);l.add(new TS(1451069,.45));const m=new zn,v=new zn;v.visible=!1,l.add(m),l.add(v);const y=p(new Wr(42,42));y.rotateX(-Math.PI/2);const x=p(new Vl({color:461589,roughness:.92,metalness:.1}));m.add(new Dt(y,x));const E=new CS(40,40,58819,1253947);E.position.y=.01,E.material.opacity=.25,E.material.transparent=!0,m.add(E);const b=p(new Wr(1.4,.45));b.rotateX(-Math.PI/2);const w=p(new un({color:58819,transparent:!0,opacity:.22})),T=new zu(b,w,6),M=new tn;for(let G=0;G<6;G++)M.position.set(-5+G*2,.02,-3.2),M.updateMatrix(),T.setMatrixAt(G,M.matrix);m.add(T);const S=[[-9,-8],[9,-8],[-9,6],[9,6]],A=p(new Gi(1.1,4.4,1.1)),L=p(new Vl({color:791330,roughness:.8})),N=new zu(A,L,S.length),U=p(new gd(2.6,5.2,24,1,!0)),z=p(new un({color:58819,transparent:!0,opacity:.055,side:Nn,depthWrite:!1,blending:Ri})),B=new zu(U,z,S.length),q=p(new dc(A)),P=p(new lr({color:58819,transparent:!0,opacity:.55}));S.forEach(([G,J],de)=>{M.position.set(G,2.2,J),M.updateMatrix(),N.setMatrixAt(de,M.matrix);const me=new Eo(q,P);me.position.set(G,2.2,J),m.add(me),M.position.set(G,2.6,J),M.updateMatrix(),B.setMatrixAt(de,M.matrix)}),m.add(N),m.add(B);const F=p(new Gi(1.4,.8,1.4)),I=p(new Vl({color:1055278})),Q=new Dt(F,I);Q.position.set(-3,.4,-2),Q.add(new Eo(p(new dc(F)),P)),m.add(Q);const le=i?600:1400,fe=new Float32Array(le*3),K=new Float32Array(le*3);for(let G=0;G<le;G++){const J=(Math.random()-.5)*34,de=(Math.random()-.5)*34,me=.05+Math.random()*.25;fe[G*3]=J,fe[G*3+1]=me,fe[G*3+2]=de;const xe=Math.max(0,1-Math.hypot(J,de)/22);K[G*3]=0,K[G*3+1]=.45+xe*.45,K[G*3+2]=.55+xe*.3}const re=p(new Ut);re.setAttribute("position",new Vt(fe,3)),re.setAttribute("color",new Vt(K,3));const ae=p(new o_({size:.08,vertexColors:!0,transparent:!0,opacity:.55}));m.add(new a_(re,ae));const ie=G=>{var W,ee,he;const J=((W=G.size)==null?void 0:W.w)||.8,de=((ee=G.size)==null?void 0:ee.h)||.8,me=((he=G.size)==null?void 0:he.d)||.8,xe=G.category==="pedestrian"?p(new pd(.28,1.05,4,10)):p(new Gi(J,de,me)),qe=p(new Vl({color:G.category==="exit"?928292:791590,emissive:G.id==="fire-alarm"?3869972:0,roughness:.7})),ce=new Dt(xe,qe);ce.position.set(G.position.x,G.position.y,G.position.z);const ye=p(new Gi(J+.08,de+.08,me+.08)),ke=p(new dc(ye)),we=p(new lr({color:58819,transparent:!0,opacity:.72})),se=new Eo(ke,we);ce.add(se);const Ge=document.createElement("div");Ge.className="sim-entity-label",Ge.textContent=G.name;const Ve=new EE(Ge);Ve.position.set(0,de*.55+.25,0),ce.add(Ve),m.add(ce);const et=p(new To(.22,10,10)),k=p(new un({color:58819,transparent:!0,opacity:.15})),Z=new Dt(et,k);Z.position.set(G.position.x,.35,G.position.z),v.add(Z),G._mesh=ce,G._boxMat=we,G._labelEl=Ge,G._blip=Z};n.forEach(ie);const _e=p(new Ho(.55,.72,32));_e.rotateX(-Math.PI/2);const Se=p(new un({color:16757854,side:Nn,transparent:!0,opacity:0})),ve=new Dt(_e,Se);m.add(ve);const Fe=p(new Ut),Le=p(new lr({color:58819,transparent:!0,opacity:0})),Me=new Oc(Fe,Le);m.add(Me);const O=p(new Ut),Ne=p(new lr({color:9141503,transparent:!0,opacity:0})),De=new Oc(O,Ne);m.add(De);const $=[0,.33,.66].map(G=>{const J=p(new Ho(.9,1,48));J.rotateX(-Math.PI/2);const de=p(new un({color:58819,side:Nn,transparent:!0,opacity:0})),me=new Dt(J,de);return me.userData.offset=G,v.add(me),me});let ne=!1,be=!1,ue=!1,D=null,C=null,H=0;const oe=()=>{const G=s.clientWidth||window.innerWidth,J=s.clientHeight||window.innerHeight,de=Math.min(window.devicePixelRatio||1,be?1:2);c.aspect=G/J,c.updateProjectionMatrix(),r.setPixelRatio(de),r.setSize(G,J,!1),u.setSize(G,J),d.setSize(G,J),a.setSize(G,J)};return window.addEventListener("resize",oe),{isWebGL:!0,colliders:t,entities:n,addDynamicObject(G){n.push(G),ie(G)},setPrivacyShield(G){ne=!!G,m.visible=!ne,v.visible=ne,a.domElement.style.opacity=ne?"0.15":"1"},setLowPower(G){be=!!G,oe()},setEmergency(G){ue=!!G,Le.color.setHex(ue?16735340:58819)},setRoute(G){if(C=G,!(G!=null&&G.length)){Le.opacity=0;return}const J=[];G.forEach(de=>J.push(de.x,.08,de.z)),Fe.setAttribute("position",new dt(J,3)),Le.opacity=.92},highlightMemoryTarget(G){D=G,Ne.opacity=G?.9:0},update(G,J,de,me,xe){var ye,ke;H+=G,f.uniforms.uTime.value=H,f.uniforms.uEmergency.value=ue?.45+.35*Math.sin(H*8):0,c.position.set(J.x,J.y,J.z),c.rotation.order="YXZ",c.rotation.y=de,c.rotation.x=me;const qe=(ye=xe==null?void 0:xe.winner)==null?void 0:ye.id,ce=!!((ke=xe==null?void 0:xe.winner)!=null&&ke.isCritical);for(let we=0;we<n.length;we++){const se=n[we];if(se._mesh&&(se._mesh.visible=se.active),se._blip&&(se._blip.visible=se.active),!se.active)continue;se.isStatic||(se.position.x+=(se.velocity.x||0)*G,se.position.z+=(se.velocity.z||0)*G,se.id==="car-1"&&se.position.x>18&&(se.position.x=-18),se.id==="bus-22"&&se.position.x<-18&&(se.position.x=18),se.category==="pedestrian"&&(Math.abs(se.position.x)>10&&(se.velocity.x*=-1),Math.abs(se.position.z)>10&&(se.velocity.z*=-1)));const Ge=Math.hypot(se.position.x-J.x,se.position.z-J.z);if(se._mesh){const Ve=se.category==="pedestrian"&&!e?Math.abs(Math.sin(H*6+we))*.06:0;se._mesh.position.set(se.position.x,se.position.y+Ve,se.position.z);const et=se.id===qe;se._boxMat&&(se._boxMat.color.setHex(et?ce?16735340:16757854:58819),se._boxMat.opacity=Ge<20?et?1:.45:.12),se._labelEl&&(se._labelEl.textContent=`${se.name} · ${Ge.toFixed(1)}m`,se._labelEl.classList.toggle("is-winner",et),se._labelEl.classList.toggle("is-critical",et&&ce),se._labelEl.style.opacity=Ge<16?"1":"0")}if(se._blip&&ne){se._blip.position.set(se.position.x,.35,se.position.z);const Ve=Math.max(.1,1-Math.abs(H*7%16-Ge)/2.2);se._blip.material.opacity=Ve,se._blip.material.color.setHex(se.id===qe?16757854:58819)}}if(xe!=null&&xe.winner){const we=n.find(se=>se.id===qe);if(we){ve.position.set(we.position.x,.06,we.position.z);const se=e?1.1:.9+Math.sin(H*6)*.25;ve.scale.set(se,se,1),Se.color.setHex(ce?16735340:16757854),Se.opacity=.85}}else Se.opacity=0;if(D&&O.setAttribute("position",new dt([J.x,.25,J.z,D.x,D.y+.2,D.z],3)),C!=null&&C.length){const we=[J.x,.08,J.z];C.forEach(se=>we.push(se.x,.08,se.z)),Fe.setAttribute("position",new dt(we,3))}ne&&$.forEach(we=>{const se=(H*.45+we.userData.offset)%1,Ge=.4+se*16;we.position.set(J.x,.08,J.z),we.scale.set(Ge,Ge,1),we.material.opacity=(1-se)*.65}),be||e?r.render(l,c):u.render(),a.render(l,c)},dispose(){window.removeEventListener("resize",oe);for(const G of g)typeof G.dispose=="function"&&G.dispose();u.dispose(),r.dispose(),r.domElement.remove(),a.domElement.remove()}}}const ql=1.66,Ju=.42;function PE({canvasEl:s,joystickEl:e,colliders:t,onManualInput:n,reducedMotion:i}){const r={x:0,y:ql,z:14},o={x:0,z:0};let a=0,l=-.04,c=0,u=!1,h=0;const d=[{x:0,z:8},{x:-3.2,z:1.5},{x:-3,z:-6.5},{x:2.8,z:-8.5},{x:4.5,z:1.5},{x:0,z:11.5}],f=new Set,_={x:0,y:0};let g=!1,p=0,m=0,v=null;const y=()=>{u&&(u=!1,n==null||n())},x=A=>{if(A.target&&["INPUT","TEXTAREA","SELECT"].includes(A.target.tagName))return;const L=A.key.toLowerCase();["w","a","s","d","q","e","arrowup","arrowdown","arrowleft","arrowright"].includes(L)&&(f.add(L),y())},E=A=>{f.delete(A.key.toLowerCase())},b=A=>{if(A.target===s){if(A.pointerType==="touch"){A.clientX>window.innerWidth*.38&&(v=A.pointerId,p=A.clientX,m=A.clientY);return}g=!0,p=A.clientX,m=A.clientY}},w=A=>{if(A.pointerType==="touch"){if(A.pointerId===v){const U=A.clientX-p,z=A.clientY-m;p=A.clientX,m=A.clientY,a-=U*.0045,l=Math.max(-.55,Math.min(.45,l-z*.0035))}return}if(!g)return;const L=A.clientX-p,N=A.clientY-m;p=A.clientX,m=A.clientY,a-=L*.004,l=Math.max(-.55,Math.min(.45,l-N*.003))},T=A=>{A.pointerId===v&&(v=null),g=!1};window.addEventListener("keydown",x),window.addEventListener("keyup",E),window.addEventListener("pointerdown",b),window.addEventListener("pointermove",w,{passive:!0}),window.addEventListener("pointerup",T);let M=()=>{};if(e){const A=e.querySelector(".joystick-knob");let L=null;const N=(q,P)=>{const F=e.getBoundingClientRect(),I=F.left+F.width/2,Q=F.top+F.height/2,le=F.width*.36,fe=q-I,K=P-Q,re=Math.hypot(fe,K),ae=Math.min(re,le),ie=Math.atan2(K,fe),_e=re>0?Math.cos(ie)*(ae/le):0,Se=re>0?Math.sin(ie)*(ae/le):0;_.x=_e,_.y=Se,A&&(A.style.transform=`translate(${_e*le}px, ${Se*le}px)`)},U=q=>{var P;q.stopPropagation(),L=q.pointerId,(P=e.setPointerCapture)==null||P.call(e,q.pointerId),y(),N(q.clientX,q.clientY)},z=q=>{q.pointerId===L&&N(q.clientX,q.clientY)},B=q=>{q.pointerId===L&&(L=null,_.x=0,_.y=0,A&&(A.style.transform=""))};e.addEventListener("pointerdown",U),e.addEventListener("pointermove",z),e.addEventListener("pointerup",B),e.addEventListener("pointercancel",B),M=()=>{e.removeEventListener("pointerdown",U),e.removeEventListener("pointermove",z),e.removeEventListener("pointerup",B),e.removeEventListener("pointercancel",B)}}const S=(A,L)=>{let N=Math.max(-17.5,Math.min(17.5,A)),U=Math.max(-17.5,Math.min(17.5,L));for(let z=0;z<t.length;z++){const B=t[z],q=Math.max(B.minX,Math.min(N,B.maxX)),P=Math.max(B.minZ,Math.min(U,B.maxZ)),F=N-q,I=U-P,Q=F*F+I*I;if(Q<Ju*Ju){const le=Math.sqrt(Q)||.001,fe=Ju-le;N+=F/le*fe,U+=I/le*fe}}return{x:N,z:U}};return{position:r,velocity:o,getYaw:()=>a,getPitch:()=>l,isAutoTour:()=>u,setAutoTour(A){u=!!A,u&&(h=0)},teleport(A,L,N=a){r.x=A,r.z=L,r.y=ql,o.x=0,o.z=0,a=N},update(A){const L=Math.min(A,.05);let N=0,U=0,z=0;if(u){const Fe=d[h],Le=Fe.x-r.x,Me=Fe.z-r.z;if(Math.hypot(Le,Me)<1.1)h=(h+1)%d.length;else{let De=Math.atan2(-Le,-Me)-a;for(;De>Math.PI;)De-=Math.PI*2;for(;De<-Math.PI;)De+=Math.PI*2;a+=De*Math.min(1,L*2.5),N=.72}}else(f.has("w")||f.has("arrowup"))&&(N+=1),(f.has("s")||f.has("arrowdown"))&&(N-=1),f.has("d")&&(U+=1),f.has("a")&&(U-=1),(f.has("q")||f.has("arrowleft"))&&(z+=1),(f.has("e")||f.has("arrowright"))&&(z-=1),Math.abs(_.y)>.05&&(N=-_.y),Math.abs(_.x)>.05&&(U=_.x);a+=z*1.9*L;const B=-Math.sin(a),q=-Math.cos(a),P=Math.cos(a),F=-Math.sin(a),I=4.4,Q=Math.hypot(N,U),le=Q>1?N/Q:N,fe=Q>1?U/Q:U,K=(B*le+P*fe)*I,re=(q*le+F*fe)*I,ae=1-Math.exp(-10*L);o.x+=(K-o.x)*ae,o.z+=(re-o.z)*ae;const ie=r.x+o.x*L,_e=r.z+o.z*L,Se=S(ie,_e);r.x=Se.x,r.z=Se.z;const ve=Math.hypot(o.x,o.z);!i&&ve>.2?(c+=L*ve*2.4,r.y=ql+Math.sin(c)*.032):r.y+=(ql-r.y)*.15},dispose(){window.removeEventListener("keydown",x),window.removeEventListener("keyup",E),window.removeEventListener("pointerdown",b),window.removeEventListener("pointermove",w),window.removeEventListener("pointerup",T),M()}}}const Qi={salienceThreshold:.36,criticalImminence:.78,speechCooldownMs:3800,entityCooldownMs:8e3,perceptionRangeM:22};function er(s,e,t){return Math.max(e,Math.min(t,s))}function LE(s){const e=s*180/Math.PI;return Math.abs(e)<=22?"ahead":e>22&&e<=68?"ahead-right":e>68&&e<=115?"right":e<-22&&e>=-68?"ahead-left":e<-68&&e>=-115?"left":"behind"}function DE(){let s=0,e=0,t=0,n=0,i=-1/0,r=0,o=72,a=!1,l=null,c=[];const u=new Map,h=[],d=[],f=[],_=new Map,g=(p,m,v,y)=>{(p.category==="object"||p.category==="landmark"||p.category==="exit")&&_.set(p.id,{id:p.id,name:p.name,position:{...p.position},dist:m.toFixed(1),bearing:v,locationText:p.rememberedLocation||`${m.toFixed(1)} m ${v}`,seenAt:y})};return{setEmergencyMode(p){a=!!p},setNavCue(p){l=p},setLiveCameraDetections(p){c=Array.isArray(p)?p:[]},recordExternalDictation(p,m="Live Camera"){p&&(s++,f.unshift(p),f.length>8&&(f.length=8),h.unshift({ts:new Date().toLocaleTimeString([],{hour12:!1,hour:"2-digit",minute:"2-digit",second:"2-digit"}),entity:m,dist:"live",bearing:"ahead",salience:"0.88",decision:"SPOKE",reason:"live camera identification"}),h.length>100&&(h.length=100))},seedMemories(p){const m=Date.now();p.forEach(v=>{v.rememberedLocation&&_.set(v.id,{id:v.id,name:v.name,position:{...v.position},dist:"4.0",bearing:"left",locationText:v.rememberedLocation,seenAt:m-12e4})})},rememberDroppedObject(p){const m=Date.now();_.set(p.id,{id:p.id,name:p.name,position:{...p.position},dist:"0.5",bearing:"ahead",locationText:`dropped near (${p.position.x.toFixed(1)}m, ${p.position.z.toFixed(1)}m)`,seenAt:m})},queryMemory(p){const m=(p||"").trim().toLowerCase();if(!m)return null;const v=Date.now();for(const y of _.values())if(y.name.toLowerCase().includes(m)||y.id.toLowerCase().includes(m)||m.includes(y.id.replace(/-\d+$/,""))){const x=Math.max(0,Math.round((v-y.seenAt)/6e4)),E=x===0?"just now":`${x} min ago`;return{...y,answer:`${y.name.toLowerCase()}: ${y.locationText}, seen ${E}`}}return null},getMemories:()=>Array.from(_.values()),tick({playerPos:p,playerYaw:m,playerVel:v,entities:y,now:x=performance.now()}){var B,q;const E=-Math.sin(m),b=-Math.cos(m),w=Math.cos(m),T=-Math.sin(m),M=[];let S=0;for(let P=0;P<c.length;P++){const F=c[P],I=Math.max(.3,F.depthM||2),Q=er(1/(1+I*.48),.15,.96),le=["person","car","bicycle","motorcycle","bus","truck"].includes(F.label),fe=le?.92:.62,K=`cam-${F.label}`,re=u.get(K)??-1/0,ae=x-re,ie=ae<Qi.entityCooldownMs?er(1-ae/Qi.entityCooldownMs,.2,.9):0,_e=er(Q*fe*(1-ie),0,1);Q>S&&le&&(S=Q),M.push({id:K,name:`${F.label} (cam)`,category:"camera",dist:I,bearing:F.bearing||"ahead",relAngle:F.relAngle||0,imminence:Q,actionability:fe,redundancy:ie,salience:_e,isCritical:le&&I<1.3,cue:`${F.label}, ${I.toFixed(1)} meters ${F.bearing||"ahead"}.`})}for(let P=0;P<y.length;P++){const F=y[P];if(!F.active)continue;const I=F.position.x-p.x,Q=F.position.z-p.z,le=Math.hypot(I,Q);if(le>Qi.perceptionRangeM)continue;const fe=le>.001?1/le:1,K=I*fe,re=Q*fe,ae=er(K*E+re*b,-1,1),ie=K*w+re*T,_e=Math.atan2(ie,ae),Se=LE(_e),ve=((v==null?void 0:v.x)||0)-(((B=F.velocity)==null?void 0:B.x)||0),Fe=((v==null?void 0:v.z)||0)-(((q=F.velocity)==null?void 0:q.z)||0),Le=ve*K+Fe*re,Me=Math.max(.35,Le),O=le/Me;let Ne=er(1/(1+O*.42),0,1);F.isHazard&&le<4.5&&(Ne=Math.max(Ne,er(1-le/5.2,.25,.98))),F.forceSalience&&(Ne=Math.max(Ne,F.forceSalience)),a&&F.category==="exit"&&(Ne=Math.max(Ne,.92));const De=a&&F.category==="exit"?1:F.actionable??.4,$=u.get(F.id)??-1/0,ne=x-$,be=ne<Qi.entityCooldownMs?er(1-ne/Qi.entityCooldownMs,.15,.92):0,ue=er(Ne*De*(1-be),0,1);Ne>S&&F.isHazard&&(S=Ne),g(F,le,Se,Date.now()),M.push({id:F.id,name:F.name,category:F.category,dist:le,bearing:Se,relAngle:_e,imminence:Ne,actionability:De,redundancy:be,salience:ue,isCritical:Ne>=Qi.criticalImminence&&F.isHazard,cue:F.cue||`${F.name} ${le.toFixed(1)}m ${Se}`})}M.sort((P,F)=>F.salience-P.salience);const A=M[0]||null;if(e+=Math.min(M.length,3),x-r>750&&M.length>0){r=x;const P=Math.min(3,M.length);for(let F=0;F<P;F++){const I=M[F];n++,d.unshift(`${I.name} · ${I.dist.toFixed(1)}m ${I.bearing}`)}d.length>14&&(d.length=14)}const L=a?118+Math.sin(x*.006)*5:72+S*34+Math.sin(x*.0025)*2.2;o+=(L-o)*.12;let N={decision:"SILENT",winner:A,spokenLine:null,haptic:null,reason:A?"below salience threshold":"clear path"};const U=x-i>=Qi.speechCooldownMs||!!(A!=null&&A.isCritical);if(A&&A.salience>=Qi.salienceThreshold){u.set(A.id,x);const P=er(.45+A.salience*.55,.4,1),F={relAngle:A.relAngle,intensity:P,pattern:A.isCritical?[90,40,90]:[55],bearing:A.bearing};U?(i=x,s++,N={decision:"SPOKE",winner:A,spokenLine:A.cue,haptic:F,reason:`salience ${A.salience.toFixed(2)} >= ${Qi.salienceThreshold}`},f.unshift(A.cue),f.length>8&&(f.length=8)):(t++,N={decision:"HAPTIC",winner:A,spokenLine:null,haptic:F,reason:"speech rate-limited; haptic pulse sent"}),h.unshift({ts:new Date().toLocaleTimeString([],{hour12:!1,hour:"2-digit",minute:"2-digit",second:"2-digit"}),entity:A.name,dist:`${A.dist.toFixed(1)}m`,bearing:A.bearing,salience:A.salience.toFixed(2),decision:N.decision,reason:N.reason})}else if(l&&U){i=x,s++;const P=l.line,F={relAngle:l.relAngle,intensity:.5,pattern:[40],bearing:l.bearing};l=null,N={decision:"SPOKE",winner:A,spokenLine:P,haptic:F,reason:"navigation waypoint cue"},f.unshift(P),f.length>8&&(f.length=8),h.unshift({ts:new Date().toLocaleTimeString([],{hour12:!1,hour:"2-digit",minute:"2-digit",second:"2-digit"}),entity:"Route Guidance",dist:"-",bearing:F.bearing,salience:"0.68",decision:"SPOKE",reason:"turn-by-turn cue"})}else A?(t++,Math.random()<.18&&h.unshift({ts:new Date().toLocaleTimeString([],{hour12:!1,hour:"2-digit",minute:"2-digit",second:"2-digit"}),entity:A.name,dist:`${A.dist.toFixed(1)}m`,bearing:A.bearing,salience:A.salience.toFixed(2),decision:"SILENT",reason:A.redundancy>.3?"redundant / on cooldown":"low imminence x actionability"})):t++;h.length>100&&(h.length=100);const z=n>0?Math.max(0,Math.min(99.9,(n-s)/n*100)):98;return{entities:M.slice(0,7),winner:A,action:N,heartRate:Math.round(o),stats:{spokenCount:s,detectedCount:e,keptSilentCount:t,narratorUtterances:n,attentionSaved:z},silenceLog:h,narratorFeed:d,sentinelFeed:f}}}}function IE(){let s=0,e=14,t=0,n=.12,i=0,r=!1,o=0,a=null;const l=new Map,c=(u,h)=>u.filter(f=>f.isStatic&&Math.hypot(f.position.x-h.x,f.position.z-h.z)<9.5).map(f=>f.id).sort().slice(0,3).join("|");return{reset(u={x:0,z:14},h=0){s=u.x,e=u.z,t=(-h*180/Math.PI+360)%360,n=.08,i=0,r=!0,l.clear()},ingestCameraDepth(u){a=u},update(u,h,d,f,_=performance.now()){const g=Math.hypot(u.x-s,u.z-e);i+=Math.min(g,.5),n=Math.min(2.4,n+Math.min(g,.25)*.035);const p=_*7e-4;s=u.x+Math.cos(p)*n*.35,e=u.z+Math.sin(p)*n*.35,t=Math.round((-h*180/Math.PI+360)%360),!r&&i>.2&&(r=!0);let m=!1;const v=c(f,u);if(v){const y=l.get(v);y&&_-y.time>9e3&&n>.45?(n=.06,s=u.x,e=u.z,m=!0,o=_,y.time=_):y||l.set(v,{x:u.x,z:u.z,time:_})}return{x:s,z:e,headingDeg:t,driftM:n,locked:r,loopClosed:m,recentlyClosed:_-o<2500,keyframeCount:l.size,externalDepthHint:a}},forceRelocalize(u){n=.04,s=u.x,e=u.z,r=!0,o=performance.now()}}}function NE({beltContainer:s,countEl:e,onToast:t}){let n=0,i=null,r=null;const o=[];if(s){s.innerHTML="";for(let l=0;l<8;l++){const u=(l*45-90)*Math.PI/180,h=50+Math.cos(u)*38,d=50+Math.sin(u)*38,f=document.createElement("span");f.className="belt-node",f.style.left=`${h}%`,f.style.top=`${d}%`,f.title=`Actuator ${l+1}`,s.appendChild(f),o.push(f)}}const a=()=>{e&&(e.textContent=`vibrating ${n}`)};return{getPulseCount:()=>n,pulse(l=0,c=.7,u=[55]){var _;n++,a();const h=(l/(Math.PI*2)+1)%1,d=Math.round(h*8)%8,f=o[d];if(f&&(f.classList.add("is-firing"),f.classList.toggle("is-urgent",c>.8),window.setTimeout(()=>{f.classList.remove("is-firing","is-urgent")},320)),typeof navigator<"u"&&typeof navigator.vibrate=="function")try{navigator.vibrate(u)}catch{}if(r)try{const g=new Uint8Array([d,Math.round(c*255)]);(_=r.writeValueWithoutResponse)==null||_.call(r,g)}catch{}},async pairBluetoothBelt(){if(typeof navigator>"u"||!navigator.bluetooth)return t==null||t("Web Bluetooth unsupported in this browser — using phone vibrate + 8-node belt HUD"),!1;try{return i=await navigator.bluetooth.requestDevice({acceptAllDevices:!0,optionalServices:["generic_access"]}),t==null||t(`Paired haptic belt: ${i.name||"Sentinel Belt"}`),!0}catch(l){return t==null||t(`Bluetooth pairing cancelled (${(l==null?void 0:l.message)||"no device selected"})`),!1}},dispose(){var l;(l=i==null?void 0:i.gatt)!=null&&l.connected&&i.gatt.disconnect(),i=null,r=null}}}function UE({onCommand:s,onStatus:e,onToast:t}){let n=!1,i=null,r=!1;const o=typeof window<"u"&&"speechSynthesis"in window,a=typeof window<"u"&&(window.SpeechRecognition||window.webkitSpeechRecognition);return{speak:(u,{force:h=!1}={})=>{if(!(!u||n&&!h||!o))try{window.speechSynthesis.cancel();const d=new SpeechSynthesisUtterance(u);d.rate=1.08,d.pitch=1,d.volume=.92,window.speechSynthesis.speak(d)}catch{}},toggleListening:()=>{if(!a)return t==null||t("Voice recognition unsupported in this browser — use keys 1-9, V, or the command buttons."),!1;if(r&&i)return i.stop(),r=!1,e==null||e(!1),!1;try{return i=new a,i.lang="en-US",i.interimResults=!1,i.maxAlternatives=1,i.onstart=()=>{r=!0,e==null||e(!0),t==null||t('Listening… try "where are my keys", "run demo 6", "guide me", "start navigation", "emergency"')},i.onresult=u=>{var d,f,_,g,p;const h=((p=(g=(_=(f=(d=u.results)==null?void 0:d[0])==null?void 0:f[0])==null?void 0:_.transcript)==null?void 0:g.toLowerCase())==null?void 0:p.trim())||"";t==null||t(`Heard: "${h}"`),s==null||s(h)},i.onerror=u=>{r=!1,e==null||e(!1),t==null||t(`Voice input unavailable (${(u==null?void 0:u.error)||"mic blocked"})`)},i.onend=()=>{r=!1,e==null||e(!1)},i.start(),!0}catch{return r=!1,e==null||e(!1),t==null||t("Could not start SpeechRecognition."),!1}},setMuted(u){n=!!u,n&&o&&window.speechSynthesis.cancel()},isMuted:()=>n,dispose(){if(o&&window.speechSynthesis.cancel(),i&&r)try{i.stop()}catch{}}}}const OE="modulepreload",FE=function(s){return"/"+s},Nm={},Um=function(e,t,n){let i=Promise.resolve();if(t&&t.length>0){let o=function(c){return Promise.all(c.map(u=>Promise.resolve(u).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),l=(a==null?void 0:a.nonce)||(a==null?void 0:a.getAttribute("nonce"));i=o(t.map(c=>{if(c=FE(c),c in Nm)return;Nm[c]=!0;const u=c.endsWith(".css"),h=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${h}`))return;const d=document.createElement("link");if(d.rel=u?"stylesheet":OE,u||(d.as="script"),d.crossOrigin="",d.href=c,l&&d.setAttribute("nonce",l),document.head.appendChild(d),u)return new Promise((f,_)=>{d.addEventListener("load",f),d.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return i.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})},zE={person:1.65,bicycle:1.05,car:1.5,motorcycle:1.15,bus:2.9,truck:2.6,chair:.85,couch:.85,bed:.7,"dining table":.75,tv:.6,laptop:.3,keyboard:.14,mouse:.08,"cell phone":.15,bottle:.25,cup:.13,bowl:.12,book:.24,backpack:.45,handbag:.35,suitcase:.65,dog:.55,cat:.32,"potted plant":.55,door:2};function ca(s,e,t){return Math.max(e,Math.min(t,s))}function Om(s){return s<.28?"left":s<.43?"ahead-left":s<=.57?"ahead":s<=.72?"ahead-right":"right"}function BE(s){return s?s.charAt(0).toUpperCase()+s.slice(1):""}function kE({overlayEl:s,videoEl:e,canvasEl:t,statusEl:n,readoutEl:i,dictateBtn:r,identifyBtn:o,closeBtn:a,onDepth:l,onDetections:c,onDictate:u,onClose:h}){let d=!1,f=!0,_=null,g=null,p=null,m=0,v=0,y=[],x=!1,E=!1,b=0;const w=new Map,T=t==null?void 0:t.getContext("2d"),M=()=>{r&&(r.classList.toggle("is-active",f),r.textContent=f?"DICTATE: ON":"DICTATE: OFF")};M();const S=()=>{f=!f,M()};r==null||r.addEventListener("click",S);const A=()=>{if(!d)return!1;if(!y.length)return u==null||u("Camera active, no clear objects identified yet."),!0;const P=y.slice(0,3).map(F=>`${F.label} ${F.depthM.toFixed(1)} meters ${F.bearing}`).join(", ");return u==null||u(`I see ${P}.`,{force:!0}),!0};o==null||o.addEventListener("click",A);const L=P=>{if(!f||!P.length)return;const F=performance.now();if(F-b<3400)return;const Q=[...P].sort((le,fe)=>le.depthM-fe.depthM).find(le=>F-(w.get(le.label)||0)>6500);Q&&(w.set(Q.label,F),b=F,u==null||u(`${BE(Q.label)}, ${Q.depthM.toFixed(1)} meters ${Q.bearing}.`))},N=()=>{if(!d||(v=requestAnimationFrame(N),!T||!t))return;const P=t.width,F=t.height;if(T.clearRect(0,0,P,F),!x&&e&&e.readyState>=2)T.drawImage(e,0,0,P,F);else{T.fillStyle="#080e1c",T.fillRect(0,0,P,F),T.strokeStyle="rgba(0, 229, 195, 0.14)";for(let le=0;le<P;le+=24)T.beginPath(),T.moveTo(le,0),T.lineTo(le,F),T.stroke();T.fillStyle="rgba(143, 160, 188, 0.65)",T.font="10px Consolas, monospace",T.fillText("CAMERA PERMISSION / HARDWARE FALLBACK",10,F-10)}const I=8,Q=T.createLinearGradient(0,0,0,F);Q.addColorStop(0,"#FFB45E"),Q.addColorStop(.5,"#00E5C3"),Q.addColorStop(1,"#8B7CFF"),T.fillStyle=Q,T.globalAlpha=.72,T.fillRect(P-I-4,8,I,F-16),T.globalAlpha=1,y.forEach((le,fe)=>{const[K,re,ae,ie]=le.box,_e=K*(P-16),Se=re*F,ve=ae*(P-16),Fe=ie*F;T.strokeStyle=fe===0?"#FFB45E":"#00E5C3",T.lineWidth=fe===0?2:1.4,T.strokeRect(_e,Se,ve,Fe);const Le=`${le.label} ${Math.round(le.conf*100)}% · ${le.depthM.toFixed(1)}m`;T.fillStyle="rgba(7, 11, 21, 0.88)",T.fillRect(_e,Math.max(0,Se-15),Math.min(P-_e,Le.length*6.1+8),14),T.fillStyle=fe===0?"#FFB45E":"#00E5C3",T.font="10px Consolas, monospace",T.fillText(Le,_e+4,Math.max(10,Se-4))})},U=()=>{d=!1,E=!1,cancelAnimationFrame(v),window.clearTimeout(m),_&&(_.getTracks().forEach(P=>P.stop()),_=null),e&&(e.srcObject=null),p&&(p.terminate(),p=null),y=[],c==null||c(null),i&&(i.textContent=""),s&&(s.hidden=!0),h==null||h()};a==null||a.addEventListener("click",U);const z=async()=>{if(d){if(g&&!x&&e&&e.readyState>=2)try{const P=e.videoWidth||640,F=e.videoHeight||480,Q=(await g.detect(e,6,.44)).map(le=>{const[fe,K,re,ae]=le.bbox,ie=zE[le.class]||.55,_e=F*.92,Se=Number(ca(ie*_e/Math.max(ae,18),.3,18).toFixed(1)),ve=(fe+re/2)/P,Fe=(ve-.5)*1.1;return{label:le.class,conf:le.score,depthM:Se,bearing:Om(ve),relAngle:Fe,box:[ca(fe/P,0,1),ca(K/F,0,1),ca(re/P,0,1),ca(ae/F,0,1)]}});if(y=Q,Q.length){const le=Q.reduce((fe,K)=>fe+K.depthM,0)/Q.length;l==null||l(Number(le.toFixed(2))),L(Q),i&&(i.textContent=Q.slice(0,3).map(fe=>`${fe.label} (${fe.depthM.toFixed(1)}m ${fe.bearing})`).join(" · "))}else i&&(i.textContent="Scanning room — point camera at objects…");c==null||c(Q,{live:!0})}catch{}else p&&p.postMessage({type:"infer"});d&&(m=window.setTimeout(z,140))}},B=()=>{try{p=new Worker(new URL("/assets/ml-worker-BcDGir8U.js",import.meta.url),{type:"module"}),p.onmessage=P=>{if(!d)return;const F=P.data;F.type==="result"&&(y=(F.detections||[]).map(I=>({...I,bearing:Om(I.box[0]+I.box[2]/2),relAngle:(I.box[0]+I.box[2]/2-.5)*1.1})),l==null||l(F.meanDepthM||2.6),c==null||c(y,{live:!1}),i&&y.length&&(i.textContent=y.map(I=>`${I.label} (${I.depthM}m ${I.bearing})`).join(" · ")),L(y))},p.postMessage({type:"init"})}catch{}};return{start:async()=>{var P;if(d)return U(),!1;if(d=!0,w.clear(),s&&(s.hidden=!1),n&&(n.textContent="REAL ROOM · REQUESTING CAMERA…"),i&&(i.textContent="Starting live vision pipeline…"),(P=navigator.mediaDevices)!=null&&P.getUserMedia)try{try{_=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},width:{ideal:640},height:{ideal:480}},audio:!1})}catch{_=await navigator.mediaDevices.getUserMedia({video:!0,audio:!1})}x=!1,e&&(e.srcObject=_,await e.play().catch(()=>{}))}catch{x=!0}else x=!0;if(N(),x)n&&(n.textContent="CAMERA FALLBACK · SIMULATED STREAM"),B();else{n&&(n.textContent="REAL ROOM · LOADING VISION MODEL…");try{if(g||(await(await Um(()=>import("./dist-DosBrW-l.js"),__vite__mapDeps([0,1]))).ready(),g=await(await Um(()=>import("./coco-ssd.es2017.esm.min-DzN24Yni.js").then(Q=>Q.c),__vite__mapDeps([2,1]))).load({base:"lite_mobilenet_v2"})),!d)return!1;E=!0,n&&(n.textContent="REAL ROOM · LIVE VISION ACTIVE"),i&&(i.textContent="Point camera at objects to identify & dictate.")}catch{if(!d)return!1;n&&(n.textContent="REAL ROOM · LOCAL FALLBACK STREAM"),B()}}return z(),!0},stop:U,identifyNow:A,isActive:()=>d,isLiveModelReady:()=>E,dispose(){r==null||r.removeEventListener("click",S),o==null||o.removeEventListener("click",A),a==null||a.removeEventListener("click",U),U()}}}const HE={1:{id:1,title:"01 // CROSSING WITH APPROACHING VEHICLE",timeline:"Player nears zebra crossing while vehicle accelerates from the left.",summary:'Salience spikes above threshold; Sentinel delivers one urgent pulse + "Vehicle approaching crossing, stop now."'},2:{id:2,title:"02 // OPEN MANHOLE & KERB DROP",timeline:"Unguarded ground drop directly in walking path at 1.5 m.",summary:"Depth map flags sudden negative elevation; directional left-step cue averts fall."},3:{id:3,title:"03 // CROWD CONVERGENCE AHEAD",timeline:"Multiple pedestrians cross through the central plaza corridor.",summary:"Low-threat walkers remain silent; only the converging blocker triggers a gentle bear-right pulse."},4:{id:4,title:"04 // LOW OVERHEAD OBSTACLE",timeline:"Head-height beam overhangs the west walkway — invisible to canes.",summary:"MiDaS upper-frame depth detects overhang at 1.9 m height and warns before impact."},5:{id:5,title:"05 // UNMARKED STAIRS DOWN",timeline:"Descending stairwell ahead on the east path.",summary:"Ground-plane slope discontinuity fires early deceleration cue."},6:{id:6,title:"06 // BUS 22 ARRIVAL",timeline:"Bus 22 pulls up to the crossing shelter, doors 10 m ahead.",summary:"Non-urgent transit cue surfaces cleanly once; background clutter stays silent."},7:{id:7,title:"07 // FIND MY KEYS (MEMORY PALACE)",timeline:"Querying spatial memory for last-seen keys on the table.",summary:'Memory Palace recalls "on the bench table, 4 m left" and draws a violet path in 3D.'},8:{id:8,title:"08 // BODY-LANGUAGE INTENT READ",timeline:"Person approaches briskly — Sentinel classifies waving / friendly vs. hostile posture.",summary:"Intent cue informs the user without alarming false positives."},9:{id:9,title:"09 // SLAM-LITE RE-LOCALIZATION",timeline:"Simulated odometry drift corrected via place-memory loop closure.",summary:"Static landmark signature snaps drift back to 0.04 m with LOOP CLOSED confirmation."}};function VE({world:s,player:e,brain:t,slam:n,haptics:i,voice:r,titleCardEl:o,onToast:a,onEmergencyChange:l,onMemoryHighlight:c,reducedMotion:u}){let h=!1,d=!1,f=0,_=null,g=0,p=null,m=0,v=0;const y=L=>{o&&(o.querySelector(".sc-title").textContent=L.title,o.querySelector(".sc-timeline").textContent=L.timeline,o.querySelector(".sc-summary").textContent=L.summary,o.hidden=!1,window.clearTimeout(v),u||Et.fromTo(o,{opacity:0,y:18,clipPath:"inset(0 0 100% 0)"},{opacity:1,y:0,clipPath:"inset(0 0 0% 0)",duration:.45,ease:"power3.out"}),v=window.setTimeout(()=>{o.hidden=!0},4600))},x=()=>{const L=s.entities.find(N=>N.id==="person-intent");L&&(L.active=!1),s.entities.forEach(N=>{delete N.forceSalience})},E=L=>{const N=HE[L];if(!N)return;e.setAutoTour(!1),x(),y(N);const U=z=>s.entities.find(B=>B.id===z);switch(L){case 1:{e.teleport(0,1.8,0);const z=U("car-1");z&&(z.position={x:-8.5,y:.7,z:-3.2},z.velocity={x:4.8,y:0,z:0},z.forceSalience=.96);break}case 2:{e.teleport(1.1,11.2,0);const z=U("manhole");z&&(z.forceSalience=.94);break}case 3:{e.teleport(0,7,0);const z=U("ped-1"),B=U("ped-2");z&&(z.position={x:-1.4,y:.9,z:3.6},z.forceSalience=.82),B&&(B.position={x:1.6,y:.9,z:2.8});break}case 4:{e.teleport(-4.2,5.4,0);const z=U("overhead-beam");z&&(z.forceSalience=.92);break}case 5:{e.teleport(3.8,7.6,0);const z=U("stairs");z&&(z.forceSalience=.9);break}case 6:{e.teleport(3.8,2.2,-.35);const z=U("bus-22");z&&(z.position={x:9.5,y:1.35,z:-6.2},z.velocity={x:-2,y:0,z:0},z.forceSalience=.85),a==null||a("Bus 22 — arriving in 2 min · doors 10 m ahead");break}case 7:{e.teleport(-.4,2.5,.52);const z=t.queryMemory("keys");z&&(s.highlightMemoryTarget(z.position),c==null||c(z),r.speak(`Keys found: ${z.locationText}`),a==null||a(`Memory Palace: ${z.answer}`));break}case 8:{e.teleport(.4,7.5,0);const z=U("person-intent");z&&(z.active=!0,z.position={x:.4,y:.9,z:3.4},z.velocity={x:0,y:0,z:.85},z.intent="waving",z.cue="Person approaching ahead, waving — friendly intent.",z.forceSalience=.88);break}case 9:{n.forceRelocalize(e.position),a==null||a("LOOP CLOSED — drift snapped to 0.04 m via place memory"),r.speak("Position re-localized via place memory.");break}}},b=()=>{if(h=!h,h){const L=[{x:0,z:3},{x:0,z:-3},{x:2.5,z:-6},{x:0,z:-14.5}];s.setRoute(L),t.setNavCue({line:"Navigation active: head straight 8 meters toward crossing.",relAngle:0,bearing:"ahead"}),a==null||a("Turn-by-turn navigation ON — follow teal ground route")}else d||s.setRoute(null),a==null||a("Navigation OFF");return h},w=()=>{if(d=!d,t.setEmergencyMode(d),s.setEmergency(d),l==null||l(d),d){s.setRoute([{x:0,z:-15.5}]),r.speak("Fire alarm! Follow bright route straight to nearest exit.",{force:!0}),a==null||a("EMERGENCY MODE ACTIVE — routing to North Exit");try{const L=window.AudioContext||window.webkitAudioContext;if(L){_=new L;const N=()=>{if(!_||!d)return;const U=_.createOscillator(),z=_.createGain();U.type="sawtooth",U.frequency.setValueAtTime(880,_.currentTime),z.gain.setValueAtTime(.06,_.currentTime),z.gain.exponentialRampToValueAtTime(.001,_.currentTime+.25),U.connect(z),z.connect(_.destination),U.start(),U.stop(_.currentTime+.26)};N(),g=window.setInterval(N,900)}}catch{}}else window.clearInterval(g),_&&(_.close().catch(()=>{}),_=null),h||s.setRoute(null),a==null||a("Emergency Mode cleared");return d},T=()=>{const L=`dropped-${Date.now()}`,N={x:Number((e.position.x-Math.sin(e.getYaw())*.9).toFixed(2)),y:.25,z:Number((e.position.z-Math.cos(e.getYaw())*.9).toFixed(2))},U={id:L,name:"Dropped Parcel",category:"object",position:N,velocity:{x:0,y:0,z:0},size:{w:.4,h:.3,d:.4},isStatic:!0,isHazard:!1,actionable:.3,rememberedLocation:`dropped at (${N.x}m, ${N.z}m)`,cue:"Dropped parcel logged in Memory Palace.",active:!0};s.addDynamicObject(U),t.rememberDroppedObject(U),a==null||a(`Memory Palace: logged Dropped Parcel at (${N.x}m, ${N.z}m)`),r.speak("Dropped parcel remembered.")},M=()=>{const L=[{label:"OBJECT SCAN",result:"Stainless tumbler, 0.8 m ahead on table."},{label:"CURRENCY SCAN",result:"500 INR note detected — verified texture & watermark."},{label:"MEDICATION LABEL",result:"Metformin 500mg · Take 1 tablet after dinner."}],N=L[f%L.length];f=(f+1)%L.length,a==null||a(`${N.label}: ${N.result}`),r.speak(N.result),i.pulse(0,.55,[45])},S=()=>{const L=s.entities.find(q=>q.id==="phone");if(!L)return;const N=L.position.x-e.position.x,U=L.position.z-e.position.z,z=Math.hypot(N,U).toFixed(1),B=Math.atan2(N,-U)-e.getYaw();i.pulse(B,.9,[80,40,80]),s.highlightMemoryTarget(L.position),a==null||a(`Clap-whistle matched! Phone pinging ${z} m away.`),r.speak(`Phone pinging ${z} meters away.`);try{const q=window.AudioContext||window.webkitAudioContext;if(q){const P=new q,F=P.createOscillator(),I=P.createGain();F.type="sine",F.frequency.setValueAtTime(1320,P.currentTime),F.frequency.exponentialRampToValueAtTime(660,P.currentTime+.35),I.gain.setValueAtTime(.08,P.currentTime),I.gain.exponentialRampToValueAtTime(.001,P.currentTime+.38),F.connect(I),I.connect(P.destination),F.start(),F.stop(P.currentTime+.4),window.setTimeout(()=>P.close().catch(()=>{}),500)}}catch{}};return{runScenario:E,toggleNavigation:b,toggleEmergency:w,dropCarriedObject:T,runScanMode:M,listenClapWhistle:async()=>{var L;if(!((L=navigator.mediaDevices)!=null&&L.getUserMedia)){S();return}try{p=await navigator.mediaDevices.getUserMedia({audio:!0});const N=window.AudioContext||window.webkitAudioContext,U=new N,z=U.createMediaStreamSource(p),B=U.createAnalyser();B.fftSize=256,z.connect(B);const q=new Uint8Array(B.frequencyBinCount);a==null||a('Listening for clap/whistle (3s)… or click "Find Phone Ping" in Help');const P=performance.now(),F=()=>{if(B.getByteFrequencyData(q),Math.max(...q)>205||performance.now()-P>3e3){p==null||p.getTracks().forEach(Q=>Q.stop()),U.close().catch(()=>{}),S();return}m=requestAnimationFrame(F)};F()}catch{S()}},triggerPhonePing:S,toggleAutoTour(){const L=!e.isAutoTour();return e.setAutoTour(L),a==null||a(L?"AUTO TOUR ON — hands-free plaza walk (press any key to stop)":"AUTO TOUR OFF"),L},dispose(){window.clearTimeout(v),window.clearInterval(g),cancelAnimationFrame(m),_&&_.close().catch(()=>{}),p&&p.getTracks().forEach(L=>L.stop())}}}function GE({root:s,reducedMotion:e}){const t=s.querySelector(".sim-topbar"),n=s.querySelector("#hud-hr"),i=s.querySelector("#hud-sensor"),r=s.querySelector("#hud-loc"),o=s.querySelector("#hud-loc-detail"),a=s.querySelector("#sim-reticle"),l=s.querySelector("#hud-silence-dot"),c=s.querySelector("#hud-caption"),u=s.querySelector("#sim-aria-live"),h=s.querySelector("#hud-toast"),d=s.querySelector("#privacy-shield-overlay");let f=0,_=0,g=0,p=0;const m=["Environment — dry · 22°C · ambient 41 dB","Bus 22 — arriving in 2 min · doors 10 m ahead","Privacy posture: 100% on-device · nothing leaves your device"],v=window.setInterval(()=>{p=(p+1)%m.length,y(m[p],3800)},14e3);function y(w,T=3600){h&&(h.textContent=w,h.classList.add("is-visible"),window.clearTimeout(_),_=window.setTimeout(()=>{h.classList.remove("is-visible")},T))}function x(w){w&&(u&&(u.textContent=w),c&&(c.textContent=w,c.classList.add("is-visible"),s.classList.remove("is-silent-emphasis"),a&&!e&&Et.fromTo(a,{scale:1},{scale:1.55,duration:.22,yoyo:!0,repeat:1,ease:"power2.out"}),window.clearTimeout(f),f=window.setTimeout(()=>{c.classList.remove("is-visible")},3400)))}function E(){l&&(l.classList.add("is-visible"),s.classList.add("is-silent-emphasis"),window.clearTimeout(g),g=window.setTimeout(()=>{l.classList.remove("is-visible"),s.classList.remove("is-silent-emphasis")},1100))}function b(){if(e||!t)return;const w=t.querySelectorAll(".hud-chip, .hud-btn"),T=s.querySelectorAll(".sim-panel");Et.fromTo(w,{y:-14,opacity:0},{y:0,opacity:1,duration:.45,stagger:.04,ease:"power2.out"}),Et.fromTo(T,{y:18,opacity:0},{y:0,opacity:1,duration:.5,stagger:.08,ease:"power3.out",delay:.12})}return{playEntrance:b,showToast:y,showSpokenCaption:x,pulseSilence:E,setPrivacyShield(w){i&&(i.textContent=w?"SENSOR: ULTRASOUND":"SENSOR: CAMERA+ULTRASOUND",i.classList.toggle("is-violet",w)),d&&(d.hidden=!w)},updateTelemetry({heartRate:w,slamState:T}){n&&(n.textContent=`♥ ${w} bpm`,n.classList.toggle("is-danger",w>=100)),r&&T&&(r.textContent=T.locked?"📍 LOCKED":"📍 ACQUIRING",r.classList.toggle("is-teal",T.locked),o&&(o.textContent=`x:${T.x.toFixed(1)}m · z:${T.z.toFixed(1)}m · hdg:${T.headingDeg}° · drift:${T.driftM.toFixed(2)}m — odometry + place-memory loop closure — never GPS indoors; GPS only as a sensor-fusion fallback on mobile`))},dispose(){window.clearTimeout(f),window.clearTimeout(_),window.clearTimeout(g),window.clearInterval(v)}}}/*!
 * matrix 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var cr,Ss,Md,Jc,xa,mc,Fc,Na,Li="transform",yf=Li+"Origin",A_,bd=function(e){var t=e.ownerDocument||e;for(!(Li in e.style)&&("msTransform"in e.style)&&(Li="msTransform",yf=Li+"Origin");t.parentNode&&(t=t.parentNode););if(Ss=window,Fc=new Cs,t){cr=t,Md=t.documentElement,Jc=t.body,Na=cr.createElementNS("http://www.w3.org/2000/svg","g"),Na.style.transform="none";var n=t.createElement("div"),i=t.createElement("div"),r=t&&(t.body||t.firstElementChild);r&&r.appendChild&&(r.appendChild(n),n.appendChild(i),n.style.position="static",n.style.transform="translate3d(0,0,1px)",A_=i.offsetParent!==n,r.removeChild(n))}return t},WE=function(e){for(var t,n;e&&e!==Jc;)n=e._gsap,n&&n.uncache&&n.get(e,"x"),n&&!n.scaleX&&!n.scaleY&&n.renderTransform&&(n.scaleX=n.scaleY=1e-4,n.renderTransform(1,n),t?t.push(n):t=[n]),e=e.parentNode;return t},C_=[],R_=[],wd=function(){return Ss.pageYOffset||cr.scrollTop||Md.scrollTop||Jc.scrollTop||0},Ed=function(){return Ss.pageXOffset||cr.scrollLeft||Md.scrollLeft||Jc.scrollLeft||0},Td=function(e){return e.ownerSVGElement||((e.tagName+"").toLowerCase()==="svg"?e:null)},XE=function s(e){if(Ss.getComputedStyle(e).position==="fixed")return!0;if(e=e.parentNode,e&&e.nodeType===1)return s(e)},ju=function s(e,t){if(e.parentNode&&(cr||bd(e))){var n=Td(e),i=n?n.getAttribute("xmlns")||"http://www.w3.org/2000/svg":"http://www.w3.org/1999/xhtml",r=n?t?"rect":"g":"div",o=t!==2?0:100,a=t===3?100:0,l={position:"absolute",display:"block",pointerEvents:"none",margin:"0",padding:"0"},c=cr.createElementNS?cr.createElementNS(i.replace(/^https/,"http"),r):cr.createElement(r);return t&&(n?(mc||(mc=s(e)),c.setAttribute("width",.01),c.setAttribute("height",.01),c.setAttribute("transform","translate("+o+","+a+")"),c.setAttribute("fill","transparent"),mc.appendChild(c)):(xa||(xa=s(e),Object.assign(xa.style,l)),Object.assign(c.style,l,{width:"0.1px",height:"0.1px",top:a+"px",left:o+"px"}),xa.appendChild(c))),c}throw"Need document and parent."},qE=function(e){for(var t=new Cs,n=0;n<e.numberOfItems;n++)t.multiply(e.getItem(n).matrix);return t},P_=function(e){var t=e.getCTM(),n;return t||(n=e.style[Li],e.style[Li]="none",e.appendChild(Na),t=Na.getCTM(),e.removeChild(Na),n?e.style[Li]=n:e.style.removeProperty(Li.replace(/([A-Z])/g,"-$1").toLowerCase())),t||Fc.clone()},YE=function(e,t){var n=Td(e),i=e===n,r=n?C_:R_,o=e.parentNode,a=o&&!n&&o.shadowRoot&&o.shadowRoot.appendChild?o.shadowRoot:o,l,c,u,h,d,f;if(e===Ss)return e;if(r.length||r.push(ju(e,1),ju(e,2),ju(e,3)),l=n?mc:xa,n)i?(u=P_(e),h=-u.e/u.a,d=-u.f/u.d,c=Fc):e.getBBox?(u=e.getBBox(),c=e.transform?e.transform.baseVal:{},c=c.numberOfItems?c.numberOfItems>1?qE(c):c.getItem(0).matrix:Fc,h=c.a*u.x+c.c*u.y,d=c.b*u.x+c.d*u.y):(c=new Cs,h=d=0),t&&e.tagName.toLowerCase()==="g"&&(h=d=0),(i||!e.getBoundingClientRect().width?n:o).appendChild(l),l.setAttribute("transform","matrix("+c.a+","+c.b+","+c.c+","+c.d+","+(c.e+h)+","+(c.f+d)+")");else{if(h=d=0,A_)for(c=e.offsetParent,u=e;u&&(u=u.parentNode)&&u!==c&&u.parentNode;)(Ss.getComputedStyle(u)[Li]+"").length>4&&(h=u.offsetLeft,d=u.offsetTop,u=0);if(f=Ss.getComputedStyle(e),f.position!=="absolute"&&f.position!=="fixed")for(c=e.offsetParent;o&&o!==c;)h+=o.scrollLeft||0,d+=o.scrollTop||0,o=o.parentNode;u=l.style,u.top=e.offsetTop-d+"px",u.left=e.offsetLeft-h+"px",u[Li]=f[Li],u[yf]=f[yf],u.position=f.position==="fixed"?"fixed":"absolute",a.appendChild(l)}return l},Qu=function(e,t,n,i,r,o,a){return e.a=t,e.b=n,e.c=i,e.d=r,e.e=o,e.f=a,e},Cs=(function(){function s(t,n,i,r,o,a){t===void 0&&(t=1),n===void 0&&(n=0),i===void 0&&(i=0),r===void 0&&(r=1),o===void 0&&(o=0),a===void 0&&(a=0),Qu(this,t,n,i,r,o,a)}var e=s.prototype;return e.inverse=function(){var n=this.a,i=this.b,r=this.c,o=this.d,a=this.e,l=this.f,c=n*o-i*r||1e-10;return Qu(this,o/c,-i/c,-r/c,n/c,(r*l-o*a)/c,-(n*l-i*a)/c)},e.multiply=function(n){var i=this.a,r=this.b,o=this.c,a=this.d,l=this.e,c=this.f,u=n.a,h=n.c,d=n.b,f=n.d,_=n.e,g=n.f;return Qu(this,u*i+d*o,u*r+d*a,h*i+f*o,h*r+f*a,l+_*i+g*o,c+_*r+g*a)},e.clone=function(){return new s(this.a,this.b,this.c,this.d,this.e,this.f)},e.equals=function(n){var i=this.a,r=this.b,o=this.c,a=this.d,l=this.e,c=this.f;return i===n.a&&r===n.b&&o===n.c&&a===n.d&&l===n.e&&c===n.f},e.apply=function(n,i){i===void 0&&(i={});var r=n.x,o=n.y,a=this.a,l=this.b,c=this.c,u=this.d,h=this.e,d=this.f;return i.x=r*a+o*c+h||0,i.y=r*l+o*u+d||0,i},s})();function bn(s,e,t,n){if(!s||!s.parentNode||(cr||bd(s)).documentElement===s)return new Cs;var i=WE(s),r=Td(s),o=r?C_:R_,a=YE(s,t),l=o[0].getBoundingClientRect(),c=o[1].getBoundingClientRect(),u=o[2].getBoundingClientRect(),h=a.parentNode,d=!n&&XE(s),f=new Cs((c.left-l.left)/100,(c.top-l.top)/100,(u.left-l.left)/100,(u.top-l.top)/100,l.left+(d?0:Ed()),l.top+(d?0:wd()));if(h.removeChild(a),i)for(l=i.length;l--;)c=i[l],c.scaleX=c.scaleY=0,c.renderTransform(1,c);return e?f.inverse():f}/*!
 * Flip 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var $E=1,Vo,hn,Nt,Ua,Ar,ur,Sf,Fm=function(e,t){return e.actions.forEach(function(n){return n.vars[t]&&n.vars[t](n)})},Mf={},zm=180/Math.PI,ZE=Math.PI/180,zc={},Bm={},jc={},Ad=function(e){return typeof e=="string"?e.split(" ").join("").split(","):e},KE=Ad("onStart,onUpdate,onComplete,onReverseComplete,onInterrupt"),Qc=Ad("transform,transformOrigin,width,height,position,top,left,opacity,zIndex,maxWidth,maxHeight,minWidth,minHeight"),Oa=function(e){return Vo(e)[0]||console.warn("Element not found:",e)},ho=function(e){return Math.round(e*1e4)/1e4||0},eh=function(e,t,n){return e.forEach(function(i){return i.classList[n](t)})},km={zIndex:1,kill:1,simple:1,spin:1,clearProps:1,targets:1,toggleClass:1,onComplete:1,onUpdate:1,onInterrupt:1,onStart:1,delay:1,repeat:1,repeatDelay:1,yoyo:1,scale:1,fade:1,absolute:1,props:1,onEnter:1,onLeave:1,custom:1,paused:1,nested:1,prune:1,absoluteOnLeave:1,scrollTrigger:1},L_={zIndex:1,simple:1,clearProps:1,scale:1,absolute:1,fitChild:1,getVars:1,props:1},D_=function(e){return e.replace(/([A-Z])/g,"-$1").toLowerCase()},fo=function(e,t){var n={},i;for(i in e)t[i]||(n[i]=e[i]);return n},Cd={},I_=function(e){var t=Cd[e]=Ad(e);return jc[e]=t.concat(Qc),t},JE=function(e){var t=e._gsap||hn.core.getCache(e);return t.gmCache===hn.ticker.frame?t.gMatrix:(t.gmCache=hn.ticker.frame,t.gMatrix=bn(e,!0,!1,!0))},jE=function s(e,t,n){n===void 0&&(n=0);for(var i=e.parentNode,r=1e3*Math.pow(10,n)*(t?-1:1),o=t?-r*900:0;e;)o+=r,e=e.previousSibling;return i?o+s(i,t,n+1):o},Bc=function(e,t,n){return e.forEach(function(i){return i.d=jE(n?i.element:i.t,t)}),e.sort(function(i,r){return i.d-r.d}),e},Ka=function(e,t){for(var n=e.element.style,i=e.css=e.css||[],r=t.length,o,a;r--;)o=t[r],a=n[o]||n.getPropertyValue(o),i.push(a?o:Bm[o]||(Bm[o]=D_(o)),a);return n},kc=function(e){var t=e.css,n=e.element.style,i=0;for(e.cache.uncache=1;i<t.length;i+=2)t[i+1]?n[t[i]]=t[i+1]:n.removeProperty(t[i]);!t[t.indexOf("transform")+1]&&n.translate&&(n.removeProperty("translate"),n.removeProperty("scale"),n.removeProperty("rotate"))},Hm=function(e,t){e.forEach(function(n){return n.a.cache.uncache=1}),t||e.finalStates.forEach(kc)},th="paddingTop,paddingRight,paddingBottom,paddingLeft,gridArea,transition".split(","),Rd=function(e,t,n){var i=e.element,r=e.width,o=e.height,a=e.uncache,l=e.getProp,c=i.style,u=4,h,d,f;if(typeof t!="object"&&(t=e),Nt&&n!==1)return Nt._abs.push({t:i,b:e,a:e,sd:0}),Nt._final.push(function(){return(e.cache.uncache=1)&&kc(e)}),i;for(d=l("display")==="none",(!e.isVisible||d)&&(d&&(Ka(e,["display"]).display=t.display),e.matrix=t.matrix,e.width=r=e.width||t.width,e.height=o=e.height||t.height),Ka(e,th),f=window.getComputedStyle(i);u--;)c[th[u]]=f[th[u]];if(c.gridArea="1 / 1 / 1 / 1",c.transition="none",c.position="absolute",c.width=r+"px",c.height=o+"px",c.top||(c.top="0px"),c.left||(c.left="0px"),a)h=new Rs(i);else if(h=fo(e,zc),h.position="absolute",e.simple){var _=i.getBoundingClientRect();h.matrix=new Cs(1,0,0,1,_.left+Ed(),_.top+wd())}else h.matrix=bn(i,!1,!1,!0);return h=Ao(h,e,!0),e.x=ur(h.x,.01),e.y=ur(h.y,.01),i},Vm=function(e,t){return t!==!0&&(t=Vo(t),e=e.filter(function(n){if(t.indexOf((n.sd<0?n.b:n.a).element)!==-1)return!0;n.t._gsap.renderTransform(1),n.b.isVisible&&(n.t.style.width=n.b.width+"px",n.t.style.height=n.b.height+"px")})),e},N_=function(e){return Bc(e,!0).forEach(function(t){return(t.a.isVisible||t.b.isVisible)&&Rd(t.sd<0?t.b:t.a,t.b,1)})},QE=function(e,t){return t&&e.idLookup[bf(t).id]||e.elementStates[0]},bf=function(e,t,n,i){return e instanceof Rs?e:e instanceof Ii?QE(e,i):new Rs(typeof e=="string"?Oa(e)||console.warn(e+" not found"):e,t,n)},eT=function(e,t){for(var n=hn.getProperty(e.element,null,"native"),i=e.props={},r=t.length;r--;)i[t[r]]=(n(t[r])+"").trim();return i.zIndex&&(i.zIndex=parseFloat(i.zIndex)||0),e},U_=function(e,t){var n=e.style||e,i;for(i in t)n[i]=t[i]},tT=function(e){var t=e.getAttribute("data-flip-id");return t||e.setAttribute("data-flip-id",t="auto-"+$E++),t},O_=function(e){return e.map(function(t){return t.element})},Gm=function(e,t,n){return e&&t.length&&n.add(e(O_(t),n,new Ii(t,0,!0)),0)},Ao=function(e,t,n,i,r,o){var a=e.element,l=e.cache,c=e.parent,u=e.x,h=e.y,d=t.width,f=t.height,_=t.scaleX,g=t.scaleY,p=t.rotation,m=t.bounds,v=o&&Sf&&Sf(a,"transform,width,height"),y=e,x=t.matrix,E=x.e,b=x.f,w=e.bounds.width!==m.width||e.bounds.height!==m.height||e.scaleX!==_||e.scaleY!==g||e.rotation!==p,T=!w&&e.simple&&t.simple&&!r,M,S,A,L,N,U,z;return T||!c?(_=g=1,p=M=0):(N=JE(c),U=N.clone().multiply(t.ctm?t.matrix.clone().multiply(t.ctm):t.matrix),p=ho(Math.atan2(U.b,U.a)*zm),M=ho(Math.atan2(U.c,U.d)*zm+p)%360,_=Math.sqrt(Math.pow(U.a,2)+Math.pow(U.b,2)),g=Math.sqrt(Math.pow(U.c,2)+Math.pow(U.d,2))*Math.cos(M*ZE),r&&(r=Vo(r)[0],L=hn.getProperty(r),z=r.getBBox&&typeof r.getBBox=="function"&&r.getBBox(),y={scaleX:L("scaleX"),scaleY:L("scaleY"),width:z?z.width:Math.ceil(parseFloat(L("width","px"))),height:z?z.height:parseFloat(L("height","px"))}),l.rotation=p+"deg",l.skewX=M+"deg"),n?(_*=d===y.width||!y.width?1:d/y.width,g*=f===y.height||!y.height?1:f/y.height,l.scaleX=_,l.scaleY=g):(d=ur(d*_/y.scaleX,0),f=ur(f*g/y.scaleY,0),a.style.width=d+"px",a.style.height=f+"px"),i&&U_(a,t.props),T||!c?(u+=E-e.matrix.e,h+=b-e.matrix.f):w||c!==t.parent?(l.x=u+"px",l.y=h+"px",l.renderTransform(1,l),U=bn(r||a,!1,!1,!0),S=N.apply({x:U.e,y:U.f}),A=N.apply({x:E,y:b}),u+=A.x-S.x,h+=A.y-S.y):(N.e=N.f=0,A=N.apply({x:E-e.matrix.e,y:b-e.matrix.f}),u+=A.x,h+=A.y),u=ur(u,.02),h=ur(h,.02),o&&!(o instanceof Rs)?v&&v.revert():(l.x=u+"px",l.y=h+"px",l.renderTransform(1,l)),o&&(o.x=u,o.y=h,o.rotation=p,o.skewX=M,n?(o.scaleX=_,o.scaleY=g):(o.width=d,o.height=f)),o||l},nh=function(e,t){return e instanceof Ii?e:new Ii(e,t)},F_=function(e,t,n){var i=e.idLookup[n],r=e.alt[n];return r.isVisible&&(!(t.getElementState(r.element)||r).isVisible||!i.isVisible)?r:i},ih=[],rh="width,height,overflowX,overflowY".split(","),Yl,Wm=function(e){if(e!==Yl){var t=Ar.style,n=Ar.clientWidth===window.outerWidth,i=Ar.clientHeight===window.outerHeight,r=4;if(e&&(n||i)){for(;r--;)ih[r]=t[rh[r]];n&&(t.width=Ar.clientWidth+"px",t.overflowY="hidden"),i&&(t.height=Ar.clientHeight+"px",t.overflowX="hidden"),Yl=e}else if(Yl){for(;r--;)ih[r]?t[rh[r]]=ih[r]:t.removeProperty(D_(rh[r]));Yl=e}}},Xm=function(e,t){for(var n=0;n<e.length;n+=3)hn.set(e[n],{clearProps:!0}),e[n].setAttribute("style",e[n+t]),e[n]._gsap.gmCache=-1},sh=function(e,t,n,i){e instanceof Ii&&t instanceof Ii||console.warn("Not a valid state object."),n=n||{};var r=n,o=r.clearProps,a=r.onEnter,l=r.onLeave,c=r.absolute,u=r.absoluteOnLeave,h=r.custom,d=r.delay,f=r.paused,_=r.repeat,g=r.repeatDelay,p=r.yoyo,m=r.toggleClass,v=r.nested,y=r.zIndex,x=r.scale,E=r.fade,b=r.stagger,w=r.spin,T=r.prune,M=r.scrollTrigger,S=("props"in n?n:e).props,A=fo(n,km),L=hn.timeline({delay:d,paused:f,repeat:_,repeatDelay:g,yoyo:p,scrollTrigger:M,data:"isFlip"}),N=A,U=[],z=[],B=[],q=[],P=w===!0?1:w||0,F=typeof w=="function"?w:function(){return P},I=e.interrupted||t.interrupted,Q=L[i!==1?"to":"from"],le,fe,K,re,ae,ie,_e,Se,ve,Fe,Le,Me,O,Ne;for(fe in t.idLookup)Le=t.alt[fe]?F_(t,e,fe):t.idLookup[fe],ae=Le.element,Fe=e.idLookup[fe],e.alt[fe]&&ae===Fe.element&&(e.alt[fe].isVisible||!Le.isVisible)&&(Fe=e.alt[fe]),Fe?(ie={t:ae,b:Fe,a:Le,sd:Fe.element===ae?0:Le.isVisible?1:-1},B.push(ie),ie.sd&&(ie.sd<0&&(ie.b=Le,ie.a=Fe),I&&Ka(ie.b,S?jc[S]:Qc),E&&B.push(ie.swap={t:Fe.element,b:ie.b,a:ie.a,sd:-ie.sd,swap:ie})),ae._flip=Fe.element._flip=Nt?Nt.timeline:L):Le.isVisible&&(B.push({t:ae,b:fo(Le,{isVisible:1}),a:Le,sd:0,entering:1}),ae._flip=Nt?Nt.timeline:L);if(S&&(Cd[S]||I_(S)).forEach(function(ne){return A[ne]=function(be){return B[be].a.props[ne]}}),B.finalStates=ve=[],Me=function(){Bc(B),Wm(!0);var be=[];for(re=0;re<B.length;re++)ie=B[re],O=ie.a,Ne=ie.b,T&&!O.isDifferent(Ne)&&!ie.entering?B.splice(re--,1):(ae=ie.t,v&&!(ie.sd<0)&&re&&(O=ie.a=O.clone({matrix:bn(ae,!1,!1,!0)})),Ne.isVisible&&O.isVisible?(ie.sd<0?(v&&Xm(be,1),_e=new Rs(ae,S,e.simple),Ao(_e,O,x,0,0,_e),_e.matrix=bn(ae,!1,!1,!0),_e.bounds=ae.getBoundingClientRect(),_e.css=ie.b.css,ie.a=O=_e,E&&(ae.style.opacity=I?Ne.opacity:O.opacity),b&&q.push(ae),v&&(Xm(be,2),be.push(ae,ae.getAttribute("style")))):ie.sd>0&&E&&(ae.style.opacity=I?O.opacity-Ne.opacity:"0"),Ao(O,Ne,x,S),v&&ie.sd<0&&be.push(ae.getAttribute("style"))):Ne.isVisible!==O.isVisible&&(Ne.isVisible?O.isVisible||(Ne.css=O.css,z.push(Ne),B.splice(re--,1),c&&v&&Ao(O,Ne,x,S)):(O.isVisible&&U.push(O),B.splice(re--,1))),x||(ae.style.maxWidth=Math.max(O.width,Ne.width)+"px",ae.style.maxHeight=Math.max(O.height,Ne.height)+"px",ae.style.minWidth=Math.min(O.width,Ne.width)+"px",ae.style.minHeight=Math.min(O.height,Ne.height)+"px"),v&&m&&ae.classList.add(m)),ve.push(O);var ue;if(m&&(ue=ve.map(function(H){return H.element}),v&&ue.forEach(function(H){return H.classList.remove(m)})),Wm(!1),x?(A.scaleX=function(H){return B[H].a.scaleX},A.scaleY=function(H){return B[H].a.scaleY}):(A.width=function(H){return B[H].a.width+"px"},A.height=function(H){return B[H].a.height+"px"},A.autoRound=n.autoRound||!1),A.x=function(H){return B[H].a.x+"px"},A.y=function(H){return B[H].a.y+"px"},A.rotation=function(H){return B[H].a.rotation+(w?F(H,Se[H],Se)*360:0)},A.skewX=function(H){return B[H].a.skewX},Se=B.map(function(H){return H.t}),(y||y===0)&&(A.modifiers={zIndex:function(){return y}},A.zIndex=y,A.immediateRender=n.immediateRender!==!1),E&&(A.opacity=function(H){return B[H].sd<0?0:B[H].sd>0?B[H].a.opacity:"+=0"}),q.length){b=hn.utils.distribute(b);var D=Se.slice(q.length);A.stagger=function(H,oe){return b(~q.indexOf(oe)?Se.indexOf(B[H].swap.t):H,oe,D)}}if(KE.forEach(function(H){return n[H]&&L.eventCallback(H,n[H],n[H+"Params"])}),h&&Se.length){N=fo(A,km),"scale"in h&&(h.scaleX=h.scaleY=h.scale,delete h.scale);for(fe in h)le=fo(h[fe],L_),le[fe]=A[fe],!("duration"in le)&&"duration"in A&&(le.duration=A.duration),le.stagger=A.stagger,Q.call(L,Se,le,0),delete N[fe]}(Se.length||z.length||U.length)&&(m&&L.add(function(){return eh(ue,m,L._zTime<0?"remove":"add")},0)&&!f&&eh(ue,m,"add"),Se.length&&Q.call(L,Se,N,0)),Gm(a,U,L),Gm(l,z,L);var C=Nt&&Nt.timeline;C&&(C.add(L,0),Nt._final.push(function(){return Hm(B,!o)})),K=L.duration(),L.call(function(){var H=L.time()>=K;H&&!C&&Hm(B,!o),m&&eh(ue,m,H?"remove":"add")})},u&&(c=B.filter(function(ne){return!ne.sd&&!ne.a.isVisible&&ne.b.isVisible}).map(function(ne){return ne.a.element})),Nt){var De;c&&(De=Nt._abs).push.apply(De,Vm(B,c)),Nt._run.push(Me)}else c&&N_(Vm(B,c)),Me();var $=Nt?Nt.timeline:L;return $.revert=function(){return Pd($,1,1)},$},nT=function s(e){e.vars.onInterrupt&&e.vars.onInterrupt.apply(e,e.vars.onInterruptParams||[]),e.getChildren(!0,!1,!0).forEach(s)},Pd=function(e,t,n){if(e&&e.progress()<1&&(!e.paused()||n))return t&&(nT(e),t<2&&e.progress(1),e.kill()),!0},$l=function(e){for(var t=e.idLookup={},n=e.alt={},i=e.elementStates,r=i.length,o;r--;)o=i[r],t[o.id]?n[o.id]=o:t[o.id]=o},Ii=(function(){function s(t,n,i){if(this.props=n&&n.props,this.simple=!!(n&&n.simple),i)this.targets=O_(t),this.elementStates=t,$l(this);else{this.targets=Vo(t);var r=n&&(n.kill===!1||n.batch&&!n.kill);Nt&&!r&&Nt._kill.push(this),this.update(r||!!Nt)}}var e=s.prototype;return e.update=function(n){var i=this;return this.elementStates=this.targets.map(function(r){return new Rs(r,i.props,i.simple)}),$l(this),this.interrupt(n),this.recordInlineStyles(),this},e.clear=function(){return this.targets.length=this.elementStates.length=0,$l(this),this},e.fit=function(n,i,r){for(var o=Bc(this.elementStates.slice(0),!1,!0),a=(n||this).idLookup,l=0,c,u;l<o.length;l++)c=o[l],r&&(c.matrix=bn(c.element,!1,!1,!0)),u=a[c.id],u&&Ao(c,u,i,!0,0,c),c.matrix=bn(c.element,!1,!1,!0);return this},e.getProperty=function(n,i){var r=this.getElementState(n)||zc;return(i in r?r:r.props||zc)[i]},e.add=function(n){for(var i=n.targets.length,r=this.idLookup,o=this.alt,a,l,c;i--;)l=n.elementStates[i],c=r[l.id],c&&(l.element===c.element||o[l.id]&&o[l.id].element===l.element)?(a=this.elementStates.indexOf(l.element===c.element?c:o[l.id]),this.targets.splice(a,1,n.targets[i]),this.elementStates.splice(a,1,l)):(this.targets.push(n.targets[i]),this.elementStates.push(l));return n.interrupted&&(this.interrupted=!0),n.simple||(this.simple=!1),$l(this),this},e.compare=function(n){var i=n.idLookup,r=this.idLookup,o=[],a=[],l=[],c=[],u=[],h=n.alt,d=this.alt,f=function(T,M,S){return(T.isVisible!==M.isVisible?T.isVisible?l:c:T.isVisible?a:o).push(S)&&u.push(S)},_=function(T,M,S){return u.indexOf(S)<0&&f(T,M,S)},g,p,m,v,y,x,E,b;for(m in i)y=h[m],x=d[m],g=y?F_(n,this,m):i[m],v=g.element,p=r[m],x?(b=p.isVisible||!x.isVisible&&v===p.element?p:x,E=y&&!g.isVisible&&!y.isVisible&&b.element===y.element?y:g,E.isVisible&&b.isVisible&&E.element!==b.element?((E.isDifferent(b)?a:o).push(E.element,b.element),u.push(E.element,b.element)):f(E,b,E.element),y&&E.element===y.element&&(y=i[m]),_(E.element!==p.element&&y?y:E,p,p.element),_(y&&y.element===x.element?y:E,x,x.element),y&&_(y,x.element===y.element?x:p,y.element)):(p?p.isDifferent(g)?f(g,p,v):o.push(v):l.push(v),y&&_(y,p,y.element));for(m in r)i[m]||(c.push(r[m].element),d[m]&&c.push(d[m].element));return{changed:a,unchanged:o,enter:l,leave:c}},e.recordInlineStyles=function(){for(var n=jc[this.props]||Qc,i=this.elementStates.length;i--;)Ka(this.elementStates[i],n)},e.interrupt=function(n){var i=this,r=[];this.targets.forEach(function(o){var a=o._flip,l=Pd(a,n?0:1);n&&l&&r.indexOf(a)<0&&a.add(function(){return i.updateVisibility()}),l&&r.push(a)}),!n&&r.length&&this.updateVisibility(),this.interrupted||(this.interrupted=!!r.length)},e.updateVisibility=function(){this.elementStates.forEach(function(n){var i=n.element.getBoundingClientRect();n.isVisible=!!(i.width||i.height||i.top||i.left),n.uncache=1})},e.getElementState=function(n){return this.elementStates[this.targets.indexOf(Oa(n))]},e.makeAbsolute=function(){return Bc(this.elementStates.slice(0),!0,!0).map(Rd)},s})(),Rs=(function(){function s(t,n,i){t instanceof s?Object.assign(this,t,n||{}):(this.element=t,this.update(n,i))}var e=s.prototype;return e.isDifferent=function(n){var i=this.bounds,r=n.bounds;return i.top!==r.top||i.left!==r.left||i.width!==r.width||i.height!==r.height||!this.matrix.equals(n.matrix)||this.opacity!==n.opacity||this.props&&n.props&&JSON.stringify(this.props)!==JSON.stringify(n.props)},e.clone=function(n){return new s(this,n)},e.update=function(n,i){var r=this,o=r.element,a=hn.getProperty(o),l=hn.core.getCache(o),c=o.getBoundingClientRect(),u=o.getBBox&&typeof o.getBBox=="function"&&o.nodeName.toLowerCase()!=="svg"&&o.getBBox(),h=i?new Cs(1,0,0,1,c.left+Ed(),c.top+wd()):bn(o,!1,!1,!0);l.uncache=1,r.getProp=a,r.element=o,r.id=tT(o),r.matrix=h,r.cache=l,r.bounds=c,r.isVisible=!!(c.width||c.height||c.left||c.top),r.display=a("display"),r.position=a("position"),r.parent=o.parentNode,r.x=a("x","px"),r.y=a("y","px"),r.scaleX=l.scaleX,r.scaleY=l.scaleY,r.rotation=a("rotation"),r.skewX=a("skewX"),r.opacity=a("opacity"),r.width=u?u.width:ur(a("width","px"),.04),r.height=u?u.height:ur(a("height","px"),.04),n&&eT(r,Cd[n]||I_(n)),r.ctm=o.getCTM&&o.nodeName.toLowerCase()==="svg"&&P_(o).inverse(),r.simple=i||ho(h.a)===1&&!ho(h.b)&&!ho(h.c)&&ho(h.d)===1,r.uncache=0},s})(),iT=(function(){function s(t,n){this.vars=t,this.batch=n,this.states=[],this.timeline=n.timeline}var e=s.prototype;return e.getStateById=function(n){for(var i=this.states.length;i--;)if(this.states[i].idLookup[n])return this.states[i]},e.kill=function(){this.batch.remove(this)},s})(),rT=(function(){function s(t){this.id=t,this.actions=[],this._kill=[],this._final=[],this._abs=[],this._run=[],this.data={},this.state=new Ii,this.timeline=hn.timeline()}var e=s.prototype;return e.add=function(n){var i=this.actions.filter(function(r){return r.vars===n});return i.length?i[0]:(i=new iT(typeof n=="function"?{animate:n}:n,this),this.actions.push(i),i)},e.remove=function(n){var i=this.actions.indexOf(n);return i>=0&&this.actions.splice(i,1),this},e.getState=function(n){var i=this,r=Nt,o=Ua;return Nt=this,this.state.clear(),this._kill.length=0,this.actions.forEach(function(a){a.vars.getState&&(a.states.length=0,Ua=a,a.state=a.vars.getState(a)),n&&a.states.forEach(function(l){return i.state.add(l)})}),Ua=o,Nt=r,this.killConflicts(),this},e.animate=function(){var n=this,i=Nt,r=this.timeline,o=this.actions.length,a,l;for(Nt=this,r.clear(),this._abs.length=this._final.length=this._run.length=0,this.actions.forEach(function(c){c.vars.animate&&c.vars.animate(c);var u=c.vars.onEnter,h=c.vars.onLeave,d=c.targets,f,_;d&&d.length&&(u||h)&&(f=new Ii,c.states.forEach(function(g){return f.add(g)}),_=f.compare(Go.getState(d)),_.enter.length&&u&&u(_.enter),_.leave.length&&h&&h(_.leave))}),N_(this._abs),this._run.forEach(function(c){return c()}),l=r.duration(),a=this._final.slice(0),r.add(function(){l<=r.time()&&(a.forEach(function(c){return c()}),Fm(n,"onComplete"))}),Nt=i;o--;)this.actions[o].vars.once&&this.actions[o].kill();return Fm(this,"onStart"),r.restart(),this},e.loadState=function(n){n||(n=function(){return 0});var i=[];return this.actions.forEach(function(r){if(r.vars.loadState){var o,a=function l(c){c&&(r.targets=c),o=i.indexOf(l),~o&&(i.splice(o,1),i.length||n())};i.push(a),r.vars.loadState(a)}}),i.length||n(),this},e.setState=function(){return this.actions.forEach(function(n){return n.targets=n.vars.setState&&n.vars.setState(n)}),this},e.killConflicts=function(n){return this.state.interrupt(n),this._kill.forEach(function(i){return i.interrupt(n)}),this},e.run=function(n,i){var r=this;return this!==Nt&&(n||this.getState(i),this.loadState(function(){r._killed||(r.setState(),r.animate())})),this},e.clear=function(n){this.state.clear(),n||(this.actions.length=0)},e.getStateById=function(n){for(var i=this.actions.length,r;i--;)if(r=this.actions[i].getStateById(n),r)return r;return this.state.idLookup[n]&&this.state},e.kill=function(){this._killed=1,this.clear(),delete Mf[this.id]},s})(),Go=(function(){function s(){}return s.getState=function(t,n){var i=nh(t,n);return Ua&&Ua.states.push(i),n&&n.batch&&s.batch(n.batch).state.add(i),i},s.from=function(t,n){return n=n||{},"clearProps"in n||(n.clearProps=!0),sh(t,nh(n.targets||t.targets,{props:n.props||t.props,simple:n.simple,kill:!!n.kill}),n,-1)},s.to=function(t,n){return sh(t,nh(n.targets||t.targets,{props:n.props||t.props,simple:n.simple,kill:!!n.kill}),n,1)},s.fromTo=function(t,n,i){return sh(t,n,i)},s.fit=function(t,n,i){var r=i?fo(i,L_):{},o=i||r,a=o.absolute,l=o.scale,c=o.getVars,u=o.props,h=o.runBackwards,d=o.onComplete,f=o.simple,_=i&&i.fitChild&&Oa(i.fitChild),g=bf(n,u,f,t),p=bf(t,0,f,g),m=u?jc[u]:Qc,v=hn.context();return u&&U_(r,g.props),Ka(p,m),h&&("immediateRender"in r||(r.immediateRender=!0),r.onComplete=function(){kc(p),d&&d.apply(this,arguments)}),a&&Rd(p,g),r=Ao(p,g,l||_,!r.duration&&u,_,r.duration||c?r:0),typeof i=="object"&&"zIndex"in i&&(r.zIndex=i.zIndex),v&&!c&&v.add(function(){return function(){return kc(p)}}),c?r:r.duration?hn.to(p.element,r):null},s.makeAbsolute=function(t,n){return(t instanceof Ii?t:new Ii(t,n)).makeAbsolute()},s.batch=function(t){return t||(t="default"),Mf[t]||(Mf[t]=new rT(t))},s.killFlipsOf=function(t,n){(t instanceof Ii?t.targets:Vo(t)).forEach(function(i){return i&&Pd(i._flip,n!==!1?1:2)})},s.isFlipping=function(t){var n=s.getByTarget(t);return!!n&&n.isActive()},s.getByTarget=function(t){return(Oa(t)||zc)._flip},s.getElementState=function(t,n){return new Rs(Oa(t),n)},s.convertCoordinates=function(t,n,i){var r=bn(n,!0,!0).multiply(bn(t));return i?r.apply(i):r},s.register=function(t){if(Ar=typeof document<"u"&&document.body,Ar){hn=t,bd(Ar),Vo=hn.utils.toArray,Sf=hn.core.getStyleSaver;var n=hn.utils.snap(.1);ur=function(r,o){return n(parseFloat(r)+o)}}},s})();Go.version="3.15.1";typeof window<"u"&&window.gsap&&window.gsap.registerPlugin(Go);/*!
 * paths 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var sT=/[achlmqstvz]|(-?\d*\.?\d*(?:e[\-+]?\d+)?)[0-9]/ig,oT=/(?:(-)?\d*\.?\d*(?:e[\-+]?\d+)?)[0-9]/ig,aT=/[\+\-]?\d*\.?\d+e[\+\-]?\d+/ig,lT=/(^[#\.][a-z]|[a-y][a-z])/i,cT=Math.PI/180,uT=180/Math.PI,Zl=Math.sin,Kl=Math.cos,Mi=Math.abs,sr=Math.sqrt,hT=Math.atan2,wf=1e8,qm=function(e){return typeof e=="string"},z_=function(e){return typeof e=="number"},fT=function(e){return typeof e>"u"},dT={},pT={},Hc=1e5,B_=function(e){return Math.round((e+wf)%1*Hc)/Hc||(e<0?0:1)},_t=function(e){return Math.round(e*Hc)/Hc||0},Ym=function(e){return Math.round(e*1e10)/1e10||0},$m=function(e){return e.closed=Math.abs(e[0]-e[e.length-2])<.001&&Math.abs(e[1]-e[e.length-1])<.001},Zm=function(e,t,n,i){var r=e[t],o=i===1?6:Ef(r,n,i);if((o||!i)&&o+n+2<r.length)return e.splice(t,0,r.slice(0,n+o+2)),r.splice(0,n+o),1},k_=function(e,t,n){var i=e.length,r=~~(n*i);if(e[r]>t){for(;--r&&e[r]>t;);r<0&&(r=0)}else for(;e[++r]<t&&r<i;);return r<i?r:i-1},mT=function(e,t){var n=e.length;for(e.reverse();n--;)e[n].reversed||vT(e[n])},Km=function(e,t){return t.totalLength=e.totalLength,e.samples?(t.samples=e.samples.slice(0),t.lookup=e.lookup.slice(0),t.minLength=e.minLength,t.resolution=e.resolution):e.totalPoints&&(t.totalPoints=e.totalPoints),t},gT=function(e,t){var n=e.length,i=e[n-1]||[],r=i.length;n&&t[0]===i[r-2]&&t[1]===i[r-1]&&(t=i.concat(t.slice(2)),n--),e[n]=t};function gc(s){s=qm(s)&&lT.test(s)&&document.querySelector(s)||s;var e=s.getAttribute?s:0,t;return e&&(s=s.getAttribute("d"))?(e._gsPath||(e._gsPath={}),t=e._gsPath[s],t&&!t._dirty?t:e._gsPath[s]=Vc(s)):s?qm(s)?Vc(s):z_(s[0])?[s]:s:console.warn("Expecting a <path> element or an SVG path data string")}function _T(s){for(var e=[],t=0;t<s.length;t++)e[t]=Km(s[t],s[t].slice(0));return Km(s,e)}function vT(s){var e=0,t;for(s.reverse();e<s.length;e+=2)t=s[e],s[e]=s[e+1],s[e+1]=t;s.reversed=!s.reversed}var xT=function(e,t){var n=document.createElementNS("http://www.w3.org/2000/svg","path"),i=[].slice.call(e.attributes),r=i.length,o;for(t=","+t+",";--r>-1;)o=i[r].nodeName.toLowerCase(),t.indexOf(","+o+",")<0&&n.setAttributeNS(null,o,i[r].nodeValue);return n},yT={rect:"rx,ry,x,y,width,height",circle:"r,cx,cy",ellipse:"rx,ry,cx,cy",line:"x1,x2,y1,y2"},ST=function(e,t){for(var n=t?t.split(","):[],i={},r=n.length;--r>-1;)i[n[r]]=+e.getAttribute(n[r])||0;return i};function MT(s,e){var t=s.tagName.toLowerCase(),n=.552284749831,i,r,o,a,l,c,u,h,d,f,_,g,p,m,v,y,x,E,b,w,T,M;return t==="path"||!s.getBBox?s:(c=xT(s,"x,y,width,height,cx,cy,rx,ry,r,x1,x2,y1,y2,points"),M=ST(s,yT[t]),t==="rect"?(a=M.rx,l=M.ry||a,r=M.x,o=M.y,f=M.width-a*2,_=M.height-l*2,a||l?(g=r+a*(1-n),p=r+a,m=p+f,v=m+a*n,y=m+a,x=o+l*(1-n),E=o+l,b=E+_,w=b+l*n,T=b+l,i="M"+y+","+E+" V"+b+" C"+[y,w,v,T,m,T,m-(m-p)/3,T,p+(m-p)/3,T,p,T,g,T,r,w,r,b,r,b-(b-E)/3,r,E+(b-E)/3,r,E,r,x,g,o,p,o,p+(m-p)/3,o,m-(m-p)/3,o,m,o,v,o,y,x,y,E].join(",")+"z"):i="M"+(r+f)+","+o+" v"+_+" h"+-f+" v"+-_+" h"+f+"z"):t==="circle"||t==="ellipse"?(t==="circle"?(a=l=M.r,h=a*n):(a=M.rx,l=M.ry,h=l*n),r=M.cx,o=M.cy,u=a*n,i="M"+(r+a)+","+o+" C"+[r+a,o+h,r+u,o+l,r,o+l,r-u,o+l,r-a,o+h,r-a,o,r-a,o-h,r-u,o-l,r,o-l,r+u,o-l,r+a,o-h,r+a,o].join(",")+"z"):t==="line"?i="M"+M.x1+","+M.y1+" L"+M.x2+","+M.y2:(t==="polyline"||t==="polygon")&&(d=(s.getAttribute("points")+"").match(oT)||[],r=d.shift(),o=d.shift(),i="M"+r+","+o+" L"+d.join(","),t==="polygon"&&(i+=","+r+","+o+"z")),c.setAttribute("d",G_(c._gsRawPath=Vc(i))),e&&s.parentNode&&(s.parentNode.insertBefore(c,s),s.parentNode.removeChild(s)),c)}function H_(s,e,t){var n=s[e],i=s[e+2],r=s[e+4],o;return n+=(i-n)*t,i+=(r-i)*t,n+=(i-n)*t,o=i+(r+(s[e+6]-r)*t-i)*t-n,n=s[e+1],i=s[e+3],r=s[e+5],n+=(i-n)*t,i+=(r-i)*t,n+=(i-n)*t,_t(hT(i+(r+(s[e+7]-r)*t-i)*t-n,o)*uT)}function V_(s,e,t){t=fT(t)?1:Ym(t)||0,e=Ym(e)||0;var n=Math.max(0,~~(Mi(t-e)-1e-8)),i=_T(s);if(e>t&&(e=1-e,t=1-t,mT(i),i.totalLength=0),e<0||t<0){var r=Math.abs(~~Math.min(e,t))+1;e+=r,t+=r}i.totalLength||Ms(i);var o=t>1,a=Jm(i,e,dT,!0),l=Jm(i,t,pT),c=l.segment,u=a.segment,h=l.segIndex,d=a.segIndex,f=l.i,_=a.i,g=d===h,p=f===_&&g,m,v,y,x,E,b,w,T;if(o||n){for(m=h<d||g&&f<_||p&&l.t<a.t,Zm(i,d,_,a.t)&&(d++,m||(h++,p?(l.t=(l.t-a.t)/(1-a.t),f=0):g&&(f-=_))),Math.abs(1-(t-e))<1e-5?h=d-1:!l.t&&h?h--:Zm(i,h,f,l.t)&&m&&d++,a.t===1&&(d=(d+1)%i.length),E=[],b=i.length,w=1+b*n,T=d,w+=(b-d+h)%b,x=0;x<w;x++)gT(E,i[T++%b]);i=E}else if(y=l.t===1?6:Ef(c,f,l.t),e!==t)for(v=Ef(u,_,p?a.t/l.t:a.t),g&&(y+=v),c.splice(f+y+2),(v||_)&&u.splice(0,_+v),x=i.length;x--;)(x<d||x>h)&&i.splice(x,1);else c.angle=H_(c,f+y,0),f+=y,a=c[f],l=c[f+1],c.length=c.totalLength=0,c.totalPoints=i.totalPoints=8,c.push(a,l,a,l,a,l,a,l);return i.totalLength=0,i}function bT(s,e,t){e=e||0,s.samples||(s.samples=[],s.lookup=[]);var n=~~s.resolution||12,i=1/n,r=s.length,o=s[e],a=s[e+1],l=e?e/6*n:0,c=s.samples,u=s.lookup,h=(e?s.minLength:wf)||wf,d=c[l+t*n-1],f=e?c[l-1]:0,_,g,p,m,v,y,x,E,b,w,T,M,S,A,L,N,U;for(c.length=u.length=0,g=e+2;g<r;g+=6){if(p=s[g+4]-o,m=s[g+2]-o,v=s[g]-o,E=s[g+5]-a,b=s[g+3]-a,w=s[g+1]-a,y=x=T=M=0,Mi(p)<.01&&Mi(E)<.01&&Mi(v)+Mi(w)<.01)s.length>8&&(s.splice(g,6),g-=6,r-=6);else for(_=1;_<=n;_++)A=i*_,S=1-A,y=x-(x=(A*A*p+3*S*(A*m+S*v))*A),T=M-(M=(A*A*E+3*S*(A*b+S*w))*A),N=sr(T*T+y*y),N<h&&(h=N),f+=N,c[l++]=f;o+=p,a+=E}if(d)for(d-=f;l<c.length;l++)c[l]+=d;if(c.length&&h){if(s.totalLength=U=c[c.length-1]||0,s.minLength=h,U/h<9999)for(N=L=0,_=0;_<U;_+=h)u[N++]=c[L]<_?++L:L}else s.totalLength=c[0]=0;return e?f-c[e/2-1]:f}function Ms(s,e){var t,n,i;for(i=t=n=0;i<s.length;i++)s[i].resolution=~~e||12,t+=bT(s[i]),n+=s[i].length;return s.totalPoints=n,s.totalLength=t,s}function Ef(s,e,t){if(t<=0||t>=1)return 0;var n=s[e],i=s[e+1],r=s[e+2],o=s[e+3],a=s[e+4],l=s[e+5],c=s[e+6],u=s[e+7],h=n+(r-n)*t,d=r+(a-r)*t,f=i+(o-i)*t,_=o+(l-o)*t,g=h+(d-h)*t,p=f+(_-f)*t,m=a+(c-a)*t,v=l+(u-l)*t;return d+=(m-d)*t,_+=(v-_)*t,s.splice(e+2,4,_t(h),_t(f),_t(g),_t(p),_t(g+(d-g)*t),_t(p+(_-p)*t),_t(d),_t(_),_t(m),_t(v)),s.samples&&s.samples.splice(e/6*s.resolution|0,0,0,0,0,0,0,0),6}function Jm(s,e,t,n){t=t||{},s.totalLength||Ms(s),(e<0||e>1)&&(e=B_(e));var i=0,r=s[0],o,a,l,c,u,h,d;if(!e)d=h=i=0,r=s[0];else if(e===1)d=1,i=s.length-1,r=s[i],h=r.length-8;else{if(s.length>1){for(l=s.totalLength*e,u=h=0;(u+=s[h++].totalLength)<l;)i=h;r=s[i],c=u-r.totalLength,e=(l-c)/(u-c)||0}o=r.samples,a=r.resolution,l=r.totalLength*e,h=r.lookup.length?r.lookup[~~(l/r.minLength)]||0:k_(o,l,e),c=h?o[h-1]:0,u=o[h],u<l&&(c=u,u=o[++h]),d=1/a*((l-c)/(u-c)+h%a),h=~~(h/a)*6,n&&d===1&&(h+6<r.length?(h+=6,d=0):i+1<s.length&&(h=d=0,r=s[++i]))}return t.t=d,t.i=h,t.path=s,t.segment=r,t.segIndex=i,t}function jm(s,e,t,n){var i=s[0],r=n||{},o,a,l,c,u,h,d,f,_;if((e<0||e>1)&&(e=B_(e)),i.lookup||Ms(s),s.length>1){for(l=s.totalLength*e,u=h=0;(u+=s[h++].totalLength)<l;)i=s[h];c=u-i.totalLength,e=(l-c)/(u-c)||0}return o=i.samples,a=i.resolution,l=i.totalLength*e,h=i.lookup.length?i.lookup[e<1?~~(l/i.minLength):i.lookup.length-1]||0:k_(o,l,e),c=h?o[h-1]:0,u=o[h],u<l&&(c=u,u=o[++h]),d=1/a*((l-c)/(u-c)+h%a)||0,_=1-d,h=~~(h/a)*6,f=i[h],r.x=_t((d*d*(i[h+6]-f)+3*_*(d*(i[h+4]-f)+_*(i[h+2]-f)))*d+f),r.y=_t((d*d*(i[h+7]-(f=i[h+1]))+3*_*(d*(i[h+5]-f)+_*(i[h+3]-f)))*d+f),t&&(r.angle=i.totalLength?H_(i,h,d>=1?1-1e-9:d||1e-9):i.angle||0),r}function ya(s,e,t,n,i,r,o){for(var a=s.length,l,c,u,h,d;--a>-1;)for(l=s[a],c=l.length,u=0;u<c;u+=2)h=l[u],d=l[u+1],l[u]=h*e+d*n+r,l[u+1]=h*t+d*i+o;return s._dirty=1,s}function wT(s,e,t,n,i,r,o,a,l){if(!(s===a&&e===l)){t=Mi(t),n=Mi(n);var c=i%360*cT,u=Kl(c),h=Zl(c),d=Math.PI,f=d*2,_=(s-a)/2,g=(e-l)/2,p=u*_+h*g,m=-h*_+u*g,v=p*p,y=m*m,x=v/(t*t)+y/(n*n);x>1&&(t=sr(x)*t,n=sr(x)*n);var E=t*t,b=n*n,w=(E*b-E*y-b*v)/(E*y+b*v);w<0&&(w=0);var T=(r===o?-1:1)*sr(w),M=T*(t*m/n),S=T*-(n*p/t),A=(s+a)/2,L=(e+l)/2,N=A+(u*M-h*S),U=L+(h*M+u*S),z=(p-M)/t,B=(m-S)/n,q=(-p-M)/t,P=(-m-S)/n,F=z*z+B*B,I=(B<0?-1:1)*Math.acos(z/sr(F)),Q=(z*P-B*q<0?-1:1)*Math.acos((z*q+B*P)/sr(F*(q*q+P*P)));isNaN(Q)&&(Q=d),!o&&Q>0?Q-=f:o&&Q<0&&(Q+=f),I%=f,Q%=f;var le=Math.ceil(Mi(Q)/(f/4)),fe=[],K=Q/le,re=4/3*Zl(K/2)/(1+Kl(K/2)),ae=u*t,ie=h*t,_e=h*-n,Se=u*n,ve;for(ve=0;ve<le;ve++)i=I+ve*K,p=Kl(i),m=Zl(i),z=Kl(i+=K),B=Zl(i),fe.push(p-re*m,m+re*p,z+re*B,B-re*z,z,B);for(ve=0;ve<fe.length;ve+=2)p=fe[ve],m=fe[ve+1],fe[ve]=p*ae+m*_e+N,fe[ve+1]=p*ie+m*Se+U;return fe[ve-2]=a,fe[ve-1]=l,fe}}function Vc(s){var e=(s+"").replace(aT,function(M){var S=+M;return S<1e-4&&S>-1e-4?0:S}).match(sT)||[],t=[],n=0,i=0,r=2/3,o=e.length,a=0,l="ERROR: malformed path: "+s,c,u,h,d,f,_,g,p,m,v,y,x,E,b,w,T=function(S,A,L,N){v=(L-S)/3,y=(N-A)/3,g.push(S+v,A+y,L-v,N-y,L,N)};if(!s||!isNaN(e[0])||isNaN(e[1]))return console.log(l),t;for(c=0;c<o;c++)if(E=f,isNaN(e[c])?(f=e[c].toUpperCase(),_=f!==e[c]):c--,h=+e[c+1],d=+e[c+2],_&&(h+=n,d+=i),c||(p=h,m=d),f==="M")g&&(g.length<8?t.length-=1:a+=g.length,$m(g)),n=p=h,i=m=d,g=[h,d],t.push(g),c+=2,f="L";else if(f==="C")g||(g=[0,0]),_||(n=i=0),g.push(h,d,n+e[c+3]*1,i+e[c+4]*1,n+=e[c+5]*1,i+=e[c+6]*1),c+=6;else if(f==="S")v=n,y=i,(E==="C"||E==="S")&&(v+=n-g[g.length-4],y+=i-g[g.length-3]),_||(n=i=0),g.push(v,y,h,d,n+=e[c+3]*1,i+=e[c+4]*1),c+=4;else if(f==="Q")v=n+(h-n)*r,y=i+(d-i)*r,_||(n=i=0),n+=e[c+3]*1,i+=e[c+4]*1,g.push(v,y,n+(h-n)*r,i+(d-i)*r,n,i),c+=4;else if(f==="T")v=n-g[g.length-4],y=i-g[g.length-3],g.push(n+v,i+y,h+(n+v*1.5-h)*r,d+(i+y*1.5-d)*r,n=h,i=d),c+=2;else if(f==="H")T(n,i,n=h,i),c+=1;else if(f==="V")T(n,i,n,i=h+(_?i-n:0)),c+=1;else if(f==="L"||f==="Z")f==="Z"&&(h=p,d=m,g.closed=!0),(f==="L"||Mi(n-h)>.5||Mi(i-d)>.5)&&(T(n,i,h,d),f==="L"&&(c+=2)),n=h,i=d;else if(f==="A"){if(b=e[c+4],w=e[c+5],v=e[c+6],y=e[c+7],u=7,b.length>1&&(b.length<3?(y=v,v=w,u--):(y=w,v=b.substr(2),u-=2),w=b.charAt(1),b=b.charAt(0)),x=wT(n,i,+e[c+1],+e[c+2],+e[c+3],+b,+w,(_?n:0)+v*1,(_?i:0)+y*1),c+=u,x)for(u=0;u<x.length;u++)g.push(x[u]);n=g[g.length-2],i=g[g.length-1]}else console.log(l);return c=g.length,c<6?(t.pop(),c=0):$m(g),t.totalPoints=a+c,t}function ET(s,e){e===void 0&&(e=1);for(var t=s[0],n=0,i=[t,n],r=2;r<s.length;r+=2)i.push(t,n,s[r],n=(s[r]-t)*e/2,t=s[r],-n);return i}function Tf(s,e){Mi(s[0]-s[2])<1e-4&&Mi(s[1]-s[3])<1e-4&&(s=s.slice(2));var t=s.length-2,n=+s[0],i=+s[1],r=+s[2],o=+s[3],a=[n,i,n,i],l=r-n,c=o-i,u=s.nonSmooth||[],h=Math.abs(s[t]-n)<.001&&Math.abs(s[t+1]-i)<.001,d,f,_,g,p,m,v,y,x,E,b,w,T,M,S;if(!t)return[n,i,n,i,n,i,n,i];for(h&&(s.push(r,o),r=n,o=i,n=s[t-2],i=s[t-1],s.unshift(n,i),t+=4,u=[0,0].concat(u)),e=e||e===0?+e:1,_=2;_<t;_+=2)if(d=n,f=i,n=r,i=o,r=+s[_+2],o=+s[_+3],!(n===r&&i===o)){if(g=l,p=c,l=r-n,c=o-i,u[_]){a.push(n-(n-d)/4,i-(i-f)/4,n,i,n+(r-n)/4,i+(o-i)/4);continue}m=sr(g*g+p*p),v=sr(l*l+c*c),y=sr(Math.pow(l/v+g/m,2)+Math.pow(c/v+p/m,2)),x=(m+v)*e*.25/y,E=n-(n-d)*(m?x/m:0),b=n+(r-n)*(v?x/v:0),w=n-(E+((b-E)*(m*3/(m+v)+.5)/4||0)),T=i-(i-f)*(m?x/m:0),M=i+(o-i)*(v?x/v:0),S=i-(T+((M-T)*(m*3/(m+v)+.5)/4||0)),a.push(_t(E+w),_t(T+S),_t(n),_t(i),_t(b+w),_t(M+S))}return n!==r||i!==o||a.length<4?a.push(_t(r),_t(o),_t(r),_t(o)):a.length-=2,a.length===2?a.push(n,i,n,i,n,i):h&&(a.splice(0,6),a.length-=6),a.closed=h,a}function G_(s){z_(s[0])&&(s=[s]);var e="",t=s.length,n,i,r,o;for(i=0;i<t;i++){for(o=s[i],e+="M"+_t(o[0])+","+_t(o[1])+" C",n=o.length,r=2;r<n;r++)e+=_t(o[r++])+","+_t(o[r++])+" "+_t(o[r++])+","+_t(o[r++])+" "+_t(o[r++])+","+_t(o[r])+" ";o.closed&&(e+="z")}return e}/*!
 * MotionPathPlugin 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var TT="x,translateX,left,marginLeft,xPercent".split(","),AT="y,translateY,top,marginTop,yPercent".split(","),CT=Math.PI/180,xi,W_,oo,Af,oh,Qm,RT=function(){return xi||typeof window<"u"&&(xi=window.gsap)&&xi.registerPlugin&&xi},ua=function(e,t,n,i){for(var r=t.length,o=i===2?0:i,a=0;a<r;a++)e[o]=parseFloat(t[a][n]),i===2&&(e[o+1]=0),o+=2;return e},po=function(e,t,n){return parseFloat(e._gsap.get(e,t,n||"px"))||0},X_=function(e){var t=e[0],n=e[1],i;for(i=2;i<e.length;i+=2)t=e[i]+=t,n=e[i+1]+=n},eg=function(e,t,n,i,r,o,a,l,c){if(a.type==="cubic")t=[t];else{a.fromCurrent!==!1&&t.unshift(po(n,i,l),r?po(n,r,c):0),a.relative&&X_(t);var u=r?Tf:ET;t=[u(t,a.curviness)]}return t=o(q_(t,n,a)),Gc(e,n,i,t,"x",l),r&&Gc(e,n,r,t,"y",c),Ms(t,a.resolution||(a.curviness===0?20:12))},PT=function(e){return e},LT=/[-+\.]*\d+\.?(?:e-|e\+)?\d*/g,tg=function(e,t,n){var i=bn(e),r=0,o=0,a;return(e.tagName+"").toLowerCase()==="svg"?(a=e.viewBox.baseVal,a.width||(a={width:+e.getAttribute("width"),height:+e.getAttribute("height")})):a=t&&e.getBBox&&e.getBBox(),t&&t!=="auto"&&(r=t.push?t[0]*(a?a.width:e.offsetWidth||0):t.x,o=t.push?t[1]*(a?a.height:e.offsetHeight||0):t.y),n.apply(r||o?i.apply({x:r,y:o}):{x:i.e,y:i.f})},Cf=function(e,t,n,i){var r=bn(e.parentNode,!0,!0),o=r.clone().multiply(bn(t)),a=tg(e,n,r),l=tg(t,i,r),c=l.x,u=l.y,h;return o.e=o.f=0,i==="auto"&&t.getTotalLength&&t.tagName.toLowerCase()==="path"&&(h=t.getAttribute("d").match(LT)||[],h=o.apply({x:+h[0],y:+h[1]}),c+=h.x,u+=h.y),h&&(h=o.apply(t.getBBox()),c-=h.x,u-=h.y),o.e=c-a.x,o.f=u-a.y,o},q_=function(e,t,n){var i=n.align,r=n.matrix,o=n.offsetX,a=n.offsetY,l=n.alignOrigin,c=e[0][0],u=e[0][1],h=po(t,"x"),d=po(t,"y"),f,_,g;return!e||!e.length?gc("M0,0L0,0"):(i&&(i==="self"||(f=Af(i)[0]||t)===t?ya(e,1,0,0,1,h-c,d-u):(l&&l[2]!==!1?xi.set(t,{transformOrigin:l[0]*100+"% "+l[1]*100+"%"}):l=[po(t,"xPercent")/-100,po(t,"yPercent")/-100],_=Cf(t,f,l,"auto"),g=_.apply({x:c,y:u}),ya(e,_.a,_.b,_.c,_.d,h+_.e-(g.x-_.e),d+_.f-(g.y-_.f)))),r?ya(e,r.a,r.b,r.c,r.d,r.e,r.f):(o||a)&&ya(e,1,0,0,1,o||0,a||0),e)},Gc=function(e,t,n,i,r,o){var a=t._gsap,l=a.harness,c=l&&l.aliases&&l.aliases[n],u=c&&c.indexOf(",")<0?c:n,h=e._pt=new W_(e._pt,t,u,0,0,PT,0,a.set(t,u,e));h.u=oo(a.get(t,u,o))||0,h.path=i,h.pp=r,e._props.push(u)},DT=function(e,t){return function(n){return e||t!==1?V_(n,e,t):n}},Y_={version:"3.15.1",name:"motionPath",register:function(e,t,n){xi=e,oo=xi.utils.getUnit,Af=xi.utils.toArray,oh=xi.core.getStyleSaver,Qm=xi.core.reverting||function(){},W_=n},init:function(e,t,n){if(!xi)return console.warn("Please gsap.registerPlugin(MotionPathPlugin)"),!1;(!(typeof t=="object"&&!t.style)||!t.path)&&(t={path:t});var i=[],r=t,o=r.path,a=r.autoRotate,l=r.unitX,c=r.unitY,u=r.x,h=r.y,d=o[0],f=DT(t.start,"end"in t?t.end:1),_,g;if(this.rawPaths=i,this.target=e,this.tween=n,this.styles=oh&&oh(e,"transform"),(this.rotate=a||a===0)&&(this.rOffset=parseFloat(a)||0,this.radians=!!t.useRadians,this.rProp=t.rotation||"rotation",this.rSet=e._gsap.set(e,this.rProp,this),this.ru=oo(e._gsap.get(e,this.rProp))||0),Array.isArray(o)&&!("closed"in o)&&typeof d!="number"){for(g in d)!u&&~TT.indexOf(g)?u=g:!h&&~AT.indexOf(g)&&(h=g);u&&h?i.push(eg(this,ua(ua([],o,u,0),o,h,1),e,u,h,f,t,l||oo(o[0][u]),c||oo(o[0][h]))):u=h=0;for(g in d)g!==u&&g!==h&&i.push(eg(this,ua([],o,g,2),e,g,0,f,t,oo(o[0][g])))}else _=f(q_(gc(t.path),e,t)),Ms(_,t.resolution),i.push(_),Gc(this,e,t.x||"x",_,"x",t.unitX||"px"),Gc(this,e,t.y||"y",_,"y",t.unitY||"px");n.vars.immediateRender&&this.render(n.progress(),this)},render:function(e,t){var n=t.rawPaths,i=n.length,r=t._pt;if(t.tween._time||!Qm()){for(e>1?e=1:e<0&&(e=0);i--;)jm(n[i],e,!i&&t.rotate,n[i]);for(;r;)r.set(r.t,r.p,r.path[r.pp]+r.u,r.d,e),r=r._next;t.rotate&&t.rSet(t.target,t.rProp,n[0].angle*(t.radians?CT:1)+t.rOffset+t.ru,t,e)}else t.styles.revert()},getLength:function(e){return Ms(gc(e)).totalLength},sliceRawPath:V_,getRawPath:gc,pointsToSegment:Tf,stringToRawPath:Vc,rawPathToString:G_,transformRawPath:ya,getGlobalMatrix:bn,getPositionOnPath:jm,cacheRawPathMeasurements:Ms,convertToPath:function(e,t){return Af(e).map(function(n){return MT(n,t!==!1)})},convertCoordinates:function(e,t,n){var i=bn(t,!0,!0).multiply(bn(e));return n?i.apply(n):i},getAlignMatrix:Cf,getRelativePosition:function(e,t,n,i){var r=Cf(e,t,n,i);return{x:r.e,y:r.f}},arrayToRawPath:function(e,t){t=t||{};var n=ua(ua([],e,t.x||"x",0),e,t.y||"y",1);return t.relative&&X_(n),[t.type==="cubic"?n:Tf(n,t.curviness)]}};RT()&&xi.registerPlugin(Y_);Et.registerPlugin(Go,Y_);function IT({root:s,brain:e,world:t,voice:n,onToast:i,onEmergencyTrigger:r,onPhonePing:o,reducedMotion:a}){var $;const l=s.querySelector("#perceive-list"),c=s.querySelector("#count-spoken"),u=s.querySelector("#count-detected"),h=s.querySelector("#count-silent"),d=s.querySelectorAll(".sim-tab-btn"),f=s.querySelectorAll(".sim-tab-panel"),_=s.querySelector("#narrator-feed-list"),g=s.querySelector("#sentinel-feed-list"),p=s.querySelector("#attention-saved-pct"),m=s.querySelector("#silence-log-list"),v=s.querySelector("#memory-query-input"),y=s.querySelector("#memory-ask-btn"),x=s.querySelector("#memory-answer"),E=s.querySelector("#pilot-uplink-btn"),b=s.querySelector("#pilot-anon-toggle"),w=s.querySelector("#pilot-status"),T=s.querySelector("#pilot-video-wrap"),M=s.querySelector("#pilot-chat-list"),S=s.querySelector("#pilot-handshake-dot"),A=s.querySelector("#health-sparkline-poly"),L=s.querySelector("#health-stress-demo"),N=s.querySelector("#health-alert-box"),U=s.querySelector("#silent-comm-modal"),z=s.querySelector("#silent-comm-input"),B=s.querySelector("#silent-comm-speak"),q=s.querySelector("#silent-comm-close"),P=s.querySelector("#help-modal"),F=s.querySelector("#help-modal-close"),I=[];s.querySelectorAll("[data-lenis-panel]").forEach(ne=>{const be=ne.firstElementChild;be&&I.push(Yx(ne,be,{reducedMotion:a}))});const Q=ne=>{d.forEach(be=>{const ue=be.dataset.tab===ne;be.classList.toggle("is-active",ue),be.setAttribute("aria-selected",String(ue))}),f.forEach(be=>{const ue=be.dataset.panel===ne;be.hidden=!ue}),I.forEach(be=>be.resize())};d.forEach(ne=>{ne.addEventListener("click",()=>Q(ne.dataset.tab))});const le={spoken:0,detected:0,silent:0,saved:98};let fe="";const K=Array(20).fill(72);let re=0;const ae=ne=>{if(a){c&&(c.textContent=`${ne.spokenCount} SPOKEN`),u&&(u.textContent=`${ne.detectedCount} DETECTED`),h&&(h.textContent=`${ne.keptSilentCount} KEPT SILENT`),p&&(p.textContent=`${ne.attentionSaved.toFixed(1)}%`);return}Et.to(le,{spoken:ne.spokenCount,detected:ne.detectedCount,silent:ne.keptSilentCount,saved:ne.attentionSaved,duration:.45,snap:{spoken:1,detected:1,silent:1},overwrite:"auto",onUpdate:()=>{c&&(c.textContent=`${Math.round(le.spoken)} SPOKEN`),u&&(u.textContent=`${Math.round(le.detected)} DETECTED`),h&&(h.textContent=`${Math.round(le.silent)} KEPT SILENT`),p&&(p.textContent=`${le.saved.toFixed(1)}%`)}})},ie=(ne,be)=>{if(!l)return;const ue=ne.map(G=>G.id).join(","),D=ue!==fe&&fe!=="";fe=ue;let C=null;D&&!a&&l.children.length>0&&(C=Go.getState(l.children));const H=new Map;Array.from(l.children).forEach(G=>H.set(G.dataset.eid,G));const oe=ne.map(G=>{let J=H.get(G.id);J||(J=document.createElement("li"),J.className="perceive-item",J.dataset.eid=G.id,J.innerHTML=`
          <div class="perceive-top">
            <span class="p-name"></span>
            <span class="p-meta"></span>
          </div>
          <div class="p-bar-track"><div class="p-bar-fill"></div></div>
        `),J.classList.toggle("is-winner",G.id===be),J.classList.toggle("is-critical",G.id===be&&G.isCritical),J.querySelector(".p-name").textContent=G.name,J.querySelector(".p-meta").textContent=`${G.dist.toFixed(1)}m · ${G.bearing} · ${G.category}`;const de=J.querySelector(".p-bar-fill");return de.style.width=`${Math.round(G.salience*100)}%`,J});l.replaceChildren(...oe),C&&Go.from(C,{duration:.32,ease:"power2.out",absolute:!1})},_e=()=>{const ne=(v==null?void 0:v.value)||"keys",be=e.queryMemory(ne);if(be)x&&(x.textContent=be.answer),t.highlightMemoryTarget(be.position),n.speak(be.answer),i==null||i(`Memory Palace: ${be.answer}`);else{const ue=`No recent memory matching "${ne}". Try "keys", "phone", "pills", or drop an item (M).`;x&&(x.textContent=ue),i==null||i(ue)}};y==null||y.addEventListener("click",_e),v==null||v.addEventListener("keydown",ne=>{ne.key==="Enter"&&_e()});let Se=!0;b==null||b.addEventListener("click",()=>{Se=!Se,b.textContent=Se?"FEED ANONYMIZED — face-blurred · no name · no face":"FEED STANDARD — anonymized protection paused",b.classList.toggle("is-active",Se),T==null||T.classList.toggle("is-blurred",Se)});const ve=()=>{Q("pilot"),w&&(w.textContent="UPLINKING TO TRUSTED PILOT NETWORK…"),T&&(T.hidden=!1),M&&(M.innerHTML=""),S&&!a&&(Et.set(S,{opacity:1}),Et.to(S,{duration:1.1,repeat:1,ease:"power1.inOut",motionPath:{path:"M 14 28 C 60 4, 140 52, 196 28",autoRotate:!1},onComplete:()=>Et.set(S,{opacity:0})}));const ne=[{who:"PILOT",text:"Connected. Feed is anonymized — I only see spatial edges and crosswalk ahead."},{who:"PILOT",text:"Clear curb 2 meters left. Bus 22 is pulling up to the shelter."},{who:"SENTINEL",text:"Handing local salience back when crossing clears."}];window.clearTimeout(re),re=window.setTimeout(()=>{w&&(w.textContent="PILOT CONNECTED · ENCRYPTED ANONYMIZED STREAM"),n.speak("Remote pilot connected."),ne.forEach((be,ue)=>{window.setTimeout(()=>{if(!M)return;const D=document.createElement("div");D.className=`pilot-msg ${be.who==="PILOT"?"is-pilot":"is-sys"}`,D.innerHTML=`<strong>${be.who}:</strong> ${be.text}`,M.appendChild(D)},ue*950)})},950)};E==null||E.addEventListener("click",ve),L==null||L.addEventListener("click",()=>{N&&(N.hidden=!1,N.textContent="STRESS / FALL SPIKE DETECTED — HR elevated. Tap twice to notify Remote Pilot or press F for exit."),r==null||r()}),($=s.querySelector("#help-phone-ping-btn"))==null||$.addEventListener("click",()=>o==null?void 0:o());const Fe=()=>{U&&(U.hidden=!1,z==null||z.focus())},Le=()=>{U&&(U.hidden=!0)};B==null||B.addEventListener("click",()=>{var be;const ne=(be=z==null?void 0:z.value)==null?void 0:be.trim();ne&&(n.speak(ne,{force:!0}),i==null||i(`Spoke out loud: "${ne}"`),z&&(z.value=""))}),q==null||q.addEventListener("click",Le);let Me=null;const O=()=>{P&&(Me=document.activeElement,P.hidden=!1,F==null||F.focus())},Ne=()=>{var ne;P&&(P.hidden=!0,(ne=Me==null?void 0:Me.focus)==null||ne.call(Me))};F==null||F.addEventListener("click",Ne);const De=ne=>{if(ne.key==="Escape"){U&&!U.hidden&&Le(),P&&!P.hidden&&Ne();return}if(ne.key==="Tab"&&P&&!P.hidden){const be=P.querySelectorAll('button, [href], input, [tabindex]:not([tabindex="-1"])');if(!be.length)return;const ue=be[0],D=be[be.length-1];ne.shiftKey&&document.activeElement===ue?(ne.preventDefault(),D.focus()):!ne.shiftKey&&document.activeElement===D&&(ne.preventDefault(),ue.focus())}};return window.addEventListener("keydown",De),{switchTab:Q,triggerPilotUplink:ve,openSilentModal:Fe,closeSilentModal:Le,isSilentModalOpen:()=>!!(U&&!U.hidden),openHelpModal:O,closeHelpModal:Ne,update(ne){var be;if(ie(ne.entities,(be=ne.winner)==null?void 0:be.id),ae(ne.stats),_&&(_.innerHTML=ne.narratorFeed.slice(0,6).map(ue=>`<li>${ue}</li>`).join("")),g&&(g.innerHTML=ne.sentinelFeed.length?ne.sentinelFeed.slice(0,4).map(ue=>`<li>${ue}</li>`).join(""):'<li class="is-quiet">… silent — monitoring world</li>'),m&&(m.innerHTML=ne.silenceLog.slice(0,35).map(ue=>`
            <li class="log-row">
              <span class="log-ts">${ue.ts}</span>
              <span class="log-badge badge-${ue.decision.toLowerCase()}">${ue.decision}</span>
              <span class="log-entity">${ue.entity} (${ue.dist})</span>
              <span class="log-score">S:${ue.salience}</span>
              <span class="log-reason">${ue.reason}</span>
            </li>`).join("")),A){K.push(ne.heartRate),K.length>20&&K.shift();const ue=K.map((D,C)=>{const H=C/19*180,oe=40-Math.max(4,Math.min(36,(D-60)/70*32));return`${H.toFixed(1)},${oe.toFixed(1)}`}).join(" ");A.setAttribute("points",ue)}},dispose(){window.clearTimeout(re),window.removeEventListener("keydown",De),I.forEach(ne=>ne.destroy())}}}function ng({onExitToDeck:s,cursor:e,reducedMotion:t}){const n=document.getElementById("sim-view");if(!n)return{unmount(){}};n.hidden=!1,document.body.classList.add("is-sim-active"),document.body.classList.remove("is-loading");const i=n.querySelector("#sim-viewport"),r=n.querySelector("#touch-joystick"),o=n.querySelector("#belt-visualizer"),a=n.querySelector("#hud-haptics"),l=n.querySelector("#scenario-title-card"),c=RE(i,{reducedMotion:t}),u=DE();u.seedMemories(c.entities);const h=IE(),d=GE({root:n,reducedMotion:t});d.playEntrance();const f=PE({canvasEl:i.querySelector("canvas"),joystickEl:r,colliders:c.colliders,onManualInput:()=>d.showToast("Manual control resumed"),reducedMotion:t});h.reset(f.position,f.getYaw());const _=NE({beltContainer:o,countEl:a,onToast:P=>d.showToast(P)});let g=null,p=null,m=null;const v=UE({onStatus:P=>{var F;(F=n.querySelector("#btn-sim-voice"))==null||F.classList.toggle("is-active",P)},onToast:P=>d.showToast(P),onCommand:async P=>{if(P.includes("what do you see")||P.includes("identify")||P.includes("look"))m!=null&&m.isActive()||await(m==null?void 0:m.start()),m==null||m.identifyNow();else if(P.includes("key"))g==null||g.runScenario(7);else if(P.includes("demo 6")||P.includes("bus"))g==null||g.runScenario(6);else if(P.includes("guide")||P.includes("tour"))g==null||g.toggleAutoTour();else if(P.includes("navigation")||P.includes("navigate"))g==null||g.toggleNavigation();else if(P.includes("emergency")||P.includes("fire"))g==null||g.toggleEmergency();else{const F=P.match(/demo\s*(\d)/);F&&(g==null||g.runScenario(Number(F[1])))}}});g=VE({world:c,player:f,brain:u,slam:h,haptics:_,voice:v,titleCardEl:l,onToast:P=>d.showToast(P),onEmergencyChange:P=>{n.classList.toggle("is-emergency",P)},onMemoryHighlight:P=>{const F=n.querySelector("#memory-answer");F&&P&&(F.textContent=P.answer)},reducedMotion:t}),p=IT({root:n,brain:u,world:c,voice:v,onToast:P=>d.showToast(P),onEmergencyTrigger:()=>g.toggleEmergency(),onPhonePing:()=>g.triggerPhonePing(),reducedMotion:t}),m=kE({overlayEl:n.querySelector("#camera-overlay"),videoEl:n.querySelector("#camera-video"),canvasEl:n.querySelector("#camera-canvas"),statusEl:n.querySelector("#camera-status"),readoutEl:n.querySelector("#camera-readout"),dictateBtn:n.querySelector("#camera-dictate-btn"),identifyBtn:n.querySelector("#camera-identify-btn"),closeBtn:n.querySelector("#camera-close"),onDepth:P=>h.ingestCameraDepth(P),onDetections:P=>{u.setLiveCameraDetections(P)},onDictate:(P,F)=>{d.showSpokenCaption(P),v.speak(P,F),u.recordExternalDictation(P,"Live Camera")},onClose:()=>{var P;u.setLiveCameraDetections(null),(P=n.querySelector("#btn-sim-camera"))==null||P.classList.remove("is-active")}});let y=!1,x=!1;const E=[],b=(P,F)=>{const I=n.querySelector(P);I&&(I.addEventListener("click",F),E.push(()=>I.removeEventListener("click",F)))};b("#btn-sim-camera",async()=>{var F;const P=await m.start();(F=n.querySelector("#btn-sim-camera"))==null||F.classList.toggle("is-active",P)}),b("#btn-sim-voice",()=>v.toggleListening()),b("#btn-sim-privacy",()=>{var P;y=!y,c.setPrivacyShield(y),d.setPrivacyShield(y),(P=n.querySelector("#btn-sim-privacy"))==null||P.classList.toggle("is-active",y)}),b("#btn-sim-lowpower",()=>{var P;x=!x,c.setLowPower(x),(P=n.querySelector("#btn-sim-lowpower"))==null||P.classList.toggle("is-active",x),d.showToast(x?"Low-Power mode ON (bloom & high DPR off)":"Low-Power mode OFF")}),b("#btn-sim-help",()=>p.openHelpModal()),b("#btn-sim-exit",()=>s()),b("#hud-loc",()=>{const P=n.querySelector("#hud-loc-detail");P&&(P.hidden=!P.hidden)}),b("#act-tour",()=>g.toggleAutoTour()),b("#act-nav",()=>g.toggleNavigation()),b("#act-scan",()=>g.runScanMode()),b("#act-alarm",()=>g.toggleEmergency()),b("#act-drop",()=>g.dropCarriedObject()),b("#act-phone",()=>g.listenClapWhistle()),n.querySelectorAll("[data-scenario]").forEach(P=>{const F=()=>g.runScenario(Number(P.dataset.scenario));P.addEventListener("click",F),E.push(()=>P.removeEventListener("click",F))});let w=0;const T=P=>{if(P.target.closest("button, input, .sim-panel, .sim-modal"))return;const F=performance.now();F-w<380?(w=0,p.triggerPilotUplink()):w=F};i.addEventListener("pointerup",T),E.push(()=>i.removeEventListener("pointerup",T));let M=0;const S=P=>{if(P.target&&["INPUT","TEXTAREA","SELECT"].includes(P.target.tagName))return;const F=P.key.toLowerCase();if(/^[1-9]$/.test(F))g.runScenario(Number(F));else if(F==="0")g.toggleAutoTour();else if(F==="n")g.toggleNavigation();else if(F==="f")g.toggleEmergency();else if(F==="m")g.dropCarriedObject();else if(F==="r")m.isActive()?m.identifyNow():g.runScanMode();else if(F==="c")g.listenClapWhistle();else if(F==="v")P.preventDefault(),p.isSilentModalOpen()?p.closeSilentModal():p.openSilentModal();else if(F==="b")_.pairBluetoothBelt();else if(F==="?")p.openHelpModal();else if(F==="d"){const I=performance.now();I-M<380?(M=0,p.triggerPilotUplink()):M=I}};window.addEventListener("keydown",S),E.push(()=>window.removeEventListener("keydown",S)),e==null||e.refreshCards(n);let A=0,L=performance.now(),N=0,U=null,z=!1;const B=P=>{if(z)return;A=requestAnimationFrame(B);const F=Math.min(.05,(P-L)/1e3);L=P,f.update(F);const I=h.update(f.position,f.getYaw(),F,c.entities,P);if(P-N>=100){if(N=P,U=u.tick({playerPos:f.position,playerYaw:f.getYaw(),playerVel:f.velocity,entities:c.entities,now:P}),U.action.haptic){const Q=U.action.haptic;_.pulse(Q.relAngle,Q.intensity,Q.pattern)}U.action.decision==="SPOKE"&&U.action.spokenLine?(d.showSpokenCaption(U.action.spokenLine),v.speak(U.action.spokenLine)):U.action.decision==="SILENT"&&d.pulseSilence(),I.loopClosed&&d.showToast("LOOP CLOSED — drift corrected via place memory"),d.updateTelemetry({heartRate:U.heartRate,slamState:I}),p.update(U)}c.isWebGL?c.update(F,f.position,f.getYaw(),f.getPitch(),U):c.update(F,f.position,f.getYaw(),U)},q=()=>{document.hidden?(z=!0,cancelAnimationFrame(A)):(z=!1,L=performance.now(),A=requestAnimationFrame(B))};return document.addEventListener("visibilitychange",q),E.push(()=>document.removeEventListener("visibilitychange",q)),A=requestAnimationFrame(B),{unmount(){cancelAnimationFrame(A),E.forEach(P=>P()),m.dispose(),g.dispose(),p.dispose(),d.dispose(),v.dispose(),_.dispose(),f.dispose(),c.dispose(),document.body.classList.remove("is-sim-active"),n.classList.remove("is-emergency","is-silent-emphasis"),n.hidden=!0}}}function NT({toSimulator:s,deckHandle:e,reducedMotion:t,onSwap:n}){var l,c;const i=document.getElementById("route-iris"),r=i==null?void 0:i.querySelector(".iris-core"),o=i==null?void 0:i.querySelector(".preloader-line");if(!i||t){n();return}i.classList.add("is-active"),s&&(e!=null&&e.lenisCtrl)&&e.lenisCtrl.pause();const a=Et.timeline({onComplete:()=>{i.classList.remove("is-active"),Et.set([i,r,o],{clearProps:"all"})}});if(s){const u=(l=e==null?void 0:e.sceneCtrl)==null?void 0:l.call(e);(c=u==null?void 0:u.uniforms)!=null&&c.uCollapse&&a.to(u.uniforms.uCollapse,{value:1,duration:.45,ease:"power2.in"},0),a.fromTo(r,{scale:0,opacity:0},{scale:1.8,opacity:1,duration:.35,ease:"power2.out"},.05).to(r,{scale:.1,opacity:0,duration:.25,ease:"power2.in"},.4).fromTo(i,{opacity:0},{opacity:1,duration:.35,ease:"power2.inOut"},.15).fromTo(o,{scaleX:0},{scaleX:1,duration:.5,ease:"power2.inOut"},.45).add(()=>n()).to(i,{opacity:0,duration:.45,ease:"power2.out"},"+=0.08")}else a.fromTo(i,{opacity:0},{opacity:1,duration:.35,ease:"power2.inOut"}).fromTo(o,{scaleX:0},{scaleX:1,duration:.4,ease:"power2.inOut"},.1).add(()=>n()).to(i,{opacity:0,duration:.45,ease:"power2.out"},"+=0.08")}function UT(){var l;const s=window.matchMedia("(prefers-reduced-motion: reduce)").matches,e=_x(s);let t=null,n=null,i=!1,r=!0;const o=gx(c=>{if(i)return;i=!0;const u=c==="/simulator";NT({toSimulator:u,deckHandle:t,reducedMotion:s,onSwap:()=>{u?(t==null||t.unmount(),t=null,n=ng({onExitToDeck:()=>o.navigate("/"),cursor:e,reducedMotion:s})):(n==null||n.unmount(),n=null,t=Rm({onLaunchSimulator:()=>o.navigate("/simulator"),cursor:e,reducedMotion:s,showPreloader:!1})),i=!1}})});o.getCurrent()==="/simulator"?((l=document.getElementById("preloader"))==null||l.classList.add("is-done"),n=ng({onExitToDeck:()=>o.navigate("/"),cursor:e,reducedMotion:s})):t=Rm({onLaunchSimulator:()=>o.navigate("/simulator"),cursor:e,reducedMotion:s,showPreloader:r}),r=!1;const a=()=>{t==null||t.unmount(),n==null||n.unmount(),o.destroy(),e.destroy()};window.addEventListener("beforeunload",a,{once:!0})}UT();
