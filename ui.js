'use strict';
const $=s=>document.getElementById(s), data=window.ARTICLES, at=id=>data.find(a=>a.id===id);
if($('crewlist')){
 const crew=data.filter(a=>a.group==='인물');
 const lines=['“제 배는 아직 저 아래에 있습니다.”','“휴가도 작년 걸 복사해 주지.”','“고칠 수는 있어. 어느 배를 먼저 올릴까?”','“열두 시 쪽 하늘 좀 봐요. 편지 옵니다.”','“항로 하나에 얼마까지 쳐줄 건데?”','“명부에서 지우는 쪽에도 서명이 필요합니다.”'];
 function show(i){let a=crew[i];$('bio').innerHTML='<div class="eyebrow">'+a.tag+'</div><h3>'+a.title+'</h3><blockquote>'+lines[i]+'</blockquote><p>'+a.summary+'</p><a class="under" href="wiki.html#'+a.id+'">'+a.title+' 기록 열람</a>';
 Array.from($('crewlist').children).forEach((e,n)=>e.setAttribute('aria-pressed',n===i));}
 crew.forEach((a,i)=>{let b=document.createElement('button');b.innerHTML='<b>'+a.title+'</b><span>'+a.tag.split(' · ')[0]+'</span>';b.onclick=()=>show(i);$('crewlist').append(b)});show(0);
}
if($('list')){
 let group='',selected=()=>at(location.hash.slice(1))||at('command');const groups=[...new Set(data.map(a=>a.group))];
 const btns=(s,fn)=>{const b=document.createElement('button');b.textContent=s;b.onclick=fn;return b};
 for(let g of groups)$('filters').append(btns(g,()=>{group=group===g?'':g;render()}));
 const normalize=s=>s.toLowerCase().replace(/\s/g,'');
 function render(){const q=normalize($('query').value);const found=data.filter(a=>(!group||a.group===group)&&normalize([a.title,a.tag,a.summary,...a.sections.flat()].join(' ')).includes(q));
 for(let b of $('filters').children)b.setAttribute('aria-pressed',b.textContent===group);
 $('total').textContent=found.length?found.length+'개 문서':'일치하는 문서가 없습니다. 다른 단어나 분류를 선택해 보세요.';
 $('list').innerHTML=found.map(a=>'<a href="#'+a.id+'" '+(selected().id===a.id?'aria-current="page"':'')+'>'+a.title+'<small>'+a.group+'</small></a>').join('');
 }
 function loadPage(scroll){let a=selected();document.title=a.title+' | 백파전선 위키';$('page').innerHTML='<div class="eyebrow">'+a.group+'　/　'+a.tag+'</div><h2>'+a.title+'</h2><p class="lead">'+a.summary+'</p>'+'<details class="toc"><summary>문서 목차</summary>'+a.sections.map(([name],i)=>'<button type="button" data-to="sub'+i+'">'+name+'</button>').join('')+'</details>'+a.sections.map(([name,body],i)=>'<h3 id="sub'+i+'">'+name+'</h3><p>'+body+'</p>').join('')+'<h3 class="also">관련 문서</h3><div class="related">'+a.related.map(id=>'<a href="#'+id+'">'+at(id).title+'</a>').join('')+'</div><a class="under" href="#search">목록에서 다시 찾기</a>';render();if(scroll){$('page').focus({preventScroll:true});$('page').scrollIntoView({block:'start'})}}
 $('page').onclick=e=>{if(e.target.dataset.to)$(e.target.dataset.to).scrollIntoView({block:'start'})};$('search').onsubmit=e=>{e.preventDefault();$('list').querySelector('a')?.click()};$('query').oninput=render;$('reset').onclick=()=>{group='';$('query').value='';render();$('query').focus()};
 window.addEventListener('hashchange',()=>{if(location.hash==='#search'){$('query').focus();return}loadPage(true)});$('list').onclick=e=>{if(e.target.closest('a')?.hash===location.hash)loadPage(true)};loadPage(!!at(location.hash.slice(1)))
}
if(document.querySelector('.comic')){let io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)en.target.classList.add('seen')}),{threshold:.07});document.querySelectorAll('figure').forEach(f=>io.observe(f))}

