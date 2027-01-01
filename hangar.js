(() => {
  'use strict';
  const host = document.getElementById('machines');
  if (!host || host.querySelector('.hg-bays')) return;
  const units = [
    {
      id:'crane', label:'두루미', name:'GF-07 두루미', kind:'이중 도선기', pilot:'해온', person:'haeon',
      detail:'crane', read:'두루미 운용 기록',
      alt:'해온의 군청색 기동장갑 두루미. 왼쪽 어깨에 주황색 케이블 드럼을 달고 등에 백색 도선봉을 접었다.',
      task:'서로의 목소리가 닿지 않는 두 배 사이에 선다. 양쪽 회선을 열면 적의 무전도 아군의 목소리와 나란히 들린다.',
      kit:'전고 11m. 왼쪽 어깨의 주황색 드럼에서 케이블을 풀고, 등 뒤의 백색 도선봉 두 개를 벌려 배와 배를 잇는다.',
      limit:'왼쪽 봉이 휘었다. 지금은 오른쪽 회선 하나만 쓸 수 있다. 두 번째 배와 연락하려면 수리하거나 동료에게 중계를 부탁해야 한다.'
    },
    {
      id:'escort', label:'호송형', name:'고속 호송형', kind:'호송 · 엄호', pilot:'소란', person:'soran',
      detail:'smoke', read:'연막과 부표 기록',
      alt:'소란의 고속 호송형 기동장갑. 두 추진통과 연막 부표를 갖춘 호송 장비.',
      task:'앞서가던 배가 시야에서 사라져도 마지막 배에 길이 남아야 한다. 소란은 선단 앞뒤를 오가며 대열의 빈틈을 메운다.',
      kit:'추진통 두 개로 짧은 거리를 빠르게 좁힌다. 연막으로 선단의 움직임을 가리고 부표를 끌어 뒤따르는 배에 항로를 알린다.',
      limit:'우현 추진통이 과열된다. 급가속을 이어 가면 정작 뒤처진 배를 마중 나갈 때 속력을 내기 어렵다.'
    },
    {
      id:'salvage', label:'인양형', name:'인양형 갯발', kind:'구난 · 정비', pilot:'다래', person:'darae',
      detail:'hangar', read:'2번고 정비 기록',
      alt:'다래의 인양형 갯발. 인양 전자석과 이동식 선반을 갖춘 구난용 기동장갑.',
      task:'파도에 밀리는 장갑을 붙잡고 부두까지 옮긴다. 다래는 끌어올린 기체에서 다시 쓸 수 있는 부품부터 골라낸다.',
      kit:'인양 전자석으로 물속에 잠긴 철제 부품을 건지고, 이동식 선반을 이용해 손상된 부품에 맞는 대체품을 깎는다.',
      limit:'이번 주 비어 있는 수리대는 한 자리다. 먼저 들어온 배를 뒤로 미루면 그 배가 맡았던 당직에도 구멍이 생긴다.'
    }
  ];
  host.setAttribute('aria-labelledby','hg-name');
  host.innerHTML = `
    <div class="eyebrow"><i></i> 물비늘 군항　/　제4혼성전대</div>
    <div class="hg-top"><h2 id="hg-name">기동장갑 격납고</h2>
      <div class="hg-bays" role="group" aria-label="기동장갑 선택">
        ${units.map((u,i)=>`<button type="button" aria-pressed="${i===0}" aria-controls="hg-file">${u.label}</button>`).join('')}
      </div>
    </div>
    <div id="hg-file" class="hg-file" aria-live="polite" aria-atomic="true"></div>`;
  const file = host.querySelector('.hg-file');
  const picks = [...host.querySelectorAll('.hg-bays button')];
  let active = -1;
  function select(i) {
    if (i === active) return;
    active = i;
    const u = units[i], url = 'art/' + u.id + '.png';
    picks.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
    file.innerHTML = `
      <a class="hg-art" href="${url}" target="_blank" rel="noopener" aria-label="${u.name} 원화 크게 보기 (새 탭)">
        <span class="hg-view"><img alt="${u.alt}" loading="lazy" decoding="async"></span>
        <span class="hg-zoom"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 6V1h5m4 0h5v5m0 4v5h-5m-4 0H1v-5"/></svg>원화 크게 보기</span>
      </a>
      <div class="hg-info">
        <div class="hg-type">${u.kind}　/　조종사 ${u.pilot}</div>
        <h3>${u.name}</h3><p>${u.task}</p>
        <dl><dt>주요 장비</dt><dd>${u.kit}</dd><dt>현장 제약</dt><dd>${u.limit}</dd></dl>
        <div class="hg-links"><a class="under" href="wiki.html#${u.person}">${u.pilot} 인물 기록</a><a class="under" href="wiki.html#${u.detail}">${u.read}</a></div>
      </div>`;
    const img = file.querySelector('img');
    img.addEventListener('load', () => img.classList.add('hg-ready'), {once:true});
    img.addEventListener('error', () => {
      const message = document.createElement('span');
      message.className = 'hg-failed';
      message.textContent = '원화를 불러오지 못했습니다. 새 탭에서 다시 열어 보세요.';
      img.replaceWith(message);
    }, {once:true});
    img.src = url;
  }
  picks.forEach((b,i)=>b.addEventListener('click',()=>select(i)));
  select(0);
})();
