window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }

document.addEventListener('DOMContentLoaded', () => {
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

    const legalTexts = {
        gizlilik: {
            title: 'Gizlilik Politikası',
            body: 'Nova Klima Antalya (NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON DANIŞMANLIK VE LİMİTED ŞİRKETİ), servis randevusu sırasında paylaştığınız bilgileri yalnızca teknik ekip yönlendirmesi ve servis kaydı için kullanır.'
        },
        kvkk: {
            title: 'KVKK Aydınlatma Metni',
            body: '6698 sayılı Kanun kapsamında telefon veya WhatsApp üzerinden paylaştığınız iletişim ve adres bilgileri yalnızca servis ve garanti süreçleri için işlenir. Bilgi ve silme talepleri için 0507 087 17 89 üzerinden ulaşabilirsiniz.'
        },
        cerez: {
            title: 'Çerez Politikası',
            body: 'Bu site performans ve ziyaretçi ölçümü amacıyla Google Analytics 4 çerezleri kullanır. Tarayıcı ayarlarınızdan çerezleri kapatabilirsiniz.'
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

    const serviceGroup = document.getElementById('serviceGroup');
    const qtyGroup = document.getElementById('qtyGroup');
    const districtEl = document.getElementById('klimaDistrict');
    const totalOut = document.getElementById('klimaTotal');
    const noteOut = document.getElementById('klimaDiscountNote');
    const btnWa = document.getElementById('btnKlimaWa');

    let unitPrice = 1850;
    let serviceLabel = 'İlaçlı Yıkama ve Bakım';
    let qty = 1;

    function updateTotal() {
        if (!totalOut) return;
        const discount = qty >= 3 ? 0.9 : qty === 2 ? 0.95 : 1.0;
        const total = Math.round(unitPrice * qty * discount);
        totalOut.textContent = total.toLocaleString('tr-TR') + ' TL';
        if (noteOut) {
            noteOut.textContent = qty >= 2
                ? `Çoklu cihaz indirimi uygulandı. KDV, koruma havuzu ve 1 yıl işçilik garantisi dahildir.`
                : `KDV, koruma havuzu ve 1 yıl işçilik garantisi dahildir.`;
        }
    }

    serviceGroup?.querySelectorAll('button').forEach((btn) => {
        btn.addEventListener('click', () => {
            serviceGroup.querySelectorAll('button').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            unitPrice = parseInt(btn.getAttribute('data-price'), 10) || 1850;
            serviceLabel = btn.getAttribute('data-label') || 'İlaçlı Yıkama ve Bakım';
            updateTotal();
        });
    });

    qtyGroup?.querySelectorAll('button').forEach((btn) => {
        btn.addEventListener('click', () => {
            qtyGroup.querySelectorAll('button').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            qty = parseInt(btn.getAttribute('data-qty'), 10) || 1;
            updateTotal();
        });
    });

    btnWa?.addEventListener('click', () => {
        const district = districtEl ? districtEl.value : 'Muratpaşa / Lara';
        const priceText = totalOut ? totalOut.textContent : '1.850 TL';
        const val = parseInt(priceText.replace(/\D/g, ''), 10) || 1850;
        gtag('event', 'generate_lead', {
            conversion_type: 'whatsapp_calculator',
            lead_category: 'Klima Servis',
            value: val,
            currency: 'TRY'
        });
        const msg = `Merhaba, Antalya klima servisi için randevu almak istiyorum.%0AHizmet: ${encodeURIComponent(serviceLabel)}%0ACihaz adedi: ${qty}%0Aİlçe: ${encodeURIComponent(district)}%0ATahmini tutar: ${encodeURIComponent(priceText)}`;
        window.open(`https://wa.me/905070871789?text=${msg}`, '_blank');
    });

    document.addEventListener('click', (event) => {
        const link = event.target.closest && event.target.closest('a[href^="tel:"], a[href*="wa.me/"]');
        if (!link) return;
        const isPhone = link.getAttribute('href').startsWith('tel:');
        gtag('event', isPhone ? 'contact_phone_click' : 'contact_whatsapp_click', {
            lead_category: isPhone ? 'Klima Telefon' : 'Klima WhatsApp',
            page_path: window.location.pathname,
            transport_type: 'beacon'
        });
    });

    updateTotal();
});
