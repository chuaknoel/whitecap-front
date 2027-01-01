(() => {
  'use strict';
  const host = document.getElementById('machines');
  if (!host || host.querySelector('.hg-bays')) return;
  // Cockpit frames are art/gfNNb.png. Use ['*'] for all or ['18','07'] for selected frames.
  const sceneIds = ['*'];
  const units = [
    {
      id:'18', name:'해동청', height:'17.2', role:'범용 시제기', assignment:'제4혼성전대 배속 후보',
      alt:'청록색 흉갑과 왼팔의 분할 방패를 갖춘 해동청',
      radio:'갑판장, 방패 내립니다. 보트가 빠지면 손을 들어 주십시오.',
      task:'선단의 맨 앞에서 파도를 맞는다. 갑판이 기울면 한쪽 무릎을 꿇고 방패 가운데에 소총을 받친다.',
      kit:'왼팔의 방패가 중앙 레일을 따라 두 장으로 갈라진다. 등에는 짧은 추진 팩, 허리 양옆에는 진동검을 한 자루씩 찬다.',
      limit:'방패를 벌리면 바로 앞의 낮은 뱃전이 시야에서 사라진다. 작은 배가 다가올 때는 갑판원의 수신호를 살핀다.'
    },
    {
      id:'19', name:'홍여새', height:'16.5', role:'함상 근접전기', assignment:'외해 호위대 배속 후보',
      alt:'한쪽으로 뻗은 볏과 긴 진동도를 갖춘 홍여새',
      radio:'선교, 우현 난간에 줄 걸렸습니다. 제가 걷어 내겠습니다.',
      task:'두 배가 스칠 만큼 가까워지면 홍여새가 사이로 파고든다. 오른팔로 길을 열고 왼팔로 선교를 가린다.',
      kit:'낮게 깎은 오른쪽 어깨 아래로 외날 진동도를 뽑는다. 허리 뒤의 두 추진판과 따로 돌아가는 뒤꿈치로 방향을 틀 수 있다.',
      limit:'좁은 갑판에서는 긴 칼이 난간이나 밧줄에 걸린다. 발을 옮기기 전에 검 끝이 지나갈 자리부터 확인한다.'
    },
    {
      id:'21', name:'흰꼬리수리', height:'18.0', role:'방공 지휘기', assignment:'내만항무국 기함 배속 후보',
      alt:'어깨 뒤로 흰 방호판을 겹쳐 단 흰꼬리수리',
      radio:'좌현 한 면이 가렸습니다. 후미, 마지막 귀항음 다시 보내세요.',
      task:'불을 끈 배들이 밤바다를 건널 때 대열 한가운데 선다. 앞에서 놓친 표적을 뒤따르는 배에 넘겨준다.',
      kit:'등의 낮은 마스트에 네 방향을 보는 관측판이 달렸다. 양쪽 어깨 뒤로 두 장씩 접어 둔 방호판이 원호를 그리며 펼쳐진다.',
      limit:'방호판을 높이 세우면 마스트의 시야가 일부 가린다. 엄호를 받는 배가 방향을 바꿀 때마다 판의 각도도 다시 잡는다.'
    },
    {
      id:'23', name:'쇠부엉이', height:'17.6', role:'항만 방어기', assignment:'물비늘 군항 방위대 배속 후보',
      alt:'두 개의 둥근 조준 렌즈와 긴 포신이 보이는 쇠부엉이',
      radio:'관제실, 방파제 끝이 내려앉았습니다. 등대 쪽으로 두 걸음 옮깁니다.',
      task:'군항 바깥 방파제에서 마지막 수송선이 지날 때까지 입구를 지킨다. 밀려오는 파도에도 포구는 수평선에 머문다.',
      kit:'오른쪽 허리의 원호 레일로 전자기포를 앞으로 꺼낸다. 포의 무게를 골반이 받고 양손으로 방향을 맞춘다.',
      limit:'뒤꿈치 지지판 두 장을 내릴 단단한 바닥이 필요하다. 무너진 방파제에서는 자리를 옮기느라 엄호가 잠시 끊긴다.'
    },
    {
      id:'07', name:'두루미', height:'11', role:'이중 도선기', assignment:'조종사 해온', person:'haeon', pilot:'해온',
      alt:'등에 긴 백색 도선봉 두 개를 접은 두루미',
      radio:'오른쪽 봉만 열었습니다. 지휘관님, 저쪽에서 두 번 두드리는 소리 들리십니까?',
      task:'서로의 목소리가 닿지 않는 두 배 사이에 선다. 양쪽 회선을 열면 적의 무전도 아군의 목소리와 나란히 들린다.',
      kit:'왼쪽 어깨의 주황색 드럼에서 케이블을 풀고 등 뒤의 백색 도선봉 두 개를 벌린다. 해온의 조종석 뒤에는 보조석이 하나 더 있다.',
      limit:'왼쪽 봉이 휘어 지금은 오른쪽 회선만 쓸 수 있다. 두 번째 배와 연락하려면 봉을 고치거나 동료에게 중계를 부탁해야 한다.'
    },
    {
      id:'12', name:'칼새', height:'14.6', role:'고속 호송기', assignment:'조종사 소란', person:'soran', pilot:'소란',
      alt:'양쪽 어깨 뒤로 기다란 추진통이 뻗은 칼새',
      radio:'부표 하나 남았어. 맨 뒤에 오는 배한테 쓸게, 지휘관님.',
      task:'앞서가던 배가 시야에서 사라져도 마지막 배에 길이 남아야 한다. 소란은 선단 앞뒤를 오가며 대열의 빈틈을 메운다.',
      kit:'등에 달린 두 추진통으로 짧은 거리를 빠르게 좁힌다. 연막으로 선단을 가리고 허리의 견인 릴에서 부표를 풀어 길을 표시한다.',
      limit:'우현 추진통이 과열된다. 급가속을 이어 가면 정작 뒤처진 배를 마중 나갈 때 속력을 내기 어렵다.'
    },
    {
      id:'05', name:'물수리', height:'17.9', role:'중장갑 구난기', assignment:'조종사 다래', person:'darae', pilot:'다래',
      alt:'두꺼운 어깨 장갑과 정비용 보조팔을 갖춘 물수리',
      radio:'자석 붙었어. 다들 손 뗐지? 그럼 한 뼘만 들어 볼게.',
      task:'파도에 밀리는 장갑판을 붙잡고 부두까지 옮긴다. 다래는 끌어올린 기체에서 다시 쓸 수 있는 부품부터 골라낸다.',
      kit:'등에는 공구를 단 보조팔 네 개가 접혀 있다. 인양 전자석으로 물속의 철재를 건지고 이동식 선반으로 대체 부품을 깎는다.',
      limit:'이번 주 비어 있는 수리대는 한 자리다. 먼저 들어온 배를 뒤로 미루면 그 배가 맡았던 당직에도 구멍이 생긴다.'
    },
    {
      id:'16', name:'신천옹', height:'16.2', role:'항공 관제기', assignment:'조종사 모과', person:'mogwa', pilot:'모과',
      alt:'접이식 주익과 한쪽 눈의 관측경으로 식별하는 신천옹',
      radio:'두 시 방향, 흰물 끝에 배 한 척 보여요. 갑판 한쪽만 비워 두세요.',
      task:'선단의 눈이 되어 구름 아래를 돈다. 모과가 방향을 시계로 불러 주면 뒤따르는 배들이 동시에 뱃머리를 돌린다.',
      kit:'날개 밑에 무인 정찰기를 한 대씩 싣는다. 오른쪽 관자놀이의 관측경과 눈앞으로 내려오는 조준 바이저가 먼 수면을 살핀다.',
      limit:'양쪽 날개 끝을 펴려면 갑판을 비워야 한다. 바람이 거세면 정찰기를 먼저 띄워도 돌아올 자리를 확보하기 어렵다.'
    },
    {
      id:'09', name:'가마우지', height:'15.4', role:'잠항 정찰기', assignment:'조종사 은조', person:'eunjo', pilot:'은조',
      alt:'좁은 적색 센서와 밀폐식 관절을 갖춘 가마우지',
      radio:'추진기 껐어. 지금부터는 기다리는 값도 받아.',
      task:'침몰선 옆에 손을 짚고 물살이 바뀌기를 기다린다. 은조는 그 틈에 뒤따르는 배가 잡을 짧은 유도선을 놓는다.',
      kit:'두 겹의 압력 장갑 사이로 물이 빠진다. 귀 뒤의 음향 탐지판을 돌려 소리를 좇고 등과 종아리의 수중 추진기로 자세를 바꾼다.',
      limit:'추진기를 돌리면 가까운 물소리가 작은 신호를 덮는다. 귀를 기울이는 동안 기체는 조류를 따라 조금씩 밀린다.'
    },
    {
      id:'01', name:'왜가리', height:'15.8', role:'제식 양산기', assignment:'내만항무국 소속',
      alt:'직사각형 바이저와 흰 소매 장갑을 갖춘 왜가리',
      radio:'검문정, 앞배가 손 신호를 봤습니다. 다음 배는 정지선에서 대기.',
      task:'검문 부두의 정지선에 선다. 무전이 끊겨도 조타실에서 알아볼 수 있도록 손바닥을 크게 펴서 입항 순서를 알린다.',
      kit:'흰 팔뚝과 양 정강이에 같은 규격의 고정핀이 반복된다. 임무에 따라 등 뒤 레일에 장비를 바꿔 달 수 있다.',
      limit:'추진 팩과 임무 장비를 바꾸려면 정비대가 있는 부두로 돌아와야 한다. 출항할 때 고른 장비가 다음 교대까지 남는다.'
    }
  ];
  const code = u => 'GF-' + u.id;
  const hasScene = u => sceneIds.includes('*') || sceneIds.includes(u.id);
  const direction = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M5 2l6 6-6 6"/></svg>';
  host.setAttribute('aria-labelledby','hg-name');
  host.innerHTML = `
    <div class="eyebrow"><i></i> 물비늘 군항　/　기체 기록</div>
    <div class="hg-top">
      <h2 id="hg-name">기동장갑 격납고</h2>
      <div class="hg-seq">
        <button type="button" aria-label="이전 기체">${direction}</button>
        <span aria-hidden="true"><b id="hg-position"></b> / ${units.length}</span>
        <button type="button" aria-label="다음 기체">${direction}</button>
      </div>
    </div>
    <div class="hg-bays" role="tablist" aria-label="기동장갑 선택">
      ${units.map(u=>`<button type="button" role="tab" id="hg-tab-${u.id}" aria-controls="hg-file" tabindex="-1"><small>${code(u)}</small>${u.name}</button>`).join('')}
    </div>
    <div id="hg-file" role="tabpanel">
      <div class="hg-bar">
        <span id="hg-sel" aria-live="polite" aria-atomic="true"></span>
        <div class="hg-modes" role="group" aria-label="원화 선택" hidden>
          <button type="button">전신 설정화</button><button type="button">탑승 컷</button>
        </div>
      </div>
      <div class="hg-layout">
        <figure class="hg-plate">
          <a class="hg-art" target="_blank" rel="noopener">
            <span class="hg-view"></span>
            <span class="hg-zoom"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 6V1h5m4 0h5v5m0 4v5h-5m-4 0H1v-5"/></svg>원화 크게 보기</span>
          </a>
          <figcaption class="hg-log" hidden>
            <div class="hg-channel"><span>교신 기록</span><b></b></div>
            <blockquote></blockquote>
          </figcaption>
        </figure>
        <article class="hg-info"></article>
      </div>
    </div>
    <details class="hg-sheets" id="pilots">
      <summary>원화 모아 보기 <small>10기 · 20장</small></summary>
      <div class="hg-filter" role="group" aria-label="모아 볼 그림 선택">
        <button type="button" aria-pressed="true">탑승 컷 10장</button>
        <button type="button" aria-pressed="false">전신 설정화 10장</button>
      </div>
      <div class="hg-tiles"></div>
    </details>`;
  const el = s => host.querySelector(s);
  const buttons = s => [...host.querySelectorAll(s+' button')];
  const picks = buttons('.hg-bays'), modes = buttons('.hg-modes');
  const art = el('.hg-art'), view = el('.hg-view'), strip = el('.hg-bays');
  let active = -1, scene = false;
  function reveal(button) {
    const edge = strip.getBoundingClientRect(), box = button.getBoundingClientRect();
    if (box.left < edge.left) strip.scrollLeft += box.left - edge.left;
    if (box.right > edge.right) strip.scrollLeft += box.right - edge.right;
  }
  function select(index, wantScene, writeHash = false) {
    const i = (index + units.length) % units.length;
    const u = units[i], nextScene = wantScene && hasScene(u);
    const hash = '#gf'+u.id+(nextScene?'b':'');
    if (writeHash && location.hash !== hash) history.replaceState(history.state,'',hash);
    if (active === i && nextScene === scene) return;
    active = i;
    scene = nextScene;
    const label = code(u)+' '+u.name, title = scene?'탑승 컷':'전신 설정화';
    const pilot = u.pilot || (u.id==='01'?'당직 조종사':'시험 조종사');
    const url = 'art/' + hash.slice(1) + '.png';
    picks.forEach((b,j)=>{
      b.setAttribute('aria-selected',String(i===j));
      b.tabIndex = i===j ? 0 : -1;
    });
    reveal(picks[i]);
    el('#hg-file').setAttribute('aria-labelledby',picks[i].id);
    el('#hg-position').textContent = String(i+1).padStart(2,'0');
    el('#hg-sel').textContent = label + ' · ' + title;
    el('.hg-modes').hidden = !hasScene(u);
    modes.forEach((b,j)=>b.setAttribute('aria-pressed',String(Boolean(j)===scene)));
    el('.hg-layout').classList.toggle('hg-wide',scene);
    el('.hg-log').hidden = !scene;
    el('.hg-channel b').textContent = label+'　/　'+pilot;
    el('.hg-log blockquote').textContent = '“'+u.radio+'”';
    art.href = url;
    art.setAttribute('aria-label',label+' '+title+' 원화 크게 보기 (새 탭)');
    const img = document.createElement('img');
    img.alt = scene ? label+' 탑승 컷. 화면 한쪽은 조종석의 '+(u.pilot?pilot:'헬멧을 쓴 '+pilot)+', 대각선 너머는 기동 중인 '+u.name : u.alt;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.addEventListener('load',()=>img.classList.add('hg-ready'),{once:true});
    img.addEventListener('error',()=>{
      const message = document.createElement('span');
      message.className = 'hg-failed';
      message.textContent = '원화를 불러오지 못했습니다. 새 탭에서 다시 열어 보세요.';
      img.replaceWith(message);
    },{once:true});
    view.replaceChildren(img);
    img.src = url;
    el('.hg-info').innerHTML = `
      <div class="hg-type">${u.role}　/　전고 ${u.height}m</div>
      <h3>${u.name} <small>${code(u)}</small></h3>
      <div class="hg-crew">${u.assignment}</div>
      <p>${u.task}</p>
      <dl><dt>주요 장비</dt><dd>${u.kit}</dd><dt>현장 제약</dt><dd>${u.limit}</dd></dl>
      <div class="hg-links">
        <a class="under" href="wiki.html#${u.id==='07'?'crane':'gf'+u.id}">${u.name} 기체 기록</a>
        ${u.person?`<a class="under" href="wiki.html#${u.person}">${u.pilot} 인물 기록</a>`:''}
      </div>`;
  }
  picks.forEach((button,i)=>{
    button.addEventListener('click',()=>select(i,scene,true));
    button.addEventListener('keydown',event=>{
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const next = {ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:units.length-1}[event.key];
      if (!Number.isInteger(next)) return;
      event.preventDefault();
      select(next,scene,true);
      picks[active].focus({preventScroll:true});
    });
  });
  buttons('.hg-seq').forEach((button,i)=>button.addEventListener('click',()=>select(active+(i?1:-1),scene,true)));
  modes.forEach((button,i)=>button.addEventListener('click',()=>select(active,Boolean(i),true)));
  const sheets=el('.hg-sheets'), tiles=el('.hg-tiles'), tabs=buttons('.hg-filter');
  let sheetScene=true;
  function drawSheet(showCrew){
    sheetScene=showCrew;
    tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(showCrew === (i===0))));
    tiles.classList.toggle('hg-full',!showCrew);
    const subjects=units.slice().sort((a,b)=>Number(!!b.pilot)-Number(!!a.pilot));
    tiles.innerHTML=subjects.map(u=>{
      const pilot=u.pilot||(u.id==='01'?'당직 조종사':'시험 조종사');
      const token='gf'+u.id+(showCrew?'b':'');
      return '<a href="#'+token+'"><img src="art/'+token+'.png" width="'+(showCrew?1536:1122)+'" height="'+(showCrew?1024:1402)+'" alt="" loading="lazy" decoding="async"><span><small>'+code(u)+'</small> '+(showCrew?pilot+' × ':'')+u.name+'</span></a>';
    }).join('');
  }
  tabs.forEach((b,i)=>b.addEventListener('click',()=>drawSheet(i===0)));
  sheets.addEventListener('toggle',()=>{
    if(sheets.open&&!tiles.children.length)drawSheet(sheetScene);
    if(!sheets.open&&location.hash==='#pilots')history.replaceState(history.state,'','#gf'+units[active].id+(scene?'b':''));
  });
  tiles.addEventListener('click',event=>{
    const a=event.target.closest('a');
    if(a&&a.hash===location.hash)route();
  });
  function route() {
    if(location.hash==='#pilots'){
      if(active<0) select(units.findIndex(u=>u.id==='07'),true);
      sheets.open=true;
      if(!tiles.children.length||!sheetScene)drawSheet(true);
      sheets.scrollIntoView({block:'start',behavior:'instant'});
      return;
    }
    const match = /^#gf(\d{2})(b?)$/.exec(location.hash);
    const index = match ? units.findIndex(u=>u.id===match[1]) : -1;
    if (index < 0) {
      if (active < 0) select(0,false);
      return;
    }
    select(index,!!match[2]);
    host.scrollIntoView({block:'start',behavior:'instant'});
  }
  window.addEventListener('hashchange',route);
  route();
})();
