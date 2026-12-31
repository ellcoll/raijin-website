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
                        <li><a href="beginners.html">Người mới tập BJJ?</a></li>
                        <li><a href="timetable.html">Lịch tập</a></li>
                        <li><a href="visiting-hanoi.html">Khách tập lẻ (Drop-in)</a></li>
                        <li><a href="visiting-hanoi.html#pricing">Học phí &amp; Bảng giá</a></li>
                        <li><a href="contact.html">Liên hệ &amp; Địa chỉ</a></li>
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
                <p>&copy; 2026 Raijin BJJ Hanoi. Bảo lưu mọi quyền.</p>
                <p><a href="privacy.html">Chính sách bảo mật</a> | <a href="terms.html">Điều khoản sử dụng</a></p>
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
                        <li><a href="beginners.html">New to BJJ?</a></li>
                        <li><a href="timetable.html">Timetable</a></li>
                        <li><a href="visiting-hanoi.html">Visiting Hanoi</a></li>
                        <li><a href="visiting-hanoi.html#pricing">Rates & Pricing</a></li>
                        <li><a href="contact.html">Contact Us</a></li>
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
                <p>&copy; 2026 Raijin BJJ Hanoi. All rights reserved.</p>
                <p><a href="privacy.html">Privacy Policy</a> | <a href="terms.html">Terms of Use</a></p>
            </div>

        </div>
    </footer>    `;
    document.querySelectorAll('a[data-fb]').forEach(link => {
        link.href = RAIJIN_FB_URL;
    });
    document.querySelectorAll('a[data-messenger]').forEach(link => {
        link.href = RAIJIN_MESSENGER_URL;
    });

});
