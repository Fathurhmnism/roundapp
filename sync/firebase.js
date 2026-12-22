(()=>{var Uo=()=>{};var jo=function(n){let e=[],t=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},Ju=function(n){let e=[],t=0,r=0;for(;t<n.length;){let i=n[t++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){let s=n[t++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){let s=n[t++],o=n[t++],a=n[t++],c=((i&7)<<18|(s&63)<<12|(o&63)<<6|a&63)-65536;e[r++]=String.fromCharCode(55296+(c>>10)),e[r++]=String.fromCharCode(56320+(c&1023))}else{let s=n[t++],o=n[t++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|o&63)}}return e.join("")},Bo={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){let s=n[i],o=i+1<n.length,a=o?n[i+1]:0,c=i+2<n.length,u=c?n[i+2]:0,f=s>>2,_=(s&3)<<4|a>>4,w=(a&15)<<2|u>>6,T=u&63;c||(T=64,o||(w=64)),r.push(t[f],t[_],t[w],t[T])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(jo(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):Ju(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){let s=t[n.charAt(i++)],a=i<n.length?t[n.charAt(i)]:0;++i;let u=i<n.length?t[n.charAt(i)]:64;++i;let _=i<n.length?t[n.charAt(i)]:64;if(++i,s==null||a==null||u==null||_==null)throw new _i;let w=s<<2|a>>4;if(r.push(w),u!==64){let T=a<<4&240|u>>2;if(r.push(T),_!==64){let E=u<<6&192|_;r.push(E)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},_i=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},Yu=function(n){let e=jo(n);return Bo.encodeByteArray(e,!0)},Ot=function(n){return Yu(n).replace(/\./g,"")},Ln=function(n){try{return Bo.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function Qu(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var Xu=()=>Qu().__FIREBASE_DEFAULTS__,Zu=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},el=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,tl=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,Mo=new Set;function gi(n){Mo.has(n)||(Mo.add(n),console.warn(`[@firebase/util] ${n}`))}function nl(n){if(typeof n!="string")return!1;let e=tl.exec(n);if(!e)return!1;let t=Number(e[1]);return t>=1&&t<=65535}function rl(n){if(!n||typeof n!="object"||Array.isArray(n))return;let e=n;if("forceEnvironment"in e&&(gi("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){let t=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!t||!el.test(t))gi(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${t||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(let r of Object.keys(e.emulatorHosts)){let i=e.emulatorHosts[r];nl(i)||(gi(`Ignoring \`emulatorHosts.${r}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(i)}' is not a loopback host, so '${r}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[r])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}var il=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&Ln(n[1]);return e?rl(JSON.parse(e)):void 0},bi=()=>{try{return Uo()||Xu()||Zu()||il()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},Ii=n=>bi()?.emulatorHosts?.[n],qo=n=>{let e=Ii(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let r=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),r]:[e.substring(0,t),r]},Ei=()=>bi()?.config,vi=n=>bi()?.[`_${n}`];var tt=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}};function Ho(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},r=e||"demo-project",i=n.iat||0,s=n.sub||n.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let o={iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}},...n};return[Ot(JSON.stringify(t)),Ot(JSON.stringify(o)),""].join(".")}function z(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function $o(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(z())}function zo(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Wo(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function Go(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Ko(){let n=z();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function Jo(){try{return typeof indexedDB=="object"}catch{return!1}}function Yo(){return new Promise((n,e)=>{try{let t=!0,r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{e(i.error?.message||"")}}catch(t){e(t)}})}var sl="FirebaseError",J=class n extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=sl,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,ge.prototype.create)}},ge=class{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){let r=t[0]||{},i=`${this.service}/${e}`,s=this.errors[e],o=s?ol(s,r):"Error",a=`${this.serviceName}: ${o} (${i}).`;return new J(i,a,r)}};function ol(n,e){try{let t=0,r="";for(;t<n.length;){let i=n.indexOf("{$",t);if(i===-1){r+=n.substring(t);break}let s=n.indexOf("}",i+2);if(s===-1){r+=n.substring(t);break}let o=n.substring(i+2,s),a=e[o];r+=n.substring(t,i)+(a!=null?String(a):`<${o}?>`),t=s+1}return r}catch{return n}}function Qo(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function ie(n,e){if(n===e)return!0;let t=Object.keys(n),r=Object.keys(e);for(let i of t){if(!r.includes(i))return!1;let s=n[i],o=e[i];if(Fo(s)&&Fo(o)){if(!ie(s,o))return!1}else if(s!==o)return!1}for(let i of r)if(!t.includes(i))return!1;return!0}function Fo(n){return n!==null&&typeof n=="object"}function nt(n){let e=[];for(let[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function rt(n){let e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){let[i,s]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function it(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function Xo(n,e){let t=new wi(n,e);return t.subscribe.bind(t)}var wi=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let i;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");al(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:r},i.next===void 0&&(i.next=yi),i.error===void 0&&(i.error=yi),i.complete===void 0&&(i.complete=yi);let s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function al(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function yi(){}var sp=14400*1e3;function x(n){return n&&n._delegate?n._delegate:n}function Oe(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Vn(n){return(await fetch(n,{credentials:"include"})).ok}var ee=class{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var Ce="[DEFAULT]";var Ti=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let r=new tt;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:t});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),r=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(i){if(r)return null;throw i}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(ul(e))try{this.getOrInitializeService({instanceIdentifier:Ce})}catch{}for(let[t,r]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(t);try{let s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=Ce){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Ce){return this.instances.has(e)}getOptions(e=Ce){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:r,options:t});for(let[s,o]of this.instancesDeferred.entries()){let a=this.normalizeInstanceIdentifier(s);r===a&&o.resolve(i)}return i}onInit(e,t){let r=this.normalizeInstanceIdentifier(t),i=this.onInitCallbacks.get(r)??new Set;i.add(e),this.onInitCallbacks.set(r,i);let s=this.instances.get(r);return s&&e(s,r),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){let r=this.onInitCallbacks.get(t);if(r)for(let i of r)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:cl(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Ce){return this.component?this.component.multipleInstances?e:Ce:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function cl(n){return n===Ce?void 0:n}function ul(n){return n.instantiationMode==="EAGER"}var Un=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new Ti(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};var Zo;(function(n){n.LAZY="LAZY",n.EAGER="EAGER",n.EXPLICIT="EXPLICIT"})(Zo||(Zo={}));var ea;(function(n){n.PUBLIC="PUBLIC",n.PRIVATE="PRIVATE",n.VERSION="VERSION"})(ea||(ea={}));var ll=[],R;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(R||(R={}));var hl={debug:R.DEBUG,verbose:R.VERBOSE,info:R.INFO,warn:R.WARN,error:R.ERROR,silent:R.SILENT},dl=R.INFO,fl={[R.DEBUG]:"log",[R.VERBOSE]:"log",[R.INFO]:"info",[R.WARN]:"warn",[R.ERROR]:"error"},pl=(n,e,...t)=>{if(e<n.logLevel)return;let r=new Date().toISOString(),i=fl[e];if(i)console[i](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},Ee=class{constructor(e){this.name=e,this._logLevel=dl,this._logHandler=pl,this._userLogHandler=null,ll.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in R))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?hl[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,R.DEBUG,...e),this._logHandler(this,R.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,R.VERBOSE,...e),this._logHandler(this,R.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,R.INFO,...e),this._logHandler(this,R.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,R.WARN,...e),this._logHandler(this,R.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,R.ERROR,...e),this._logHandler(this,R.ERROR,...e)}};var ml=(n,e)=>e.some(t=>n instanceof t),ta,na;function gl(){return ta||(ta=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function yl(){return na||(na=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var ra=new WeakMap,Si=new WeakMap,ia=new WeakMap,Ai=new WeakMap,Ri=new WeakMap;function _l(n){let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("success",s),n.removeEventListener("error",o)},s=()=>{t(ue(n.result)),i()},o=()=>{r(n.error),i()};n.addEventListener("success",s),n.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&ra.set(t,n)}).catch(()=>{}),Ri.set(e,n),e}function wl(n){if(Si.has(n))return;let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("complete",s),n.removeEventListener("error",o),n.removeEventListener("abort",o)},s=()=>{t(),i()},o=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",s),n.addEventListener("error",o),n.addEventListener("abort",o)});Si.set(n,e)}var Pi={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Si.get(n);if(e==="objectStoreNames")return n.objectStoreNames||ia.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return ue(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function sa(n){Pi=n(Pi)}function bl(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let r=n.call(Mn(this),e,...t);return ia.set(r,e.sort?e.sort():[e]),ue(r)}:yl().includes(n)?function(...e){return n.apply(Mn(this),e),ue(ra.get(this))}:function(...e){return ue(n.apply(Mn(this),e))}}function Il(n){return typeof n=="function"?bl(n):(n instanceof IDBTransaction&&wl(n),ml(n,gl())?new Proxy(n,Pi):n)}function ue(n){if(n instanceof IDBRequest)return _l(n);if(Ai.has(n))return Ai.get(n);let e=Il(n);return e!==n&&(Ai.set(n,e),Ri.set(e,n)),e}var Mn=n=>Ri.get(n);function aa(n,e,{blocked:t,upgrade:r,blocking:i,terminated:s}={}){let o=indexedDB.open(n,e),a=ue(o);return r&&o.addEventListener("upgradeneeded",c=>{r(ue(o.result),c.oldVersion,c.newVersion,ue(o.transaction),c)}),t&&o.addEventListener("blocked",c=>t(c.oldVersion,c.newVersion,c)),a.then(c=>{s&&c.addEventListener("close",()=>s()),i&&c.addEventListener("versionchange",u=>i(u.oldVersion,u.newVersion,u))}).catch(()=>{}),a}var El=["get","getKey","getAll","getAllKeys","count"],vl=["put","add","delete","clear"],Ni=new Map;function oa(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Ni.get(e))return Ni.get(e);let t=e.replace(/FromIndex$/,""),r=e!==t,i=vl.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(i||El.includes(t)))return;let s=async function(o,...a){let c=this.transaction(o,i?"readwrite":"readonly"),u=c.store;return r&&(u=u.index(a.shift())),(await Promise.all([u[t](...a),i&&c.done]))[0]};return Ni.set(e,s),s}sa(n=>({...n,get:(e,t,r)=>oa(e,t)||n.get(e,t,r),has:(e,t)=>!!oa(e,t)||n.has(e,t)}));var Oi=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(Tl(t)){let r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}};function Tl(n){return n.getComponent()?.type==="VERSION"}var Ci="@firebase/app",ca="0.16.8";var le=new Ee("@firebase/app"),Al="@firebase/app-compat",Sl="@firebase/analytics-compat",Pl="@firebase/analytics",Rl="@firebase/app-check-compat",Nl="@firebase/app-check",kl="@firebase/auth",Ol="@firebase/auth-compat",Cl="@firebase/crashlytics",xl="@firebase/database",Dl="@firebase/data-connect",Ll="@firebase/database-compat",Vl="@firebase/functions",Ul="@firebase/functions-compat",Ml="@firebase/installations",Fl="@firebase/installations-compat",jl="@firebase/messaging",Bl="@firebase/messaging-compat",ql="@firebase/performance",Hl="@firebase/performance-compat",$l="@firebase/remote-config",zl="@firebase/remote-config-compat",Wl="@firebase/storage",Gl="@firebase/storage-compat",Kl="@firebase/firestore",Jl="@firebase/ai",Yl="@firebase/firestore-compat",Ql="firebase",Xl="13.5.0";var xi="[DEFAULT]",Zl={[Ci]:"fire-core",[Al]:"fire-core-compat",[Pl]:"fire-analytics",[Sl]:"fire-analytics-compat",[Nl]:"fire-app-check",[Rl]:"fire-app-check-compat",[kl]:"fire-auth",[Ol]:"fire-auth-compat",[Cl]:"fire-cls",[xl]:"fire-rtdb",[Dl]:"fire-data-connect",[Ll]:"fire-rtdb-compat",[Vl]:"fire-fn",[Ul]:"fire-fn-compat",[Ml]:"fire-iid",[Fl]:"fire-iid-compat",[jl]:"fire-fcm",[Bl]:"fire-fcm-compat",[ql]:"fire-perf",[Hl]:"fire-perf-compat",[$l]:"fire-rc",[zl]:"fire-rc-compat",[Wl]:"fire-gcs",[Gl]:"fire-gcs-compat",[Kl]:"fire-fst",[Yl]:"fire-fst-compat",[Jl]:"fire-vertex","fire-js":"fire-js",[Ql]:"fire-js-all"};var jn=new Map,eh=new Map,Di=new Map;function ua(n,e){try{n.container.addComponent(e)}catch(t){le.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function ve(n){let e=n.name;if(Di.has(e))return le.debug(`There were multiple attempts to register component ${e}.`),!1;Di.set(e,n);for(let t of jn.values())ua(t,n);for(let t of eh.values())ua(t,n);return!0}function xt(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Y(n){return n==null?!1:n.settings!==void 0}var th={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},ye=new ge("app","Firebase",th);var Li=class{constructor(e,t,r){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new ee("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw ye.create("app-deleted",{appName:this._name})}};var Te=Xl;function Fi(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let r={name:xi,automaticDataCollectionEnabled:!0,...e},i=r.name;if(typeof i!="string"||!i)throw ye.create("bad-app-name",{appName:String(i)});if(t||(t=Ei()),!t)throw ye.create("no-options");let s=jn.get(i);if(s)if(ie(t,s.options)){if(ie(r,s.config))return s;throw ye.create("duplicate-app",{appName:i,mismatchedParam:"config",oldValue:JSON.stringify(s.config),newValue:JSON.stringify(r)})}else throw ye.create("duplicate-app",{appName:i,mismatchedParam:"options",oldValue:JSON.stringify(s.options),newValue:JSON.stringify(t)});let o=new Un(i);for(let c of Di.values())o.addComponent(c);let a=new Li(t,r,o);return jn.set(i,a),a}function Bn(n=xi){let e=jn.get(n);if(!e&&n===xi&&Ei())return Fi();if(!e)throw ye.create("no-app",{appName:n});return e}function se(n,e,t){let r=Zl[n]??n;t&&(r+=`-${t}`);let i=r.match(/\s|\//),s=e.match(/\s|\//);if(i||s){let o=[`Unable to register library "${r}" with version "${e}":`];i&&o.push(`library name "${r}" contains illegal characters (whitespace or "/")`),i&&s&&o.push("and"),s&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),le.warn(o.join(" "));return}ve(new ee(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}var nh="firebase-heartbeat-database",rh=1,Ct="firebase-heartbeat-store",ki=null;function fa(){return ki||(ki=aa(nh,rh,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Ct)}catch(t){console.warn(t)}}}}).catch(n=>{throw ye.create("idb-open",{originalErrorMessage:n.message})})),ki}async function ih(n){try{let t=(await fa()).transaction(Ct),r=await t.objectStore(Ct).get(pa(n));return await t.done,r}catch(e){if(e instanceof J)le.warn(e.message);else{let t=ye.create("idb-get",{originalErrorMessage:e?.message});le.warn(t.message)}}}async function la(n,e){try{let r=(await fa()).transaction(Ct,"readwrite");await r.objectStore(Ct).put(e,pa(n)),await r.done}catch(t){if(t instanceof J)le.warn(t.message);else{let r=ye.create("idb-set",{originalErrorMessage:t?.message});le.warn(r.message)}}}function pa(n){return`${n.name}!${n.options.appId}`}var sh=1024,oh=30,Vi=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Ui(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=ha();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(i=>i.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:t}),this._heartbeatsCache.heartbeats.length>oh){let i=ch(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(i,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){le.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=ha(),{heartbeatsToSend:t,unsentEntries:r}=ah(this._heartbeatsCache.heartbeats),i=Ot(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(e){return le.warn(e),""}}};function ha(){return new Date().toISOString().substring(0,10)}function ah(n,e=sh){let t=[],r=n.slice();for(let i of n){let s=t.find(o=>o.agent===i.agent);if(s){if(s.dates.push(i.date),da(t)>e){s.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),da(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}var Ui=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Jo()?Yo().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await ih(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return la(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return la(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}};function da(n){return Ot(JSON.stringify({version:2,heartbeats:n})).length}function ch(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}function uh(n){ve(new ee("platform-logger",e=>new Oi(e),"PRIVATE")),ve(new ee("heartbeat",e=>new Vi(e),"PRIVATE")),se(Ci,ca,n),se(Ci,ca,"esm2020"),se("fire-js","")}var Mi="firebase-js-sdk-policy",lh=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"],Fn,ma=!1;function ga(n){if(!lh.some(t=>n.startsWith(t)&&(n.length===t.length||n.charAt(t.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${n}`);return n}function hh(){if(Fn===void 0){Fn=null;let n=typeof window<"u"?window.trustedTypes:void 0;if(n?.createPolicy)try{Fn=n.createPolicy(Mi,{createScriptURL:ga})}catch{ma=!0}}return Fn}function ya(n,e){ga(e);let t=hh();if(t){n.src=t.createScriptURL(e);return}try{n.src=e}catch(r){throw ma&&le.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${Mi}" Trusted Types policy. To fix this, add "${Mi}" to the trusted-types directive of the page's Content-Security-Policy.`),r}}uh("");var dh="firebase",fh="13.5.1";se(dh,fh,"app");function Ma(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var Fa=Ma,ja=new ge("auth","Firebase",Ma());var Kn=new Ee("@firebase/auth");function Vt(n,...e){Kn.logLevel<=R.WARN&&Kn.warn(`Auth (${Te}): ${n}`,...e)}function Hn(n,...e){Kn.logLevel<=R.ERROR&&Kn.error(`Auth (${Te}): ${n}`,...e)}function oe(n,...e){throw us(n,...e)}function te(n,...e){return us(n,...e)}function qt(n,e,t){let r={...Fa(),[e]:t};return new ge("auth","Firebase",r).create(e,{appName:n.name})}function xe(n){return qt(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function ph(n,e,t){let r=t;if(!(e instanceof r))throw r.name!==e.constructor.name&&oe(n,"argument-error"),qt(n,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function us(n,...e){if(typeof n!="string"){let t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return ja.create(n,...e)}function v(n,e,...t){if(!n)throw us(e,...t)}function he(n){let e="INTERNAL ASSERTION FAILED: "+n;throw Hn(e),new Error(e)}function De(n,e){n||he(e)}function Wi(){return typeof self<"u"&&self.location?.href||""}function mh(){return _a()==="http:"||_a()==="https:"}function _a(){return typeof self<"u"&&self.location?.protocol||null}function gh(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(mh()||Wo()||"connection"in navigator)?navigator.onLine:!0}function yh(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}var Le=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,De(t>e,"Short delay should be less than long delay!"),this.isMobile=$o()||Go()}get(){return gh()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};function ls(n,e){De(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}var Jn=class{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;he("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;he("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;he("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};var _h={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};var wh=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],bh=new Le(3e4,6e4),Ba=new WeakMap;function Ih(n){return n instanceof J?Ba.get(n):void 0}function F(n,e){return n.tenantId&&!e.tenantId?{...e,tenantId:n.tenantId}:e}async function W(n,e,t,r,i={}){return qa(n,i,async()=>{let s={},o={};r&&(e==="GET"?o=r:s={body:JSON.stringify(r)});let a=nt({...o,key:n.config.apiKey}).slice(1),c=await n._getAdditionalHeaders();c["Content-Type"]="application/json",n.languageCode&&(c["X-Firebase-Locale"]=n.languageCode);let u={method:e,headers:c,...s};return zo()||(u.referrerPolicy="strict-origin-when-cross-origin"),n.emulatorConfig&&Oe(n.emulatorConfig.host)&&(u.credentials="include"),Jn.fetch()(await Ha(n,n.config.apiHost,t,a),u)})}async function qa(n,e,t){n._canInitEmulator=!1;let r={..._h,...e};try{let i=new Gi(n),s=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();let o=await s.json();if("needConfirmation"in o)throw Lt(n,"account-exists-with-different-credential",o);if(s.ok&&!("errorMessage"in o))return o;{let a=s.ok?o.errorMessage:o.error.message,[c,u]=a.split(" : "),f;if(c==="FEDERATED_USER_ID_ALREADY_LINKED")f=Lt(n,"credential-already-in-use",o);else if(c==="EMAIL_EXISTS")f=Lt(n,"email-already-in-use",o);else if(c==="USER_DISABLED")f=Lt(n,"user-disabled",o);else{let _=r[c]||c.toLowerCase().replace(/[_\s]+/g,"-");f=u?qt(n,_,u):te(n,_)}throw s.ok||Ba.set(f,s.status),f}}catch(i){if(i instanceof J)throw i;oe(n,"network-request-failed",{message:String(i)})}}async function Be(n,e,t,r,i={}){let s=await W(n,e,t,r,i);return"mfaPendingCredential"in s&&oe(n,"multi-factor-auth-required",{_serverResponse:s}),s}async function Ha(n,e,t,r){let i=`${e}${t}?${r}`,s=n,o=s.config.emulator?ls(n.config,i):`${n.config.apiScheme}://${i}`;return wh.includes(t)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(o).toString():o}function Eh(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Gi=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(te(this.auth,"network-request-failed")),bh.get())})}};function Lt(n,e,t){let r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);let i=te(n,e,r);return i.customData._tokenResponse=t,i}function wa(n){return n!==void 0&&n.enterprise!==void 0}var Yn=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return Eh(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};async function $a(n,e){return W(n,"GET","/v2/recaptchaConfig",F(n,e))}async function vh(n,e){return W(n,"POST","/v1/accounts:delete",e)}async function Qn(n,e){return W(n,"POST","/v1/accounts:lookup",e)}function Ut(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function za(n,e=!1){let t=x(n),r=await t.getIdToken(e),i=hs(r);v(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");let s=typeof i.firebase=="object"?i.firebase:void 0,o=s?.sign_in_provider;return{claims:i,token:r,authTime:Ut(ji(i.auth_time)),issuedAtTime:Ut(ji(i.iat)),expirationTime:Ut(ji(i.exp)),signInProvider:o||null,signInSecondFactor:s?.sign_in_second_factor||null}}function ji(n){return Number(n)*1e3}function hs(n){let[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return Hn("JWT malformed, contained fewer than 3 sections"),null;try{let i=Ln(t);return i?JSON.parse(i):(Hn("Failed to decode base64 JWT payload"),null)}catch(i){return Hn("Caught error parsing JWT payload as JSON",i?.toString()),null}}function ba(n){let e=hs(n);return v(e,"internal-error"),v(typeof e.exp<"u","internal-error"),v(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}async function Ht(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw ds(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function ds(n){return n instanceof J?n.code==="auth/user-disabled"||n.code==="auth/user-token-expired":!1}var Ki=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let r=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e,t=!1){if(!this.isRunning||e!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);let r=this.getInterval(t);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(e)},r)}isRetryableError(e){if(ds(e))return!1;let t=e?.code;if(t==="auth/network-request-failed"||t==="auth/too-many-requests"||t==="auth/quota-exceeded"||t==="auth/try-again-later")return!0;let r=Ih(e);return r!==void 0&&(r===429||r>=500&&r<600)}async iteration(e){if(!(!this.isRunning||e!==this.runId)){try{await this.user.getIdToken(!0)}catch(t){if(!this.isRunning||e!==this.runId)return;this.isRetryableError(t)?this.schedule(e,!0):this._stop();return}this.schedule(e)}}};var $t=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Ut(this.lastLoginAt),this.creationTime=Ut(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};async function Xn(n){let e=n.auth,t=await n.getIdToken(),r=await Ht(n,Qn(e,{idToken:t}));v(r?.users.length,e,"internal-error");let i=r.users[0];n._notifyReloadListener(i);let s=i.providerUserInfo?.length?Ga(i.providerUserInfo):[],o=Th(n.providerData,s),a=n.isAnonymous,c=!(n.email&&i.passwordHash)&&!o?.length,u=a?c:!1,f={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:o,metadata:new $t(i.createdAt,i.lastLoginAt),isAnonymous:u};Object.assign(n,f)}async function Wa(n){let e=x(n);await Xn(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function Th(n,e){return[...n.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function Ga(n){return n.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}async function Ah(n,e){let t=await qa(n,{},async()=>{let r=nt({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=n.config,o=await Ha(n,i,"/v1/token",`key=${s}`),a=await n._getAdditionalHeaders();a["Content-Type"]="application/x-www-form-urlencoded";let c={method:"POST",headers:a,body:r};return n.emulatorConfig&&Oe(n.emulatorConfig.host)&&(c.credentials="include"),Jn.fetch()(o,c)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function Sh(n,e){return W(n,"POST","/v2/accounts:revokeToken",F(n,e))}var Mt=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){v(e.idToken,"internal-error"),v(typeof e.idToken<"u","internal-error"),v(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):ba(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){v(e.length!==0,"internal-error");let t=ba(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(v(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:r,refreshToken:i,expiresIn:s}=await Ah(e,t);this.updateTokensAndExpiration(r,i,Number(s))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){let{refreshToken:r,accessToken:i,expirationTime:s}=t,o=new n;return r&&(v(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),i&&(v(typeof i=="string","internal-error",{appName:e}),o.accessToken=i),s&&(v(typeof s=="number","internal-error",{appName:e}),o.expirationTime=s),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return he("not implemented")}};function Ae(n,e){v(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var _e=class n{constructor({uid:e,auth:t,stsTokenManager:r,...i}){this.providerId="firebase",this.proactiveRefresh=new Ki(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new $t(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){let t=await Ht(this,this.stsTokenManager.getToken(this.auth,e));if(v(t,this.auth,"internal-error"),this.accessToken!==t){this.accessToken=t;try{await this.auth._persistUserIfCurrent(this)}catch(r){Vt(`Failed to persist refreshed token: ${r}`)}this.auth._notifyListenersIfCurrent(this)}return t}getIdTokenResult(e){return za(this,e)}reload(){return Wa(this)}_assign(e){this!==e&&(v(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){let t=new n({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){v(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await Xn(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Y(this.auth.app))return Promise.reject(xe(this.auth));let e=await this.getIdToken();return await Ht(this,vh(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let r=t.displayName??void 0,i=t.email??void 0,s=t.phoneNumber??void 0,o=t.photoURL??void 0,a=t.tenantId??void 0,c=t._redirectEventId??void 0,u=t.createdAt??void 0,f=t.lastLoginAt??void 0,{uid:_,emailVerified:w,isAnonymous:T,providerData:E,stsTokenManager:A}=t;v(_&&A,e,"internal-error");let S=Mt.fromJSON(this.name,A);v(typeof _=="string",e,"internal-error"),Ae(r,e.name),Ae(i,e.name),v(typeof w=="boolean",e,"internal-error"),v(typeof T=="boolean",e,"internal-error"),Ae(s,e.name),Ae(o,e.name),Ae(a,e.name),Ae(c,e.name),Ae(u,e.name),Ae(f,e.name);let N=new n({uid:_,auth:e,email:i,emailVerified:w,displayName:r,isAnonymous:T,photoURL:o,phoneNumber:s,tenantId:a,stsTokenManager:S,createdAt:u,lastLoginAt:f});return E&&Array.isArray(E)&&(N.providerData=E.map(V=>({...V}))),c&&(N._redirectEventId=c),N}static async _fromIdTokenResponse(e,t,r=!1){let i=new Mt;i.updateFromServerResponse(t);let s=new n({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await Xn(s),s}static async _fromGetAccountInfoResponse(e,t,r){let i=t.users[0];v(i.localId!==void 0,"internal-error");let s=i.providerUserInfo!==void 0?Ga(i.providerUserInfo):[],o=!(i.email&&i.passwordHash)&&!s?.length,a=new Mt;a.updateFromIdToken(r);let c=new n({uid:i.localId,auth:e,stsTokenManager:a,isAnonymous:o}),u={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new $t(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!s?.length};return Object.assign(c,u),c}};var Ia=new Map;function we(n){De(n instanceof Function,"Expected a class definition");let e=Ia.get(n);return e?(De(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Ia.set(n,e),e)}var Zn=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};Zn.type="NONE";var Ji=Zn;function $n(n,e,t){return`firebase:${n}:${e}:${t}`}var Ft=class n{constructor(e,t,r,i=null){this.persistence=e,this.auth=t,this.userKey=r;let{config:s,name:o}=this.auth;this.fullUserKey=$n(this.userKey,s.apiKey,o),this.fullPersistenceKey=$n("persistence",s.apiKey,o),this.initialUser=i,this.boundEventHandler=()=>{Promise.resolve(t._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){let e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};let t=await this.persistence._setIf(this.fullUserKey,e.toJSON(),i=>typeof i=="object"&&i!==null&&i.uid===e.uid);if(t.persisted)return{persisted:!0};let r=t.existingValue??null;if(!r||typeof r!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:_e._fromJSON(this.auth,r)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await Qn(this.auth,{idToken:e}).catch(()=>{});return t?_e._fromGetAccountInfoResponse(this.auth,t,e):null}return _e._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,r="authUser"){if(!t.length)return new n(we(Ji),e,r);let i=$n(r,e.config.apiKey,e.name),s=null,o=null,a=new Set;for(let E of t){let A=null;try{A=await E._get(i)}catch{a.add(E);continue}if(A)try{let S;if(typeof A=="string"){let N=await Qn(e,{idToken:A}).catch(()=>{});if(!N)break;S=await _e._fromGetAccountInfoResponse(e,N,A)}else S=_e._fromJSON(e,A);s=S,o=E;break}catch{}}let c=new Set,u=(await Promise.all(t.map(async E=>{try{if(E._probeAvailability){let{available:A,timedOut:S}=await E._probeAvailability();if(A)return E;S&&(a.add(E),c.add(E));return}if(await E._isAvailable())return E}catch{return}}))).filter(E=>E),f=u[0]||we(Ji),_=null;o&&s&&(o!==f&&(_=s),f=o);let w=c.has(f)?s:null,T=u.filter(E=>E._shouldAllowMigration);return!f._shouldAllowMigration||!T.length&&!c.has(f)?new n(f,e,r,w):(c.has(f)||(f=T[0],_&&await f._set(i,_.toJSON())),await Promise.all(t.map(async E=>{if(E!==f&&!a.has(E))try{await E._remove(i)}catch{}})),new n(f,e,r,w))}};function Ea(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Qa(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Ka(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Za(e))return"Blackberry";if(ec(e))return"Webos";if(Ja(e))return"Safari";if((e.includes("chrome/")||Ya(e))&&!e.includes("edge/"))return"Chrome";if(Xa(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if(r?.length===2)return r[1]}return"Other"}function Ka(n=z()){return/firefox\//i.test(n)}function Ja(n=z()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Ya(n=z()){return/crios\//i.test(n)}function Qa(n=z()){return/iemobile/i.test(n)}function Xa(n=z()){return/android/i.test(n)}function Za(n=z()){return/blackberry/i.test(n)}function ec(n=z()){return/webos/i.test(n)}function fs(n=z()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function Ph(n=z()){return fs(n)&&!!window.navigator?.standalone}function Rh(){return Ko()&&document.documentMode===10}function tc(n=z()){return fs(n)||Xa(n)||ec(n)||Za(n)||/windows phone/i.test(n)||Qa(n)}function nc(n,e=[]){let t;switch(n){case"Browser":t=Ea(z());break;case"Worker":t=`${Ea(z())}-${n}`;break;default:t=n}let r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Te}/${r}`}var Yi=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let r=s=>new Promise((o,a)=>{try{let c=e(s);o(c)}catch(c){a(c)}});r.onAbort=t,this.queue.push(r);let i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(let i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r?.message})}}};async function Nh(n,e={}){return W(n,"GET","/v2/passwordPolicy",F(n,e))}var kh=6,Qi=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??kh,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}};var Xi=class{constructor(e,t,r,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new er(this),this.idTokenSubscription=new er(this),this.beforeStateQueue=new Yi(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=ja,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=we(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted){try{this.persistenceManager=await Ft.create(this,e)}catch(r){Vt(`Failed to initialize persistence: ${r}`),this.persistenceManager=await Ft.create(this,[])}finally{this._resolvePersistenceManagerAvailable?.()}if(!this._deleted){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(t)}catch(r){Vt(`Failed to initialize current user: ${r}`)}this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;let t=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){let r=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(t),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){r!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}t&&v(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(t,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{let t=await Qn(this,{idToken:e}),r=await _e._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(Y(this.app)){let o=this.app.settings.authIdToken;return o?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(a,a))}):this.directlySetCurrentUser(null)}let t=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),r=t?JSON.stringify(t.toJSON()):null,i=t,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let o=this.redirectUser?._redirectEventId,a=i?._redirectEventId,c=await this.tryRedirectSignIn(e);(!o||o===a)&&c?.user&&(i=c.user,s=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(i)}catch(o){i=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return i?this.reloadAndSetCurrentUserOrClear(i,i===t?r:null):this.directlySetCurrentUser(null)}return v(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i,!1,i===t):this.reloadAndSetCurrentUserOrClear(i,i===t?r:null)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e,t=null){try{await Xn(e)}catch(s){if(ds(s))return this.directlySetCurrentUser(null)}let r=t!==null,i=r&&JSON.stringify(e.toJSON())===t;return!r||i?this.directlySetCurrentUser(e,!1,i):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=yh()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Y(this.app))return Promise.reject(xe(this));let t=e?x(e):null;return t&&v(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&v(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return Y(this.app)?Promise.reject(xe(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Y(this.app)?Promise.reject(xe(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(we(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await Nh(this),t=new Qi(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new ge("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await Sh(this,r)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&we(e)||this._popupRedirectResolver;v(t,this,"argument-error"),this.redirectPersistenceManager=await Ft.create(this,[we(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let t;try{t=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(r){let i=r?.message||String(r),s=qt(this,"internal-error",`An internal AuthError has occurred: ${i}`);throw s.customData={originalError:r},s}if(!(this._deleted||e!==this.currentUser)&&!t.persisted){let r=t.storedUser??null;r&&v(this.tenantId===r.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(r,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,i){if(this._deleted)return()=>{};let s=typeof t=="function"?t:t.next.bind(t),o=!1,a=this._isInitialized?Promise.resolve():this._initializationPromise;if(v(a,this,"internal-error"),a.then(()=>{o||s(this.currentUser)}).catch(c=>{if(!o)if(typeof t!="function"&&t.error)t.error(c);else if(r)r(c);else throw c}),typeof t=="function"){let c=e.addObserver(t,r,i);return()=>{o=!0,c()}}else{let c=e.addObserver(t);return()=>{o=!0,c()}}}async directlySetCurrentUser(e,t=!1,r=!1){let i=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!t||r)&&i(),this.persistenceManager&&!r)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(s){let o=s?.message||String(s),a=qt(this,"internal-error",`An internal AuthError has occurred: ${o}`);throw a.customData={originalError:s},a}if(t&&!r){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}i()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return v(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=nc(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){if(Y(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&Vt(`Error while retrieving App Check token: ${e.error}`),e?.token}};function qe(n){return x(n)}var er=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=Xo(t=>this.observer=t)}get next(){return v(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};var yr={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Oh(n){yr=n}function rc(n){return yr.loadJS(n)}function Ch(){return yr.recaptchaEnterpriseScript}function xh(){return yr.gapiScript}function ic(n){return`__${n}${Math.floor(Math.random()*1e6)}`}var Zi=class{constructor(){this.enterprise=new es}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},es=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var Dh="recaptcha-enterprise",jt="NO_RECAPTCHA",va="onFirebaseAuthREInstanceReady",zt=class n{constructor(e){this.type=Dh,this.auth=qe(e)}async verify(e="verify",t=!1){async function r(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(o,a)=>{$a(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)a(new Error("recaptcha Enterprise site key undefined"));else{let u=new Yn(c);return s.tenantId==null?s._agentRecaptchaConfig=u:s._tenantRecaptchaConfigs[s.tenantId]=u,o(u.siteKey)}}).catch(c=>{a(c)})})}function i(s,o,a){let c=window.grecaptcha;wa(c)?c.enterprise.ready(()=>{c.enterprise.execute(s,{action:e}).then(u=>{o(u)}).catch(()=>{o(jt)})}):a(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Zi().execute("siteKey",{action:"verify"}):new Promise((s,o)=>{r(this.auth).then(async a=>{if(!t&&wa(window.grecaptcha)&&n.scriptInjectionDeferred)await n.scriptInjectionDeferred.promise,i(a,s,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let c=Ch();c.length!==0&&(c+=a+`&onload=${va}`),n.scriptInjectionDeferred=new tt,window[va]=()=>{n.scriptInjectionDeferred?.resolve()},rc(c).then(()=>n.scriptInjectionDeferred?.promise).then(()=>{i(a,s,o)}).catch(u=>{o(u)})}}).catch(a=>{o(a)})})}};zt.scriptInjectionDeferred=null;async function Dt(n,e,t,r=!1,i=!1){let s=new zt(n),o;if(i)o=jt;else try{o=await s.verify(t)}catch{o=await s.verify(t,!0)}let a={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in a){let c=a.phoneEnrollmentInfo.phoneNumber,u=a.phoneEnrollmentInfo.recaptchaToken;Object.assign(a,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:u,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in a){let c=a.phoneSignInInfo.recaptchaToken;Object.assign(a,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return a}return r?Object.assign(a,{captchaResp:o}):Object.assign(a,{captchaResponse:o}),Object.assign(a,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(a,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),a}async function Bt(n,e,t,r,i){if(i==="EMAIL_PASSWORD_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let s=await Dt(n,e,t,t==="getOobCode");return r(n,s)}else return r(n,e).catch(async s=>{if(s.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let o=await Dt(n,e,t,t==="getOobCode");return r(n,o)}else return Promise.reject(s)});else if(i==="PHONE_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let s=await Dt(n,e,t);return r(n,s).catch(async o=>{if(n._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(o.code==="auth/missing-recaptcha-token"||o.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let a=await Dt(n,e,t,!1,!0);return r(n,a)}return Promise.reject(o)})}else{let s=await Dt(n,e,t,!1,!0);return r(n,s)}else return Promise.reject(i+" provider is not supported.")}async function Lh(n){let e=qe(n),t=await $a(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),r=new Yn(t);e.tenantId==null?e._agentRecaptchaConfig=r:e._tenantRecaptchaConfigs[e.tenantId]=r,r.isAnyProviderEnabled()&&new zt(e).verify().catch(()=>{})}function sc(n,e){let t=xt(n,"auth");if(t.isInitialized()){let i=t.getImmediate(),s=t.getOptions();if(ie(s,e??{}))return i;oe(i,"already-initialized")}return t.initialize({options:e})}function Vh(n,e){let t=e?.persistence||[],r=(Array.isArray(t)?t:[t]).map(we);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e?.popupRedirectResolver)}function oc(n,e,t){let r=qe(n);v(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");let i=!!t?.disableWarnings,s=ac(e),{host:o,port:a}=Uh(e),c=a===null?"":`:${a}`,u={url:`${s}//${o}${c}/`},f=Object.freeze({host:o,port:a,protocol:s.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!r._canInitEmulator){v(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),v(ie(u,r.config.emulator)&&ie(f,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=u,r.emulatorConfig=f,r.settings.appVerificationDisabledForTesting=!0,Oe(o)?Vn(`${s}//${o}${c}`):i||Mh()}function ac(n){let e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function Uh(n){let e=ac(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};let r=t[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(r);if(i){let s=i[1];return{host:s,port:Ta(r.substr(s.length+1))}}else{let[s,o]=r.split(":");return{host:s,port:Ta(o)}}}function Ta(n){if(!n)return null;let e=Number(n);return isNaN(e)?null:e}function Mh(){function n(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}var Ve=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return he("not implemented")}_getIdTokenResponse(e){return he("not implemented")}_linkToIdToken(e,t){return he("not implemented")}_getReauthenticationResolver(e){return he("not implemented")}};async function Fh(n,e){return W(n,"POST","/v1/accounts:signUp",e)}async function jh(n,e){return Be(n,"POST","/v1/accounts:signInWithPassword",F(n,e))}async function Bh(n,e){return Be(n,"POST","/v1/accounts:signInWithEmailLink",F(n,e))}async function qh(n,e){return Be(n,"POST","/v1/accounts:signInWithEmailLink",F(n,e))}var Wt=class n extends Ve{constructor(e,t,r,i=null){super("password",r),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new n(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Bt(e,t,"signInWithPassword",jh,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return Bh(e,{email:this._email,oobCode:this._password});default:oe(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Bt(e,r,"signUpPassword",Fh,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return qh(e,{idToken:t,email:this._email,oobCode:this._password});default:oe(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};async function st(n,e){return Be(n,"POST","/v1/accounts:signInWithIdp",F(n,e))}var Hh="http://localhost",Ue=class n extends Ve{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):oe("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i,...s}=t;if(!r||!i)return null;let o=new n(r,i);return o.idToken=s.idToken||void 0,o.accessToken=s.accessToken||void 0,o.secret=s.secret,o.nonce=s.nonce,o.pendingToken=s.pendingToken||null,o}_getIdTokenResponse(e){let t=this.buildRequest();return st(e,t)}_linkToIdToken(e,t){let r=this.buildRequest();return r.idToken=t,st(e,r)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,st(e,t)}buildRequest(){let e={requestUri:Hh,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=nt(t)}return e}};async function Aa(n,e){return W(n,"POST","/v1/accounts:sendVerificationCode",F(n,e))}async function $h(n,e){return Be(n,"POST","/v1/accounts:signInWithPhoneNumber",F(n,e))}async function zh(n,e){let t=await Be(n,"POST","/v1/accounts:signInWithPhoneNumber",F(n,e));if(t.temporaryProof)throw Lt(n,"account-exists-with-different-credential",t);return t}var Wh={USER_NOT_FOUND:"user-not-found"};async function Gh(n,e){let t={...e,operation:"REAUTH"};return Be(n,"POST","/v1/accounts:signInWithPhoneNumber",F(n,t),Wh)}var Gt=class n extends Ve{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return $h(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return zh(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return Gh(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:r,verificationCode:i}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:r,code:i}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s}=e;return!r&&!t&&!i&&!s?null:new n({verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s})}};function Kh(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function Jh(n){let e=rt(it(n)).link,t=e?rt(it(e)).deep_link_id:null,r=rt(it(n)).deep_link_id;return(r?rt(it(r)).link:null)||r||t||e||n}var tr=class n{constructor(e){let t=rt(it(e)),r=t.apiKey??null,i=t.oobCode??null,s=Kh(t.mode??null);v(r&&i&&s,"argument-error"),this.apiKey=r,this.operation=s,this.code=i,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=Jh(e);try{return new n(t)}catch{return null}}};var at=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return Wt._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let r=tr.parseLink(t);return v(r,"argument-error"),Wt._fromEmailAndCode(e,r.code,r.tenantId)}};at.PROVIDER_ID="password";at.EMAIL_PASSWORD_SIGN_IN_METHOD="password";at.EMAIL_LINK_SIGN_IN_METHOD="emailLink";var Kt=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};var Me=class extends Kt{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};var Jt=class n extends Me{constructor(){super("facebook.com")}static credential(e){return Ue._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Jt.FACEBOOK_SIGN_IN_METHOD="facebook.com";Jt.PROVIDER_ID="facebook.com";var Fe=class n extends Me{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Ue._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return n.credential(t,r)}catch{return null}}};Fe.GOOGLE_SIGN_IN_METHOD="google.com";Fe.PROVIDER_ID="google.com";var Yt=class n extends Me{constructor(){super("github.com")}static credential(e){return Ue._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Yt.GITHUB_SIGN_IN_METHOD="github.com";Yt.PROVIDER_ID="github.com";var Qt=class n extends Me{constructor(){super("twitter.com")}static credential(e,t){return Ue._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return n.credential(t,r)}catch{return null}}};Qt.TWITTER_SIGN_IN_METHOD="twitter.com";Qt.PROVIDER_ID="twitter.com";var Xt=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,i=!1){let s=await _e._fromIdTokenResponse(e,r,i),o=Sa(r);return new n({user:s,providerId:o,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);let i=Sa(r);return new n({user:e,providerId:i,_tokenResponse:r,operationType:t})}};function Sa(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}var ts=class n extends J{constructor(e,t,r,i){super(t.code,t.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,i){return new n(e,t,r,i)}};function cc(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?ts._fromErrorAndOperation(n,s,e,r):s})}async function Yh(n,e,t=!1){let r=await Ht(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return Xt._forOperation(n,"link",r)}async function Qh(n,e,t=!1){let{auth:r}=n;if(Y(r.app))return Promise.reject(xe(r));let i="reauthenticate";try{let s=await Ht(n,cc(r,i,e,n),t);v(s.idToken,r,"internal-error");let o=hs(s.idToken);v(o,r,"internal-error");let{sub:a}=o;return v(n.uid===a,r,"user-mismatch"),Xt._forOperation(n,i,s)}catch(s){throw s?.code==="auth/user-not-found"&&oe(r,"user-mismatch"),s}}async function Xh(n,e,t=!1){if(Y(n.app))return Promise.reject(xe(n));let r="signIn",i=await cc(n,r,e),s=await Xt._fromIdTokenResponse(n,r,i);return t||await n._updateCurrentUser(s.user),s}function uc(n,e,t,r){return x(n).onIdTokenChanged(e,t,r)}function lc(n,e,t){return x(n).beforeAuthStateChanged(e,t)}function ps(n){return x(n).signOut()}function Pa(n,e){return W(n,"POST","/v2/accounts/mfaEnrollment:start",F(n,e))}function Zh(n,e){return W(n,"POST","/v2/accounts/mfaEnrollment:finalize",F(n,e))}function ed(n,e){return W(n,"POST","/v2/accounts/mfaEnrollment:start",F(n,e))}function td(n,e){return W(n,"POST","/v2/accounts/mfaEnrollment:finalize",F(n,e))}var nr="__sak";var rr=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(nr,"1"),this.storage.removeItem(nr),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};var nd=1e3,rd=10,ir=class extends rr{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=tc(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let r=this.storage.getItem(t),i=this.localCache[t];r!==i&&e(t,i,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,a,c)=>{this.notifyListeners(o,c)});return}let r=e.key;t?this.detachListener():this.stopPolling();let i=()=>{let o=this.storage.getItem(r);!t&&this.localCache[r]===o||this.notifyListeners(r,o)},s=this.storage.getItem(r);Rh()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,rd):i()}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},nd)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};ir.type="LOCAL";var hc=ir;var id=1e3;function Bi(n){let e=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return document.cookie.match(t)?.[1]??null}function qi(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var ns=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=qi(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:Bi(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let r=qi(e);document.cookie=`${r}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let r=qi(e);if(window.cookieStore){let a=(u=>{let f=u.changed.find(w=>w.name===r);f&&t(f.value),u.deleted.find(w=>w.name===r)&&t(null)}),c=()=>window.cookieStore.removeEventListener("change",a);return this.listenerUnsubscribes.set(t,c),window.cookieStore.addEventListener("change",a)}let i=Bi(r),s=setInterval(()=>{let a=Bi(r);a!==i&&(t(a),i=a)},id),o=()=>clearInterval(s);this.listenerUnsubscribes.set(t,o)}_removeListener(e,t){let r=this.listenerUnsubscribes.get(t);r&&(r(),this.listenerUnsubscribes.delete(t))}};ns.type="COOKIE";var sr=class extends rr{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};sr.type="SESSION";var ms=sr;function sd(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}var or=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;let r=new n(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:r,eventType:i,data:s}=t.data,o=this.handlersMap[i];if(!o?.size)return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:i});let a=Array.from(o).map(async u=>u(t.origin,s)),c=await sd(a);t.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:c})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};or.receivers=[];function gs(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}var rs=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){let i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,o;return new Promise((a,c)=>{let u=gs("",20);i.port1.start();let f=setTimeout(()=>{c(new Error("unsupported_event"))},r);o={messageChannel:i,onMessage(_){let w=_;if(w.data.eventId===u)switch(w.data.status){case"ack":clearTimeout(f),s=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),a(w.data.response);break;default:clearTimeout(f),clearTimeout(s),c(new Error("invalid_response"));break}}},this.handlers.add(o),i.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:u,data:t},[i.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}};function de(){return window}function od(n){de().location.href=n}function dc(){return typeof de().WorkerGlobalScope<"u"&&typeof de().importScripts=="function"}async function ad(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function cd(){return navigator?.serviceWorker?.controller||null}function ud(){return dc()?self:null}var fc="firebaseLocalStorageDb",ld=1,ct="firebaseLocalStorage",ar="fbase_key",Ra="firebase:auth:idb",hd=800,dd=3,Na=800,tn=2500,ot="DB_TIMEOUT",je=class{constructor(e){this.request=e}toPromise(e=tn){return new Promise((t,r)=>{let i=!1,s=setTimeout(()=>{if(!i){i=!0;try{this.request.transaction?.abort()}catch{}r(new Error(ot))}},e);this.request.addEventListener("success",()=>{i||(i=!0,clearTimeout(s),t(this.request.result))}),this.request.addEventListener("error",()=>{i||(i=!0,clearTimeout(s),r(this.request.error))})})}};function _r(n,e){return n.transaction([ct],e?"readwrite":"readonly").objectStore(ct)}function fd(){let n=indexedDB.deleteDatabase(fc);return new je(n).toPromise()}function pc(){let n=indexedDB.open(fc,ld);return new Promise((e,t)=>{let r=!1,i=setTimeout(()=>{r||(r=!0,t(new Error(ot)))},tn);n.addEventListener("error",()=>{r||(r=!0,clearTimeout(i),t(n.error))}),n.addEventListener("upgradeneeded",()=>{let s=n.result;try{s.createObjectStore(ct,{keyPath:ar})}catch(o){r||(r=!0,clearTimeout(i),t(o))}}),n.addEventListener("success",async()=>{let s=n.result;if(r){s.close();return}if(clearTimeout(i),s.objectStoreNames.contains(ct))r=!0,e(s);else{s.close();try{await fd();let o=await pc();r=!0,e(o)}catch(o){r||(r=!0,t(o))}}})})}async function pd(n,e,t,r=tn){let i=_r(n,!0).put({[ar]:e,value:t});return new je(i).toPromise(r)}async function md(n,e){let t=_r(n,!1).get(e),r=await new je(t).toPromise();return r===void 0?null:r.value}function gd(n,e,t=tn){let r=_r(n,!0).delete(e);return new je(r).toPromise(t)}function yd(n){return n.error?n.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function ka(n,e){if(n===void 0)return!0;try{return JSON.stringify(n.value)!==JSON.stringify(e)}catch{return!0}}function Hi(n,e,t,r=tn){let i=n.transaction([ct],"readwrite"),s=i.objectStore(ct);return new Promise((o,a)=>{let c=!1,u=!1,f={changed:!0,skipped:!1,existingValue:null},_=setTimeout(()=>{if(!c){c=!0;try{i.abort()}catch{}a(new Error(ot))}},r),w=E=>{c||(c=!0,clearTimeout(_),o(E))},T=E=>{c||(c=!0,clearTimeout(_),a(E))};try{i.addEventListener("complete",()=>{u&&w(f)}),i.addEventListener("error",()=>T(i.error??new Error("IndexedDB transaction error"))),i.addEventListener("abort",()=>T(yd(i)));let E=s.get(e);E.addEventListener("error",()=>T(E.error)),E.addEventListener("success",()=>{if(!c)try{let A=E.result,S=A?.value??null,{request:N,changed:V}=t(s,A);if(!N){f={changed:!1,skipped:!0,existingValue:S},u=!0;return}f={changed:V,skipped:!1,existingValue:S},N.addEventListener("error",()=>T(N.error)),N.addEventListener("success",()=>{u=!0})}catch(A){try{i.abort()}catch{}T(A)}})}catch(E){T(E)}})}var cr=class{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;let e=pc();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,t=()=>!0){let r=0;for(;;){if(!t())return;let i,s=null;try{let o=this._openDb();return s=this.dbPromise,i=await o,t()?await e(i):void 0}catch(o){if(i)i.close(),s&&this.dbPromise===s&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===s){let c=this.dbPromise;this.dbPromise=null;try{(await c).close()}catch{}}if(o instanceof Error&&o.message===ot||!t()||r++>dd)throw o}}}async initializeServiceWorkerMessaging(){return dc()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=or._getInstance(ud()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await ad(),!this.activeServiceWorker)return;this.sender=new rs(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||cd()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await pd(e,nr,"1",Na),await gd(e,nr,Na)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===ot}}}async _isAvailable(){let{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,t){return(await this._withPendingWrite(async()=>{let i=await this._withRetries(s=>Hi(s,e,(o,a)=>({changed:ka(a,t),request:o.put({[ar]:e,value:t})})));return this.localCache[e]=t,i})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,t,r){let i=await this._withPendingWrite(async()=>{let s=await this._withRetries(o=>Hi(o,e,(a,c)=>{let u=c?.value??null;return r(u)?{changed:ka(c,t),request:a.put({[ar]:e,value:t})}:{request:null,changed:!1}}));return this.localCache[e]=s.skipped?s.existingValue:t,s});return i.skipped?{persisted:!1,existingValue:i.existingValue}:(i.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{let t=await this._withRetries(r=>md(r,e));return this.localCache[e]=t,t}catch(t){if(t instanceof Error&&t.message===ot&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw t}}async _remove(e){return(await this._withPendingWrite(async()=>{let r=await this._withRetries(i=>Hi(i,e,(s,o)=>({changed:o!==void 0,request:s.delete(e)})));return delete this.localCache[e],r})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let e=this.pollGeneration;try{let t=await this._withRetries(s=>{let o=_r(s,!1).getAll();return new je(o).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!t)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let r=[],i=new Set;if(t.length!==0)for(let{fbase_key:s,value:o}of t)i.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(o)&&(this.notifyListeners(s,o),r.push(s));for(let s of Object.keys(this.localCache))this.localCache[s]&&!i.has(s)&&(this.notifyListeners(s,null),r.push(s));return r}catch(t){return!this.isClosing&&e===this.pollGeneration&&Vt(`Firebase Auth cross-tab polling failed with error: ${t}`),[]}}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{let e=new BroadcastChannel(Ra);return e.onmessage=t=>{let r=t.data?.key;typeof r=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,r)||this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{let t=new BroadcastChannel(Ra);try{t.postMessage({key:e})}finally{t.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},hd)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}};cr.type="LOCAL";var mc=cr;function Oa(n,e){return W(n,"POST","/v2/accounts/mfaSignIn:start",F(n,e))}function _d(n,e){return W(n,"POST","/v2/accounts/mfaSignIn:finalize",F(n,e))}function wd(n,e){return W(n,"POST","/v2/accounts/mfaSignIn:finalize",F(n,e))}var Op=ic("rcb"),Cp=new Le(3e4,6e4);var zn="recaptcha";async function bd(n,e,t){if(!n._getRecaptchaConfig())try{await Lh(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let r;if(typeof e=="string"?r={phoneNumber:e}:r=e,"session"in r){let i=r.session;if("phoneNumber"in r){v(i.type==="enroll",n,"internal-error");let s={idToken:i.credential,phoneEnrollmentInfo:{phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Bt(n,s,"mfaSmsEnrollment",async(u,f)=>{if(f.phoneEnrollmentInfo.captchaResponse===jt){v(t?.type===zn,u,"argument-error");let _=await $i(u,f,t);return Pa(u,_)}return Pa(u,f)},"PHONE_PROVIDER").catch(u=>Promise.reject(u))).phoneSessionInfo.sessionInfo}else{v(i.type==="signin",n,"internal-error");let s=r.multiFactorHint?.uid||r.multiFactorUid;v(s,n,"missing-multi-factor-info");let o={mfaPendingCredential:i.credential,mfaEnrollmentId:s,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Bt(n,o,"mfaSmsSignIn",async(f,_)=>{if(_.phoneSignInInfo.captchaResponse===jt){v(t?.type===zn,f,"argument-error");let w=await $i(f,_,t);return Oa(f,w)}return Oa(f,_)},"PHONE_PROVIDER").catch(f=>Promise.reject(f))).phoneResponseInfo.sessionInfo}}else{let i={phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Bt(n,i,"sendVerificationCode",async(c,u)=>{if(u.captchaResponse===jt){v(t?.type===zn,c,"argument-error");let f=await $i(c,u,t);return Aa(c,f)}return Aa(c,u)},"PHONE_PROVIDER").catch(c=>Promise.reject(c))).sessionInfo}}finally{t?._reset()}}async function $i(n,e,t){v(t.type===zn,n,"argument-error");let r=await t.verify();v(typeof r=="string",n,"argument-error");let i={...e};if("phoneEnrollmentInfo"in i){let s=i.phoneEnrollmentInfo.phoneNumber,o=i.phoneEnrollmentInfo.captchaResponse,a=i.phoneEnrollmentInfo.clientType,c=i.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(i,{phoneEnrollmentInfo:{phoneNumber:s,recaptchaToken:r,captchaResponse:o,clientType:a,recaptchaVersion:c}}),i}else if("phoneSignInInfo"in i){let s=i.phoneSignInInfo.captchaResponse,o=i.phoneSignInInfo.clientType,a=i.phoneSignInInfo.recaptchaVersion;return Object.assign(i,{phoneSignInInfo:{recaptchaToken:r,captchaResponse:s,clientType:o,recaptchaVersion:a}}),i}else return Object.assign(i,{recaptchaToken:r}),i}var Zt=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=qe(e)}verifyPhoneNumber(e,t){return bd(this.auth,e,x(t))}static credential(e,t){return Gt._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:r}=e;return t&&r?Gt._fromTokenResponse(t,r):null}};Zt.PROVIDER_ID="phone";Zt.PHONE_SIGN_IN_METHOD="phone";function gc(n,e){return e?we(e):(v(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}var en=class extends Ve{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return st(e,this._buildIdpRequest())}_linkToIdToken(e,t){return st(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return st(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function Id(n){return Xh(n.auth,new en(n),n.bypassAuthState)}function Ed(n){let{auth:e,user:t}=n;return v(t,e,"internal-error"),Qh(t,new en(n),n.bypassAuthState)}async function vd(n){let{auth:e,user:t}=n;return v(t,e,"internal-error"),Yh(t,new en(n),n.bypassAuthState)}var ur=class{constructor(e,t,r,i,s=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();let{urlResponse:t,sessionId:r,postBody:i,tenantId:s,error:o,type:a}=e;if(o){this.reject(o);return}let c={auth:this.auth,requestUri:t,sessionId:r,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState},u;try{u=await this.getIdpTask(a)(c)}catch(f){this.reject(f);return}this.resolve(u)}onError(e){this.isProcessingEvent||this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Id;case"linkViaPopup":case"linkViaRedirect":return vd;case"reauthViaPopup":case"reauthViaRedirect":return Ed;default:oe(this.auth,"internal-error")}}resolve(e){if(!this.pendingPromise)return;let{resolve:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}reject(e){if(!this.pendingPromise)return;let{reject:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}};var Td=new Le(2e3,1e4);async function ys(n,e,t){if(Y(n.app))return Promise.reject(te(n,"operation-not-supported-in-this-environment"));let r=qe(n);ph(n,e,Kt);let i=gc(r,t);return new lr(r,"signInViaPopup",e,i).executeNotNull()}var lr=class n extends ur{constructor(e,t,r,i,s){super(e,t,i,s),this.provider=r,this.authWindow=null,this.pollId=null,this.pollStopped=!1,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return v(e,this.auth,"internal-error"),e}async onExecution(){De(this.filter.length===1,"Popup operations only handle one event");let e=gs();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.pollStopped){this.authWindow.close(),this.authWindow=null;return}this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(te(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(e){return this.stopPolling(),super.onAuthEvent(e)}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(te(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,n.currentPopupAction===this&&(n.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,this.pollId!==null&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){let e=()=>{if(!this.pollStopped){if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,!this.pollStopped&&this.reject(te(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,Td.get())}};e()}};lr.currentPopupAction=null;var Ad="pendingRedirect",Wn=new Map,is=class extends ur{constructor(e,t,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,r),this.eventId=null}async execute(){let e=Wn.get(this.auth._key());if(!e){try{let r=await Sd(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(t){e=()=>Promise.reject(t)}Wn.set(this.auth._key(),e)}return this.bypassAuthState||Wn.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){let t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}};async function Sd(n,e){let t=Nd(e),r=Rd(n);if(!await r._isAvailable())return!1;let i=await r._get(t)==="true";return await r._remove(t),i}function Pd(n,e){Wn.set(n._key(),e)}function Rd(n){return we(n._redirectPersistence)}function Nd(n){return $n(Ad,n.config.apiKey,n.name)}async function kd(n,e,t=!1){if(Y(n.app))return Promise.reject(xe(n));let r=qe(n),i=gc(r,e),o=await new is(r,i,t).execute();return o&&!t&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,e)),o}var Od=600*1e3,ss=class{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(t=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!Cd(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){if(e.error&&!yc(e)){let r=e.error.code?.split("auth/")[1]||"internal-error";t.onError(te(this.auth,r))}else t.onAuthEvent(e)}isEventForConsumer(e,t){let r=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=Od&&this.cachedEventUids.clear(),this.cachedEventUids.has(Ca(e))}saveEventToCache(e){this.cachedEventUids.add(Ca(e)),this.lastProcessedEventTime=Date.now()}};function Ca(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function yc({type:n,error:e}){return n==="unknown"&&e?.code==="auth/no-auth-event"}function Cd(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return yc(n);default:return!1}}async function xd(n,e={}){return W(n,"GET","/v1/projects",e)}var Dd=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,Ld=/^https?/;async function Vd(n){if(n.config.emulator)return;let{authorizedDomains:e}=await xd(n);for(let t of e)try{if(Ud(t))return}catch{}oe(n,"unauthorized-domain")}function Ud(n){let e=Wi(),{protocol:t,hostname:r}=new URL(e);if(n.startsWith("chrome-extension://")){let o=new URL(n);return o.hostname===""&&r===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&o.hostname===r}if(!Ld.test(t))return!1;if(Dd.test(n))return r===n;let i=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(r)}var Md=new Le(3e4,6e4);function xa(){let n=de().___jsl;if(n?.H){for(let e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function Fd(n){return new Promise((e,t)=>{function r(){xa(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{xa(),t(te(n,"network-request-failed"))},timeout:Md.get()})}if(de().gapi?.iframes?.Iframe)e(gapi.iframes.getContext());else if(de().gapi?.load)r();else{let i=ic("iframefcb");return de()[i]=()=>{gapi.load?r():t(te(n,"network-request-failed"))},rc(`${xh()}?onload=${i}`).catch(s=>t(s))}}).catch(e=>{throw Gn=null,e})}var Gn=null;function jd(n){return Gn=Gn||Fd(n),Gn}var Bd=new Le(5e3,15e3),qd="__/auth/iframe",Hd="emulator/auth/iframe",$d={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},zd=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function Wd(n){let e=n.config;v(e.authDomain,n,"auth-domain-config-required");let t=e.emulator?ls(e,Hd):`https://${n.config.authDomain}/${qd}`,r={apiKey:e.apiKey,appName:n.name,v:Te},i=zd.get(n.config.apiHost);i&&(r.eid=i);let s=n._getFrameworks();return s.length&&(r.fw=s.join(",")),`${t}?${nt(r).slice(1)}`}async function Gd(n){let e=await jd(n),t=de().gapi;return v(t,n,"internal-error"),e.open({where:document.body,url:Wd(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:$d,dontclear:!0},r=>new Promise(async(i,s)=>{await r.restyle({setHideOnLeave:!1});let o=te(n,"network-request-failed"),a=de().setTimeout(()=>{s(o)},Bd.get());function c(){de().clearTimeout(a),i(r)}r.ping(c).then(c,()=>{s(o)})}))}var Kd={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},Jd=500,Yd=600,Qd="_blank",Xd="http://localhost",hr=class{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}};function Zd(n,e,t,r=Jd,i=Yd){let s=Math.max((window.screen.availHeight-i)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString(),a="",c={...Kd,width:r.toString(),height:i.toString(),top:s,left:o},u=z().toLowerCase();t&&(a=Ya(u)?Qd:t),Ka(u)&&(e=e||Xd,c.scrollbars="yes");let f=Object.entries(c).reduce((w,[T,E])=>`${w}${T}=${E},`,"");if(Ph(u)&&a!=="_self")return ef(e||"",a),new hr(null);let _=window.open(e||"",a,f);v(_,n,"popup-blocked");try{_.focus()}catch{}return new hr(_)}function ef(n,e){let t=document.createElement("a");t.href=n,t.target=e;let r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(r)}var tf="__/auth/handler",nf="emulator/auth/handler",rf=encodeURIComponent("fac");async function Da(n,e,t,r,i,s){v(n.config.authDomain,n,"auth-domain-config-required"),v(n.config.apiKey,n,"invalid-api-key");let o={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:r,v:Te,eventId:i};if(e instanceof Kt){e.setDefaultLanguage(n.languageCode),o.providerId=e.providerId||"",Qo(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(let[f,_]of Object.entries(s||{}))o[f]=_}if(e instanceof Me){let f=e.getScopes().filter(_=>_!=="");f.length>0&&(o.scopes=f.join(","))}n.tenantId&&(o.tid=n.tenantId);let a=o;for(let f of Object.keys(a))a[f]===void 0&&delete a[f];let c=await n._getAppCheckToken(),u=c?`#${rf}=${encodeURIComponent(c)}`:"";return`${sf(n)}?${nt(a).slice(1)}${u}`}function sf({config:n}){return n.emulator?ls(n,nf):`https://${n.authDomain}/${tf}`}var zi="webStorageSupport",os=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=ms,this._completeRedirectFn=kd,this._overrideRedirectResult=Pd}async _openPopup(e,t,r,i){De(this.eventManagers[e._key()]?.manager,"_initialize() not called before _openPopup()");let s=await Da(e,t,r,Wi(),i);return Zd(e,s,gs())}async _openRedirect(e,t,r,i){await this._originValidation(e);let s=await Da(e,t,r,Wi(),i);return od(s),new Promise(()=>{})}_initialize(e){let t=e._key();if(this.eventManagers[t]){let{manager:i,promise:s}=this.eventManagers[t];return i?Promise.resolve(i):(De(s,"If manager is not set, promise should be"),s)}let r=this.initAndGetManager(e);return this.eventManagers[t]={promise:r},r.catch(()=>{delete this.eventManagers[t]}),r}async initAndGetManager(e){let t=await Gd(e),r=new ss(e);return t.register("authEvent",i=>(v(i?.authEvent,e,"invalid-auth-event"),{status:r.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=t,r}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(zi,{type:zi},i=>{let s=i?.[0]?.[zi];s!==void 0&&t(!!s),oe(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){let t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=Vd(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return tc()||Ja()||fs()}},_c=os,dr=class{constructor(e){this.factorId=e}_process(e,t,r){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,r);case"signin":return this._finalizeSignIn(e,t.credential);default:return he("unexpected MultiFactorSessionType")}}},as=class n extends dr{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,r){return Zh(e,{idToken:t,displayName:r,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return _d(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},fr=class{constructor(){}static assertion(e){return as._fromCredential(e)}};fr.FACTOR_ID="phone";var pr=class{static assertionForEnrollment(e,t){return mr._fromSecret(e,t)}static assertionForSignIn(e,t){return mr._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;v(typeof t.user?.auth<"u","internal-error");let r=await ed(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return gr._fromStartTotpMfaEnrollmentResponse(r,t.user.auth)}};pr.FACTOR_ID="totp";var mr=class n extends dr{constructor(e,t,r){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=r}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,r){return v(typeof this.secret<"u",e,"argument-error"),td(e,{idToken:t,displayName:r,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){v(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let r={verificationCode:this.otp};return wd(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:r})}},gr=class n{constructor(e,t,r,i,s,o,a){this.sessionInfo=o,this.auth=a,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=r,this.codeIntervalSeconds=i,this.enrollmentCompletionDeadline=s}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let r=!1;return(qn(e)||qn(t))&&(r=!0),r&&(qn(e)&&(e=this.auth.currentUser?.email||"unknownuser"),qn(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function qn(n){return typeof n>"u"||n?.length===0}var La="@firebase/auth",Va="1.13.13";var cs=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(r=>{e(r?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){v(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};function of(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function af(n){ve(new ee("auth",(e,{options:t})=>{let r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:o,authDomain:a}=r.options;v(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});let c={apiKey:o,authDomain:a,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:nc(n)},u=new Xi(r,i,s,c);return Vh(u,t),u},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),ve(new ee("auth-internal",e=>{let t=qe(e.getProvider("auth").getImmediate());return(r=>new cs(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),se(La,Va,of(n)),se(La,Va,"esm2020")}function cf(){return document.getElementsByTagName("head")?.[0]??document}function uf(n){return new Promise((e,t)=>{let r=document.createElement("script");try{ya(r,n)}catch(i){t(i);return}r.onload=e,r.onerror=i=>{let s=te("internal-error");s.customData=i,t(s)},r.type="text/javascript",r.charset="UTF-8",cf().appendChild(r)})}var lf=300,hf=vi("authIdTokenMaxAge")||lf,Ua=null,df=n=>async e=>{let t=e&&await e.getIdTokenResult(),r=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(r&&r>hf)return;let i=t?.token;Ua!==i&&(Ua=i,await fetch(n,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function _s(n=Bn()){let e=xt(n,"auth");if(e.isInitialized())return e.getImmediate();let t=sc(n,{popupRedirectResolver:_c,persistence:[mc,hc,ms]}),r=vi("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){let s=new URL(r,location.origin);if(location.origin===s.origin){let o=df(s.toString());lc(t,o,()=>o(t.currentUser)),uc(t,a=>o(a))}}let i=Ii("auth");return i&&oc(t,`http://${i}`),t}Oh({loadJS:uf,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});af("Browser");var wc=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},bc={};var ws,ff;(function(){var n;function e(p,l){function d(){}d.prototype=l.prototype,p.F=l.prototype,p.prototype=new d,p.prototype.constructor=p,p.D=function(g,m,y){for(var h=Array(arguments.length-2),ke=2;ke<arguments.length;ke++)h[ke-2]=arguments[ke];return l.prototype[m].apply(g,h)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(r,t),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(p,l,d){d||(d=0);let g=Array(16);if(typeof l=="string")for(var m=0;m<16;++m)g[m]=l.charCodeAt(d++)|l.charCodeAt(d++)<<8|l.charCodeAt(d++)<<16|l.charCodeAt(d++)<<24;else for(m=0;m<16;++m)g[m]=l[d++]|l[d++]<<8|l[d++]<<16|l[d++]<<24;l=p.g[0],d=p.g[1],m=p.g[2];let y=p.g[3],h;h=l+(y^d&(m^y))+g[0]+3614090360&4294967295,l=d+(h<<7&4294967295|h>>>25),h=y+(m^l&(d^m))+g[1]+3905402710&4294967295,y=l+(h<<12&4294967295|h>>>20),h=m+(d^y&(l^d))+g[2]+606105819&4294967295,m=y+(h<<17&4294967295|h>>>15),h=d+(l^m&(y^l))+g[3]+3250441966&4294967295,d=m+(h<<22&4294967295|h>>>10),h=l+(y^d&(m^y))+g[4]+4118548399&4294967295,l=d+(h<<7&4294967295|h>>>25),h=y+(m^l&(d^m))+g[5]+1200080426&4294967295,y=l+(h<<12&4294967295|h>>>20),h=m+(d^y&(l^d))+g[6]+2821735955&4294967295,m=y+(h<<17&4294967295|h>>>15),h=d+(l^m&(y^l))+g[7]+4249261313&4294967295,d=m+(h<<22&4294967295|h>>>10),h=l+(y^d&(m^y))+g[8]+1770035416&4294967295,l=d+(h<<7&4294967295|h>>>25),h=y+(m^l&(d^m))+g[9]+2336552879&4294967295,y=l+(h<<12&4294967295|h>>>20),h=m+(d^y&(l^d))+g[10]+4294925233&4294967295,m=y+(h<<17&4294967295|h>>>15),h=d+(l^m&(y^l))+g[11]+2304563134&4294967295,d=m+(h<<22&4294967295|h>>>10),h=l+(y^d&(m^y))+g[12]+1804603682&4294967295,l=d+(h<<7&4294967295|h>>>25),h=y+(m^l&(d^m))+g[13]+4254626195&4294967295,y=l+(h<<12&4294967295|h>>>20),h=m+(d^y&(l^d))+g[14]+2792965006&4294967295,m=y+(h<<17&4294967295|h>>>15),h=d+(l^m&(y^l))+g[15]+1236535329&4294967295,d=m+(h<<22&4294967295|h>>>10),h=l+(m^y&(d^m))+g[1]+4129170786&4294967295,l=d+(h<<5&4294967295|h>>>27),h=y+(d^m&(l^d))+g[6]+3225465664&4294967295,y=l+(h<<9&4294967295|h>>>23),h=m+(l^d&(y^l))+g[11]+643717713&4294967295,m=y+(h<<14&4294967295|h>>>18),h=d+(y^l&(m^y))+g[0]+3921069994&4294967295,d=m+(h<<20&4294967295|h>>>12),h=l+(m^y&(d^m))+g[5]+3593408605&4294967295,l=d+(h<<5&4294967295|h>>>27),h=y+(d^m&(l^d))+g[10]+38016083&4294967295,y=l+(h<<9&4294967295|h>>>23),h=m+(l^d&(y^l))+g[15]+3634488961&4294967295,m=y+(h<<14&4294967295|h>>>18),h=d+(y^l&(m^y))+g[4]+3889429448&4294967295,d=m+(h<<20&4294967295|h>>>12),h=l+(m^y&(d^m))+g[9]+568446438&4294967295,l=d+(h<<5&4294967295|h>>>27),h=y+(d^m&(l^d))+g[14]+3275163606&4294967295,y=l+(h<<9&4294967295|h>>>23),h=m+(l^d&(y^l))+g[3]+4107603335&4294967295,m=y+(h<<14&4294967295|h>>>18),h=d+(y^l&(m^y))+g[8]+1163531501&4294967295,d=m+(h<<20&4294967295|h>>>12),h=l+(m^y&(d^m))+g[13]+2850285829&4294967295,l=d+(h<<5&4294967295|h>>>27),h=y+(d^m&(l^d))+g[2]+4243563512&4294967295,y=l+(h<<9&4294967295|h>>>23),h=m+(l^d&(y^l))+g[7]+1735328473&4294967295,m=y+(h<<14&4294967295|h>>>18),h=d+(y^l&(m^y))+g[12]+2368359562&4294967295,d=m+(h<<20&4294967295|h>>>12),h=l+(d^m^y)+g[5]+4294588738&4294967295,l=d+(h<<4&4294967295|h>>>28),h=y+(l^d^m)+g[8]+2272392833&4294967295,y=l+(h<<11&4294967295|h>>>21),h=m+(y^l^d)+g[11]+1839030562&4294967295,m=y+(h<<16&4294967295|h>>>16),h=d+(m^y^l)+g[14]+4259657740&4294967295,d=m+(h<<23&4294967295|h>>>9),h=l+(d^m^y)+g[1]+2763975236&4294967295,l=d+(h<<4&4294967295|h>>>28),h=y+(l^d^m)+g[4]+1272893353&4294967295,y=l+(h<<11&4294967295|h>>>21),h=m+(y^l^d)+g[7]+4139469664&4294967295,m=y+(h<<16&4294967295|h>>>16),h=d+(m^y^l)+g[10]+3200236656&4294967295,d=m+(h<<23&4294967295|h>>>9),h=l+(d^m^y)+g[13]+681279174&4294967295,l=d+(h<<4&4294967295|h>>>28),h=y+(l^d^m)+g[0]+3936430074&4294967295,y=l+(h<<11&4294967295|h>>>21),h=m+(y^l^d)+g[3]+3572445317&4294967295,m=y+(h<<16&4294967295|h>>>16),h=d+(m^y^l)+g[6]+76029189&4294967295,d=m+(h<<23&4294967295|h>>>9),h=l+(d^m^y)+g[9]+3654602809&4294967295,l=d+(h<<4&4294967295|h>>>28),h=y+(l^d^m)+g[12]+3873151461&4294967295,y=l+(h<<11&4294967295|h>>>21),h=m+(y^l^d)+g[15]+530742520&4294967295,m=y+(h<<16&4294967295|h>>>16),h=d+(m^y^l)+g[2]+3299628645&4294967295,d=m+(h<<23&4294967295|h>>>9),h=l+(m^(d|~y))+g[0]+4096336452&4294967295,l=d+(h<<6&4294967295|h>>>26),h=y+(d^(l|~m))+g[7]+1126891415&4294967295,y=l+(h<<10&4294967295|h>>>22),h=m+(l^(y|~d))+g[14]+2878612391&4294967295,m=y+(h<<15&4294967295|h>>>17),h=d+(y^(m|~l))+g[5]+4237533241&4294967295,d=m+(h<<21&4294967295|h>>>11),h=l+(m^(d|~y))+g[12]+1700485571&4294967295,l=d+(h<<6&4294967295|h>>>26),h=y+(d^(l|~m))+g[3]+2399980690&4294967295,y=l+(h<<10&4294967295|h>>>22),h=m+(l^(y|~d))+g[10]+4293915773&4294967295,m=y+(h<<15&4294967295|h>>>17),h=d+(y^(m|~l))+g[1]+2240044497&4294967295,d=m+(h<<21&4294967295|h>>>11),h=l+(m^(d|~y))+g[8]+1873313359&4294967295,l=d+(h<<6&4294967295|h>>>26),h=y+(d^(l|~m))+g[15]+4264355552&4294967295,y=l+(h<<10&4294967295|h>>>22),h=m+(l^(y|~d))+g[6]+2734768916&4294967295,m=y+(h<<15&4294967295|h>>>17),h=d+(y^(m|~l))+g[13]+1309151649&4294967295,d=m+(h<<21&4294967295|h>>>11),h=l+(m^(d|~y))+g[4]+4149444226&4294967295,l=d+(h<<6&4294967295|h>>>26),h=y+(d^(l|~m))+g[11]+3174756917&4294967295,y=l+(h<<10&4294967295|h>>>22),h=m+(l^(y|~d))+g[2]+718787259&4294967295,m=y+(h<<15&4294967295|h>>>17),h=d+(y^(m|~l))+g[9]+3951481745&4294967295,p.g[0]=p.g[0]+l&4294967295,p.g[1]=p.g[1]+(m+(h<<21&4294967295|h>>>11))&4294967295,p.g[2]=p.g[2]+m&4294967295,p.g[3]=p.g[3]+y&4294967295}r.prototype.v=function(p,l){l===void 0&&(l=p.length);let d=l-this.blockSize,g=this.C,m=this.h,y=0;for(;y<l;){if(m==0)for(;y<=d;)i(this,p,y),y+=this.blockSize;if(typeof p=="string"){for(;y<l;)if(g[m++]=p.charCodeAt(y++),m==this.blockSize){i(this,g),m=0;break}}else for(;y<l;)if(g[m++]=p[y++],m==this.blockSize){i(this,g),m=0;break}}this.h=m,this.o+=l},r.prototype.A=function(){var p=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);p[0]=128;for(var l=1;l<p.length-8;++l)p[l]=0;l=this.o*8;for(var d=p.length-8;d<p.length;++d)p[d]=l&255,l/=256;for(this.v(p),p=Array(16),l=0,d=0;d<4;++d)for(let g=0;g<32;g+=8)p[l++]=this.g[d]>>>g&255;return p};function s(p,l){var d=a;return Object.prototype.hasOwnProperty.call(d,p)?d[p]:d[p]=l(p)}function o(p,l){this.h=l;let d=[],g=!0;for(let m=p.length-1;m>=0;m--){let y=p[m]|0;g&&y==l||(d[m]=y,g=!1)}this.g=d}var a={};function c(p){return-128<=p&&p<128?s(p,function(l){return new o([l|0],l<0?-1:0)}):new o([p|0],p<0?-1:0)}function u(p){if(isNaN(p)||!isFinite(p))return _;if(p<0)return S(u(-p));let l=[],d=1;for(let g=0;p>=d;g++)l[g]=p/d|0,d*=4294967296;return new o(l,0)}function f(p,l){if(p.length==0)throw Error("number format error: empty string");if(l=l||10,l<2||36<l)throw Error("radix out of range: "+l);if(p.charAt(0)=="-")return S(f(p.substring(1),l));if(p.indexOf("-")>=0)throw Error('number format error: interior "-" character');let d=u(Math.pow(l,8)),g=_;for(let y=0;y<p.length;y+=8){var m=Math.min(8,p.length-y);let h=parseInt(p.substring(y,y+m),l);m<8?(m=u(Math.pow(l,m)),g=g.j(m).add(u(h))):(g=g.j(d),g=g.add(u(h)))}return g}var _=c(0),w=c(1),T=c(16777216);n=o.prototype,n.m=function(){if(A(this))return-S(this).m();let p=0,l=1;for(let d=0;d<this.g.length;d++){let g=this.i(d);p+=(g>=0?g:4294967296+g)*l,l*=4294967296}return p},n.toString=function(p){if(p=p||10,p<2||36<p)throw Error("radix out of range: "+p);if(E(this))return"0";if(A(this))return"-"+S(this).toString(p);let l=u(Math.pow(p,6));var d=this;let g="";for(;;){let m=Dn(d,l).g;d=N(d,m.j(l));let y=((d.g.length>0?d.g[0]:d.h)>>>0).toString(p);if(d=m,E(d))return y+g;for(;y.length<6;)y="0"+y;g=y+g}},n.i=function(p){return p<0?0:p<this.g.length?this.g[p]:this.h};function E(p){if(p.h!=0)return!1;for(let l=0;l<p.g.length;l++)if(p.g[l]!=0)return!1;return!0}function A(p){return p.h==-1}n.l=function(p){return p=N(this,p),A(p)?-1:E(p)?0:1};function S(p){let l=p.g.length,d=[];for(let g=0;g<l;g++)d[g]=~p.g[g];return new o(d,~p.h).add(w)}n.abs=function(){return A(this)?S(this):this},n.add=function(p){let l=Math.max(this.g.length,p.g.length),d=[],g=0;for(let m=0;m<=l;m++){let y=g+(this.i(m)&65535)+(p.i(m)&65535),h=(y>>>16)+(this.i(m)>>>16)+(p.i(m)>>>16);g=h>>>16,y&=65535,h&=65535,d[m]=h<<16|y}return new o(d,d[d.length-1]&-2147483648?-1:0)};function N(p,l){return p.add(S(l))}n.j=function(p){if(E(this)||E(p))return _;if(A(this))return A(p)?S(this).j(S(p)):S(S(this).j(p));if(A(p))return S(this.j(S(p)));if(this.l(T)<0&&p.l(T)<0)return u(this.m()*p.m());let l=this.g.length+p.g.length,d=[];for(var g=0;g<2*l;g++)d[g]=0;for(g=0;g<this.g.length;g++)for(let m=0;m<p.g.length;m++){let y=this.i(g)>>>16,h=this.i(g)&65535,ke=p.i(m)>>>16,Vo=p.i(m)&65535;d[2*g+2*m]+=h*Vo,V(d,2*g+2*m),d[2*g+2*m+1]+=y*Vo,V(d,2*g+2*m+1),d[2*g+2*m+1]+=h*ke,V(d,2*g+2*m+1),d[2*g+2*m+2]+=y*ke,V(d,2*g+2*m+2)}for(p=0;p<l;p++)d[p]=d[2*p+1]<<16|d[2*p];for(p=l;p<2*l;p++)d[p]=0;return new o(d,0)};function V(p,l){for(;(p[l]&65535)!=p[l];)p[l+1]+=p[l]>>>16,p[l]&=65535,l++}function kt(p,l){this.g=p,this.h=l}function Dn(p,l){if(E(l))throw Error("division by zero");if(E(p))return new kt(_,_);if(A(p))return l=Dn(S(p),l),new kt(S(l.g),S(l.h));if(A(l))return l=Dn(p,S(l)),new kt(S(l.g),l.h);if(p.g.length>30){if(A(p)||A(l))throw Error("slowDivide_ only works with positive integers.");for(var d=w,g=l;g.l(p)<=0;)d=Lo(d),g=Lo(g);var m=et(d,1),y=et(g,1);for(g=et(g,2),d=et(d,2);!E(g);){var h=y.add(g);h.l(p)<=0&&(m=m.add(d),y=h),g=et(g,1),d=et(d,1)}return l=N(p,m.j(l)),new kt(m,l)}for(m=_;p.l(l)>=0;){for(d=Math.max(1,Math.floor(p.m()/l.m())),g=Math.ceil(Math.log(d)/Math.LN2),g=g<=48?1:Math.pow(2,g-48),y=u(d),h=y.j(l);A(h)||h.l(p)>0;)d-=g,y=u(d),h=y.j(l);E(y)&&(y=w),m=m.add(y),p=N(p,h)}return new kt(m,p)}n.B=function(p){return Dn(this,p).h},n.and=function(p){let l=Math.max(this.g.length,p.g.length),d=[];for(let g=0;g<l;g++)d[g]=this.i(g)&p.i(g);return new o(d,this.h&p.h)},n.or=function(p){let l=Math.max(this.g.length,p.g.length),d=[];for(let g=0;g<l;g++)d[g]=this.i(g)|p.i(g);return new o(d,this.h|p.h)},n.xor=function(p){let l=Math.max(this.g.length,p.g.length),d=[];for(let g=0;g<l;g++)d[g]=this.i(g)^p.i(g);return new o(d,this.h^p.h)};function Lo(p){let l=p.g.length+1,d=[];for(let g=0;g<l;g++)d[g]=p.i(g)<<1|p.i(g-1)>>>31;return new o(d,p.h)}function et(p,l){let d=l>>5;l%=32;let g=p.g.length-d,m=[];for(let y=0;y<g;y++)m[y]=l>0?p.i(y+d)>>>l|p.i(y+d+1)<<32-l:p.i(y+d);return new o(m,p.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,ff=bc.Md5=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.B,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=u,o.fromString=f,ws=bc.Integer=o}).apply(typeof wc<"u"?wc:typeof self<"u"?self:typeof window<"u"?window:{});function j(n,e,t,r){if(t==="a"&&!r)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?n!==e||!r:!e.has(n))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?r:t==="a"?r.call(n):r?r.value:e.get(n)}var K=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};K.UNAUTHENTICATED=new K(null),K.GOOGLE_CREDENTIALS=new K("google-credentials-uid"),K.FIRST_PARTY=new K("first-party-uid"),K.MOCK_USER=new K("mock-user");var Pt="13.5.0";function Bc(n){Pt=n}var ft=new Ee("@firebase/firestore");function an(n,...e){if(ft.logLevel<=R.DEBUG){let t=e.map(ao);ft.debug(`Firestore (${Pt}): ${n}`,...t)}}function ii(n,...e){if(ft.logLevel<=R.ERROR){let t=e.map(ao);ft.error(`Firestore (${Pt}): ${n}`,...t)}}function qc(n,...e){if(ft.logLevel<=R.WARN){let t=e.map(ao);ft.warn(`Firestore (${Pt}): ${n}`,...t)}}function ao(n){if(typeof n=="string")return n;try{return(function(t){return JSON.stringify(t)})(n)}catch{return n}}function C(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,Hc(n,r,t)}function Hc(n,e,t){let r=`FIRESTORE (${Pt}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw ii(r),new Error(r)}function X(n,e,t,r){let i="Unexpected state";typeof t=="string"?i=t:r=t,n||Hc(e,i,r)}function vn(n,e){return n}var b={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},I=class extends J{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};var Ar=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},vs=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(K.UNAUTHENTICATED))}shutdown(){}},Ts=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}},Sr=class{constructor(e){this.auth=null,e.onInit(t=>{this.auth=t})}getToken(){return this.auth?this.auth.getToken().then(e=>e?(X(typeof e.accessToken=="string",42297,{fe:e}),new Ar(e.accessToken,new K(this.auth.getUid()))):null):Promise.resolve(null)}invalidateToken(){}start(e,t){}shutdown(){}},As=class{constructor(e,t,r){this.he=e,this.de=t,this.me=r,this.type="FirstParty",this.user=K.FIRST_PARTY,this.Ee=new Map}Ve(){return this.me?this.me():null}get headers(){this.Ee.set("X-Goog-AuthUser",this.he);let e=this.Ve();return e&&this.Ee.set("Authorization",e),this.de&&this.Ee.set("X-Goog-Iam-Authorization-Token",this.de),this.Ee}},Ss=class{constructor(e,t,r){this.he=e,this.de=t,this.me=r}getToken(){return Promise.resolve(new As(this.he,this.de,this.me))}start(e,t){e.enqueueRetryable(()=>t(K.FIRST_PARTY))}shutdown(){}invalidateToken(){}},Pr=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},Rr=class{constructor(e,t){this.Te=t,this.appCheck=null,this.Ie=null,Y(e)&&e.settings.appCheckToken&&(this.Ie=e.settings.appCheckToken),t.onInit(r=>{this.appCheck=r})}getToken(){return this.Ie?Promise.resolve(new Pr(this.Ie)):this.appCheck?this.appCheck.getToken().then(e=>e?(X(typeof e.token=="string",3470,{tokenResult:e}),new Pr(e.token)):null):Promise.resolve(null)}invalidateToken(){}start(e,t){}shutdown(){}};var Ps=class{constructor(e,t,r,i,s,o,a,c,u,f,_,w,T){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=o,this.autoDetectLongPolling=a,this.longPollingOptions=c,this.useFetchStreams=u,this.isUsingEmulator=f,this.apiKey=_,this._customHeaders=w,this.grpcFlowControlWindow=T}},Rs="(default)",Nr=class n{constructor(e,t){this.projectId=e,this.database=t||Rs}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===Rs}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};function $c(n,e){if(!Object.prototype.hasOwnProperty.apply(n.options,["projectId"]))throw new I(b.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Nr(n.options.projectId,e)}function pf(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}var Ns=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),r="";for(;r.length<20;){let i=pf(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<t&&(r+=e.charAt(i[s]%62))}return r}};function D(n,e){return n<e?-1:n>e?1:0}function cn(n,e){let t=Math.min(n.length,e.length);for(let r=0;r<t;r++){let i=n.charAt(r),s=e.charAt(r);if(i!==s)return bs(i)===bs(s)?D(i,s):bs(i)?1:-1}return D(n.length,e.length)}var mf=55296,gf=57343;function bs(n){let e=n.charCodeAt(0);return e>=mf&&e<=gf}function zc(n,e,t){return n.length===e.length&&n.every((r,i)=>t(r,e[i]))}var Ic="__name__",kr=class n{constructor(e,t,r){t===void 0?t=0:t>e.length&&C(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&C(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach(r=>{t.push(r)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let r=Math.min(e.length,t.length);for(let i=0;i<r;i++){let s=n.compareSegments(e.get(i),t.get(i));if(s!==0)return s}return D(e.length,t.length)}static compareSegments(e,t){let r=n.isNumericId(e),i=n.isNumericId(t);return r&&!i?-1:!r&&i?1:r&&i?n.extractNumericId(e).compare(n.extractNumericId(t)):cn(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return ws.fromString(e.substring(4,e.length-2))}},U=class n extends kr{construct(e,t,r){return new n(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toStringWithLeadingSlash(){return`/${this.canonicalString()}`}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let r of e){if(r.indexOf("//")>=0)throw new I(b.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter(i=>i.length>0))}return new n(t)}static emptyPath(){return new n([])}},yf=/^[_a-zA-Z][_a-zA-Z0-9]*$/,Pe=class ut extends kr{construct(e,t,r){return new ut(e,t,r)}static isValidIdentifier(e){return yf.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),ut.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Ic}static keyField(){return new ut([Ic])}static fromServerFormat(e){let t=[],r="",i=0,s=()=>{if(r.length===0)throw new I(b.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""},o=!1;for(;i<e.length;){let a=e[i];if(a==="\\"){if(i+1===e.length)throw new I(b.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let c=e[i+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new I(b.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=c,i+=2}else a==="`"?(o=!o,i++):a!=="."||o?(r+=a,i++):(s(),i++)}if(s(),o)throw new I(b.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new ut(t)}static emptyPath(){return new ut([])}};var H=class n{constructor(e){this.path=e}static fromPath(e){return new n(U.fromString(e))}static fromName(e){return new n(U.fromString(e).popFirst(5))}static empty(){return new n(U.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&U.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return U.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new U(e.slice()))}};function Wc(n,e,t){if(!t)throw new I(b.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function Ec(n){if(!H.isDocumentKey(n))throw new I(b.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function vc(n){if(H.isDocumentKey(n))throw new I(b.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Gc(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function si(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":C(12329,{type:typeof n})}function Rt(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new I(b.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=si(n);throw new I(b.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function _f(n,e){if(e<=0)throw new I(b.INVALID_ARGUMENT,`Function ${n}() requires a positive number, but it was: ${e}.`)}function Kc(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}var wr=null;function wf(){return wr===null?wr=(function(){return 268435456+Math.round(2147483648*Math.random())})():wr++,"0x"+wr.toString(16)}function Jc(n){return n==null}function Or(n){return n===0&&1/n==-1/0}var Is="RestConnection",bf={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"},ks=class{get Ae(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.Re=t+"://"+e.host,this.Pe=`projects/${r}/databases/${i}`,this.ye=this.databaseId.database===Rs?`project_id=${r}`:`project_id=${r}&database_id=${i}`}be(e,t,r,i,s){let o=wf(),a=this.we(e,t.toUriEncodedString());an(Is,`Sending RPC '${e}' ${o}:`,a,r);let c={"google-cloud-resource-prefix":this.Pe,"x-goog-request-params":this.ye};this.ge(c,i,s);let{host:u}=new URL(a),f=Oe(u);return this.Fe(e,a,c,r,f).then(_=>(an(Is,`Received RPC '${e}' ${o}: `,_),_),_=>{throw qc(Is,`RPC '${e}' ${o} failed with error: `,_,"url: ",a,"request:",r),_})}ve(e,t,r,i,s,o){return this.be(e,t,r,i,s)}ge(e,t,r){if(e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+Pt})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((i,s)=>e[s]=i),r&&r.headers.forEach((i,s)=>e[s]=i),this.databaseInfo._customHeaders)for(let i of Object.keys(this.databaseInfo._customHeaders))e[i]=this.databaseInfo._customHeaders[i]}we(e,t){let r=bf[e],i=`${this.Re}/v1/${t}:${r}`;return this.databaseInfo.apiKey&&(i=`${i}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),i}terminate(){}};var Tc,P,B,ht,Os,Ir,Er,nn;function Ac(n){if(n===void 0)return ii("RPC_ERROR","HTTP error has no status"),b.UNKNOWN;switch(n){case 200:return b.OK;case 400:return b.FAILED_PRECONDITION;case 401:return b.UNAUTHENTICATED;case 403:return b.PERMISSION_DENIED;case 404:return b.NOT_FOUND;case 409:return b.ABORTED;case 416:return b.OUT_OF_RANGE;case 429:return b.RESOURCE_EXHAUSTED;case 499:return b.CANCELLED;case 500:return b.UNKNOWN;case 501:return b.UNIMPLEMENTED;case 503:return b.UNAVAILABLE;case 504:return b.DEADLINE_EXCEEDED;default:return n>=200&&n<300?b.OK:n>=400&&n<500?b.FAILED_PRECONDITION:n>=500&&n<600?b.INTERNAL:b.UNKNOWN}}(P=Tc||(Tc={}))[P.OK=0]="OK",P[P.CANCELLED=1]="CANCELLED",P[P.UNKNOWN=2]="UNKNOWN",P[P.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",P[P.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",P[P.NOT_FOUND=5]="NOT_FOUND",P[P.ALREADY_EXISTS=6]="ALREADY_EXISTS",P[P.PERMISSION_DENIED=7]="PERMISSION_DENIED",P[P.UNAUTHENTICATED=16]="UNAUTHENTICATED",P[P.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",P[P.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",P[P.ABORTED=10]="ABORTED",P[P.OUT_OF_RANGE=11]="OUT_OF_RANGE",P[P.UNIMPLEMENTED=12]="UNIMPLEMENTED",P[P.INTERNAL=13]="INTERNAL",P[P.UNAVAILABLE=14]="UNAVAILABLE",P[P.DATA_LOSS=15]="DATA_LOSS";var Cs=class extends ks{xe(e,t){throw new Error("Not supported by FetchConnection")}async Fe(e,t,r,i,s){let o=JSON.stringify(i),a;try{let c={method:"POST",headers:r,body:o};s&&(c.credentials="include"),a=await fetch(t,c)}catch(c){let u=c,f=u?.message,_=u?.cause?String(u.cause):void 0,w=(f&&_?`${f} (${_})`:f??_)??u?.statusText??String(c);throw new I(Ac(u?.status),`Request failed with error: ${w}`)}if(!a.ok){let c=await a.json();Array.isArray(c)&&(c=c[0]);let u=c?.error?.message;throw new I(Ac(a.status),`Request failed with error: ${u??a.statusText}`)}return a.json()}};var xs=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};var ae=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new xs("Invalid base64 string: "+s):s}})(e);return new n(t)}static fromUint8Array(e){let t=(function(i){let s="";for(let o=0;o<i.length;++o)s+=String.fromCharCode(i[o]);return s})(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return D(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};function un(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Tn(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}ae.EMPTY_BYTE_STRING=new ae("");var L=class n{constructor(){this.exponent=0,this.De=0n,this.Ne=0n,this.Se=new Array(4).fill(0n),this.Ce=new Array(6).fill(0n),this.Be=new Array(6).fill(0n),this.Qe=new Array(6).fill(0n),this.Oe=new Array(12).fill(0n)}static Me(e,t){let r=new n;return r.parse(e,t),r}parse(e,t){t+=e.length-1,this.exponent=0,this.De=0n,this.Ne=0n;let r=this.Qe,i=this.qe(e,r);if(i==0&&this.isEmpty(r)||(t+=i)<n.Le)return;if(t>n.Ue)return void(this.exponent=Number(n.$e));let s=this.ke(t,r);this.je(t,s,r)}qe(e,t){for(let s=0;s<6;s++)t[s]=0n;let r=0;for(;r<e.length&&e[r]==0;)r+=1;if(r==e.length)return 0;let i=-r;if(e.length-r>n.Ke){let s=e[n.Ke]>=5,o=new Array(n.Ke).fill(0);for(let a=0;a<n.Ke;a++)o[a]=e[a+r];s&&(i+=this.ze(o)),e=o,r=0}for(let s=e.length-1;s>=r;s--)t[0]|=BigInt(e[s])<<32n,this.We(t);return i}We(e){let t=e.length;for(let r=0;r<t;r++){let i=e[r]%10n;e[r]=e[r]/10n,r+1<t&&(e[r+1]+=i<<32n)}}isEmpty(e){for(let t=0;t<e.length;t++)if(e[t]!=0n)return!1;return!0}ze(e){for(let t=e.length-1;t>=0;t--){if(e[t]!=9)return e[t]=e[t]+1,0;e[t]=0}return e[0]=1,1}ke(e,t){let r=t[0]<<31n|t[1]>>1n,i=Number(r)/n.Ge;return Math.floor(Number(e)*n.Je+this.log2(i))}log2(e){return n.He*Math.log(e)}je(e,t,r){let i=this.Se;this.Ye(-t,i);let s=this.Oe;this.Xe(r,i,s),this.Ze(s),BigInt(i[0])!=BigInt(-e)&&this.Ze(s),t+=this.et(s),(t+=n.tt)<=0||(t+=this.rt(s),BigInt(t)>=n.$e?this.exponent=Number(n.$e):(this.exponent=Number(t),this.De=(s[0]<<32n)+s[1]&0xffffffffffffffffn,this.Ne=(s[2]<<32n)+s[3]&0xffffffffffffffffn))}Ye(e,t){if(e==0)return void this.nt(n.it[0],t);let r=n.it;e<0&&(e=-e,r=n.st);let i=n.ot,s=32,o=!0;for(;e>0;)e>=i&&(o?(this.nt(r[s],t),o=!1):this.ut(t,r[s],t),e-=i),s-=1,i*=.5}nt(e,t){for(let r=0;r<t.length;r++)t[r]=e[r]}ut(e,t,r){this._t(e,t,this.Oe);let i=this.ct(this.Oe);this.lt(this.Oe,r),r[0]=e[0]+t[0]+BigInt(i)}_t(e,t,r){for(let i=0;i<r.length;i++)r[i]=0n;this.ft(e,this.Ce),this.ft(t,this.Be);for(let i=5;i>=0;i--)for(let s=5;s>=0;s--){let o=this.Ce[i]*this.Be[s];r[s+i+1]=r[s+i+1]+(o&n.ht)&0xffffffffffffffffn,r[s+i]=r[s+i]+(o>>32n)&0xffffffffffffffffn}for(let i=11;i>=1;i--)r[i-1]=r[i-1]+(r[i]>>32n)&0xffffffffffffffffn,r[i]&=n.ht}ct(e){let t=0;for(;this.dt(e);)this.Ze(e),t-=1;return t}dt(e){if(e[0]<0x19999999n)return!0;if(e[0]>0x19999999n)return!1;for(let t=1;t<e.length;t++){if(e[t]<0x99999999n)return!0;if(e[t]>0x99999999n)return!1}return!1}Xe(e,t,r){for(let o=0;o<r.length;o++)r[o]=0n;let i=this.Be;this.ft(t,i);let s=e.length;for(let o=s-1;o>=0;o--)for(let a=s-1;a>=0;a--){let c=e[o]*i[a];r[a+o+1]=r[a+o+1]+(c&n.ht)&0xffffffffffffffffn,r[a+o]=r[a+o]+(c>>32n)&0xffffffffffffffffn}for(let o=11;o>=1;o--)r[o-1]=r[o-1]+(r[o]>>32n)&0xffffffffffffffffn,r[o]&=n.ht}Ze(e){let t=e.length-1;e[0]&=n.ht,e[t]*=10n;for(let r=t-1;r>=0;r--)e[r]=10n*e[r]+(e[r+1]>>32n)&0xffffffffffffffffn,e[r+1]&=n.ht}et(e){let t=31-n.Et(e[0]);return t!=0&&this.Vt(e,t),t}rt(e){return this.Tt(e,5,100n),this.Tt(e,4,0x80000000n),(e[0]&n.It<<1n)!=0n?(this.Vt(e,1),1):0}lt(e,t){t[1]=(e[0]<<32n)+e[1],t[2]=(e[2]<<32n)+e[3],t[3]=(e[4]<<32n)+e[5]}ft(e,t){t[0]=e[1]>>32n,t[1]=e[1]&n.ht,t[2]=e[2]>>32n,t[3]=e[2]&n.ht,t[4]=e[3]>>32n,t[5]=e[3]&n.ht}Vt(e,t){let r=e.length-1,i=BigInt(32-Math.abs(t));if(t>0){let s=BigInt(t);for(let o=r+1-1;o>=1;o--)e[o]=e[o]>>s|e[o-1]<<i&n.ht;e[0]=e[0]>>s}else if(t<0){let s=BigInt(-t);e[0]=0xffffffffffffffffn&(e[0]<<s|e[1]>>i);for(let o=1;o<r;o++)e[o]=0xffffffffffffffffn&(e[o]<<s&n.ht|e[o+1]>>i);e[r]=e[r]<<s&n.ht}}Tt(e,t,r){let i=t;e[i]=e[i]+r&0xffffffffffffffffn;for(let s=i+1-1;s>=1&&(e[s]&n.It)!=0n;s--)e[s]&=n.ht,e[s-1]+=1n}static Et(e){let t=Number(e>>32n);return t==0?32+Math.clz32(Number(BigInt.asUintN(32,e))):Math.clz32(t)}};L.Ke=59,L.Ue=646456993,L.Le=-646457032,L.Ge=0xccccccccccccd00,L.At=0x8000000000000000n,L.ot=2147483648,L.ht=0x00000000ffffffffn,L.It=0xffffffff00000000n,L.Je=Math.log(10)/Math.log(2),L.He=1/Math.log(2),L.tt=2147483647,L.$e=0xffffffffn,L.it=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[1n,0x3333333333333333n,0x3333333333333333n,0x3333333333333334n],[1n,0x6666666666666666n,0x6666666666666666n,0x6666666666666667n],[2n,0x28f5c28f5c28f5c2n,0x8f5c28f5c28f5c28n,0xf5c28f5c28f5c290n],[3n,0x4189374bc6a7ef9dn,0xb22d0e5604189374n,0xbc6a7ef9db22d0e6n],[5n,0xa7c5ac471b478423n,0x0fcf80dc33721d53n,0xcddd6e04c0592104n],[10n,0x6df37f675ef6eadfn,0x5ab9a2072d44268dn,0x97df837e6748956en],[20n,0x2f394219248446ban,0xa23d2ec729af3d61n,0x0607aa0167dd94cbn],[39n,0x571cbec554b60dbbn,0xd5f64baf0506840dn,0x451db70d5904029bn],[78n,0x1da48ce468e7c702n,0x6520247d3556476dn,0x1469caf6db224cfan],[155n,0x2252f0e5b39769dcn,0x9ae2eea30ca3ade0n,0xeeaa3c08dfe84e30n],[309n,0x2e055c9a3f6ba793n,0x16583a816eb60a59n,0x22c4b0826cf1ebf7n],[617n,0x52bb45e9cf23f17fn,0x7688c07606e50364n,0xb34479aa9d449a57n],[1234n,0x1abc81c8ff5f846cn,0x8f5e3c9853e38c97n,0x45060097f3bf9296n],[2467n,0x1bec53b510daa7b4n,0x48369ed77dbb0eb1n,0x3b05587b2187b41en],[4933n,0x1e75063a5ba91326n,0x8abfb8e460016ae3n,0x28008702d29e8a3cn],[9865n,0x243c5d8bb5c5fa55n,0x40c6d248c5881915n,0x4c0fd99fd5befc22n],[19729n,0x334a5570c3f4ef3cn,0xa13c36c43f979c90n,0xda7ac473555fb7a8n],[39457n,0x66c304445dd98f3bn,0xa8c293a20e47a41bn,0x4c5b03dc12604964n],[78914n,0x293ffbf5fb028cc4n,0x89d3e5ff44238406n,0x369a339e1bfe8c9bn],[157827n,0x427792fbb68e5d20n,0x7b297cd9fc154b62n,0xf09142114aa9a20cn],[315653n,0xac92bc65ad5c08fcn,0x00beeb115a566c19n,0x4ba882d8a4622437n],[631306n,0x745581440f92e80en,0x4da822cf7f896f41n,0x509d598678164ecdn],[1262612n,0x34dd99b4c69523a5n,0x64bc2e8f0d8b1044n,0xb03b1c96da5dd349n],[2525223n,0x6d2bbea9d6d25a08n,0xa0a4606a88e96b70n,0x182063bbc2fe8520n],[5050446n,0x2e8e47d63bfdd6e3n,0x2b55fa8976eaa3e9n,0x1a6b9d3086412a73n],[10100891n,0x54aa68efa1d719dfn,0xd8505806612c5c8fn,0xad068837fee8b43an],[20201782n,0x1c00464ccb7bae77n,0x9e3877784c77982cn,0xd94af3b61717404fn],[40403563n,0x1ea099c8be2b6cd0n,0x8bfb6d539fa50466n,0x6d3bc37e69a84218n],[80807125n,0x24a457f466ce8d18n,0xf2c8f3b81bc6bb59n,0xa78c757692e02d49n],[161614249n,0x347256677aba6b53n,0x3fbf90d30611a67cn,0x1e039d87e0bdb32bn],[323228497n,0x6b727daf0fd3432an,0x71f71121f9e4200fn,0x8fcd9942d486c10cn],[646456994n,0x2d18e84484d91f78n,0x4079bfe7829dec6fn,0x21551643e365abc6n]],L.st=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[0n,0x8000000000000000n,0x0000000000000000n,0x0000000000000000n],[0n,0x4000000000000000n,0x0000000000000000n,0x0000000000000001n],[-1n,0xa000000000000000n,0x0000000000000000n,0x0000000000000000n],[-2n,0x6400000000000000n,0x0000000000000000n,0x0000000000000000n],[-4n,0x2710000000000000n,0x0000000000000000n,0x0000000000000001n],[-9n,0x3b9aca0000000000n,0x0000000000000000n,0x0000000000000001n],[-19n,0x8ac7230489e80000n,0x0000000000000000n,0x0000000000000000n],[-38n,0x4b3b4ca85a86c47an,0x098a224000000000n,0x0000000000000001n],[-77n,0xdd15fe86affad912n,0x49ef0eb713f39eben,0xaa987b6e6fd2a002n],[-154n,0xbeeefb584aff8603n,0xaafb550ffacfd8fan,0x5ca47e4f88d45371n],[-308n,0x8e679c2f5e44ff8fn,0x570f09eaa7ea7648n,0x5961db50c6d2b888n],[-616n,0x4f371b3399fc2ab0n,0x8170041c9feb05aan,0xc7c343447c75bcf6n],[-1233n,0xf51e928179013fd3n,0xde4bd12cde4d985cn,0x4a573ca6f94bff14n],[-2466n,0xeab388127bccaff7n,0x1667639142b9fbaen,0x775ec9995e1039fbn],[-4932n,0xd72cb2a95c7ef6ccn,0xe81bf1e825ba7515n,0xc2feb521d6cb5dcdn],[-9864n,0xb4dc1be6604502dcn,0xd491079b8eef6535n,0x578d3965d24de84dn],[-19728n,0x7fc6447bee60ea43n,0x2548da5c8b125b27n,0x5f42d1142f41d349n],[-39456n,0x3fc65180f88af8fbn,0x6a6915f383349413n,0x063c3708b6ceb291n],[-78913n,0x9ee0197c8dcd55bfn,0x2b2b9b942c38f4a2n,0x0f8ba634e9c706aen],[-157826n,0x629963a25b8b2d79n,0xd00b9d2286f70876n,0xe97004700c3644fcn],[-315652n,0x25f9cc308ceef4f3n,0x40f19543911a4546n,0xa2cd389452cfc366n],[-631305n,0x385597b0d47e76b8n,0x1b9f67e103bf2329n,0xc3119848595985f7n],[-1262611n,0x7bf795d276c12f66n,0x66a61d62a446659an,0xa1a4d73bebf093d5n],[-2525222n,0x3c07d96ab1ed7799n,0xcb7355c22cc05ac0n,0x4ffc0ab73b1f6a49n],[-5050445n,0x8cc4cd8c3edefb9an,0x6c8ff86a90a97e0cn,0x166cfddbf98b71bfn],[-10100890n,0x4d67d81cc88e1228n,0x1d7cfb06666b79b3n,0x7b916728aaa4e70dn],[-20201781n,0xea0c55494e7a552dn,0xb88cb9484bb86c61n,0x8d44893c610bb7dfn],[-40403562n,0xd5fa8c821ec0c24an,0xa80e46e764e0f8b0n,0xa7276bfa432fac7en],[-80807124n,0xb2dae307426f6791n,0xc970b82f58b12918n,0x0472592f7f39190en],[-161614248n,0x7cf51edd8a15f1c9n,0x656dab3498f8e697n,0x12daa2a80e53c807n],[-323228496n,0x3cfe609ab5883c50n,0xbec8b5d22b198871n,0xe18477703b4622b4n],[-646456993n,0x9152447b9d7cda9an,0x3b4d3f6110d77aadn,0xfa81bad1c394adb4n]];var k=class n{constructor(e,t,r,i){this.negative=e,this.Rt=t,this.De=r,this.Ne=i}exponent(){return this.Rt-L.tt}Pt(){return this.Rt===0&&this.De===0n&&this.Ne===0n}yt(){return this.Rt===j(n,B,"f",ht)&&this.De===0n&&this.Ne===0n}isNaN(){return this.Rt===j(n,B,"f",ht)&&!(this.De===0n&&this.Ne===0n)}compareTo(e){if(this.isNaN())return e.isNaN()?0:1;if(e.isNaN())return-1;let t,r;if(this.negative){if(!e.negative)return-1;t=1,r=-1}else{if(e.negative)return 1;t=-1,r=1}return this.Rt<e.Rt?t:this.Rt>e.Rt?r:this.De<e.De?t:this.De>e.De?r:this.Ne<e.Ne?t:this.Ne>e.Ne?r:0}debug(){return(this.negative?"+":"-")+j(n,B,"m",Os).call(n,this.De)+j(n,B,"m",Os).call(n,this.Ne)+"*2^"+this.exponent()}static fromNumber(e){if(isNaN(e))return n.NaN;if(!isFinite(e))return e<0?n.bt:n.wt;if(e===0)return Math.sign(1/e)>0?n.gt:n.Ft;let t=new DataView(new ArrayBuffer(8));t.setFloat64(0,e);let r=t.getBigUint64(0),i=BigInt.asUintN(64,r<<12n),s=2047&Number(r>>52n);if(s===0){let o=L.Et(i);i=o<63?i<<BigInt(o+1):0n,s=-o}return new n(e<0,j(n,B,"m",nn).call(n,s-1023),i,0n)}static fromString(e){if(e==="NaN")return n.NaN;if(e==="-Infinity")return n.bt;if(e==="Infinity"||e==="+Infinity")return n.wt;let t=new Array(e.length).fill(0),r=0,i=0,s=0,o=!1;for(e[r]==="-"?(o=!0,r++):e[r]==="+"&&r++;j(n,B,"m",Ir).call(n,e,r);)t[i++]=j(n,B,"m",Er).call(n,e,r++);if(e[r]==="."){let c=++r;for(;j(n,B,"m",Ir).call(n,e,r);)t[i++]=j(n,B,"m",Er).call(n,e,r++);s=c-r}if(e[r]==="e"||e[r]==="E"){let c=0;r++;let u=1;e[r]==="-"?(u=-1,r++):e[r]==="+"&&r++;let f=r;for(;j(n,B,"m",Ir).call(n,e,r);)if(c=10*c+j(n,B,"m",Er).call(n,e,r++),r-f>9)throw new Error("Exponent too large "+e);if(r===f)throw new Error("Invalid number "+e);s+=c*u}if(i===0||r!==e.length)throw new Error("Invalid number "+e);let a=L.Me(t.slice(0,i),s);return new n(o,a.exponent,a.De,a.Ne)}};B=k,Os=function(e){return e.toString(16).padStart(16,"0")},Ir=function(e,t){let r=e.codePointAt(t);return r!==void 0&&r>=48&&r<=57},Er=function(e,t){return e.codePointAt(t)-48},nn=function(e){return e+L.tt},ht={value:Number(L.$e)},k.gt=new k(!1,0,0n,0n),k.Ft=new k(!0,0,0n,0n),k.NaN=new k(!1,j(k,B,"f",ht),1n<<63n,0n),k.bt=new k(!0,j(k,B,"f",ht),0n,0n),k.wt=new k(!1,j(k,B,"f",ht),0n,0n),new k(!0,j(k,B,"m",nn).call(k,63),0n,0n),new k(!1,j(k,B,"m",nn).call(k,0),0n,0n),new k(!0,j(k,B,"m",nn).call(k,0),0n,0n);var If=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function $e(n){if(X(!!n,39018),typeof n=="string"){let e=0,t=If.exec(n);if(X(!!t,46558,{timestamp:n}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}let r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:$(n.seconds),nanos:$(n.nanos)}}function $(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Cr(n){return typeof n=="string"?ae.fromBase64String(n):ae.fromUint8Array(n)}function Z(n,e){let t={typeString:n};return e&&(t.value=e),t}function An(n,e){if(!Gc(n))throw new I(b.INVALID_ARGUMENT,"JSON must be an object");let t;for(let r in e)if(e[r]){let i=e[r].typeString,s="value"in e[r]?{value:e[r].value}:void 0,o=e[r].optional;if(!(r in n)){if(o)continue;t=`JSON missing required field: '${r}'`;break}let a=n[r];if(i&&typeof a!==i){t=`JSON field '${r}' must be a ${i}.`;break}if(s!==void 0&&a!==s.value){t=`Expected '${r}' field to equal '${s.value}'`;break}}if(t)throw new I(b.INVALID_ARGUMENT,t);return!0}var Sc=-62135596800,Pc=1e6,M=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*Pc);return new n(t,r)}static fromInstant(e){if(!e||typeof e.vt!="bigint")throw new I(b.INVALID_ARGUMENT,"Invalid Temporal.Instant object provided.");return n._fromEpochNanoseconds(e.vt)}static _fromEpochNanoseconds(e){let t,r;if(e>=0n)t=Number(e/1000000000n),r=Number(e%1000000000n);else{let i=e%1000000000n;i===0n?(t=Number(e/1000000000n),r=0):(t=Number(e/1000000000n-1n),r=Number(i+1000000000n))}return new n(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new I(b.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new I(b.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Sc)throw new I(b.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new I(b.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Pc}toInstant(){if(typeof Temporal>"u"||!Temporal.Instant)throw new I(b.FAILED_PRECONDITION,"The Temporal object is not available in the current environment.");let e=1000000000n*BigInt(this.seconds)+BigInt(this.nanoseconds);return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e)}_compareTo(e){return this.seconds===e.seconds?D(this.nanoseconds,e.nanoseconds):D(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(An(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-Sc;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};M._jsonSchemaVersion="firestore/timestamp/1.0",M._jsonSchema={type:Z("string",M._jsonSchemaVersion),seconds:Z("number"),nanoseconds:Z("number")};function Yc(n){return(n?.mapValue?.fields||{}).__type__?.stringValue==="server_timestamp"}function Qc(n){let e=n.mapValue.fields.__previous_value__;return Yc(e)?Qc(e):e}function ln(n){let e=$e(n.mapValue.fields.__local_write_time__.timestampValue);return new M(e.seconds,e.nanos)}var Xc="__type__",Zc="__vector__",xr="value",Ef="server_timestamp",eu="__min__",co="__max__",Se="__regex__",Dr="pattern",Lr="options",hn="__oid__",Sn="__int__",pt="__decimal128__",He="__request_timestamp__",Vr="seconds",Ur="increment",oi="__binary__",br={},O,ne;(ne=O||(O={})).xt="regexValue",ne.Dt="bsonObjectIdValue",ne.Nt="int32Value",ne.St="decimal128Value",ne.Ct="bsonTimestampValue",ne.Bt="bsonBinaryValue",ne.Qt="minKeyValue",ne.Ot="maxKeyValue",ne.Mt="maxValue",ne.qt="vectorValue",ne.Lt="serverTimestampValue",ne.Ut="regularMapValue";var Rc={[Zc]:O.qt,[co]:O.Mt,[Ef]:O.Lt},tu={[Se]:O.xt,[hn]:O.Dt,[Sn]:O.Nt,[pt]:O.St,[He]:O.Ct,[oi]:O.Bt,[eu]:O.Qt,[co]:O.Ot};function ze(n){if("nullValue"in n)return 0;if("booleanValue"in n)return 2;if("integerValue"in n||"doubleValue"in n)return 3;if("timestampValue"in n)return 4;if("stringValue"in n)return 7;if("bytesValue"in n)return 8;if("referenceValue"in n)return 9;if("geoPointValue"in n)return 11;if("arrayValue"in n)return 13;if(!("mapValue"in n))return C(28295,{value:n});switch((function(r){if(!r.mapValue?.fields)return O.Ut;let i=r.mapValue.fields,s=i[Xc]?.stringValue;if(s&&Rc[s])return Rc[s];if(un(i)===1){let o=Object.keys(i);return tu[o[0]]??O.Ut}return O.Ut})(n)){case O.Lt:return 6;case O.Mt:return 9007199254740991;case O.qt:return 14;case O.xt:return 12;case O.Dt:return 10;case O.Nt:case O.St:return 3;case O.Ct:return 5;case O.Bt:return 8;case O.Qt:return 1;case O.Ot:return 16;default:return 15}}function Mr(n,e,t){if(n===e)return!0;let r=ze(n);if(r!==ze(e))return!1;switch(r){case 0:case 9007199254740991:case 16:case 1:return!0;case 2:return n.booleanValue===e.booleanValue;case 6:return ln(n).isEqual(ln(e));case 4:return(function(s,o){if(typeof s.timestampValue=="string"&&typeof o.timestampValue=="string"&&s.timestampValue.length===o.timestampValue.length)return s.timestampValue===o.timestampValue;let a=$e(s.timestampValue),c=$e(o.timestampValue);return a.seconds===c.seconds&&a.nanos===c.nanos})(n,e);case 7:return n.stringValue===e.stringValue;case 8:return(function(s,o){return su(s,o)===0})(n,e);case 9:return n.referenceValue===e.referenceValue;case 11:return(function(s,o){return $(s.geoPointValue.latitude)===$(o.geoPointValue.latitude)&&$(s.geoPointValue.longitude)===$(o.geoPointValue.longitude)})(n,e);case 3:return(function(s,o,a){if(We(s)&&We(o))return ru(s,o)===0;if("integerValue"in s&&"integerValue"in o||Br(s)&&Br(o))return fn(s)===fn(o);let c,u;return!("doubleValue"in s)||!("doubleValue"in o)?!1:(c=$(s.doubleValue),u=$(o.doubleValue),c===u?Or(c)===Or(u):!!(a===void 0||a.kt)&&isNaN(c)&&isNaN(u))})(n,e,t);case 13:return zc(n.arrayValue.values||[],e.arrayValue.values||[],(i,s)=>Mr(i,s,t));case 14:case 15:return(function(s,o,a){let c=s.mapValue.fields||{},u=o.mapValue.fields||{};if(un(c)!==un(u))return!1;for(let f in c)if(c.hasOwnProperty(f)&&(u[f]===void 0||!Mr(c[f],u[f],a)))return!1;return!0})(n,e,t);case 5:return iu(n,e)===0;case 12:return ou(n,e)===0;case 10:return au(n,e)===0;default:return C(52216,{left:n})}}function dn(n,e){return(n.values||[]).find(t=>Mr(t,e))!==void 0}function Fr(n,e){if(n===e)return 0;let t=ze(n),r=ze(e);if(t!==r)return D(t,r);switch(t){case 0:case 1:case 16:case 9007199254740991:return 0;case 2:return D(n.booleanValue,e.booleanValue);case 3:return Ds(n,e);case 4:return kc(n.timestampValue,e.timestampValue);case 6:return kc(ln(n),ln(e));case 7:return cn(n.stringValue,e.stringValue);case 8:return su(n,e);case 9:return(function(s,o){let a=s.split("/"),c=o.split("/");for(let u=0;u<a.length&&u<c.length;u++){let f=D(a[u],c[u]);if(f!==0)return f}return D(a.length,c.length)})(n.referenceValue,e.referenceValue);case 11:return(function(s,o){let a=D($(s.latitude),$(o.latitude));return a!==0?a:D($(s.longitude),$(o.longitude))})(n.geoPointValue,e.geoPointValue);case 13:return Oc(n.arrayValue,e.arrayValue);case 14:return(function(s,o){let a=s.fields||{},c=o.fields||{},u=a[xr]?.arrayValue,f=c[xr]?.arrayValue,_=D(u?.values?.length||0,f?.values?.length||0);return _!==0?_:Oc(u,f)})(n.mapValue,e.mapValue);case 15:return(function(s,o){if(s===br&&o===br)return 0;if(s===br)return 1;if(o===br)return-1;let a=s.fields||{},c=Object.keys(a),u=o.fields||{},f=Object.keys(u);c.sort(),f.sort();for(let _=0;_<c.length&&_<f.length;++_){let w=cn(c[_],f[_]);if(w!==0)return w;let T=Fr(a[c[_]],u[f[_]]);if(T!==0)return T}return D(c.length,f.length)})(n.mapValue,e.mapValue);case 5:return iu(n,e);case 12:return ou(n,e);case 10:return au(n,e);default:throw C(23264,{jt:t})}}function fn(n){let e;return e=Br(n)?n.mapValue.fields[Sn].integerValue:n.integerValue||n.doubleValue,$(e)}function nu(n){return n.mapValue.fields[pt].stringValue}function Ds(n,e){if(We(n)||We(e))return ru(n,e);let t=fn(n),r=fn(e);return isNaN(t)?isNaN(r)?0:-1:isNaN(r)?1:D(t,r)}function ru(n,e){let t=Nc(n),r=Nc(e);return t.Pt()&&r.Pt()?0:t.isNaN()?r.isNaN()?0:-1:r.isNaN()?1:t.compareTo(r)}function Nc(n){return We(n)?k.fromString(nu(n)):k.fromNumber(fn(n))}function kc(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return D(n,e);let t=$e(n),r=$e(e),i=D(t.seconds,r.seconds);return i!==0?i:D(t.nanos,r.nanos)}function Oc(n,e){let t=n.values||[],r=e.values||[];for(let i=0;i<t.length&&i<r.length;++i){let s=Fr(t[i],r[i]);if(s!==void 0&&s!==0)return s}return D(t.length,r.length)}function iu(n,e){let t=n.mapValue.fields?.[He].mapValue?.fields?.[Vr],r=e.mapValue.fields?.[He].mapValue?.fields?.[Vr],i=n.mapValue.fields?.[He].mapValue?.fields?.[Ur],s=e.mapValue.fields?.[He].mapValue?.fields?.[Ur],o=Ds(t,r);return o!==0?o:Ds(i,s)}function Cc(n){if("bytesValue"in n)return{subtype:0,bytes:Cr(n.bytesValue)};let e=n.mapValue?.fields,t=e?.[oi],r=t?.bytesValue;if(!r)throw new Error("Received incorrect value for BsonBinaryData");let i=Cr(r).toUint8Array();if(i.length===0)throw new Error("Received empty bytesValue for BsonBinaryData");let s=i[0],o=i.slice(1);return{subtype:s,bytes:ae.fromUint8Array(o)}}function su(n,e){let t=Cc(n),r=Cc(e);return t.subtype!==r.subtype?t.subtype<r.subtype?-1:1:t.bytes.compareTo(r.bytes)}function ou(n,e){let t=n.mapValue.fields,r=t?.[Se]?.mapValue?.fields?.[Dr]?.stringValue??"",i=t?.[Se]?.mapValue?.fields?.[Lr]?.stringValue??"",s=e.mapValue.fields,o=s?.[Se]?.mapValue?.fields?.[Dr]?.stringValue??"",a=s?.[Se]?.mapValue?.fields?.[Lr]?.stringValue??"",c=cn(r,o);return c!==0?c:D(i,a)}function au(n,e){return cn(n.mapValue.fields?.[hn]?.stringValue??"",e.mapValue.fields?.[hn]?.stringValue??"")}function jr(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function We(n){if(!n.mapValue?.fields)return!1;let e=n.mapValue.fields;return un(e)===1&&e[pt]&&!!e[pt].stringValue}function Br(n){if(!n.mapValue?.fields)return!1;let e=n.mapValue.fields;return un(e)===1&&e[Sn]?.integerValue!==void 0}function cu(n){return!!n&&"arrayValue"in n}function xc(n){return!!n&&"nullValue"in n}function Dc(n){return!(!(function(t){return!!t&&"doubleValue"in t})(n)||!isNaN(Number(n.doubleValue)))||!(!We(n)||nu(n)!=="NaN")}function Es(n){return!!n&&"mapValue"in n}function rn(n){if(n.geoPointValue)return{geoPointValue:{...n.geoPointValue}};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:{...n.timestampValue}};if(n.mapValue){let e={mapValue:{fields:{}}};return Tn(n.mapValue.fields,(t,r)=>e.mapValue.fields[t]=rn(r)),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=rn(n.arrayValue.values[t]);return e}return{...n}}new Set(Object.values(tu));var mt=class{constructor(e,t){this.position=e,this.inclusive=t}};var qr=class{},ce=class n extends qr{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new Ls(e,t,r):t==="array-contains"?new Ms(e,r):t==="in"?new Fs(e,r):t==="not-in"?new js(e,r):t==="array-contains-any"?new Bs(e,r):new n(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new Vs(e,r):new Us(e,r)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Fr(t,this.value)):t!==null&&ze(this.value)===ze(t)&&this.matchesComparison(Fr(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return C(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},pn=class n extends qr{constructor(e,t){super(),this.filters=e,this.op=t,this.Kt=null}static create(e,t){return new n(e,t)}matches(e){return(function(r){return r.op==="and"})(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.Kt!==null||(this.Kt=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.Kt}getFilters(){return Object.assign([],this.filters)}};var Ls=class extends ce{constructor(e,t,r){super(e,t,r),this.key=H.fromName(r.referenceValue)}matches(e){let t=H.comparator(e.key,this.key);return this.matchesComparison(t)}},Vs=class extends ce{constructor(e,t){super(e,"in",t),this.keys=uu("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},Us=class extends ce{constructor(e,t){super(e,"not-in",t),this.keys=uu("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function uu(n,e){return(e.arrayValue?.values||[]).map(t=>H.fromName(t.referenceValue))}var Ms=class extends ce{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return cu(t)&&dn(t.arrayValue,this.value)}},Fs=class extends ce{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&dn(this.value.arrayValue,t)}},js=class extends ce{constructor(e,t){super(e,"not-in",t)}matches(e){if(dn(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!dn(this.value.arrayValue,t)}},Bs=class extends ce{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!cu(t)||!t.arrayValue.values)&&t.arrayValue.values.some(r=>dn(this.value.arrayValue,r))}};var gt=class{constructor(e,t="asc"){this.field=e,this.dir=t}};var G=class n{static fromTimestamp(e){return new n(e)}static min(){return new n(new M(0,0))}static max(){return new n(new M(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};var qs=class n{constructor(e,t){this.comparator=e,this.root=t||fe.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,fe.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,fe.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){let i=this.comparator(e,r.key);if(i===0)return t+r.left.size;i<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,r)=>(e(t,r),!1))}toString(){let e=[];return this.inorderTraversal((t,r)=>(e.push(`${t}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new dt(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new dt(this.root,e,this.comparator,!1)}getReverseIterator(){return new dt(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new dt(this.root,e,this.comparator,!0)}},dt=class{constructor(e,t,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?r(e.key,t):1,t&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},fe=class n{constructor(e,t,r,i,s){this.key=e,this.value=t,this.color=r??n.RED,this.left=i??n.EMPTY,this.right=s??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,i,s){return new n(e??this.key,t??this.value,r??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let i=this,s=r(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,r),null):s===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return n.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw C(43730,{key:this.key,value:this.value});if(this.right.isRed())throw C(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw C(27949);return e+(this.isRed()?0:1)}};fe.EMPTY=null,fe.RED=!0,fe.BLACK=!1;fe.EMPTY=new class{constructor(){this.size=0}get key(){throw C(57766)}get value(){throw C(16141)}get color(){throw C(16727)}get left(){throw C(29726)}get right(){throw C(36894)}copy(e,t,r,i,s){return this}insert(e,t,r){return new fe(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};var Hr=class n{constructor(e){this.comparator=e,this.data=new qs(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,r)=>(e(t),!1))}forEachInRange(e,t){let r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){let i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new $r(this.data.getIterator())}getIteratorFrom(e){return new $r(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(r=>{t=t.add(r)}),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},$r=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};var yt=class n{constructor(e){this.fields=e,e.sort(Pe.comparator)}static empty(){return new n([])}unionWith(e){let t=new Hr(Pe.comparator);for(let r of this.fields)t=t.add(r);for(let r of e)t=t.add(r);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return zc(this.fields,e.fields,(t,r)=>t.isEqual(r))}};var Q=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!Es(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=rn(t)}setAll(e){let t=Pe.emptyPath(),r={},i=[];e.forEach((o,a)=>{if(!t.isImmediateParentOf(a)){let c=this.getFieldsMap(t);this.applyChanges(c,r,i),r={},i=[],t=a.popLast()}o?r[a.lastSegment()]=rn(o):i.push(a.lastSegment())});let s=this.getFieldsMap(t);this.applyChanges(s,r,i)}delete(e){let t=this.field(e.popLast());Es(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Mr(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=t.mapValue.fields[e.get(r)];Es(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,r){Tn(t,(i,s)=>e[i]=s);for(let i of r)delete e[i]}clone(){return new n(rn(this.value))}};var mn=class n{constructor(e,t,r,i,s,o,a){this.key=e,this.documentType=t,this.version=r,this.readTime=i,this.createTime=s,this.data=o,this.documentState=a}static newInvalidDocument(e){return new n(e,0,G.min(),G.min(),G.min(),Q.empty(),0)}static newFoundDocument(e,t,r,i){return new n(e,1,t,G.min(),r,i,0)}static newNoDocument(e,t){return new n(e,2,t,G.min(),G.min(),Q.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,G.min(),G.min(),Q.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(G.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Q.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Q.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=G.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};var Hs=class{constructor(e,t=null,r=[],i=[],s=null,o=null,a=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=o,this.endAt=a,this.zt=null}};function Lc(n,e=null,t=[],r=[],i=null,s=null,o=null){return new Hs(n,e,t,r,i,s,o)}var Ge=class{constructor(e,t=null,r=[],i=[],s=null,o="F",a=null,c=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=o,this.startAt=a,this.endAt=c,this.Wt=null,this.Gt=null,this.Jt=null,this.startAt,this.endAt}};function lu(n){return n.collectionGroup!==null}function hu(n){let e=vn(n);if(e.Wt===null){e.Wt=[];let t=new Set;for(let s of e.explicitOrderBy)e.Wt.push(s),t.add(s.field.canonicalString());let r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let a=new Hr(Pe.comparator);return o.filters.forEach(c=>{c.getFlattenedFilters().forEach(u=>{u.isInequality()&&(a=a.add(u.field))})}),a})(e).forEach(s=>{t.has(s.canonicalString())||s.isKeyField()||e.Wt.push(new gt(s,r))}),t.has(Pe.keyField().canonicalString())||e.Wt.push(new gt(Pe.keyField(),r))}return e.Wt}function vf(n){let e=vn(n);return e.Gt||(e.Gt=Tf(e,hu(n))),e.Gt}function Tf(n,e){if(n.limitType==="F")return Lc(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map(i=>{let s=i.dir==="desc"?"asc":"desc";return new gt(i.field,s)});let t=n.endAt?new mt(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new mt(n.startAt.position,n.startAt.inclusive):null;return Lc(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function $s(n,e){let t=n.filters.concat([e]);return new Ge(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function du(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Or(e)?"-0":e}}function vr(n){return{integerValue:""+n}}function Af(n,e,t){return(function(i){return typeof i=="number"&&Number.isInteger(i)&&!Or(i)&&i<=Number.MAX_SAFE_INTEGER&&i>=Number.MIN_SAFE_INTEGER})(e)?vr(e):du(n,e)}var _t=class{constructor(){this._=void 0}},zr=class extends _t{},zs=class extends _t{constructor(e){super(),this.elements=e}},Ws=class extends _t{constructor(e){super(),this.elements=e}},gn=class extends _t{constructor(e,t){super(),this.serializer=e,this.Ht=t}},Gs=class extends gn{},Ks=class extends gn{},Js=class extends gn{};var Ys=class{constructor(e,t){this.field=e,this.transform=t}},Ke=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}},wt=class{},Wr=class extends wt{constructor(e,t,r,i=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}},yn=class extends wt{constructor(e,t,r,i,s=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}},_n=class extends wt{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},Gr=class extends wt{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};var Sf={asc:"ASCENDING",desc:"DESCENDING"},Pf={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},Rf={and:"AND",or:"OR"},Qs=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function Tr(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Vc(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function Nf(n,e){return Tr(n,e.toTimestamp())}function sn(n){return X(!!n,49232),G.fromTimestamp((function(t){let r=$e(t);return new M(r.seconds,r.nanos)})(n))}function uo(n,e){return Xs(n,e).canonicalString()}function Xs(n,e){let t=(function(i){return new U(["projects",i.projectId,"databases",i.database])})(n).child("documents");return e===void 0?t:t.child(e)}function Kr(n,e){return uo(n.databaseId,e.path)}function Zs(n,e){let t=(function(i){let s=U.fromString(i);return X(pu(s),10190,{key:s.toString()}),s})(e);if(t.get(1)!==n.databaseId.projectId)throw new I(b.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new I(b.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new H((function(i){return X(i.length>4&&i.get(4)==="documents",29091,{key:i.toString()}),i.popFirst(5)})(t))}function Uc(n,e,t){return{name:Kr(n,e),fields:t.value.mapValue.fields}}function kf(n,e){return"found"in e?(function(r,i){X(!!i.found,43571),i.found.name,i.found.updateTime;let s=Zs(r,i.found.name),o=sn(i.found.updateTime),a=i.found.createTime?sn(i.found.createTime):G.min(),c=new Q({mapValue:{fields:i.found.fields}});return mn.newFoundDocument(s,o,a,c)})(n,e):"missing"in e?(function(r,i){X(!!i.missing,3894),X(!!i.readTime,22933);let s=Zs(r,i.missing),o=sn(i.readTime);return mn.newNoDocument(s,o)})(n,e):C(7234,{result:e})}function Of(n,e){let t;if(e instanceof Wr)t={update:Uc(n,e.key,e.value)};else if(e instanceof _n)t={delete:Kr(n,e.key)};else if(e instanceof yn)t={update:Uc(n,e.key,e.data),updateMask:Vf(e.fieldMask)};else{if(!(e instanceof Gr))return C(16599,{Yt:e.type});t={verify:Kr(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(r=>(function(s,o){let a=o.transform;if(a instanceof zr)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(a instanceof zs)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:a.elements}};if(a instanceof Ws)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:a.elements}};if(a instanceof Gs)return{fieldPath:o.field.canonicalString(),increment:a.Ht};if(a instanceof Ks)return{fieldPath:o.field.canonicalString(),minimum:a.Ht};if(a instanceof Js)return{fieldPath:o.field.canonicalString(),maximum:a.Ht};throw C(20930,{transform:o.transform})})(0,r))),e.precondition.isNone||(t.currentDocument=(function(i,s){return s.updateTime!==void 0?{updateTime:Nf(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:C(27497)})(n,e.precondition)),t}function Cf(n,e){let t={structuredQuery:{}},r=e.path,i;e.collectionGroup!==null?(i=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=(function(u,f){return uo(u.databaseId,f)})(n,i);let s=(function(u){if(u.length!==0)return fu(pn.create(u,"and"))})(e.filters);s&&(t.structuredQuery.where=s);let o=(function(u){if(u.length!==0)return u.map(f=>(function(w){return{field:lt(w.field),direction:xf(w.dir)}})(f))})(e.orderBy);o&&(t.structuredQuery.orderBy=o);let a=(function(u,f){return u.useProto3Json||Jc(f)?f:{value:f}})(n,e.limit);return a!==null&&(t.structuredQuery.limit=a),e.startAt&&(t.structuredQuery.startAt=(function(u){return{before:u.inclusive,values:u.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(u){return{before:!u.inclusive,values:u.position}})(e.endAt)),{Xt:t,parent:i}}function xf(n){return Sf[n]}function Df(n){return Pf[n]}function Lf(n){return Rf[n]}function lt(n){return{fieldPath:n.canonicalString()}}function fu(n){return n instanceof ce?(function(t){if(t.op==="=="){if(Dc(t.value))return{unaryFilter:{field:lt(t.field),op:"IS_NAN"}};if(xc(t.value))return{unaryFilter:{field:lt(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Dc(t.value))return{unaryFilter:{field:lt(t.field),op:"IS_NOT_NAN"}};if(xc(t.value))return{unaryFilter:{field:lt(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:lt(t.field),op:Df(t.op),value:t.value}}})(n):n instanceof pn?(function(t){let r=t.getFilters().map(i=>fu(i));return r.length===1?r[0]:{compositeFilter:{op:Lf(t.op),filters:r}}})(n):C(54877,{filter:n})}function Vf(n){let e=[];return n.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function pu(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}function mu(n){return!!n&&typeof n._toProto=="function"&&n._protoValueType==="ProtoValue"}function lo(n){return new Qs(n,!0)}var eo=class{},to=class extends eo{constructor(e,t,r,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=i,this.Zt=!1}er(){if(this.Zt)throw new I(b.FAILED_PRECONDITION,"The client has already been terminated.")}be(e,t,r,i){return this.er(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([s,o])=>this.connection.be(e,Xs(t,r),i,s,o)).catch(s=>{throw s.name==="FirebaseError"?(s.code===b.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new I(b.UNKNOWN,s.toString())})}ve(e,t,r,i,s){return this.er(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,a])=>this.connection.ve(e,Xs(t,r),i,o,a,s)).catch(o=>{throw o.name==="FirebaseError"?(o.code===b.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new I(b.UNKNOWN,o.toString())})}terminate(){this.Zt=!0,this.connection.terminate()}};async function ho(n,e){let t=vn(n),r={writes:e.map(i=>Of(t.serializer,i))};await t.be("Commit",t.serializer.databaseId,U.emptyPath(),r)}async function gu(n,e){let t=vn(n),r={documents:e.map(a=>Kr(t.serializer,a))},i=await t.ve("BatchGetDocuments",t.serializer.databaseId,U.emptyPath(),r,e.length),s=new Map;i.forEach(a=>{let c=kf(t.serializer,a);s.set(c.key.toString(),c)});let o=[];return e.forEach(a=>{let c=s.get(a.toString());X(!!c,55234,{key:a}),o.push(c)}),o}async function Uf(n,e){let t=vn(n),{Xt:r,parent:i}=Cf(t.serializer,vf(e));return(await t.ve("RunQuery",t.serializer.databaseId,i,{structuredQuery:r.structuredQuery})).filter(s=>!!s.document).map(s=>(function(a,c,u){let f=Zs(a,c.name),_=sn(c.updateTime),w=c.createTime?sn(c.createTime):G.min(),T=new Q({mapValue:{fields:c.fields}}),E=mn.newFoundDocument(f,_,w,T);return u?E.setHasCommittedMutations():E})(t.serializer,s.document,void 0))}var yu="ComponentProvider",on=new Map;function Pn(n){if(n._terminated)throw new I(b.FAILED_PRECONDITION,"The client has already been terminated.");if(!on.has(n)){an(yu,"Initializing Datastore");let e=(function(s){return new Cs(s)})((function(s,o,a,c,u){return new Ps(s,o,a,u.host,u.ssl,u.experimentalForceLongPolling,u.experimentalAutoDetectLongPolling,Kc(u.experimentalLongPollingOptions),u.useFetchStreams,u.isUsingEmulator,c,u._customHeaders,u.grpcFlowControlWindow)})(n._databaseId,n.app.options.appId||"",n._persistenceKey,n.app.options.apiKey,n._freezeSettings())),t=lo(n._databaseId),r=(function(s,o,a,c){return new to(s,o,a,c)})(n._authCredentials,n._appCheckCredentials,e,t);on.set(n,r)}return on.get(n)}var Mf=1048576,_u="firestore.googleapis.com",Mc=!0,Jr=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new I(b.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=_u,this.ssl=Mc}else this.host=e.host,this.ssl=e.ssl??Mc;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e._customHeaders&&(this._customHeaders={...e._customHeaders}),e.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<Mf)throw new I(b.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}if((function(r,i,s,o){if(i===!0&&o===!0)throw new I(b.INVALID_ARGUMENT,`${r} and ${s} cannot be used together.`)})("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Kc(e.experimentalLongPollingOptions??{}),(function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new I(b.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new I(b.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new I(b.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams,e.grpcFlowControlWindow!==void 0){if(typeof e.grpcFlowControlWindow!="number"||e.grpcFlowControlWindow<=0||e.grpcFlowControlWindow>2147483647||!Number.isInteger(e.grpcFlowControlWindow))throw new I(b.INVALID_ARGUMENT,"grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");this.grpcFlowControlWindow=e.grpcFlowControlWindow}}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,i){return r.timeoutSeconds===i.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams&&this.grpcFlowControlWindow===e.grpcFlowControlWindow&&(function(r,i){if(r===i)return!0;if(!r||!i)return!1;let s=Object.keys(r),o=Object.keys(i);if(s.length!==o.length)return!1;for(let a of s)if(r[a]!==i[a])return!1;return!0})(this._customHeaders,e._customHeaders)}},Re=class{constructor(e,t,r,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Jr({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new I(b.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new I(b.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Jr(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new vs;switch(r.type){case"firstParty":return new Ss(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new I(b.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let r=on.get(t);r&&(an(yu,"Removing Datastore"),on.delete(t),r.terminate())})(this),Promise.resolve()}};function fo(n,e){let t=typeof n=="object"?n:Bn(),r=typeof n=="string"?n:e||"(default)",i=xt(t,"firestore/lite").getImmediate({identifier:r});if(!i._initialized){let s=qo("firestore");s&&wu(i,...s)}return i}function wu(n,e,t,r={}){n=Rt(n,Re);let i=Oe(e),s=n._getSettings(),o={...s,emulatorOptions:n._getEmulatorOptions()},a=`${e}:${t}`;i&&Vn(`https://${a}`),s.host!==_u&&s.host!==a&&qc("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let c={...s,host:a,ssl:i,emulatorOptions:r};if(!ie(c,o)&&(n._setSettings(c),r.mockUserToken)){let u,f;if(typeof r.mockUserToken=="string")u=r.mockUserToken,f=K.MOCK_USER;else{u=Ho(r.mockUserToken,n._app?.options.projectId);let _=r.mockUserToken.sub||r.mockUserToken.user_id;if(!_)throw new I(b.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");f=new K(_)}n._authCredentials=new Ts(new Ar(u,f))}}var me=class n{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},q=class n{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new be(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(An(t,n._jsonSchema))return new n(e,r||null,new H(U.fromString(t.referencePath)))}};q._jsonSchemaVersion="firestore/documentReference/1.0",q._jsonSchema={type:Z("string",q._jsonSchemaVersion),referencePath:Z("string")};var be=class n extends me{constructor(e,t,r){super(e,t,(function(s){return new Ge(s)})(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new q(this.firestore,null,new H(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function po(n,e,...t){if(n=x(n),Wc("collection","path",e),n instanceof Re){let r=U.fromString(e,...t);return vc(r),new be(n,null,r)}{if(!(n instanceof q||n instanceof be))throw new I(b.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(U.fromString(e,...t));return vc(r),new be(n.firestore,null,r)}}function Rn(n,e,...t){if(n=x(n),arguments.length===1&&(e=Ns.newId()),Wc("doc","path",e),n instanceof Re){let r=U.fromString(e,...t);return Ec(r),new q(n,null,new H(r))}{if(!(n instanceof q||n instanceof be))throw new I(b.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(U.fromString(e,...t));return Ec(r),new q(n.firestore,n instanceof be?n.converter:null,new H(r))}}var re=class n{constructor(e,t=0){if(this.subtype=t,!Number.isInteger(t)||t<0||t>255)throw new I(b.INVALID_ARGUMENT,"The subtype for Bytes must be a value in the inclusive [0, 255] range.");this._byteString=e}static fromBase64String(e,t=0){try{return new n(ae.fromBase64String(e),t)}catch(r){throw new I(b.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+r)}}static fromUint8Array(e,t=0){return new n(ae.fromUint8Array(e),t)}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}get data(){return this.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+", subtype: "+this.subtype+")"}isEqual(e){return this.subtype===e.subtype&&this._byteString.isEqual(e._byteString)}toJSON(){let e={type:n._jsonSchemaVersion,bytes:this.toBase64()};return this.subtype!==0&&(e.subtype=this.subtype),e}static fromJSON(e){if(An(e,n._jsonSchema)){let t=e.subtype??0;return n.fromBase64String(e.bytes,t)}}};re._jsonSchemaVersion="firestore/bytes/1.0",re._jsonSchema={type:Z("string",re._jsonSchemaVersion),bytes:Z("string"),subtype:{...Z("number"),optional:!0}};var bt=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new I(b.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Pe(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};var It=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};var Et=class{constructor(e,t){if(this.seconds=e,this.increment=t,!Number.isInteger(e)||e<0||e>4294967295)throw new Error("BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).");if(!Number.isInteger(t)||t<0||t>4294967295)throw new Error("BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).")}isEqual(e){return this.seconds===e.seconds&&this.increment===e.increment}};var vt=class{constructor(e){this.stringValue=e,this.value=k.fromString(e)}isEqual(e){return!(!this.value.Pt()||!e.value.Pt())||this.value.compareTo(e.value)===0}toJSON(){return{rr:{stringValue:this.stringValue}}}};var Je=class{constructor(e){this._methodName=e}};var Ie=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new I(b.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new I(b.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return D(this._lat,e._lat)||D(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(An(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};Ie._jsonSchemaVersion="firestore/geoPoint/1.0",Ie._jsonSchema={type:Z("string",Ie._jsonSchemaVersion),latitude:Z("number"),longitude:Z("number")};var Tt=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};var Ye=class n{constructor(){this.type="MaxKey"}static instance(){return n.MAX_KEY_VALUE_INSTANCE||(n.MAX_KEY_VALUE_INSTANCE=new n),n.MAX_KEY_VALUE_INSTANCE}};Ye.MAX_KEY_VALUE_INSTANCE=null;var Qe=class n{constructor(){this.type="MinKey"}static instance(){return n.MIN_KEY_VALUE_INSTANCE||(n.MIN_KEY_VALUE_INSTANCE=new n),n.MIN_KEY_VALUE_INSTANCE}};Qe.MIN_KEY_VALUE_INSTANCE=null;var At=class{constructor(e,t){this.pattern=e,this.options=t}isEqual(e){return this.pattern===e.pattern&&this.options===e.options}};var pe=class n{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return(function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0})(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(An(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new n(e.vectorValues);throw new I(b.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};pe._jsonSchemaVersion="firestore/vectorValue/1.0",pe._jsonSchema={type:Z("string",pe._jsonSchemaVersion),vectorValues:Z("object")};var Ff=/^__.*__$/,no=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new yn(e,this.data,this.fieldMask,t,this.fieldTransforms):new Wr(e,this.data,t,this.fieldTransforms)}},Yr=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new yn(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function bu(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw C(40011,{dataSource:n})}}var ro=class n{constructor(e,t,r,i,s,o){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.validatePath(),this.fieldTransforms=s||[],this.fieldMask=o||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(e){return new n({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(e){let t=this.path?.child(e),r=this.contextWith({path:t,arrayElement:!1});return r.validatePathSegment(e),r}childContextForFieldPath(e){let t=this.path?.child(e),r=this.contextWith({path:t,arrayElement:!1});return r.validatePath(),r}childContextForArray(e){return this.contextWith({path:void 0,arrayElement:!0})}createError(e){return Xr(e,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}validatePath(){if(this.path)for(let e=0;e<this.path.length;e++)this.validatePathSegment(this.path.get(e))}validatePathSegment(e){if(e.length===0)throw this.createError("Document fields must not be empty");if(bu(this.dataSource)&&Ff.test(e))throw this.createError('Document fields cannot begin and end with "__"')}},io=class{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||lo(e)}createContext(e,t,r,i=!1){return new ro({dataSource:e,methodName:t,targetDoc:r,path:Pe.emptyPath(),arrayElement:!1,hasConverter:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function Nn(n){let e=n._freezeSettings(),t=lo(n._databaseId);return new io(n._databaseId,!!e.ignoreUndefinedProperties,t)}function mo(n,e,t,r,i,s={}){let o=n.createContext(s.merge||s.mergeFields?2:0,e,t,i);go("Data must be an object, but it was:",o,r);let a=Tu(r,o),c,u;if(s.merge)c=new yt(o.fieldMask),u=o.fieldTransforms;else if(s.mergeFields){let f=[];for(let _ of s.mergeFields){let w=Xe(e,_,t);if(!o.contains(w))throw new I(b.INVALID_ARGUMENT,`Field '${w}' is specified in your field mask but missing from your input data.`);Ru(f,w)||f.push(w)}c=new yt(f),u=o.fieldTransforms.filter(_=>c.covers(_.field))}else c=null,u=o.fieldTransforms;return new no(new Q(a),c,u)}var Qr=class n extends Je{_toFieldTransform(e){if(e.dataSource!==2)throw e.dataSource===1?e.createError(`${this._methodName}() can only appear at the top level of your update data`):e.createError(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof n}};var so=class n extends Je{_toFieldTransform(e){return new Ys(e.path,new zr)}isEqual(e){return e instanceof n}};function Iu(n,e,t,r){let i=n.createContext(1,e,t);go("Data must be an object, but it was:",i,r);let s=[],o=Q.empty();Tn(r,(c,u)=>{let f=Pu(e,c,t);u=x(u);let _=i.childContextForFieldPath(f);if(u instanceof Qr)s.push(f);else{let w=kn(u,_);w!=null&&(s.push(f),o.set(f,w))}});let a=new yt(s);return new Yr(o,a,i.fieldTransforms)}function Eu(n,e,t,r,i,s){let o=n.createContext(1,e,t),a=[Xe(e,r,t)],c=[i];if(s.length%2!=0)throw new I(b.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let w=0;w<s.length;w+=2)a.push(Xe(e,s[w])),c.push(s[w+1]);let u=[],f=Q.empty();for(let w=a.length-1;w>=0;--w)if(!Ru(u,a[w])){let T=a[w],E=c[w];E=x(E);let A=o.childContextForFieldPath(T);if(E instanceof Qr)u.push(T);else{let S=kn(E,A);S!=null&&(u.push(T),f.set(T,S))}}let _=new yt(u);return new Yr(f,_,o.fieldTransforms)}function vu(n,e,t,r=!1){return kn(t,n.createContext(r?4:3,e))}function kn(n,e,t){if(Su(n=x(n)))return go("Unsupported field value:",e,n),Tu(n,e);if(n instanceof Je)return(function(i,s){if(!bu(s.dataSource))throw s.createError(`${i._methodName}() can only be used with update() and set()`);if(!s.path)throw s.createError(`${i._methodName}() is not currently supported inside arrays`);let o=i._toFieldTransform(s);o&&s.fieldTransforms.push(o)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.arrayElement&&e.dataSource!==4)throw e.createError("Nested arrays are not supported");return(function(i,s){let o=[],a=0;for(let c of i){let u=kn(c,s.childContextForArray(a));u==null&&(u={nullValue:"NULL_VALUE"}),o.push(u),a++}return{arrayValue:{values:o}}})(n,e)}return(function(i,s,o){if((i=x(i))===null)return{nullValue:"NULL_VALUE"};if(typeof i=="number")return Af(s.serializer,i);if(typeof i=="boolean")return{booleanValue:i};if(typeof i=="string")return{stringValue:i};if(i instanceof Date){let a=M.fromDate(i);return{timestampValue:Tr(s.serializer,a)}}if(i instanceof M){let a=new M(i.seconds,1e3*Math.floor(i.nanoseconds/1e3));return{timestampValue:Tr(s.serializer,a)}}if(Au(i)){let a=M.fromInstant(i),c=new M(a.seconds,1e3*Math.floor(a.nanoseconds/1e3));return{timestampValue:Tr(s.serializer,c)}}if(i instanceof Ie)return{geoPointValue:{latitude:i.latitude,longitude:i.longitude}};if(i instanceof re)return i.subtype===0?{bytesValue:Vc(s.serializer,i._byteString)}:(function(c,u){let f=u.toUint8Array(),_=new Uint8Array(f.length+1);return _[0]=u.subtype,_.set(f,1),{mapValue:{fields:{[oi]:{bytesValue:Vc(c,ae.fromUint8Array(_))}}}}})(s.serializer,i);if(i instanceof q){let a=s.databaseId,c=i.firestore._databaseId;if(!c.isEqual(a))throw s.createError(`Document reference is for database ${c.projectId}/${c.database} but should be for database ${a.projectId}/${a.database}`);return{referenceValue:uo(i.firestore._databaseId||s.databaseId,i._key.path)}}if(i instanceof pe)return(function(c,u){let f=c instanceof pe?c.toArray():c;return{mapValue:{fields:{[Xc]:{stringValue:Zc},[xr]:{arrayValue:{values:f.map(w=>{if(typeof w!="number")throw u.createError("VectorValues must only contain numeric values.");return du(u.serializer,w)})}}}}}})(i,s);if(i instanceof At)return(function(c){return{mapValue:{fields:{[Se]:{mapValue:{fields:{[Dr]:{stringValue:c.pattern},[Lr]:{stringValue:c.options}}}}}}}})(i);if(i instanceof It)return(function(c){return{mapValue:{fields:{[hn]:{stringValue:c.value}}}}})(i);if(i instanceof Tt)return(function(c){return{mapValue:{fields:{[Sn]:vr(c.value)}}}})(i);if(i instanceof vt)return(function(c){return{mapValue:{fields:{[pt]:{stringValue:c.stringValue}}}}})(i);if(i instanceof Et)return(function(c){return{mapValue:{fields:{[He]:{mapValue:{fields:{[Vr]:vr(c.seconds),[Ur]:vr(c.increment)}}}}}}})(i);if(i instanceof Qe)return(function(){return{mapValue:{fields:{[eu]:{nullValue:"NULL_VALUE"}}}}})();if(i instanceof Ye)return(function(){return{mapValue:{fields:{[co]:{nullValue:"NULL_VALUE"}}}}})();if(mu(i))return i._toProto(s.serializer);throw s.createError(`Unsupported field value: ${si(i)}`)})(n,e)}function Tu(n,e){let t={};return(function(i){for(let s in i)if(Object.prototype.hasOwnProperty.call(i,s))return!1;return!0})(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Tn(n,(r,i)=>{let s=kn(i,e.childContextForField(r));s!=null&&(t[r]=s)}),{mapValue:{fields:t}}}function Au(n){if(typeof n!="object"||n===null)return!1;if(typeof Temporal<"u"&&typeof Temporal.Instant=="function"&&n instanceof Temporal.Instant)return!0;let e=n;return e[Symbol.toStringTag]==="Temporal.Instant"&&typeof e.vt=="bigint"}function Su(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof M||n instanceof Ie||n instanceof re||n instanceof q||n instanceof Je||n instanceof pe||n instanceof Qe||n instanceof Ye||n instanceof Tt||n instanceof vt||n instanceof At||n instanceof It||n instanceof Et||Au(n)||mu(n))}function go(n,e,t){if(!Su(t)||!Gc(t)){let r=si(t);throw r==="an object"?e.createError(n+" a custom object"):e.createError(n+" "+r)}}function Xe(n,e,t){if((e=x(e))instanceof bt)return e._internalPath;if(typeof e=="string")return Pu(n,e);throw Xr("Field path arguments must be of type string or ",n,!1,void 0,t)}var jf=new RegExp("[~\\*/\\[\\]]");function Pu(n,e,t){if(e.search(jf)>=0)throw Xr(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new bt(...e.split("."))._internalPath}catch{throw Xr(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Xr(n,e,t,r,i){let s=r&&!r.isEmpty(),o=i!==void 0,a=`Function ${e}() called with invalid data`;t&&(a+=" (via `toFirestore()`)"),a+=". ";let c="";return(s||o)&&(c+=" (found",s&&(c+=` in field ${r}`),o&&(c+=` in document ${i}`),c+=")"),new I(b.INVALID_ARGUMENT,a+n+c)}function Ru(n,e){return n.some(t=>t.isEqual(e))}var St=class{constructor(e,t,r,i,s){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new q(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new wn(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){return this._document?.data.clone().value.mapValue.fields??void 0}get(e){if(this._document){let t=this._document.data.field(Xe("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},wn=class extends St{data(){return super.data()}},Zr=class{constructor(e,t){this._docs=t,this.query=e}get docs(){return[...this._docs]}get size(){return this.docs.length}get empty(){return this.docs.length===0}forEach(e,t){this._docs.forEach(e,t)}};var bn=class{},Ze=class extends bn{};function ai(n,e,...t){let r=[];e instanceof bn&&r.push(e),r=r.concat(t),(function(s){let o=s.filter(c=>c instanceof ei).length,a=s.filter(c=>c instanceof In).length;if(o>1||o>0&&a>0)throw new I(b.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(let i of r)n=i._apply(n);return n}var In=class n extends Ze{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new n(e,t,r)}_apply(e){let t=this._parse(e);return Nu(e._query,t),new me(e.firestore,e.converter,$s(e._query,t))}_parse(e){let t=Nn(e.firestore);return(function(s,o,a,c,u,f,_){let w;if((function(A,S){if(typeof A=="number"&&isNaN(A)&&S!=="=="&&S!=="!="&&S!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on NaN.");if(A===null&&S!=="=="&&S!=="!="&&S!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on Null.")})(_,f),u.isKeyField()){if(f==="array-contains"||f==="array-contains-any")throw new I(b.INVALID_ARGUMENT,`Invalid Query. You can't perform '${f}' queries on documentId().`);if(f==="in"||f==="not-in"){jc(_,f);let E=[];for(let A of _)E.push(Fc(c,s,A));w={arrayValue:{values:E}}}else w=Fc(c,s,_)}else f!=="in"&&f!=="not-in"&&f!=="array-contains-any"||jc(_,f),w=vu(a,o,_,f==="in"||f==="not-in");return ce.create(u,f,w)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function yo(n,e,t){let r=e,i=Xe("where",n);return In._create(i,r,t)}var ei=class n extends bn{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map(r=>r._parse(e)).filter(r=>r.getFilters().length>0);return t.length===1?t[0]:pn.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(i,s){let o=i,a=s.getFlattenedFilters();for(let c of a)Nu(o,c),o=$s(o,c)})(e._query,t),new me(e.firestore,e.converter,$s(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};var ti=class n extends Ze{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new n(e,t)}_apply(e){let t=(function(i,s,o){if(i.startAt!==null)throw new I(b.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(i.endAt!==null)throw new I(b.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new gt(s,o)})(e._query,this._field,this._direction);return new me(e.firestore,e.converter,(function(i,s){let o=i.explicitOrderBy.concat([s]);return new Ge(i.path,i.collectionGroup,o,i.filters.slice(),i.limit,i.limitType,i.startAt,i.endAt)})(e._query,t))}};function _o(n,e="asc"){let t=e,r=Xe("orderBy",n);return ti._create(r,t)}var ni=class n extends Ze{constructor(e,t,r){super(),this.type=e,this._limit=t,this._limitType=r}static _create(e,t,r){return new n(e,t,r)}_apply(e){return new me(e.firestore,e.converter,(function(r,i,s){return new Ge(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),i,s,r.startAt,r.endAt)})(e._query,this._limit,this._limitType))}};function ci(n){return _f("limit",n),ni._create("limit",n,"F")}var ri=class n extends Ze{constructor(e,t,r){super(),this.type=e,this._docOrFields=t,this._inclusive=r}static _create(e,t,r){return new n(e,t,r)}_apply(e){let t=Bf(e,this.type,this._docOrFields,this._inclusive);return new me(e.firestore,e.converter,(function(i,s){return new Ge(i.path,i.collectionGroup,i.explicitOrderBy.slice(),i.filters.slice(),i.limit,i.limitType,s,i.endAt)})(e._query,t))}};function wo(...n){return ri._create("startAfter",n,!1)}function Bf(n,e,t,r){if(t[0]=x(t[0]),t[0]instanceof St)return(function(s,o,a,c,u){if(!c)throw new I(b.NOT_FOUND,`Can't use a DocumentSnapshot that doesn't exist for ${a}().`);let f=[];for(let _ of hu(s))if(_.field.isKeyField())f.push(jr(o,c.key));else{let w=c.data.field(_.field);if(Yc(w))throw new I(b.INVALID_ARGUMENT,'Invalid query. You are trying to start or end a query using a document for which the field "'+_.field+'" is an uncommitted server timestamp. (Since the value of this field is unknown, you cannot start/end a query with it.)');if(w===null){let T=_.field.canonicalString();throw new I(b.INVALID_ARGUMENT,`Invalid query. You are trying to start or end a query using a document for which the field '${T}' (used as the orderBy) does not exist.`)}f.push(w)}return new mt(f,u)})(n._query,n.firestore._databaseId,e,t[0]._document,r);{let i=Nn(n.firestore);return(function(o,a,c,u,f,_){let w=o.explicitOrderBy;if(f.length>w.length)throw new I(b.INVALID_ARGUMENT,`Too many arguments provided to ${u}(). The number of arguments must be less than or equal to the number of orderBy() clauses`);let T=[];for(let E=0;E<f.length;E++){let A=f[E];if(w[E].field.isKeyField()){if(typeof A!="string")throw new I(b.INVALID_ARGUMENT,`Invalid query. Expected a string for document ID in ${u}(), but got a ${typeof A}`);if(!lu(o)&&A.indexOf("/")!==-1)throw new I(b.INVALID_ARGUMENT,`Invalid query. When querying a collection and ordering by documentId(), the value passed to ${u}() must be a plain document ID, but '${A}' contains a slash.`);let S=o.path.child(U.fromString(A));if(!H.isDocumentKey(S))throw new I(b.INVALID_ARGUMENT,`Invalid query. When querying a collection group and ordering by documentId(), the value passed to ${u}() must result in a valid document path, but '${S}' is not because it contains an odd number of segments.`);let N=new H(S);T.push(jr(a,N))}else{let S=vu(c,u,A);T.push(S)}}return new mt(T,_)})(n._query,n.firestore._databaseId,i,e,t,r)}}function Fc(n,e,t){if(typeof(t=x(t))=="string"){if(t==="")throw new I(b.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!lu(e)&&t.indexOf("/")!==-1)throw new I(b.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let r=e.path.child(U.fromString(t));if(!H.isDocumentKey(r))throw new I(b.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return jr(n,new H(r))}if(t instanceof q)return jr(n,t._key);throw new I(b.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${si(t)}.`)}function jc(n,e){if(!Array.isArray(n)||n.length===0)throw new I(b.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function Nu(n,e){let t=(function(i,s){for(let o of i)for(let a of o.getFlattenedFilters())if(s.indexOf(a.op)>=0)return a.op;return null})(n.filters,(function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new I(b.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new I(b.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}var oo=class{convertValue(e,t="none"){switch(ze(e)){case 0:return null;case 2:return e.booleanValue;case 3:if("mapValue"in e){if(Br(e))return this.convertToInt32Value(e.mapValue);if(We(e))return this.convertToDecimal128Value(e.mapValue)}return $(e.integerValue||e.doubleValue);case 4:return this.convertTimestamp(e.timestampValue);case 6:return this.convertServerTimestamp(e,t);case 7:return e.stringValue;case 8:return"bytesValue"in e?this.convertBytes(Cr(e.bytesValue)):this.convertToBytesWithSubtype(e.mapValue);case 9:return this.convertReference(e.referenceValue);case 11:return this.convertGeoPoint(e.geoPointValue);case 13:return this.convertArray(e.arrayValue,t);case 15:return this.convertObject(e.mapValue,t);case 14:return this.convertVectorValue(e.mapValue);case 12:return this.convertToRegexValue(e.mapValue);case 10:return this.convertToBsonObjectId(e.mapValue);case 5:return this.convertToBsonTimestamp(e.mapValue);case 16:return Ye.instance();case 1:return Qe.instance();default:throw C(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let r={};return Tn(e,(i,s)=>{r[i]=this.convertValue(s,t)}),r}convertVectorValue(e){let t=e.fields?.[xr].arrayValue?.values?.map(r=>$(r.doubleValue));return new pe(t)}convertToBsonObjectId(e){let t=e.fields?.[hn]?.stringValue??"";return new It(t)}convertToBytesWithSubtype(e){let t=e.fields?.[oi],r=t?.bytesValue;if(!r)throw new Error("Received incorrect bytesValue for Bytes with subtype");let i=Cr(r).toUint8Array();if(i.length===0)throw new Error("Received empty bytesValue for Bytes with subtype");let s=i[0],o=i.slice(1);return new re(ae.fromUint8Array(o),s)}convertToBsonTimestamp(e){let t=e.fields?.[He],r=Number(t?.mapValue?.fields?.[Vr]?.integerValue),i=Number(t?.mapValue?.fields?.[Ur]?.integerValue);return new Et(r,i)}convertToRegexValue(e){let t=e.fields?.[Se]?.mapValue?.fields?.[Dr]?.stringValue??"",r=e.fields?.[Se]?.mapValue?.fields?.[Lr]?.stringValue??"";return new At(t,r)}convertToInt32Value(e){let t=Number(e.fields?.[Sn]?.integerValue);return new Tt(t)}convertToDecimal128Value(e){let t=e.fields?.[pt]?.stringValue??"";return new vt(t)}convertGeoPoint(e){return new Ie($(e.latitude),$(e.longitude))}convertArray(e,t){return(e.values||[]).map(r=>this.convertValue(r,t))}convertServerTimestamp(e,t){switch(t){case"previous":let r=Qc(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(ln(e));default:return null}}convertTimestamp(e){let t=$e(e);return new M(t.seconds,t.nanos)}convertDocumentKey(e,t){let r=U.fromString(e);X(pu(r),9688,{name:e});let i=new Nr(r.get(1),r.get(3)),s=new H(r.popFirst(5));return i.isEqual(t)||ii(`A document reference to ${s} refers to a different database (${i.projectId}/${i.database}), which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}};function bo(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}var En=class extends oo{constructor(e){super(),this.firestore=e}convertBytes(e){return new re(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new q(this.firestore,null,t)}};function ui(n){let e=Pn((n=Rt(n,q)).firestore),t=new En(n.firestore);return gu(e,[n._key]).then(r=>{X(r.length===1,15618);let i=r[0];return new St(n.firestore,t,n._key,i.isFoundDocument()?i:null,n.converter)})}function li(n){(function(i){if(i.limitType==="L"&&i.explicitOrderBy.length===0)throw new I(b.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")})((n=Rt(n,me))._query);let e=Pn(n.firestore),t=new En(n.firestore);return Uf(e,n._query).then(r=>{let i=r.map(s=>new wn(n.firestore,t,s.key,s,n.converter));return n._query.limitType==="L"&&i.reverse(),new Zr(n,i)})}function hi(n,e,t){let r=bo((n=Rt(n,q)).converter,e,t),i=mo(Nn(n.firestore),"setDoc",n._key,r,n.converter!==null,t);return ho(Pn(n.firestore),[i.toMutation(n._key,Ke.none())])}function Io(){return new so("serverTimestamp")}var ku="4.21.0";var vo=class{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=Nn(e)}set(e,t,r){this._verifyNotCommitted();let i=Eo(e,this._firestore),s=bo(i.converter,t,r),o=mo(this._dataReader,"WriteBatch.set",i._key,s,i.converter!==null,r);return this._mutations.push(o.toMutation(i._key,Ke.none())),this}update(e,t,r,...i){this._verifyNotCommitted();let s=Eo(e,this._firestore),o;return o=typeof(t=x(t))=="string"||t instanceof bt?Eu(this._dataReader,"WriteBatch.update",s._key,t,r,i):Iu(this._dataReader,"WriteBatch.update",s._key,t),this._mutations.push(o.toMutation(s._key,Ke.exists(!0))),this}delete(e){this._verifyNotCommitted();let t=Eo(e,this._firestore);return this._mutations=this._mutations.concat(new _n(t._key,Ke.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new I(b.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}};function Eo(n,e){if((n=x(n)).firestore!==e)throw new I(b.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}function di(n){n=Rt(n,Re);let e=Pn(n);return new vo(n,t=>ho(e,t))}(function(){Bc(`${Te}_lite`),ve(new ee("firestore/lite",(e,{instanceIdentifier:t,options:r})=>{let i=e.getProvider("app").getImmediate(),s=new Re(new Sr(e.getProvider("auth-internal")),new Rr(i,e.getProvider("app-check-internal")),$c(i,t),i);return r&&s._setSettings(r),s},"PUBLIC").setMultipleInstances(!0)),se("firestore-lite",ku,""),se("firestore-lite",ku,"esm2020")})();function Ou(n){return n instanceof Uint8Array||ArrayBuffer.isView(n)&&n.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in n&&n.BYTES_PER_ELEMENT===1}var fi=n=>n?`"${n}" `:"";function Ne(n,e=""){if(typeof n!="number")throw new TypeError(fi(e)+"expected number, got "+typeof n);if(!Number.isSafeInteger(n)||n<0)throw new RangeError(fi(e)+"expected integer >= 0, got "+n);return n}function Cu(n,e=""){if(typeof n!="boolean")throw new TypeError(fi(e)+"expected boolean, got type="+typeof n);return n}function On(n,e,t=""){if(Ou(n)&&(e===void 0||n.length===e))return n;e!==void 0&&Ne(e,"length");let r=Ou(n),i=e!==void 0?` of length ${e}`:"",s=r?`length=${n.length}`:`type=${typeof n}`,o=fi(t)+"expected Uint8Array"+i+", got "+s;throw r?new RangeError(o):new TypeError(o)}function To(n,e=!0){if(e!==!0&&e!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof e);if(n.destroyed)throw new Error("hash was destroyed");if(e&&n.finished)throw new Error("digest() was already called")}function xu(n,e){On(n,void 0,"output");let t=e.outputLen;if(!(n.length>=t))throw new RangeError('"output" expected length >= '+t)}function Ao(n){return new DataView(n.buffer,n.byteOffset,n.byteLength)}function Du(n,e,t,r=!1){let i=Uint8Array.prototype,s=Object.getPrototypeOf,o=ArrayBuffer.isView,a=Object.prototype.hasOwnProperty,c=Object.getOwnPropertyDescriptor(s(i),Symbol.toStringTag).get;return Object.freeze(Object.assign((f,_)=>r&&_!==void 0||!o(f)||s(f)!==i||c.call(f)!=="Uint8Array"||a.call(f,"length")||a.call(f,"buffer")||a.call(f,"byteOffset")||a.call(f,"byteLength")||f.length>e?n(f,_):t(f,f.length),n))}function qf(n,e,t){let r=e(void 0);return n.outputLen=r.outputLen,n.blockLen=r.blockLen,n.canXOF=r.canXOF,n.create=i=>e(i),t&&Object.assign(n,t),Object.freeze(n)}function Lu(n,e){return qf((r,i)=>{let s=n(i);try{return s.update(r).digest()}catch(o){throw s.destroy(),o}},n,e)}function Vu(n=32){Ne(n,"bytesLength");let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");if(n>65536)throw new RangeError(`"bytesLength" expected <= 65536, got ${n}`);return e.getRandomValues(new Uint8Array(n))}var Uu=n=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,n])});var Hf=n=>n/2**32|0,$f=n=>n>>>0;function Mu(n,e,t,r){let i=Hf(t),s=$f(t);n.setUint32(e,r?s:i,r),n.setUint32(e+4,r?i:s,r)}var pi=class{blockLen;outputLen;canXOF=!1;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,t,r,i){Ne(e,"blockLen"),Ne(t,"outputLen"),Ne(r,"padOffset"),Cu(i,"isLE"),this.blockLen=e,this.outputLen=t,this.padOffset=r,this.isLE=i,this.buffer=new Uint8Array(e),this.view=Ao(this.buffer)}update(e){To(this),On(e);let{view:t,buffer:r,blockLen:i}=this,s=e.length,o=!1;for(let a=0;a<s;){let c=Math.min(i-this.pos,s-a);if(c===i){if(s-a<2*i&&e.byteLength-a>=i){r.set(s===i?e:e.subarray(a,a+i)),this.process(t,0),r.fill(0),a+=i,o=!0;continue}let u=Ao(e);for(;i<=s-a;a+=i)this.process(u,a);o=!0;continue}r.set(a===0&&c===s?e:e.subarray(a,a+c),this.pos),this.pos+=c,a+=c,this.pos===i&&(this.process(t,0),this.pos=0,o=!0)}return this.length+=e.length,o&&this.roundClean(),this}digestInto(e){To(this),xu(e,this),this.finished=!0;let{buffer:t,view:r,blockLen:i,isLE:s}=this,{pos:o}=this;t[o++]=128,t.fill(0,o),this.padOffset>i-o&&(this.process(r,0),t.fill(0)),Mu(r,i-8,this.length*8,s),this.process(r,0),this.roundClean();let a=this.outputLen,c=a/4,u=this.get();if(a%4||c>u.length)throw new Error("invalid outputLen");for(let f=0,_=0;f<c;f++,_+=4){let w=u[f];s?(e[_]=w,e[_+1]=w>>>8,e[_+2]=w>>>16,e[_+3]=w>>>24):(e[_]=w>>>24,e[_+1]=w>>>16,e[_+2]=w>>>8,e[_+3]=w)}}digest(){let{buffer:e,outputLen:t}=this;this.digestInto(e);let r=e.slice(0,t);return this.destroy(),r}_cloneIntoMeta(e){let{buffer:t,length:r,finished:i,destroyed:s,pos:o}=this;return e.destroyed=s,e.finished=i,e.length=r,e.pos=o,o&&e.buffer.set(t),e}clone(){return this._cloneInto()}};function So(n,e,t){let r=0;for(let i=2,s=0;s<n.length;i++){let o=2;for(;i%o;)o++;if(o===i){let a=e(i)%1*4294967296|0;n[s++]=a,r=(r<<5)-r+a|0}}if(r!==t)throw new Error("invalid SHA2 constants");return n}var Po=So(new Uint32Array(8),Math.sqrt,-1516613119);var Fu=So(new Int32Array(64),Math.cbrt,-366505483),mi=new Int32Array(new ArrayBuffer(64)),Ro=!1;function zf(n,e,t){n[e]=t>>>24,n[e+1]=t>>>16,n[e+2]=t>>>8,n[e+3]=t}var Wf=new Int32Array(8);function ju(n,e){let t=n[0],r=n[1],i=n[2],s=n[3],o=n[4],a=n[5],c=n[6],u=n[7],f=0,_=0;for(let w=0;w<64;w+=2){let T=w&15,E=e[T];if(w>=16){let N=e[T+1&15],V=e[T+14&15];E=(E+((N>>>7|N<<25)^(N>>>18|N<<14)^N>>>3)|0)+(e[T+9&15]+((V>>>17|V<<15)^(V>>>19|V<<13)^V>>>10)|0)|0,e[T]=E}f=((u+Fu[w]|0)+E|0)+(c^o&(a^c))|0,f=f+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,_=((t>>>2|t<<30)^(t>>>13|t<<19)^(t>>>22|t<<10))+(t&r^i&(t^r))|0,u=c,c=a,a=o,o=s+f|0,s=i,i=r,r=t,t=f+_|0;let A=w+1&15,S=e[A];if(w>=16){let N=e[A+1&15],V=e[A+14&15];S=(S+((N>>>7|N<<25)^(N>>>18|N<<14)^N>>>3)|0)+(e[A+9&15]+((V>>>17|V<<15)^(V>>>19|V<<13)^V>>>10)|0)|0,e[A]=S}f=((u+Fu[w+1]|0)+S|0)+(c^o&(a^c))|0,f=f+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,_=((t>>>2|t<<30)^(t>>>13|t<<19)^(t>>>22|t<<10))+(t&r^i&(t^r))|0,u=c,c=a,a=o,o=s+f|0,s=i,i=r,r=t,t=f+_|0}n[0]=t+n[0]|0,n[1]=r+n[1]|0,n[2]=i+n[2]|0,n[3]=s+n[3]|0,n[4]=o+n[4]|0,n[5]=a+n[5]|0,n[6]=c+n[6]|0,n[7]=u+n[7]|0}function Gf(n,e,t,r,i,s){s.set(t);for(let a=0;;a+=64){let c=Math.min(64,Math.max(0,e-a)),u=0;for(;u+4<=c;u+=4){let T=a+u;i[u>>>2]=n[T]<<24|n[T+1]<<16|n[T+2]<<8|n[T+3]}for(let T=u>>>2;T<16;T++)i[T]=0;let f=0,_=24;for(;u<c;u++,_-=8)f|=n[a+u]<<_;e>=a&&c<64&&(i[u>>>2]=f|128<<_);let w=e-a<56;if(w&&(i[15]=e*8),ju(s,i),w)break}let o=new Uint8Array(r);for(let a=0;a<r;a+=4)zf(o,a,s[a>>>2]);return o}function Kf(n,e,t,r){let i=!Ro,s=i?mi:new Int32Array(16),o=i?Wf:new Int32Array(8);i&&(Ro=!0);try{return Gf(n,e,t,r,s,o)}finally{for(let a=0;a<16;a++)s[a]=0;for(let a=0;a<8;a++)o[a]=0;i&&(Ro=!1)}}function Jf(n,e){let t=n.outputLen;return Du(n,119,(r,i)=>Kf(r,i,e,t))}var No=class extends pi{S;constructor(e,t){super(64,e,8,!1);let r=new Int32Array(8);r.set(t),this.S=r}get(){return this.S}_cloneInto(e){return(e||=new this.constructor).S.set(this.S),this._cloneIntoMeta(e)}process(e,t){for(let r=0;r<16;r++,t+=4)mi[r]=e.getInt32(t,!1);ju(this.S,mi)}roundClean(){for(let e=0;e<16;e++)mi[e]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let e=0;e<8;e++)this.S[e]=0}},ko=class extends No{constructor(){super(32,Po)}};var Bu=Jf(Lu(()=>new ko,Uu(1)),Po);var Yf=n=>n[0]==="\u3042\u3044\u3053\u304F\u3057\u3093";function qu(n){for(let e=0;e<n.length;e++){let t=n.charCodeAt(e);if(t>=55296&&t<=56319){if(e+1>=n.length)return!1;let r=n.charCodeAt(++e);if(r<56320||r>57343)return!1}else if(t>=56320&&t<=57343)return!1}return!0}function Qf(n){if(typeof n!="string")throw new TypeError("invalid mnemonic type: "+typeof n);if(!qu(n))throw new TypeError("expected well-formed Unicode string");return n.normalize("NFKD")}function Xf(n){let e=Qf(n),t=e.split(" ");if(![12,15,18,21,24].includes(t.length))throw new Error("Invalid mnemonic");return{nfkd:e,words:t}}function Hu(n){if(On(n),![16,20,24,28,32].includes(n.length))throw new RangeError("invalid entropy length")}function $u(n,e=128){if(Ne(e),e%32!==0||e>256)throw new RangeError("Invalid entropy");return np(Vu(e/8),n)}var zu=n=>{let e=8-n.length/4;return Bu(n)[0]>>e<<e};function Wu(n){if(!Array.isArray(n)||n.length!==2048||typeof n[0]!="string")throw new TypeError("Wordlist: expected array of 2048 strings");n.forEach(e=>{if(typeof e!="string")throw new TypeError("wordlist: non-string element: "+e);if(!qu(e))throw new TypeError("wordlist: expected well-formed Unicode string")})}function Zf(n,e){Wu(e);let t=new Uint8Array(n.length+1);t.set(n),t[n.length]=zu(n);let r=[],i=0,s=0;for(let o of t)i=i<<8|o,s+=8,s>=11&&(s-=11,r.push(e[i>>>s&2047]),i&=(1<<s)-1);return r}function ep(n,e){Wu(e);let t=n.length/3*4,r=new Uint8Array(t+1),i=0,s=0,o=0;for(let c of n){let u=e.indexOf(c);if(u===-1)throw new Error("Unknown word: "+c);for(i=i<<11|u,s+=11;s>=8;)s-=8,r[o++]=i>>>s&255;i&=(1<<s)-1}s>0&&(r[o]=i<<8-s);let a=r.subarray(0,t);if(r[t]!==zu(a))throw new Error("Invalid checksum");return Uint8Array.from(a)}function tp(n,e){let{words:t}=Xf(n),r=ep(t,e);return Hu(r),r}function np(n,e){return Hu(n),Zf(n,e).join(Yf(e)?"\u3000":" ")}function Gu(n,e){try{tp(n,e)}catch{return!1}return!0}var Oo=Object.freeze(`abandon
ability
able
about
above
absent
absorb
abstract
absurd
abuse
access
accident
account
accuse
achieve
acid
acoustic
acquire
across
act
action
actor
actress
actual
adapt
add
addict
address
adjust
admit
adult
advance
advice
aerobic
affair
afford
afraid
again
age
agent
agree
ahead
aim
air
airport
aisle
alarm
album
alcohol
alert
alien
all
alley
allow
almost
alone
alpha
already
also
alter
always
amateur
amazing
among
amount
amused
analyst
anchor
ancient
anger
angle
angry
animal
ankle
announce
annual
another
answer
antenna
antique
anxiety
any
apart
apology
appear
apple
approve
april
arch
arctic
area
arena
argue
arm
armed
armor
army
around
arrange
arrest
arrive
arrow
art
artefact
artist
artwork
ask
aspect
assault
asset
assist
assume
asthma
athlete
atom
attack
attend
attitude
attract
auction
audit
august
aunt
author
auto
autumn
average
avocado
avoid
awake
aware
away
awesome
awful
awkward
axis
baby
bachelor
bacon
badge
bag
balance
balcony
ball
bamboo
banana
banner
bar
barely
bargain
barrel
base
basic
basket
battle
beach
bean
beauty
because
become
beef
before
begin
behave
behind
believe
below
belt
bench
benefit
best
betray
better
between
beyond
bicycle
bid
bike
bind
biology
bird
birth
bitter
black
blade
blame
blanket
blast
bleak
bless
blind
blood
blossom
blouse
blue
blur
blush
board
boat
body
boil
bomb
bone
bonus
book
boost
border
boring
borrow
boss
bottom
bounce
box
boy
bracket
brain
brand
brass
brave
bread
breeze
brick
bridge
brief
bright
bring
brisk
broccoli
broken
bronze
broom
brother
brown
brush
bubble
buddy
budget
buffalo
build
bulb
bulk
bullet
bundle
bunker
burden
burger
burst
bus
business
busy
butter
buyer
buzz
cabbage
cabin
cable
cactus
cage
cake
call
calm
camera
camp
can
canal
cancel
candy
cannon
canoe
canvas
canyon
capable
capital
captain
car
carbon
card
cargo
carpet
carry
cart
case
cash
casino
castle
casual
cat
catalog
catch
category
cattle
caught
cause
caution
cave
ceiling
celery
cement
census
century
cereal
certain
chair
chalk
champion
change
chaos
chapter
charge
chase
chat
cheap
check
cheese
chef
cherry
chest
chicken
chief
child
chimney
choice
choose
chronic
chuckle
chunk
churn
cigar
cinnamon
circle
citizen
city
civil
claim
clap
clarify
claw
clay
clean
clerk
clever
click
client
cliff
climb
clinic
clip
clock
clog
close
cloth
cloud
clown
club
clump
cluster
clutch
coach
coast
coconut
code
coffee
coil
coin
collect
color
column
combine
come
comfort
comic
common
company
concert
conduct
confirm
congress
connect
consider
control
convince
cook
cool
copper
copy
coral
core
corn
correct
cost
cotton
couch
country
couple
course
cousin
cover
coyote
crack
cradle
craft
cram
crane
crash
crater
crawl
crazy
cream
credit
creek
crew
cricket
crime
crisp
critic
crop
cross
crouch
crowd
crucial
cruel
cruise
crumble
crunch
crush
cry
crystal
cube
culture
cup
cupboard
curious
current
curtain
curve
cushion
custom
cute
cycle
dad
damage
damp
dance
danger
daring
dash
daughter
dawn
day
deal
debate
debris
decade
december
decide
decline
decorate
decrease
deer
defense
define
defy
degree
delay
deliver
demand
demise
denial
dentist
deny
depart
depend
deposit
depth
deputy
derive
describe
desert
design
desk
despair
destroy
detail
detect
develop
device
devote
diagram
dial
diamond
diary
dice
diesel
diet
differ
digital
dignity
dilemma
dinner
dinosaur
direct
dirt
disagree
discover
disease
dish
dismiss
disorder
display
distance
divert
divide
divorce
dizzy
doctor
document
dog
doll
dolphin
domain
donate
donkey
donor
door
dose
double
dove
draft
dragon
drama
drastic
draw
dream
dress
drift
drill
drink
drip
drive
drop
drum
dry
duck
dumb
dune
during
dust
dutch
duty
dwarf
dynamic
eager
eagle
early
earn
earth
easily
east
easy
echo
ecology
economy
edge
edit
educate
effort
egg
eight
either
elbow
elder
electric
elegant
element
elephant
elevator
elite
else
embark
embody
embrace
emerge
emotion
employ
empower
empty
enable
enact
end
endless
endorse
enemy
energy
enforce
engage
engine
enhance
enjoy
enlist
enough
enrich
enroll
ensure
enter
entire
entry
envelope
episode
equal
equip
era
erase
erode
erosion
error
erupt
escape
essay
essence
estate
eternal
ethics
evidence
evil
evoke
evolve
exact
example
excess
exchange
excite
exclude
excuse
execute
exercise
exhaust
exhibit
exile
exist
exit
exotic
expand
expect
expire
explain
expose
express
extend
extra
eye
eyebrow
fabric
face
faculty
fade
faint
faith
fall
false
fame
family
famous
fan
fancy
fantasy
farm
fashion
fat
fatal
father
fatigue
fault
favorite
feature
february
federal
fee
feed
feel
female
fence
festival
fetch
fever
few
fiber
fiction
field
figure
file
film
filter
final
find
fine
finger
finish
fire
firm
first
fiscal
fish
fit
fitness
fix
flag
flame
flash
flat
flavor
flee
flight
flip
float
flock
floor
flower
fluid
flush
fly
foam
focus
fog
foil
fold
follow
food
foot
force
forest
forget
fork
fortune
forum
forward
fossil
foster
found
fox
fragile
frame
frequent
fresh
friend
fringe
frog
front
frost
frown
frozen
fruit
fuel
fun
funny
furnace
fury
future
gadget
gain
galaxy
gallery
game
gap
garage
garbage
garden
garlic
garment
gas
gasp
gate
gather
gauge
gaze
general
genius
genre
gentle
genuine
gesture
ghost
giant
gift
giggle
ginger
giraffe
girl
give
glad
glance
glare
glass
glide
glimpse
globe
gloom
glory
glove
glow
glue
goat
goddess
gold
good
goose
gorilla
gospel
gossip
govern
gown
grab
grace
grain
grant
grape
grass
gravity
great
green
grid
grief
grit
grocery
group
grow
grunt
guard
guess
guide
guilt
guitar
gun
gym
habit
hair
half
hammer
hamster
hand
happy
harbor
hard
harsh
harvest
hat
have
hawk
hazard
head
health
heart
heavy
hedgehog
height
hello
helmet
help
hen
hero
hidden
high
hill
hint
hip
hire
history
hobby
hockey
hold
hole
holiday
hollow
home
honey
hood
hope
horn
horror
horse
hospital
host
hotel
hour
hover
hub
huge
human
humble
humor
hundred
hungry
hunt
hurdle
hurry
hurt
husband
hybrid
ice
icon
idea
identify
idle
ignore
ill
illegal
illness
image
imitate
immense
immune
impact
impose
improve
impulse
inch
include
income
increase
index
indicate
indoor
industry
infant
inflict
inform
inhale
inherit
initial
inject
injury
inmate
inner
innocent
input
inquiry
insane
insect
inside
inspire
install
intact
interest
into
invest
invite
involve
iron
island
isolate
issue
item
ivory
jacket
jaguar
jar
jazz
jealous
jeans
jelly
jewel
job
join
joke
journey
joy
judge
juice
jump
jungle
junior
junk
just
kangaroo
keen
keep
ketchup
key
kick
kid
kidney
kind
kingdom
kiss
kit
kitchen
kite
kitten
kiwi
knee
knife
knock
know
lab
label
labor
ladder
lady
lake
lamp
language
laptop
large
later
latin
laugh
laundry
lava
law
lawn
lawsuit
layer
lazy
leader
leaf
learn
leave
lecture
left
leg
legal
legend
leisure
lemon
lend
length
lens
leopard
lesson
letter
level
liar
liberty
library
license
life
lift
light
like
limb
limit
link
lion
liquid
list
little
live
lizard
load
loan
lobster
local
lock
logic
lonely
long
loop
lottery
loud
lounge
love
loyal
lucky
luggage
lumber
lunar
lunch
luxury
lyrics
machine
mad
magic
magnet
maid
mail
main
major
make
mammal
man
manage
mandate
mango
mansion
manual
maple
marble
march
margin
marine
market
marriage
mask
mass
master
match
material
math
matrix
matter
maximum
maze
meadow
mean
measure
meat
mechanic
medal
media
melody
melt
member
memory
mention
menu
mercy
merge
merit
merry
mesh
message
metal
method
middle
midnight
milk
million
mimic
mind
minimum
minor
minute
miracle
mirror
misery
miss
mistake
mix
mixed
mixture
mobile
model
modify
mom
moment
monitor
monkey
monster
month
moon
moral
more
morning
mosquito
mother
motion
motor
mountain
mouse
move
movie
much
muffin
mule
multiply
muscle
museum
mushroom
music
must
mutual
myself
mystery
myth
naive
name
napkin
narrow
nasty
nation
nature
near
neck
need
negative
neglect
neither
nephew
nerve
nest
net
network
neutral
never
news
next
nice
night
noble
noise
nominee
noodle
normal
north
nose
notable
note
nothing
notice
novel
now
nuclear
number
nurse
nut
oak
obey
object
oblige
obscure
observe
obtain
obvious
occur
ocean
october
odor
off
offer
office
often
oil
okay
old
olive
olympic
omit
once
one
onion
online
only
open
opera
opinion
oppose
option
orange
orbit
orchard
order
ordinary
organ
orient
original
orphan
ostrich
other
outdoor
outer
output
outside
oval
oven
over
own
owner
oxygen
oyster
ozone
pact
paddle
page
pair
palace
palm
panda
panel
panic
panther
paper
parade
parent
park
parrot
party
pass
patch
path
patient
patrol
pattern
pause
pave
payment
peace
peanut
pear
peasant
pelican
pen
penalty
pencil
people
pepper
perfect
permit
person
pet
phone
photo
phrase
physical
piano
picnic
picture
piece
pig
pigeon
pill
pilot
pink
pioneer
pipe
pistol
pitch
pizza
place
planet
plastic
plate
play
please
pledge
pluck
plug
plunge
poem
poet
point
polar
pole
police
pond
pony
pool
popular
portion
position
possible
post
potato
pottery
poverty
powder
power
practice
praise
predict
prefer
prepare
present
pretty
prevent
price
pride
primary
print
priority
prison
private
prize
problem
process
produce
profit
program
project
promote
proof
property
prosper
protect
proud
provide
public
pudding
pull
pulp
pulse
pumpkin
punch
pupil
puppy
purchase
purity
purpose
purse
push
put
puzzle
pyramid
quality
quantum
quarter
question
quick
quit
quiz
quote
rabbit
raccoon
race
rack
radar
radio
rail
rain
raise
rally
ramp
ranch
random
range
rapid
rare
rate
rather
raven
raw
razor
ready
real
reason
rebel
rebuild
recall
receive
recipe
record
recycle
reduce
reflect
reform
refuse
region
regret
regular
reject
relax
release
relief
rely
remain
remember
remind
remove
render
renew
rent
reopen
repair
repeat
replace
report
require
rescue
resemble
resist
resource
response
result
retire
retreat
return
reunion
reveal
review
reward
rhythm
rib
ribbon
rice
rich
ride
ridge
rifle
right
rigid
ring
riot
ripple
risk
ritual
rival
river
road
roast
robot
robust
rocket
romance
roof
rookie
room
rose
rotate
rough
round
route
royal
rubber
rude
rug
rule
run
runway
rural
sad
saddle
sadness
safe
sail
salad
salmon
salon
salt
salute
same
sample
sand
satisfy
satoshi
sauce
sausage
save
say
scale
scan
scare
scatter
scene
scheme
school
science
scissors
scorpion
scout
scrap
screen
script
scrub
sea
search
season
seat
second
secret
section
security
seed
seek
segment
select
sell
seminar
senior
sense
sentence
series
service
session
settle
setup
seven
shadow
shaft
shallow
share
shed
shell
sheriff
shield
shift
shine
ship
shiver
shock
shoe
shoot
shop
short
shoulder
shove
shrimp
shrug
shuffle
shy
sibling
sick
side
siege
sight
sign
silent
silk
silly
silver
similar
simple
since
sing
siren
sister
situate
six
size
skate
sketch
ski
skill
skin
skirt
skull
slab
slam
sleep
slender
slice
slide
slight
slim
slogan
slot
slow
slush
small
smart
smile
smoke
smooth
snack
snake
snap
sniff
snow
soap
soccer
social
sock
soda
soft
solar
soldier
solid
solution
solve
someone
song
soon
sorry
sort
soul
sound
soup
source
south
space
spare
spatial
spawn
speak
special
speed
spell
spend
sphere
spice
spider
spike
spin
spirit
split
spoil
sponsor
spoon
sport
spot
spray
spread
spring
spy
square
squeeze
squirrel
stable
stadium
staff
stage
stairs
stamp
stand
start
state
stay
steak
steel
stem
step
stereo
stick
still
sting
stock
stomach
stone
stool
story
stove
strategy
street
strike
strong
struggle
student
stuff
stumble
style
subject
submit
subway
success
such
sudden
suffer
sugar
suggest
suit
summer
sun
sunny
sunset
super
supply
supreme
sure
surface
surge
surprise
surround
survey
suspect
sustain
swallow
swamp
swap
swarm
swear
sweet
swift
swim
swing
switch
sword
symbol
symptom
syrup
system
table
tackle
tag
tail
talent
talk
tank
tape
target
task
taste
tattoo
taxi
teach
team
tell
ten
tenant
tennis
tent
term
test
text
thank
that
theme
then
theory
there
they
thing
this
thought
three
thrive
throw
thumb
thunder
ticket
tide
tiger
tilt
timber
time
tiny
tip
tired
tissue
title
toast
tobacco
today
toddler
toe
together
toilet
token
tomato
tomorrow
tone
tongue
tonight
tool
tooth
top
topic
topple
torch
tornado
tortoise
toss
total
tourist
toward
tower
town
toy
track
trade
traffic
tragic
train
transfer
trap
trash
travel
tray
treat
tree
trend
trial
tribe
trick
trigger
trim
trip
trophy
trouble
truck
true
truly
trumpet
trust
truth
try
tube
tuition
tumble
tuna
tunnel
turkey
turn
turtle
twelve
twenty
twice
twin
twist
two
type
typical
ugly
umbrella
unable
unaware
uncle
uncover
under
undo
unfair
unfold
unhappy
uniform
unique
unit
universe
unknown
unlock
until
unusual
unveil
update
upgrade
uphold
upon
upper
upset
urban
urge
usage
use
used
useful
useless
usual
utility
vacant
vacuum
vague
valid
valley
valve
van
vanish
vapor
various
vast
vault
vehicle
velvet
vendor
venture
venue
verb
verify
version
very
vessel
veteran
viable
vibrant
vicious
victory
video
view
village
vintage
violin
virtual
virus
visa
visit
visual
vital
vivid
vocal
voice
void
volcano
volume
vote
voyage
wage
wagon
wait
walk
wall
walnut
want
warfare
warm
warrior
wash
wasp
waste
water
wave
way
wealth
weapon
wear
weasel
weather
web
wedding
weekend
weird
welcome
west
wet
whale
what
wheat
wheel
when
where
whip
whisper
wide
width
wife
wild
will
win
window
wine
wing
wink
winner
winter
wire
wisdom
wise
wish
witness
wolf
woman
wonder
wood
wool
word
work
world
worry
worth
wrap
wreck
wrestle
wrist
write
wrong
yard
year
yellow
you
young
youth
zebra
zero
zone
zoo`.split(`
`));var Ku=Fi({apiKey:"AIzaSyBnws9g_Jb7IO3yBF_Ue8ghpqSC0h4T5yQ",authDomain:"roundapp-5ba65.firebaseapp.com",projectId:"roundapp-5ba65",appId:"1:348046252113:web:4c5cdd19bdd4bc84098070"}),Cn=_s(Ku),Nt=fo(Ku),Co=n=>Rn(Nt,"users",n,"sync","meta"),xo=n=>Rn(Nt,"users",n,"sync","devices"),Do=n=>po(Nt,"users",n,"r"),xn=400;window.RoundSyncBackend={newPhrase:()=>$u(Oo,128),validPhrase:n=>Gu(n,Oo),async user(){return await Cn.authStateReady(),Cn.currentUser?Cn.currentUser.uid:null},async signIn(){let n=new Fe;return n.setCustomParameters({prompt:"select_account"}),(await ys(Cn,n)).user.uid},signOut:()=>ps(Cn),async getMeta(n){let e=await ui(Co(n));return e.exists()?e.data():null},setMeta:(n,e)=>hi(Co(n),e),async getDevices(n){let e=await ui(xo(n));return e.exists()?e.data():{}},setDevice:(n,e,t)=>hi(xo(n),{[e]:t},{merge:!0}),async pull(n,e){let t=[],r=null,i=e;for(;;){let s=[_o("u"),ci(xn)];e&&s.unshift(yo("u",">",new M(e.s,e.n))),r&&s.push(wo(r));let o=await li(ai(Do(n),...s));if(o.docs.forEach(a=>{let c=a.data();t.push({id:a.id,c:c.c.toUint8Array()}),i={s:c.u.seconds,n:c.u.nanoseconds}}),o.docs.length<xn)break;r=o.docs[o.docs.length-1]}return{items:t,cursor:i}},async push(n,e){for(let t=0;t<e.length;t+=xn){let r=di(Nt);e.slice(t,t+xn).forEach(i=>r.set(Rn(Do(n),i.id),{u:Io(),c:re.fromUint8Array(i.c)})),await r.commit()}},async wipe(n){let e=di(Nt);for(e.delete(Co(n)),e.delete(xo(n)),await e.commit();;){let t=await li(ai(Do(n),ci(xn)));if(!t.docs.length)return;e=di(Nt),t.docs.forEach(r=>e.delete(r.ref)),await e.commit()}}};})();
/*! Bundled license information:

@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/logger/dist/esm/index.esm.js:
@firebase/firestore/dist/lite/index.browser.esm.js:
@firebase/firestore/dist/lite/index.browser.esm.js:
@firebase/firestore/dist/lite/index.browser.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
@firebase/firestore/dist/lite/index.browser.esm.js:
@firebase/firestore/dist/lite/index.browser.esm.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
@firebase/component/dist/esm/index.esm.js:
@firebase/app/dist/esm/index.esm.js:
@firebase/app/dist/esm/index.esm.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/firestore/dist/lite/index.browser.esm.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
firebase/app/dist/esm/index.esm.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
@firebase/firestore/dist/lite/index.browser.esm.js:
@firebase/firestore/dist/lite/index.browser.esm.js:
@firebase/firestore/dist/lite/index.browser.esm.js:
@firebase/firestore/dist/lite/index.browser.esm.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2026 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-C5ZymWcx.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-C5ZymWcx.js:
@firebase/auth/dist/esm/index-C5ZymWcx.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-C5ZymWcx.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-C5ZymWcx.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-C5ZymWcx.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-C5ZymWcx.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-C5ZymWcx.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-C5ZymWcx.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-C5ZymWcx.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2026 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/webchannel-wrapper/dist/bloom-blob/esm/bloom_blob_es2018.js:
  (** @license
  Copyright The Closure Library Authors.
  SPDX-License-Identifier: Apache-2.0
  *)
  (** @license
  
   Copyright The Closure Library Authors.
   SPDX-License-Identifier: Apache-2.0
  *)

@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
@firebase/firestore/dist/lite/index.browser.esm.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
  (**
   * Copyright 2021 M.Vokhmentsev
   *
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/lite/index.browser.esm.js:
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/lite/index.browser.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@scure/bip39/index.js:
  (*! scure-bip39 - MIT License (c) 2022 Patricio Palladino, Paul Miller (paulmillr.com) *)
*/
