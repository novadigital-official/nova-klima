/* ══════════════════════════════════════════════════════════════
   NOVA KLİMA SERVİSİ - INTERACTIVE LOGIC, BENTO CALCULATOR & TRACKING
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
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && legalModal.classList.contains('open')) {
                legalModal.classList.remove('open');
            }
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
        }, { threshold: 0.1 });
        reveals.forEach((el) => io.observe(el));
    } else {
        reveals.forEach((el) => el.classList.add('is-visible'));
    }

    // 6. 2026 Bento Interactive Calculator
    const serviceBtns = document.querySelectorAll('.service-pill-btn');
    const btuBtns = document.querySelectorAll('.btu-pill-btn');
    const qtyMinus = document.getElementById('qtyMinus');
    const qtyPlus = document.getElementById('qtyPlus');
    const qtyValue = document.getElementById('qtyValue');
    const districtSelect = document.getElementById('districtSelect');

    const totalKlimaPrice = document.getElementById('totalKlimaPrice');
    const ticketService = document.getElementById('ticketService');
    const ticketSpec = document.getElementById('ticketSpec');
    const ticketDistrict = document.getElementById('ticketDistrict');
    const ticketNote = document.getElementById('ticketNote');
    const btnCallKlimaMaster = document.getElementById('btnCallKlimaMaster');

    const state = {
        serviceKey: 'bakim',
        serviceLabel: 'İlaçlı Yıkama & Bakım',
        basePrice: 1850,
        btuLabel: '9.000–12.000 BTU',
        btuFee: 0,
        qty: 1
    };

    const renderCalculator = () => {
        if (!totalKlimaPrice) return;

        const distOpt = districtSelect ? districtSelect.options[districtSelect.selectedIndex] : null;
        const distFee = distOpt ? (parseInt(distOpt.getAttribute('data-fee'), 10) || 0) : 0;
        const distEta = distOpt ? (distOpt.getAttribute('data-eta') || '~30 Dk') : '~30 Dk';
        const distName = distOpt ? distOpt.textContent.split('(')[0].trim() : 'Muratpaşa';

        // Arıza tespiti is a flat visit check per unit/visit without BTU surcharge
        const unitPrice = state.serviceKey === 'ariza'
            ? state.basePrice
            : (state.basePrice + state.btuFee);

        const total = (unitPrice * state.qty) + distFee;

        totalKlimaPrice.textContent = `${total.toLocaleString('tr-TR')} TL`;
        if (qtyValue) qtyValue.textContent = `${state.qty} Adet`;
        if (ticketService) ticketService.textContent = state.serviceLabel;
        if (ticketSpec) ticketSpec.textContent = `${state.btuLabel} × ${state.qty}`;
        if (ticketDistrict) ticketDistrict.textContent = `${distName} (${distEta})`;
        if (ticketNote) {
            ticketNote.innerHTML = state.serviceKey === 'ariza'
                ? '<i class="fa-solid fa-circle-check"></i> Onarım Onaylanırsa Tespit Bedeli Fiyattan Düşülür'
                : '<i class="fa-solid fa-circle-check"></i> Temiz Uygulama &amp; 1 Yıl Yazılı Garanti Dahil';
        }
    };

    if (serviceBtns.length) {
        serviceBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                serviceBtns.forEach((b) => {
                    b.classList.remove('active');
                    b.setAttribute('aria-pressed', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-pressed', 'true');
                state.serviceKey = btn.getAttribute('data-service') || 'bakim';
                state.serviceLabel = btn.getAttribute('data-label') || 'İlaçlı Yıkama & Bakım';
                state.basePrice = parseInt(btn.getAttribute('data-price'), 10) || 1850;
                renderCalculator();
            });
        });
    }

    if (btuBtns.length) {
        btuBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                btuBtns.forEach((b) => {
                    b.classList.remove('active');
                    b.setAttribute('aria-pressed', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-pressed', 'true');
                state.btuLabel = btn.getAttribute('data-btu') || '9.000–12.000 BTU';
                state.btuFee = parseInt(btn.getAttribute('data-fee'), 10) || 0;
                renderCalculator();
            });
        });
    }

    if (qtyMinus) {
        qtyMinus.addEventListener('click', () => {
            if (state.qty > 1) {
                state.qty -= 1;
                renderCalculator();
            }
        });
    }

    if (qtyPlus) {
        qtyPlus.addEventListener('click', () => {
            if (state.qty < 12) {
                state.qty += 1;
                renderCalculator();
            }
        });
    }

    if (districtSelect) {
        districtSelect.addEventListener('change', renderCalculator);
    }

    renderCalculator();

    if (btnCallKlimaMaster) {
        btnCallKlimaMaster.addEventListener('click', () => {
            const distOpt = districtSelect ? districtSelect.options[districtSelect.selectedIndex] : null;
            const distText = distOpt ? distOpt.textContent.trim() : 'Antalya';
            const finalPrice = totalKlimaPrice ? totalKlimaPrice.textContent : '1.850 TL';
            const leadValue = parseInt(finalPrice.replace(/\D/g, ''), 10) || 1850;

            gtag('event', 'generate_lead', {
                conversion_type: 'whatsapp_klima_calc',
                service_type: state.serviceLabel,
                value: leadValue,
                currency: 'TRY'
            });
            if (typeof fbq === 'function') {
                fbq('track', 'Lead', { content_name: 'Klima Servis Teklifi', value: leadValue, currency: 'TRY' });
            }

            const message = `Merhaba, AntalyadaKlimaServisi.com.tr üzerinden ulaştım. Antalya klima servis talebim var:\n\n• İşlem: ${state.serviceLabel}\n• Kapasite: ${state.btuLabel}\n• Adet: ${state.qty} Klima\n• İlçe: ${distText}\n• Tahmini Net Ücret: ${finalPrice}\n\nUygun ekip için randevu rica ederim.`;
            window.open(`https://wa.me/905070871789?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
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
