// 출시 소식 받기 (11-28) — 서버 subscribeNews(quantrea-x-prod)에 저장. 명단은 지비아 관리자 페이지에서 본다.
(function () {
  const f = document.getElementById('newsForm');
  if (!f) return;
  const URL = 'https://asia-northeast3-quantrea-x-prod.cloudfunctions.net/subscribeNews';
  const msg = document.getElementById('newsMsg');
  const btn = document.getElementById('newsBtn');
  const say = (t, ok) => { msg.textContent = t; msg.className = 'news-msg ' + (ok ? 'ok' : 'err'); };
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('newsEmail').value.trim();
    if (!document.getElementById('newsAgree').checked) return say('수신 동의에 체크해 주세요.');
    btn.disabled = true; say('보내는 중…', true);
    try {
      const r = await fetch(URL, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: { email, consent: true, source: 'lab_site',
          consentText: document.querySelector('.news-agree span').textContent.trim() } }),
      });
      const j = await r.json();
      if (j.error) throw new Error(j.error.message);
      say(j.result && j.result.already ? '이미 신청하셨습니다. 소식이 생기면 알려 드릴게요.' : '신청되었습니다. 와디즈 오픈과 출시 소식을 보내 드릴게요.', true);
      f.reset();
    } catch (err) {
      say('신청하지 못했습니다. 잠시 뒤 다시 시도해 주세요. (' + err.message + ')');
    } finally { btn.disabled = false; }
  });
})();
