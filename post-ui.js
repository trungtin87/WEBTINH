(async function () {
  // 1. Gắn nút quay lại trang chủ nổi gọn gàng (tránh đè lên sticky top-nav nếu có)
  const backBtn = document.createElement('a');
  backBtn.href = './index.html';
  backBtn.innerHTML = '← Trang chủ';
  Object.assign(backBtn.style, {
    position: 'fixed', bottom: '20px', left: '20px', zIndex: '9999',
    background: 'rgba(20, 20, 20, 0.88)', color: '#fff',
    padding: '10px 18px', borderRadius: '99px', textDecoration: 'none',
    fontFamily: 'system-ui, sans-serif', fontSize: '14px', fontWeight: '600',
    backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.18)',
    boxShadow: '0 4px 16px rgba(0,0,0,0.25)'
  });
  document.body.appendChild(backBtn);

  // 2. Tải danh sách để lọc ra các bài viết liên quan ở cuối trang
  try {
    const res = await fetch('./posts.json?v=' + Date.now());
    const posts = await res.json();
    const currentFile = decodeURIComponent(location.pathname.split('/').pop());
    const currentCat = document.querySelector('meta[name="category"]')?.content?.trim();

    const others = posts.filter(p => !p.url.endsWith(currentFile));
    const sameCat = others.filter(p => currentCat && p.category === currentCat);
    const diffCat = others.filter(p => !currentCat || p.category !== currentCat);
    const related = [...sameCat, ...diffCat].slice(0, 8);

    if (related.length === 0) return;

    const section = document.createElement('section');
    section.innerHTML = `
      <style>
        .rel-wrap { max-width: 1100px; margin: 48px auto 0; padding: 32px 16px 72px; border-top: 1px solid rgba(128,128,128,0.25); font-family: system-ui, sans-serif; }
        .rel-heading { font-size: 1.2rem; font-weight: 700; margin: 0 0 18px; }
        .rel-grid { column-count: 4; column-gap: 14px; }
        @media (max-width: 800px) { .rel-grid { column-count: 2; column-gap: 10px; } }
        .rel-pin { break-inside: avoid; margin-bottom: 16px; display: block; text-decoration: none; color: inherit; }
        .rel-pin img { width: 100%; border-radius: 12px; display: block; }
        .rel-pin span { display: block; font-size: 0.88rem; font-weight: 600; margin-top: 6px; line-height: 1.35; }
      </style>
      <div class="rel-wrap">
        <h3 class="rel-heading">Khám phá thêm bài viết liên quan</h3>
        <div class="rel-grid">
          ${related.map(p => `
            <a class="rel-pin" href="${p.url}">
              ${p.cover ? `<img src="${p.cover}" alt="${p.title}" loading="lazy">` : ''}
              <span>${p.title}</span>
            </a>
          `).join('')}
        </div>
      </div>
    `;
    document.body.appendChild(section);
  } catch (e) {}
})();
