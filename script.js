document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Navbar Shadow on Scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');

    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // ปิดเมนูมือถืออัตโนมัติเมื่อคลิกลิงก์
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // 3. เลือกแพ็กเกจจากปุ่มกดแล้วส่งค่าไปที่ฟอร์มจองอัตโนมัติ
    const packageSelect = document.getElementById('packageSelect');
    const selectPackageButtons = document.querySelectorAll('.select-package-btn');

    selectPackageButtons.forEach(button => {
        button.addEventListener('click', () => {
            const selectedPackage = button.getAttribute('data-package');
            if (selectedPackage && packageSelect) {
                packageSelect.value = selectedPackage;
            }
        });
    });

    // 4. ตั้งค่าวันที่เริ่มต้นในฟอร์มไม่ให้เลือกวันที่ผ่านมาแล้ว
    const serviceDateInput = document.getElementById('serviceDate');
    if (serviceDateInput) {
        const today = new Date().toISOString().split('T')[0];
        serviceDateInput.setAttribute('min', today);
    }

    // 5. จัดการการส่งฟอร์มจองบริการ (Booking Form Submission)
    const bookingForm = document.getElementById('bookingForm');
    const formFeedback = document.getElementById('formFeedback');

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('customerName').value.trim();
            const phone = document.getElementById('customerPhone').value.trim();
            const pkg = packageSelect.value;
            const date = serviceDateInput.value;

            if (!name || !phone || !date) {
                formFeedback.style.color = '#EF4444';
                formFeedback.textContent = 'กรุณากรอกข้อมูลให้ครบถ้วน';
                return;
            }

            formFeedback.style.color = '#16A34A';
            formFeedback.textContent = `ขอบคุณคุณ ${name}! ระบบได้รับข้อมูลการจอง "${pkg}" วันที่ ${date} เรียบร้อยแล้ว เจ้าหน้าที่จะติดต่อกลับทางเบอร์ ${phone} โดยเร็วที่สุด`;

            bookingForm.reset();
        });
    }
});