// Change these two lines if Facebook changes the link again
const RAIJIN_FB_URL = 'https://www.facebook.com/people/Raijin-BJJ-Hanoi/61571395554069/';
const RAIJIN_MESSENGER_URL = 'https://m.me/61571395554069';

/* ==========================================================================
   Raijin BJJ Hanoi - Shared Footer Component (EN / VI)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const footerContainer = document.getElementById('site-footer');
    if (!footerContainer) return;

    const isVi = window.location.pathname.includes('/vi/');
    const inArticles = window.location.pathname.includes('/articles/');
    const langBase = inArticles ? '../' : '';

    footerContainer.innerHTML = isVi ? `
    <footer>
        <div class="container">
            <div class="footer-grid">
                <div class="footer-col">
                    <h4>Raijin BJJ Hà Nội</h4>
                    <p>Cộng đồng tập luyện Brazilian Jiu-Jitsu tại Tây Hồ, Hà Nội. Chào đón học viên ở mọi trình độ, từ người mới bắt đầu đến võ sinh nhiều kinh nghiệm.</p>
                </div>
                <div class="footer-col">
                    <h4>Liên kết nhanh</h4>
                    <ul>
                        <li><a href="${langBase}beginners.html">Người mới tập BJJ?</a></li>
                        <li><a href="${langBase}timetable.html">Lịch tập</a></li>
                        <li><a href="${langBase}visiting-hanoi.html">Khách tập lẻ (Drop-in)</a></li>
                        <li><a href="${langBase}visiting-hanoi.html#pricing">Học phí &amp; Bảng giá</a></li>
                        <li><a href="${langBase}articles.html">Bài viết</a></li>
                        <li><a href="${langBase}contact.html">Liên hệ &amp; Địa chỉ</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h4>Kết nối</h4>
                    <p><strong>Facebook:</strong> <a href="${RAIJIN_FB_URL}" target="_blank" rel="noopener" style="text-decoration: underline;">Raijin BJJ Hanoi</a></p>
                    <p><strong>Messenger:</strong> <a href="${RAIJIN_MESSENGER_URL}" target="_blank" rel="noopener" style="text-decoration: underline;">Nhắn tin qua Messenger</a></p>
                    <p><strong>Địa chỉ:</strong> <a href="https://www.google.com/maps/search/?api=1&query=Raijin+BJJ+Hanoi+88A+Ngo+374+Au+Co+Ha+Noi" target="_blank" rel="noopener" style="text-decoration: underline;">88A Ngõ 374 Âu Cơ, Tây Hồ</a></p>
                    <p><strong>Điện thoại:</strong> <a href="tel:+84393781127">0393 781 127</a></p>
                    <a href="https://bjjgym.com/gym/Raijin-BJJ-Hanoi-Hanoi-83a0225157279e1d" target="_blank" rel="noopener">
                    <img src="https://bjjgym.com/badge/83a0225157279e1d.svg" alt="Raijin BJJ Hanoi trên BJJGym" width="260"
                    height="56" style="max-width: 100%; height: auto;">
                    </a>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2027 Raijin BJJ Hanoi. Bảo lưu mọi quyền.</p>
                <p><a href="${langBase}privacy.html">Chính sách bảo mật</a> | <a href="${langBase}terms.html">Điều khoản sử dụng</a></p>
            </div>

        </div>
    </footer>
    ` : `
    <footer>
        <div class="container">
            <div class="footer-grid">
                <div class="footer-col">
                    <h4>Raijin BJJ Hanoi</h4>
                    <p>Brazilian Jiu-Jitsu training community located in Hanoi, Vietnam. Welcoming practitioners of all experience levels.</p>
                </div>
                <div class="footer-col">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><a href="${langBase}beginners.html">New to BJJ?</a></li>
                        <li><a href="${langBase}timetable.html">Timetable</a></li>
                        <li><a href="${langBase}visiting-hanoi.html">Visiting Hanoi</a></li>
                        <li><a href="${langBase}visiting-hanoi.html#pricing">Rates & Pricing</a></li>
                        <li><a href="${langBase}articles.html">Articles</a></li>
                        <li><a href="${langBase}contact.html">Contact Us</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h4>Connect</h4>
                    <p><strong>Facebook:</strong> <a href="${RAIJIN_FB_URL}" target="_blank" rel="noopener" style="text-decoration: underline;">Raijin BJJ Hanoi</a></p>
                    <p><strong>Messenger:</strong> <a href="${RAIJIN_MESSENGER_URL}" target="_blank" rel="noopener" style="text-decoration: underline;">Chat on Messenger</a></p>
                    <p><strong>Address:</strong> <a href="https://www.google.com/maps/search/?api=1&query=Raijin+BJJ+Hanoi+88A+Ngo+374+Au+Co+Ha+Noi" target="_blank" rel="noopener" style="text-decoration: underline;">88A Ngõ 374 Âu Cơ</a></p>
                    <p><strong>Phone:</strong> <a href="tel:+84393781127">0393 781 127</a></p>
                    <a href="https://bjjgym.com/gym/Raijin-BJJ-Hanoi-Hanoi-83a0225157279e1d" target="_blank" rel="noopener">
                    <img src="https://bjjgym.com/badge/83a0225157279e1d.svg" alt="Raijin BJJ Hanoi on BJJGym" width="260"
                    height="56" style="max-width: 100%; height: auto;">
                    </a>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2027 Raijin BJJ Hanoi. All rights reserved.</p>
                <p><a href="${langBase}privacy.html">Privacy Policy</a> | <a href="${langBase}terms.html">Terms of Use</a></p>
            </div>

        </div>
    </footer>    `;
    document.querySelectorAll('a[data-fb]').forEach(link => {
        link.href = RAIJIN_FB_URL;
    });
    document.querySelectorAll('a[data-messenger]').forEach(link => {
        link.href = RAIJIN_MESSENGER_URL;
    });

    document.addEventListener('click', (e) => {
        const copyBtn = e.target.closest('button[data-copy-address]');
        if (copyBtn) {
            const addr = copyBtn.getAttribute('data-copy-address');
            const okMsg = copyBtn.getAttribute('data-copy-success') || 'Copied!';
            const failMsg = copyBtn.getAttribute('data-copy-fail') || addr;
            const fallbackCopy = () => {
                try {
                    const ta = document.createElement('textarea');
                    ta.value = addr;
                    ta.setAttribute('readonly', '');
                    ta.style.position = 'fixed';
                    ta.style.opacity = '0';
                    document.body.appendChild(ta);
                    ta.select();
                    const ok = document.execCommand('copy');
                    document.body.removeChild(ta);
                    alert(ok ? okMsg : failMsg);
                } catch {
                    alert(failMsg);
                }
            };
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(addr)
                    .then(() => alert(okMsg))
                    .catch(fallbackCopy);
            } else {
                fallbackCopy();
            }
            return;
        }

        const link = e.target.closest('a[href]');
        if (!link || typeof gtag !== 'function') return;

        const href = link.getAttribute('href') || '';
        const params = { link_url: href, page_path: window.location.pathname };

        if (link.matches('a[data-messenger]') || href.startsWith('https://m.me/')) {
            gtag('event', 'messenger_click', params);
        } else if (link.matches('a[data-fb]') || href.includes('facebook.com/')) {
            gtag('event', 'facebook_click', params);
        } else if (href.startsWith('tel:')) {
            gtag('event', 'phone_click', params);
        } else if (href.includes('g.page/r/CTW7qJjCwsPbEBM/review')) {
            gtag('event', 'google_review_click', params);
        }
    });

});
