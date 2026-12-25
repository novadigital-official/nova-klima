/* ══════════════════════════════════════════════════════════════
   NOVA KLİMA SERVİSİ - INTERACTIVE LOGIC, UI & CONVERSION TRACKING
   ══════════════════════════════════════════════════════════════ */

window.dataLayer = window.dataLayer || [];
function gtag(){ window.dataLayer.push(arguments); }

document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Header Elevation
    const header = document.getElementById('siteHeader');
    if (header) {
        const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 16);
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // 2. Mobile Menu Drawer
    const navToggle = document.getElementById('navToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');
    if (navToggle && mobileDrawer) {
        navToggle.addEventListener('click', () => {
            const isOpen = mobileDrawer.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', String(isOpen));
            navToggle.innerHTML = isOpen
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';
        });
        mobileDrawer.querySelectorAll('a').forEach((a) => {
            a.addEventListener('click', () => {
                mobileDrawer.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
                navToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
            });
        });
    }

    // 3. FAQ Accordion
    document.querySelectorAll('.faq-item .faq-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.faq-item');
            const isOpen = item.classList.contains('open');
            document.querySelectorAll('.faq-item').forEach((el) => {
                el.classList.remove('open');
                el.querySelector('.faq-btn')?.setAttribute('aria-expanded', 'false');
            });
            if (!isOpen) {
                item.classList.add('open');
                btn.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // 4. Legal Modal
    const legalTexts = {
        gizlilik: {
            title: 'Gizlilik Politikası',
            body: 'Antalya\'da Klima Servisi (NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON DANIŞMANLIK VE LİMİTED ŞİRKETİ), servis randevusu ve arıza tespiti için paylaştığınız iletişim bilgilerini yalnızca hizmet sunumu amacıyla kullanır; üçüncü şahıslarla paylaşmaz.'
        },
        kvkk: {
            title: 'KVKK Aydınlatma Metni',
            body: '6698 sayılı KVKK uyarınca ilettiğiniz telefon ve adres bilgileri yalnızca klima bakım, gaz dolumu, montaj ve garanti belgesi süreçlerinde işlenir. Bilgi ve silme talepleri için 0507 087 17 89 üzerinden ulaşabilirsiniz.'
        },
        cerez: {
            title: 'Çerez Politikası',
            body: 'Bu web sitesi, site hızını ve kullanıcı deneyimini ölçmek amacıyla temel analiz çerezleri (Google Analytics 4) kullanır.'
        },
        sartlar: {
            title: 'Özel Servis Hizmet Şartları',
            body: 'Tüm işlemler önceden onaylanan fiyat üzerinden gerçekleştirilir ve parça-işçilik 1 yıl resmi servis garantimiz kapsamındadır. Firmamız bağımsız özel teknik servis olarak hizmet verir.'
        }
    };
    const legalModal = document.getElementById('legalModal');
    const legalTitle = document.getElementById('legalModalTitle');
    const legalBody = document.getElementById('legalModalBody');
    const legalClose = document.getElementById('legalClose');
    if (legalModal && legalTitle && legalBody) {
        document.querySelectorAll('.legal-btn').forEach((b) => {
            b.addEventListener('click', () => {
                const entry = legalTexts[b.getAttribute('data-legal')] || legalTexts.gizlilik;
                legalTitle.textContent = entry.title;
                legalBody.textContent = entry.body;
                legalModal.classList.add('open');
            });
        });
        legalClose?.addEventListener('click', () => legalModal.classList.remove('open'));
        legalModal.addEventListener('click', (e) => {
            if (e.target === legalModal) legalModal.classList.remove('open');
        });
    }

    // 5. Scroll Reveal
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && reveals.length) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        reveals.forEach((el) => io.observe(el));
    } else {
        reveals.forEach((el) => el.classList.add('is-visible'));
    }

    // 6. Calculator Logic
    const serviceType = document.getElementById('serviceType');
    const klimaBtu = document.getElementById('klimaBtu');
    const districtSelect = document.getElementById('districtSelect');
    const totalKlimaPrice = document.getElementById('totalKlimaPrice');
    const btnCallKlimaMaster = document.getElementById('btnCallKlimaMaster');

    const updateKlimaPrice = () => {
        if (!serviceType || !totalKlimaPrice) return;
        const baseOption = serviceType.options[serviceType.selectedIndex];
        let basePrice = parseInt(baseOption.getAttribute('data-price'), 10) || 1850;

        let btuFee = 0;
        const btuVal = klimaBtu?.value || '9000-12000';
        if (btuVal === '18000') btuFee = 250;
        else if (btuVal === '24000') btuFee = 400;
        else if (btuVal === 'ticari') btuFee = 800;

        let distFee = 0;
        const distVal = districtSelect?.value || 'muratpasa';
        if (distVal === 'dosemealti') distFee = 200;
        else if (distVal === 'diğer') distFee = 400;

        const totalPrice = basePrice + btuFee + distFee;
        totalKlimaPrice.textContent = `${totalPrice.toLocaleString('tr-TR')} TL`;
    };

    if (serviceType) serviceType.addEventListener('change', updateKlimaPrice);
    if (klimaBtu) klimaBtu.addEventListener('change', updateKlimaPrice);
    if (districtSelect) districtSelect.addEventListener('change', updateKlimaPrice);

    updateKlimaPrice();

    if (btnCallKlimaMaster) {
        btnCallKlimaMaster.addEventListener('click', () => {
            const servText = serviceType.options[serviceType.selectedIndex].text;
            const btuText = klimaBtu.options[klimaBtu.selectedIndex].text;
            const distText = districtSelect.options[districtSelect.selectedIndex].text;
            const finalPrice = totalKlimaPrice.textContent;

            const leadValue = parseInt(finalPrice.replace(/\D/g, ''), 10) || 1850;
            gtag('event', 'generate_lead', {
                conversion_type: 'whatsapp_klima_calc',
                service_type: servText,
                value: leadValue,
                currency: 'TRY'
            });
            if (typeof fbq === 'function') {
                fbq('track', 'Lead', { content_name: 'Klima Servis Teklifi', value: leadValue, currency: 'TRY' });
            }

            const message = `Merhaba, AntalyadaKlimaServisi.com.tr üzerinden ulaştım. Antalya klima servis talebim var:\n\n• Servis Türü: ${servText}\n• Kapasite: ${btuText}\n• Konum: ${distText}\n• Tahmini Ücret: ${finalPrice}\n\nEn kısa sürede usta yönlendirmenizi rica ederim.`;
            window.open(`https://wa.me/905070871789?text=${encodeURIComponent(message)}`, '_blank');
        });
    }

    // 7. Phone and WhatsApp link click tracking
    document.addEventListener('click', (event) => {
        const link = event.target.closest && event.target.closest('a[href^="tel:"], a[href*="wa.me/"]');
        if (!link) return;

        const isPhone = link.getAttribute('href').startsWith('tel:');
        gtag('event', isPhone ? 'contact_phone_click' : 'contact_whatsapp_click', {
            lead_category: isPhone ? 'Klima Telefon' : 'Klima WhatsApp',
            page_path: window.location.pathname,
            transport_type: 'beacon'
        });
        if (typeof fbq === 'function') {
            fbq('track', 'Contact', { content_name: isPhone ? 'Phone Call' : 'WhatsApp' });
        }
    });
});
