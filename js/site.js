// 日本語 / English の切りかえ（選んだ言語はこのブラウザに覚える）
{
  const root = document.documentElement;
  for (const b of document.querySelectorAll('.lang [data-set]')) {
    b.addEventListener('click', () => {
      const l = b.dataset.set;
      root.dataset.lang = l;
      root.lang = l;
      try { localStorage.setItem('ms.lang', l); } catch (_) {}
    });
  }
}
