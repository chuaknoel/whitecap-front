'use strict';
const $=s=>document.getElementById(s), data=window.ARTICLES, at=id=>data.find(a=>a.id===(id==='gf07'?'crane':id));
const rosterArt={
 haeon:['“제 배는 아직 저 아래에 있습니다.”','왼쪽 관자놀이에 흰 머리칼 한 줄이 섞인 해온'],
 soran:['“휴가도 작년 걸 복사해 주지.”','탱자색 머플러를 두른 기함 대행 소란'],
 darae:['“고칠 수는 있어. 어느 배를 먼저 올릴까?”','노란 방수 앞치마를 입은 공작함 다래'],
 mogwa:['“열두 시 쪽 하늘 좀 봐요. 편지 옵니다.”','적갈색 머리에 안경을 쓴 수상기모함 모과'],
 eunjo:['“항로 하나에 얼마까지 쳐줄 건데?”','잿빛 머리를 땋은 물길조합의 은조'],
 yeonwoo:['“명부에서 지우는 쪽에도 서명이 필요합니다.”','내만항무국 감찰관 차연우'],
 photo:['“사진 한 장만 더 찍읍시다. 이번엔 사탕 다 드시고요.”','물비늘 군항의 사진사 백영길']
};
// Keep the published #crane link while using the same unit codes as the hangar.
const machineExamples={crane:'gf07',spar:'gf07',smoke:'gf12',feet:'gf05'};
const pilotUnits={haeon:'gf07',soran:'gf12',darae:'gf05',mogwa:'gf16',eunjo:'gf09'};
const unitCode=a=>machineExamples[a.id]||(/^gf\d{2}$/.test(a.id)?a.id:null);
function hangarLink(a){
 const id=pilotUnits[a.id]||unitCode(a);
 if(!id)return '';
 const unit=at(id),name=unit.title.split(' ')[1];
 const base='<a class="under" href="./#'+id+'">격납고에서 '+name+' 보기</a>';
 if(a!==unit&&!pilotUnits[a.id])return base;
 const person=Object.keys(pilotUnits).find(p=>pilotUnits[p]===id);
 const pilot=person?at(person).title:'조종사';
 const scene='<a class="under" href="index.html#'+id+'b">'+pilot+' × '+name+' 일러스트</a>';
 return a===unit?base+'<br>'+scene:scene;
}
function artLink(a){
 const portrait=rosterArt[a.id], id=portrait?a.id:unitCode(a);
 if(!id)return '';
 const caption=portrait?portrait[1]:at(id).title+' 전신 설정화',path='art/'+id+'.png';
 const fit=portrait?'':' style="object-fit:contain;object-position:center"';
 return '<figure class="fleet-art portrait-art"><a href="'+path+'" target="_blank" rel="noopener" aria-label="'+caption+' 원화 크게 보기 (새 창)"><img decoding="async" src="'+path+'" alt="'+caption+'"'+fit+'><span>원화 크게 보기</span></a></figure>';
}
// A portrait can be released later than its entry. Keep the text available.
document.addEventListener('error',event=>{
 if(event.target instanceof HTMLImageElement)event.target.closest('.fleet-art')?.remove();
},true);
if($('crewlist')){
 const crew=data.filter(a=>a.group==='인물');
 const heading=document.querySelector('#crew h2');
 if(heading&&heading.textContent==='한 부두, 여섯 사람'&&crew.length===7)heading.textContent='한 부두, 일곱 사람';
 $('crewlist').setAttribute('role','group');
 $('bio').setAttribute('aria-atomic','true');
 function show(i){let a=crew[i],line=rosterArt[a.id]?.[0];
 $('bio').innerHTML=artLink(a)+'<div class="bio-copy"><div class="eyebrow">'+a.tag+'</div><h3>'+a.title+'</h3>'+(line?'<blockquote>'+line+'</blockquote>':'')+'<p>'+a.summary+'</p><a class="under" href="wiki.html#'+a.id+'">'+a.title+' 기록 열람</a>'+(pilotUnits[a.id]?'<br>'+hangarLink(a):'')+'</div>';
 Array.from($('crewlist').children).forEach((e,n)=>e.setAttribute('aria-pressed',n===i));}
 crew.forEach((a,i)=>{let b=document.createElement('button');b.type='button';b.setAttribute('aria-controls','bio');b.innerHTML='<b>'+a.title+'</b><span>'+a.tag.split(' · ')[0]+'</span>';b.onclick=()=>show(i);$('crewlist').append(b)});show(0);
}
if($('list')){
 let group='',selected=()=>at(location.hash.slice(1))||at('command');const groups=[...new Set(data.map(a=>a.group))];
 const btns=(s,fn)=>{const b=document.createElement('button');b.textContent=s;b.onclick=fn;return b};
 for(let g of groups)$('filters').append(btns(g,()=>{group=group===g?'':g;render()}));
 const normalize=s=>s.toLowerCase().replace(/[\s-]/g,'');
 function render(){const q=normalize($('query').value);const found=data.filter(a=>(!group||a.group===group)&&normalize([a.title,a.tag,a.summary,...a.sections.flat()].join(' ')).includes(q));
 for(let b of $('filters').children)b.setAttribute('aria-pressed',b.textContent===group);
 $('total').textContent=found.length?found.length+'개 문서':'일치하는 문서가 없습니다. 다른 단어나 분류를 선택해 보세요.';
 $('list').innerHTML=found.map(a=>'<a href="#'+a.id+'" '+(selected().id===a.id?'aria-current="page"':'')+'>'+a.title+'<small>'+a.group+'</small></a>').join('');
 }
 function loadPage(scroll){let a=selected();document.title=a.title+' | 백파전선 위키';
 const intro='<div class="entry-copy"><div class="eyebrow">'+a.group+'　/　'+a.tag+'</div><h2>'+a.title+'</h2><p class="lead">'+a.summary+'</p>'+hangarLink(a)+'</div>';
 $('page').innerHTML='<div class="entry-heading">'+intro+artLink(a)+'</div><details class="toc"><summary>문서 목차</summary>'+a.sections.map(([name],i)=>'<button type="button" data-to="sub'+i+'">'+name+'</button>').join('')+'</details>'+a.sections.map(([name,body],i)=>'<h3 id="sub'+i+'">'+name+'</h3><p>'+body+'</p>').join('')+'<h3 class="also">관련 문서</h3><div class="related">'+a.related.map(id=>'<a href="#'+id+'">'+at(id).title+'</a>').join('')+'</div><a class="under" href="#search">목록에서 다시 찾기</a>';render();if(scroll){$('page').focus({preventScroll:true});$('page').scrollIntoView({block:'start'})}}
 $('page').onclick=e=>{if(e.target.dataset.to)$(e.target.dataset.to).scrollIntoView({block:'start'})};$('search').onsubmit=e=>{e.preventDefault();$('list').querySelector('a')?.click()};$('query').oninput=render;$('reset').onclick=()=>{group='';$('query').value='';render();$('query').focus()};
 window.addEventListener('hashchange',()=>{if(location.hash==='#search'){$('query').focus();return}loadPage(true)});$('list').onclick=e=>{if(e.target.closest('a')?.hash===location.hash)loadPage(true)};loadPage(!!at(location.hash.slice(1)))
}
if(document.querySelector('.comic')){let io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)en.target.classList.add('seen')}),{threshold:.07});document.querySelectorAll('figure').forEach(f=>io.observe(f))}

