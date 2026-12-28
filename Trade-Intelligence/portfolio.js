
const $=id=>document.getElementById(id),params=new URLSearchParams(location.search);
let zh=params.get("lang")==="zh"||(!params.has('lang')&&navigator.language.startsWith("zh")),y=1,p=0;
const T=(s)=>s.split('|')[+zh], inputs=Array.from({length:7},(_,i)=>$('f'+i));
function calculate(){
let [n,c,f,i,r,o,s]=inputs.map(el=>el.valueAsNumber),a=(n*c+f+i)*(1+r/100)+o,u=a/n,m=(s-u)*100/s;
let ok=inputs.every(el=>el.validity.valid)&&Number.isSafeInteger(n)&&Number.isFinite(a)&&Number.isFinite(u);
const usd=x=>x.toLocaleString('en-US',{style:'currency',currency:'USD'});
$('total').textContent=ok?usd(a):'—';$('unit').textContent=ok?usd(u):'—';$('margin').textContent=ok&&s&&Number.isFinite(m)?m.toFixed(2)+'%':'—';
$('err').textContent=!ok?T('Enter a positive whole quantity and nonnegative amounts.|请输入正整数数量和非负金额。'):!s?T('Margin is undefined at a zero sale price.|售价为零时无法计算毛利率。'):T('Illustrative only. Check local fees and tax rules.|仅供演示，请核实当地税费。')
}
function refresh(){
document.documentElement.lang=zh?'zh-CN':'en';$('lang').textContent=zh?'English':'简体中文';
document.querySelectorAll('[data-t]').forEach(e=>e.textContent=T(e.dataset.t));
let vals=[[ [0.91,8.33],[0.75,9.22] ],[ [17.03,10.17],[33.22,9.82] ]][p][y];
$('hs').textContent=(2024+y)+'   /   HS '+(p?'090240':'090230');
vals.forEach((v,j)=>{$('b'+j).style.width=(v*2.5)+'%';$('n'+j).textContent=v.toFixed(2)+'%';for(const k of ['p','y']){const on=(k==='p'?p:y)===j;$(k+j).classList.toggle('on',on);$(k+j).setAttribute('aria-pressed',on)}});
const lead=vals[0]>vals[1]?T('China|中国'):T('Singapore|新加坡'),gap=Math.abs(vals[0]-vals[1]).toFixed(2);
$('out').textContent=zh?'印度在'+lead+'的进口份额高出 '+gap+' 个百分点。切换包装规格，观察排名如何变化。':'India’s share is '+gap+' percentage points higher in '+lead+'. Switch pack size to see the ranking reverse.';
$('method').textContent=T('Imports from India ÷ imports from the world × 100, using the same market, product and year. Gaps use displayed rounded shares.|同一市场、产品与年份下，从印度进口金额 ÷ 从全球进口金额 × 100。差额按显示值计算。');calculate()
}
for(let j of [0,1]){$('p'+j).onclick=()=>{p=j;refresh()};$('y'+j).onclick=()=>{y=j;refresh()}}
$('lang').onclick=()=>{zh=!zh;history.replaceState(null,'','?lang='+(zh?'zh':'en')+location.hash);refresh()};
$('motion').onclick=()=>{let off=document.body.classList.toggle('paused');$('motion').textContent=off?'▶':'Ⅱ';$('motion').setAttribute('aria-label',off?'Play motion':'Pause motion')};
$('fields').oninput=calculate;$('reset').onclick=()=>{inputs.forEach(el=>el.value=el.defaultValue);calculate()};refresh()
$('loadapp').onclick=()=>{let f=document.createElement('iframe');f.title='Asia Trade Intelligence • Streamlit';f.src='https://asia-trade-intelligence.streamlit.app/?embed=true';f.style='display:block;width:100%;height:85vh;border:1px solid #dfe5df;margin-top:15px;border-radius:12px;background:white';$('viewer').replaceChildren(f);$('loadapp').style.display='none';f.scrollIntoView({block:'start'})}
