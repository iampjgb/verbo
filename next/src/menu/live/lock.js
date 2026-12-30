// Made by next/tools/menu.mjs from the live app. Do not change this file: change the live app, then run the tool again.
export function lock({ window, localStorage }) {
// ---- app lock: hides Verbo until Face ID / fingerprint (a passkey with user verification), the backup passphrase or the recovery key. It hides the screen only; stored notes are not encrypted ----
(function(){
  var KEY='vblock-app', AWAY=300000, box=null, since=0, ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  var bio=ios?'Face ID':'fingerprint or face';
  function read(){ if (window.__side===2) return null; try { var v=localStorage.getItem(KEY); return v?JSON.parse(v):null; } catch (e) { return localStorage.getItem(KEY)?{}:null; } }
  function rand(n){ return crypto.getRandomValues(new Uint8Array(n)); }
  function b64(b){ return btoa(String.fromCharCode.apply(null,new Uint8Array(b))); }
  function un(t){ return Uint8Array.from(atob(t),function(c){return c.charCodeAt(0)}); }
  function hide(){ if (!box) return; box.remove(); box=null; since=0; document.body.inert=false; var s=document.querySelector('.sbs'); if (s) s.inert=false; }
  function el(tag,css,text){ var e=document.createElement(tag); if (css) e.style.cssText=css; if (text) e.textContent=text; return e; }
  function show(){
    if (box) return;
    var t=document.documentElement.getAttribute('data-vbt'), dark=t==='dark', bg=dark?'#121212':t==='white'?'#fff':t==='eink'?'#D3D4CF':'#FFFBF7', fg=dark?'#F2F2F2':'#222', acc=dark?'#FF8FAB':t==='eink'?'#262823':'#C93458', on=dark?'#121212':'#fff';
    var link='all:unset;box-sizing:border-box;cursor:pointer;min-height:44px;padding:0 16px;line-height:44px;font-weight:600;font-size:calc(15px*var(--ts,1));color:'+acc;
    var big='all:unset;box-sizing:border-box;cursor:pointer;min-height:50px;padding:0 30px;line-height:50px;border-radius:999px;font-weight:600;font-size:calc(16px*var(--ts,1));text-align:center;background:'+acc+';color:'+on;
    box=el('div','position:fixed;inset:0;z-index:2147483647;display:flex;flex-direction:column;align-items:center;gap:12px;padding:18vh 28px 28px;overflow:auto;text-align:center;font-family:-apple-system,BlinkMacSystemFont,Inter,system-ui,sans-serif;background:'+bg+';color:'+fg);
    box.id='vb-lock'; box.setAttribute('role','dialog'); box.setAttribute('aria-modal','true'); box.setAttribute('aria-label','Verbo is locked');
    box.innerHTML='<svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="'+acc+'" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';
    var h=el('div','font-size:calc(26px*var(--tb,1));font-weight:700','Verbo is locked'), sub=el('div','font-size:calc(15px*var(--ts,1));opacity:.7','Your notes are hidden until you unlock.');
    var go=el('button',big+';margin-top:18px','Unlock with '+bio), alt=el('button',link,'Use passphrase instead');
    var form=el('form','display:none;flex-direction:column;gap:10px;width:100%;max-width:320px');
    var inp=el('input','box-sizing:border-box;width:100%;min-height:48px;padding:0 14px;border-radius:12px;border:1px solid #888;font-size:calc(16px*var(--ts,1));background:transparent;color:inherit');
    inp.type='text'; inp.className='vb-secret'; inp.id='vb-lock-pw'; inp.setAttribute('aria-label','Passphrase or recovery key'); inp.placeholder='Passphrase or recovery key'; inp.autocomplete='off'; inp.autocapitalize='off'; inp.spellcheck=false;
    var seeL=el('label','display:flex;align-items:center;justify-content:center;gap:8px;min-height:44px;font-size:calc(14px*var(--ts,1))'), see=el('input'); see.type='checkbox'; see.onchange=function(){ window.vbMask(inp,!see.checked); }; seeL.appendChild(see); seeL.appendChild(document.createTextNode('Show what I type'));
    var sb=el('button',big,'Unlock'); sb.type='submit';
    form.appendChild(inp); form.appendChild(seeL); form.appendChild(sb);
    var err=el('div','font-size:calc(14px*var(--ts,1));min-height:20px;color:'+acc); err.setAttribute('role','alert');
    go.type=alt.type='button';
    var mine=box, busy=false;
    go.onclick=function(){ var c=read(); if (busy) return; busy=true; err.textContent='';
      Promise.resolve().then(function(){ return navigator.credentials.get({publicKey:{challenge:rand(32),allowCredentials:[{type:'public-key',id:un(c.id)}],userVerification:'required',timeout:60000}}); })
      .then(function(a){ if (!(new Uint8Array(a.response.authenticatorData)[32]&4)) throw 0; if (box===mine) hide(); })
      .catch(function(){ err.textContent='Not unlocked. Try again, or use your passphrase.'; }).then(function(){ busy=false; }); };
    alt.onclick=function(){ form.style.display='flex'; alt.style.display='none'; err.textContent=''; inp.focus(); };
    form.onsubmit=function(ev){ ev.preventDefault(); if (busy||!inp.value) return; if (!window.vbLockCheck) { err.textContent='Still opening. Try again in a moment.'; return; }
      busy=true; err.textContent=''; sb.textContent='Checking\u2026';
      window.vbLockCheck(inp.value).then(function(ok){ if (ok) { if (box===mine) hide(); } else err.textContent='That passphrase or key doesn\u2019t match.'; })
      .catch(function(){ err.textContent='Couldn\u2019t check it on this phone. Try '+bio+'.'; }).then(function(){ busy=false; sb.textContent='Unlock'; }); };
    [h,sub,go,alt,form,err].forEach(function(x){ box.appendChild(x); });
    try { if (document.activeElement) document.activeElement.blur(); } catch (e) {}
    document.body.inert=true; var s2=document.querySelector('.sbs'); if (s2) s2.inert=true; document.documentElement.appendChild(box);
  }
  // a browser that cannot mask a text box gets a real password box instead, so nothing is typed in the clear
  var css=!!(window.CSS&&CSS.supports&&CSS.supports('-webkit-text-security','disc'));
  window.vbMask=function(e,hide){ e.classList.toggle('vb-secret',hide); e.type=hide&&!css?'password':'text'; };
  if (!css) document.addEventListener('focusin',function(ev){ var e=ev.target; if (e.classList&&e.classList.contains('vb-secret')) e.type='password'; });
  window.VLOCK={ bio:bio, on:function(){ return !!read(); },
    can:function(){ return window.PublicKeyCredential&&PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable?PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable().catch(function(){return false}):Promise.resolve(false); },
    enable:function(){ return navigator.credentials.create({publicKey:{rp:{name:'Verbo'},user:{id:rand(16),name:'Verbo app lock',displayName:'Verbo app lock'},challenge:rand(32),pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'preferred'},attestation:'none',timeout:60000}}).then(function(c){ localStorage.setItem(KEY,JSON.stringify({id:b64(c.rawId)})); }); },
    disable:function(){ localStorage.removeItem(KEY); } };
  document.addEventListener('visibilitychange',function(){ if (document.visibilityState==='hidden') { if (!box) since=Date.now(); } else if (since&&Date.now()-since>=AWAY&&read()) show(); else since=0; });
  try { if (read()) show(); } catch (e) {}
})();
}
