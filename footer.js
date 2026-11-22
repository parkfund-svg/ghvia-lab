// 모든 페이지 공통 하단 — 사업자 정보는 여기 한 곳만 고치면 된다.
const MAIL_ORDER_NO = '제 2026-서울서초-3749 호';
const WADIZ_URL = ''; // 와디즈 프로젝트 주소가 나오면 넣기 — 비어 있으면 '오픈 예정'

document.querySelectorAll('[data-wadiz]').forEach((a) => {
  if (WADIZ_URL) {
    a.href = WADIZ_URL;
    a.target = '_blank';
    a.rel = 'noopener';
  } else {
    a.href = '#reward';
    a.classList.add('soon');
    if (a.dataset.wadiz === 'label') a.textContent = '와디즈 오픈 예정 — 알림 받기';
  }
});

const footer = document.getElementById('siteFooter');
if (footer) {
  footer.innerHTML = `
  <div class="container">
    <div class="links">
      <a href="terms.html">이용약관</a>
      <a href="privacy.html"><strong>개인정보처리방침</strong></a>
      <a href="refund.html">환불정책</a>
    </div>
    <div class="biz">
      <div><strong>지비아(GHVIA)</strong> · 퀀트라엑스(Quantrea-X)</div>
      <div>상호 (주)엠앤에이리더 · 대표 김은하 · 사업자등록번호 116-87-03680 · 통신판매업 ${MAIL_ORDER_NO}</div>
      <div>주소 서울특별시 서초구 서초중앙로 110, B1층 에이190호(서초동, 서초동 롯데캐슬메디치)</div>
      <div>TEL 02-522-1060 · FAX 02-6944-8260 · parkfund@naver.com</div>
    </div>
    <div class="risk">
      퀀트라엑스는 이용자가 직접 매매 전략을 만들고 과거 데이터로 검증·연습하는 소프트웨어입니다.
      투자 자문·종목 추천·자동 주문 서비스가 아니며, 과거 데이터 검증 결과는 미래 수익을 보장하지 않습니다.
      모든 투자 판단과 그 결과의 책임은 이용자 본인에게 있습니다.
    </div>
    <div style="margin-top:16px">© 2026 GHVIA. All rights reserved.</div>
  </div>`;
}
