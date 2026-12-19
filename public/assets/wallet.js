(function(){
'use strict';
var $=function(id){return document.getElementById(id)};
var content=$('walletContent'),gate=$('walletAuthGate'),toast=$('walletToast'),checkBtn=$('checkinBtn'),checkHint=$('checkinHint');
var toastTimer=0, walletData=null;
function showToast(msg){toast.textContent=msg;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(function(){toast.classList.remove('show')},2600)}
function fmt(n){return new Intl.NumberFormat('zh-CN').format(Number(n)||0)}
function dateTime(v){if(!v)return '—';var d=new Date(Number(v));if(!Number.isFinite(d.getTime()))return '—';return new Intl.DateTimeFormat('zh-CN',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).format(d)}
function escapeHtml(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function setAuth(logged){gate.hidden=logged;content.hidden=!logged}
function render(data){
walletData=data;var w=data.wallet||{};
$('coinBalance').textContent=fmt(w.balance);$('coinEarned').textContent=fmt(w.total_earned);$('coinSpent').textContent=fmt(w.total_spent);
$('coinUpdated').textContent=dateTime(w.updated_at);var state=window.NNMemberUI?window.NNMemberUI.getState():{};
$('walletUser').textContent=state.member?(state.member.display_name||state.member.username):'水友账户';
var list=Array.isArray(data.transactions)?data.transactions:[];
$('ledgerCount').textContent='最近 '+list.length+' 笔';
$('ledgerList').innerHTML=list.length?list.map(function(t){var plus=Number(t.delta)>=0;return '<div class="ledger-row"><span class="ledger-symbol '+(plus?'':'minus')+'">'+(plus?'＋':'－')+'</span><div class="ledger-main"><span class="ledger-title">'+escapeHtml(t.title||'积分变动')+'</span><span class="ledger-time">'+dateTime(t.created_at)+'</span></div><strong class="ledger-delta '+(plus?'':'minus')+'">'+(plus?'+':'')+fmt(t.delta)+' 牛币</strong></div>'}).join(''):'<div class="ledger-empty">还没有牛币收支记录，完成每日签到开启你的积分旅程。</div>';
if(data.daily_checkin_reward)document.querySelector('.checkin-reward strong').textContent='+'+fmt(data.daily_checkin_reward);
}
function load(){
return fetch('/api/member/wallet',{credentials:'same-origin',cache:'no-store'}).then(function(r){return r.json().then(function(d){return {ok:r.ok,data:d}})}).then(function(x){
if(!x.ok){if(x.data&&x.data.error==='请先登录水友账号'){setAuth(false);return null}throw new Error(x.data.error||'加载牛币账户失败')}
setAuth(true);render(x.data);return x.data;
}).catch(function(e){showToast(e.message||'网络开小差了');return null});
}
function claim(){
if(!checkBtn||checkBtn.disabled)return;checkBtn.disabled=true;checkBtn.textContent='正在记账…';
fetch('/api/member/wallet/checkin',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:'{}'}).then(function(r){return r.json().then(function(d){return {ok:r.ok,data:d}})}).then(function(x){if(!x.ok)throw new Error(x.data.error||'签到失败');showToast(x.data.message||'签到成功');checkHint.textContent=x.data.claimed?'今日奖励已到账，明天再来':'今天已经领取过啦';return load()}).catch(function(e){showToast(e.message||'签到失败')}).finally(function(){checkBtn.disabled=false;checkBtn.textContent='领取今日牛币'});
}
if(checkBtn)checkBtn.addEventListener('click',claim);
$('walletLoginBtn').addEventListener('click',function(){if(window.NNMemberUI)window.NNMemberUI.openModal('login')});
if(window.NNMemberUI){window.NNMemberUI.init({mount:'#memberNavSlot',onAuthChange:function(state){if(state&&state.logged_in)load();else setAuth(false)}}).then(function(state){if(state.logged_in)load();else setAuth(false)})}else{load()}
})();
