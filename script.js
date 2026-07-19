// =====================================================
// STELLA STARTER (script.js)
// 이 파일의 핵심은 딱 하나: ★ 스크롤 리빌(reveal) ★
// "요소가 화면에 들어오는 순간 .show를 붙인다"
// → 나머지(스르륵 효과)는 CSS의 .reveal / .reveal.show가 담당!
// =====================================================

// ---------- ★ 새 개념: IntersectionObserver ----------
// "감시원"이에요. 지정한 요소들이 화면(뷰포트)에 들어오는지
// 브라우저가 '알아서' 감시하다가, 들어오면 알려줍니다.
// (스크롤 이벤트로 매번 위치 계산하는 옛 방식보다 훨씬 가볍고 정확!)

const observer = new IntersectionObserver(
  (entries) => {
    // entries = 감시 중인 요소들의 '출입 보고서' 목록
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // 화면에 들어왔다! → CSS 애니메이션 발동 (classList — 익숙한 그것!)
        entry.target.classList.add("show");

        // 한 번 등장한 요소는 감시 해제 (다시 사라졌다 나타나지 않게)
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,   // 요소가 15% 이상 보이면 "들어왔다"로 판정
  }
);

// .reveal이 붙은 모든 요소를 감시원에게 등록
document.querySelectorAll(".reveal").forEach((el) => {
  observer.observe(el);
});

// =====================================================
// 보너스: 내비 링크의 부드러운 이동은 JS가 아니라
// CSS 한 줄(scroll-behavior: smooth)이 처리 중!
// "CSS로 되는 건 CSS로" 원칙, 기억나시죠? 😉
// =====================================================