document.addEventListener('DOMContentLoaded', () => {
  // Custom Globe + Orbiting Airplane Cursor
  if (window.matchMedia('(any-pointer: fine)').matches) {
    const isSubPage = window.location.pathname.includes('/services/') || window.location.pathname.includes('/network/');
    const globeSrc = (isSubPage ? '../' : '') + 'images/sr-cargo-logistics-globe-cursor.png';
    const cursor = document.createElement('div');
    cursor.className = 'cargo-cursor';
    cursor.innerHTML = `
      <div style="position:relative;width:56px;height:56px;display:flex;align-items:center;justify-content:center;">
        <img src="${globeSrc}" alt="" style="width:34px;height:34px;border-radius:50%;object-fit:cover;display:block;pointer-events:none;box-shadow:0 0 14px rgba(0,149,217,0.75), 0 4px 12px rgba(34,27,122,0.55);" />
        <svg viewBox="0 0 56 56" width="56" height="56" aria-hidden="true" style="position:absolute;inset:0;overflow:visible;">
          <circle cx="28" cy="28" r="22" fill="none" stroke="#E31E24" stroke-width="1.8" stroke-dasharray="2.5 4.5" stroke-linecap="round" opacity="0.9" />
          <g class="cargo-cursor-orbit" style="transform-origin: 28px 28px;">
            <g transform="translate(28, 6) rotate(90) scale(0.88) translate(-12, -12)">
              <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" fill="#E31E24" stroke="#FFFFFF" stroke-width="1.2" stroke-linejoin="round" />
            </g>
          </g>
        </svg>
      </div>
    `;
    document.body.appendChild(cursor);

    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animateCursor() {
      curX += (mouseX - curX) * 0.22;
      curY += (mouseY - curY) * 0.22;
      cursor.style.left = curX + 'px';
      cursor.style.top = curY + 'px';
      requestAnimationFrame(animateCursor);
    }
    animateCursor();
  }

  // Main Nav Icons
  const navIcons = {
    'home': '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    'about us': '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',
    'our services': '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>',
    'global network': '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>',
    'our team': '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    'contact us': '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'
  };
  document.querySelectorAll('.desktop-nav .nav-link').forEach((link) => {
    const text = link.textContent.replace('▾', '').trim().toLowerCase();
    if (navIcons[text]) {
      const iconWrap = document.createElement('span');
      iconWrap.style.cssText = 'display:inline-flex;align-items:center;color:var(--orange);margin-right:4px;';
      iconWrap.innerHTML = navIcons[text];
      link.prepend(iconWrap);
    }
  });

  // Submenu Icons
  const submenuIcons = {
    'air freight': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>',
    'sea freight': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/><path d="M12 10v4"/><path d="M12 2v3"/></svg>',
    'road freight': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 17h4V5H2v12h3"/><path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>',
    'air cargo services': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>',
    'international cargo logistics': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>',
    'freight forwarding': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/><path d="M12 10v4"/><path d="M12 2v3"/></svg>',
    'import & export cargo support': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
    'cargo documentation assistance': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>',
    'global logistics coordination': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/></svg>',
    'live animal & pet cargo': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/></svg>',
    'flower & mango export': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7.5a4.5 4.5 0 1 1 4.5 4.5M12 7.5A4.5 4.5 0 1 0 7.5 12M12 7.5V9m-4.5 3a4.5 4.5 0 1 0 4.5 4.5M7.5 12H9m7.5 0a4.5 4.5 0 1 1-4.5 4.5m4.5-4.5H15m-3 4.5V15"/><circle cx="12" cy="12" r="2"/></svg>',
    'greece': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    'netherlands': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    'india': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    'hong kong': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    'china': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>'
  };
  document.querySelectorAll('.dropdown-item').forEach((item) => {
    const text = item.textContent.trim().toLowerCase();
    if (submenuIcons[text]) {
      const iconWrap = document.createElement('span');
      iconWrap.style.cssText = 'display:inline-flex;align-items:center;color:var(--orange);flex-shrink:0;';
      iconWrap.innerHTML = submenuIcons[text];
      item.prepend(iconWrap);
    }
  });

  // Footer List Airplane Icons
  document.querySelectorAll('.footer-links a').forEach((link) => {
    link.style.cssText = 'display:inline-flex;align-items:center;gap:8px;';
    const icon = document.createElement('span');
    icon.style.cssText = 'display:inline-flex;align-items:center;color:var(--orange);flex-shrink:0;';
    icon.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>';
    link.prepend(icon);
  });

  // Custom Flag Language Dropdown (triggers hidden Google Translate)
  const langDropdown = document.getElementById('custom-lang-dropdown');
  const langTrigger = document.getElementById('lang-trigger');
  const langCurrentFlag = document.getElementById('lang-current-flag');
  const langCurrentLabel = document.getElementById('lang-current-label');

  if (langDropdown && langTrigger) {
    const setActiveOptionUI = (lang) => {
      const opt = langDropdown.querySelector(`.lang-option[data-lang="${lang}"]`);
      if (opt) {
        const svg = opt.querySelector('svg');
        if (svg && langCurrentFlag) langCurrentFlag.innerHTML = svg.outerHTML;
        if (langCurrentLabel) langCurrentLabel.textContent = opt.textContent.trim();
      }
    };

    const savedLang = localStorage.getItem('sr_cargo_lang') || 'en';
    setActiveOptionUI(savedLang);

    langTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = langDropdown.classList.toggle('open');
      langTrigger.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('click', () => {
      langDropdown.classList.remove('open');
      langTrigger.setAttribute('aria-expanded', 'false');
    });

    langDropdown.querySelectorAll('.lang-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang');
        localStorage.setItem('sr_cargo_lang', lang);
        setActiveOptionUI(lang);
        langDropdown.classList.remove('open');
        if (typeof applyLanguage === 'function') {
          applyLanguage(lang);
        }
      });
    });
  }

  // Custom Whole-Website Language Translator
  const translations = {
      ta: {
        'Home': 'முகப்பு',
        'About Us': 'எங்களைப் பற்றி',
        'Our Services': 'எங்கள் சேவைகள்',
        'Global Network': 'உலகளாவிய வலையமைப்பு',
        'Our Team': 'எங்கள் குழு',
        'Contact Us': 'தொடர்பு கொள்ள',
        'Connecting Businesses Across Borders': 'எல்லைகளைக் கடந்து வணிகங்களை இணைக்கிறோம்',
        'Our Working Process': 'எங்கள் செயல்முறை',
        'Comprehensive Cargo & Logistics Solutions': 'முழுமையான சரக்கு மற்றும் தளவாட தீர்வுகள்',
        'Air Cargo Services': 'விமான சரக்கு சேவைகள்',
        'International Cargo Logistics': 'சர்வதேச சரக்கு தளவாடங்கள்',
        'Freight Forwarding': 'சரக்கு அனுப்புதல்',
        'Import & Export Cargo Support': 'இறக்குமதி & ஏற்றுமதி சரக்கு ஆதரவு',
        'Cargo Documentation Assistance': 'சரக்கு ஆவண உதவி',
        'Global Logistics Coordination': 'உலகளாவிய தளவாட ஒருங்கிணைப்பு',
        'Live Animal & Pet Cargo': 'உயிருள்ள விலங்குகள் & செல்லப்பிராணி சரக்கு',
        'Your Cargo Matters. Let\'s Move It Forward.': 'உங்கள் சரக்கு முக்கியமானது. அதை முன்னோக்கி கொண்டு செல்வோம்.',
        'Quick Links': 'விரைவு இணைப்புகள்',
        'Contact Information': 'தொடர்பு விவரங்கள்',
        'Send an Enquiry': 'விசாரணை அனுப்பவும்',
        'Send Enquiry': 'விசாரணை அனுப்பு',
        'Enquiry & Consultation': 'விசாரணை & ஆலோசனை',
        'Cargo & Route Planning': 'சரக்கு & வழித்தட திட்டமிடல்',
        'Documentation Support': 'ஆவண ஆதரவு',
        'Coordination & Delivery': 'ஒருங்கிணைப்பு & விநியோகம்',
        'Discover Our Company': 'எங்கள் நிறுவனத்தை அறிய',
        'Contact Our Team': 'எங்கள் குழுவை தொடர்பு கொள்ள',
        'Learn More': 'மேலும் அறிய',
        'A structured, customer-focused approach to coordinating your cargo from initial enquiry to final delivery.': 'ஆரம்ப விசாரணை முதல் இறுதி விநியோகம் வரை உங்கள் சரக்குகளை ஒருங்கிணைக்கும் வாடிக்கையாளர் மைய அணுகுமுறை.',
        'Explore our proposed range of cargo and logistics support services.': 'எங்கள் சரக்கு மற்றும் தளவாட ஆதரவு சேவைகளை ஆராயுங்கள்.',
        'Looking for professional cargo and logistics support? Get in touch with our team to discuss your requirements.': 'தொழில்முறை சரக்கு மற்றும் தளவாட ஆதரவு தேவையா? உங்கள் தேவைகளைப் பற்றி பேச எங்கள் குழுவைத் தொடர்பு கொள்ளுங்கள்.',
        'SR Caargo Logistics is a group of Marinair Cargo Services, established in 1998. We are committed to providing professional cargo and logistics support, connecting customers and business partners across international markets with dependable coordination and attentive service.': 'SR Caargo Logistics என்பது 1998 இல் நிறுவப்பட்ட Marinair Cargo Services குழுமத்தின் ஒரு பிரிவாகும். நம்பகமான ஒருங்கிணைப்பு மற்றும் அக்கறையான சேவையுடன் சர்வதேச சந்தைகளில் உள்ள வாடிக்கையாளர்களையும் வணிக கூட்டாளர்களையும் இணைத்து தொழில்முறை சரக்கு மற்றும் தளவாட ஆதரவை வழங்க நாங்கள் உறுதிபூண்டுள்ளோம்.',
        'With a strong presence across major Indian commercial and port cities—including Chennai, Mumbai, New Delhi, Kolkata, Tuticorin, Bangalore, Tirupur, and Mundra—alongside international connections in Greece, Hong Kong, and the Netherlands, we support businesses in managing their cross-border cargo requirements smoothly.': 'சென்னை, மும்பை, புது தில்லி, கொல்கத்தா, தூத்துக்குடி, பெங்களூரு, திருப்பூர் மற்றும் முந்த்ரா உள்ளிட்ட முக்கிய இந்திய வணிக மற்றும் துறைமுக நகரங்களில் வலுவான இருப்போடு, கிரீஸ், ஹாங்காங் மற்றும் நெதர்லாந்து ஆகிய நாடுகளில் உள்ள சர்வதேச தொடர்புகளுடன், வணிகங்களின் எல்லை தாண்டிய சரக்கு தேவைகளை சுமூகமாக நிர்வகிக்க நாங்கள் உதவுகிறோம்.',
        'Our focus is on customer satisfaction, reliable coordination, and efficient cargo services—guided by our enduring commitment: We Care For Your Cargo.': 'வாடிக்கையாளர் திருப்தி, நம்பகமான ஒருங்கிணைப்பு மற்றும் திறமையான சரக்கு சேவைகள் ஆகியவற்றில் எங்கள் கவனம் உள்ளது — எங்கள் நீடித்த அர்ப்பணிப்பான "We Care For Your Cargo" என்பதன் வழிகாட்டுதலுடன்.',
        'Since 1998': '1998 முதல்',
        'Marinair Cargo Services': 'மெரினேர் கார்கோ சர்வீசஸ்',
        'Global Reach': 'உலகளாவிய இணைப்பு',
        'India & international hubs': 'இந்தியா & சர்வதேச மையங்கள்',
        'Share your origin, destination, and cargo requirements with our coordination team.': 'உங்கள் புறப்படும் இடம், சேரும் இடம் மற்றும் சரக்கு தேவைகளை எங்கள் ஒருங்கிணைப்பு குழுவுடன் பகிரவும்.',
        'We coordinate suitable air, sea, or multimodal forwarding options aligned with your schedule.': 'உங்கள் அட்டவணைக்கு ஏற்ப பொருத்தமான விமான, கடல் அல்லது பல்துறை சரக்கு அனுப்புதல் விருப்பங்களை நாங்கள் ஒருங்கிணைக்கிறோம்.',
        'Careful assistance with cargo paperwork and timely document sharing across parties.': 'சரக்கு ஆவணங்களில் கவனமான உதவி மற்றும் சம்பந்தப்பட்ட தரப்பினருக்கு சரியான நேரத்தில் ஆவணப் பகிர்வு.',
        'Consistent status updates and reliable follow-through until your cargo reaches its destination.': 'உங்கள் சரக்கு சேரும் இடத்தை அடையும் வரை தொடர்ச்சியான நிலை அறிவிப்புகள் மற்றும் நம்பகமான பின்தொடர்தல்.',
        'Proposed air cargo coordination and support for time-sensitive international air freight requirements.': 'நேர முக்கியத்துவம் வாய்ந்த சர்வதேச விமான சரக்கு தேவைகளுக்கான விமான சரக்கு ஒருங்கிணைப்பு மற்றும் ஆதரவு.',
        'Proposed international cargo coordination and logistics support for businesses operating across borders.': 'எல்லைகளைக் கடந்து செயல்படும் வணிகங்களுக்கான சர்வதேச சரக்கு ஒருங்கிணைப்பு மற்றும் தளவாட ஆதரவு.',
        'Proposed freight forwarding support for coordinating commercial cargo transportation requirements.': 'வணிக சரக்கு போக்குவரத்து தேவைகளை ஒருங்கிணைப்பதற்கான சரக்கு அனுப்புதல் ஆதரவு.',
        'Proposed import and export cargo coordination assistance for businesses engaged in international trade.': 'சர்வதேச வர்த்தகத்தில் ஈடுபட்டுள்ள வணிகங்களுக்கான இறக்குமதி மற்றும் ஏற்றுமதி சரக்கு ஒருங்கிணைப்பு உதவி.',
        'Proposed assistance with cargo-related documentation and coordination for international shipments.': 'சர்வதேச சரக்குகளுக்கான ஆவணங்கள் மற்றும் ஒருங்கிணைப்பு உதவி.',
        'Proposed coordination between customers, business partners, and international logistics locations.': 'வாடிக்கையாளர்கள், வணிக கூட்டாளர்கள் மற்றும் சர்வதேச தளவாட இடங்களுக்கு இடையிலான ஒருங்கிணைப்பு.',
        'Dedicated coordination and care for international live animal and pet cargo transportation requirements.': 'சர்வதேச உயிருள்ள விலங்குகள் மற்றும் செல்லப்பிராணி சரக்கு போக்குவரத்து தேவைகளுக்கான பிரத்யேக ஒருங்கிணைப்பு மற்றும் பராமரிப்பு.',
        'Established 1998': '1998 இல் நிறுவப்பட்டது',
        'How We Work': 'நாங்கள் செயல்படும் விதம்',
        '01 • AIR FREIGHT': '01 • விமான சரக்கு',
        '02 • GLOBAL LOGISTICS': '02 • உலகளாவிய தளவாடங்கள்',
        '03 • FORWARDING': '03 • சரக்கு அனுப்புதல்',
        '04 • TRADE SUPPORT': '04 • வர்த்தக ஆதரவு',
        '05 • DOCUMENTATION': '05 • ஆவணங்கள்',
        '06 • COORDINATION': '06 • ஒருங்கிணைப்பு',
        '07 • LIVE ANIMALS': '07 • உயிருள்ள விலங்குகள்',
        'We Care For Your Cargo': 'உங்கள் சரக்கை நாங்கள் கவனிக்கிறோம்',
        'We Care For Your Cargo.': 'உங்கள் சரக்கை நாங்கள் கவனிக்கிறோம்.',
        'Connecting businesses across India and international markets with reliable cargo, freight forwarding, and logistics coordination.': 'நம்பகமான சரக்கு, சரக்கு அனுப்புதல் மற்றும் தளவாட ஒருங்கிணைப்பு மூலம் இந்தியா மற்றும் சர்வதேச சந்தைகளில் உள்ள வணிகங்களை இணைக்கிறோம்.',
        '© 2026 SR CAARGO LOGISTICS. All rights reserved.': '© 2026 SR CAARGO LOGISTICS. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
        'A Group of Marinair Cargo Services | Since 1998': 'Marinair Cargo Services குழுமம் | 1998 முதல்',
        'SR CAARGO LOGISTICS': 'SR கார்கோ லாஜிஸ்டிக்ஸ்',
        '501, M.K.N. Road, D.No.10,': '501, M.K.N. சாலை, எண்.10,',
        'Alonkar Anugraha Building,': 'அலங்கார் அனுக்கிரஹா கட்டிடம்,',
        'Alandur, Chennai – 600016, India.': 'ஆலந்தூர், சென்னை – 600016, இந்தியா.',
        '501, M.K.N. Road, Alandur, Chennai – 600016, India': '501, M.K.N. சாலை, ஆலந்தூர், சென்னை – 600016, இந்தியா'
      },
      hi: {
        'Home': 'होम',
        'About Us': 'हमारे बारे में',
        'Our Services': 'हमारी सेवाएं',
        'Global Network': 'वैश्विक नेटवर्क',
        'Contact Us': 'संपर्क करें',
        'Connecting Businesses Across Borders': 'सीमाओं के पार व्यवसायों को जोड़ना',
        'Our Working Process': 'हमारी कार्य प्रक्रिया',
        'Comprehensive Cargo & Logistics Solutions': 'व्यापक कार्गो और लॉजिस्टिक्स समाधान',
        'Air Cargo Services': 'एयर कार्गो सेवाएं',
        'International Cargo Logistics': 'अंतर्राष्ट्रीय कार्गो लॉजिस्टिक्स',
        'Freight Forwarding': 'फ्रेट फॉरवर्डिंग',
        'Import & Export Cargo Support': 'आयात और निर्यात कार्गो सहायता',
        'Cargo Documentation Assistance': 'कार्गो दस्तावेज़ीकरण सहायता',
        'Global Logistics Coordination': 'वैश्विक लॉजिस्टिक्स समन्वय',
        'Live Animal & Pet Cargo': 'जीवित पशु और पालतू जानवर कार्गो',
        'Your Cargo Matters. Let\'s Move It Forward.': 'आपका कार्गो मायने रखता है। आइए इसे आगे बढ़ाएं।',
        'Quick Links': 'त्वरित लिंक',
        'Contact Information': 'संपर्क जानकारी',
        'Send an Enquiry': 'पूछताछ भेजें',
        'Send Enquiry': 'पूछताछ भेजें',
        'Enquiry & Consultation': 'पूछताछ और परामर्श',
        'Cargo & Route Planning': 'कार्गो और मार्ग योजना',
        'Documentation Support': 'दस्तावेज़ीकरण सहायता',
        'Coordination & Delivery': 'समन्वय और डिलीवरी',
        'Discover Our Company': 'हमारी कंपनी के बारे में जानें',
        'Contact Our Team': 'हमारी टीम से संपर्क करें',
        'Learn More': 'और जानें',
        'A structured, customer-focused approach to coordinating your cargo from initial enquiry to final delivery.': 'प्रारंभिक पूछताछ से अंतिम डिलीवरी तक आपके कार्गो के समन्वय के लिए एक व्यवस्थित, ग्राहक-केंद्रित दृष्टिकोण।',
        'Explore our proposed range of cargo and logistics support services.': 'हमारी कार्गो और लॉजिस्टिक्स सहायता सेवाओं की श्रृंखला देखें।',
        'Looking for professional cargo and logistics support? Get in touch with our team to discuss your requirements.': 'पेशेवर कार्गो और लॉजिस्टिक्स सहायता की तलाश है? अपनी आवश्यकताओं पर चर्चा करने के लिए हमारी टीम से संपर्क करें।',
        'SR Caargo Logistics is a group of Marinair Cargo Services, established in 1998. We are committed to providing professional cargo and logistics support, connecting customers and business partners across international markets with dependable coordination and attentive service.': 'SR Caargo Logistics 1998 में स्थापित Marinair Cargo Services का एक समूह है। हम भरोसेमंद समन्वय और चौकस सेवा के साथ अंतर्राष्ट्रीय बाजारों में ग्राहकों और व्यावसायिक भागीदारों को जोड़ते हुए पेशेवर कार्गो और लॉजिस्टिक्स सहायता प्रदान करने के लिए प्रतिबद्ध हैं।',
        'With a strong presence across major Indian commercial and port cities—including Chennai, Mumbai, New Delhi, Kolkata, Tuticorin, Bangalore, Tirupur, and Mundra—alongside international connections in Greece, Hong Kong, and the Netherlands, we support businesses in managing their cross-border cargo requirements smoothly.': 'चेन्नई, मुंबई, नई दिल्ली, कोलकाता, तूतीकोरिन, बैंगलोर, तिरुपुर और मुंद्रा सहित प्रमुख भारतीय वाणिज्यिक और बंदरगाह शहरों में मजबूत उपस्थिति के साथ-साथ ग्रीस, हांगकांग और नीदरलैंड में अंतर्राष्ट्रीय संपर्कों के साथ, हम व्यवसायों को उनकी सीमा पार कार्गो आवश्यकताओं को सुचारू रूप से प्रबंधित करने में सहायता करते हैं।',
        'Our focus is on customer satisfaction, reliable coordination, and efficient cargo services—guided by our enduring commitment: We Care For Your Cargo.': 'हमारा ध्यान ग्राहक संतुष्टि, विश्वसनीय समन्वय और कुशल कार्गो सेवाओं पर है — जो हमारी स्थायी प्रतिबद्धता: We Care For Your Cargo से प्रेरित है।',
        'Since 1998': '1998 से',
        'Marinair Cargo Services': 'मेरिनएयर कार्गो सर्विसेज',
        'Global Reach': 'वैश्विक पहुंच',
        'India & international hubs': 'भारत और अंतर्राष्ट्रीय केंद्र',
        'Share your origin, destination, and cargo requirements with our coordination team.': 'हमारी समन्वय टीम के साथ अपना मूल स्थान, गंतव्य और कार्गो आवश्यकताएं साझा करें।',
        'We coordinate suitable air, sea, or multimodal forwarding options aligned with your schedule.': 'हम आपके शेड्यूल के अनुरूप उपयुक्त हवाई, समुद्री या मल्टीमॉडल फॉरवर्डिंग विकल्पों का समन्वय करते हैं।',
        'Careful assistance with cargo paperwork and timely document sharing across parties.': 'कार्गो कागजी कार्रवाई में सावधानीपूर्वक सहायता और सभी पक्षों के बीच समय पर दस्तावेज़ साझा करना।',
        'Consistent status updates and reliable follow-through until your cargo reaches its destination.': 'जब तक आपका कार्गो अपने गंतव्य तक नहीं पहुंच जाता, तब तक लगातार स्थिति अपडेट और विश्वसनीय फॉलो-अप।',
        'Proposed air cargo coordination and support for time-sensitive international air freight requirements.': 'समय-संवेदनशील अंतर्राष्ट्रीय हवाई माल ढुलाई आवश्यकताओं के लिए एयर कार्गो समन्वय और सहायता।',
        'Proposed international cargo coordination and logistics support for businesses operating across borders.': 'सीमाओं के पार काम करने वाले व्यवसायों के लिए अंतर्राष्ट्रीय कार्गो समन्वय और लॉजिस्टिक्स सहायता।',
        'Proposed freight forwarding support for coordinating commercial cargo transportation requirements.': 'वाणिज्यिक कार्गो परिवहन आवश्यकताओं के समन्वय के लिए फ्रेट फॉरवर्डिंग सहायता।',
        'Proposed import and export cargo coordination assistance for businesses engaged in international trade.': 'अंतर्राष्ट्रीय व्यापार में लगे व्यवसायों के लिए आयात और निर्यात कार्गो समन्वय सहायता।',
        'Proposed assistance with cargo-related documentation and coordination for international shipments.': 'अंतर्राष्ट्रीय शिपमेंट के लिए कार्गो-संबंधित दस्तावेज़ीकरण और समन्वय में सहायता।',
        'Proposed coordination between customers, business partners, and international logistics locations.': 'ग्राहकों, व्यावसायिक भागीदारों और अंतर्राष्ट्रीय लॉजिस्टिक्स स्थानों के बीच समन्वय।',
        'Dedicated coordination and care for international live animal and pet cargo transportation requirements.': 'अंतर्राष्ट्रीय जीवित पशु और पालतू जानवर कार्गो परिवहन आवश्यकताओं के लिए समर्पित समन्वय और देखभाल।',
        'Established 1998': 'स्थापित 1998',
        'How We Work': 'हम कैसे काम करते हैं',
        '01 • AIR FREIGHT': '01 • एयर फ्रेट',
        '02 • GLOBAL LOGISTICS': '02 • ग्लोबल लॉजिस्टिक्स',
        '03 • FORWARDING': '03 • फॉरवर्डिंग',
        '04 • TRADE SUPPORT': '04 • व्यापार सहायता',
        '05 • DOCUMENTATION': '05 • दस्तावेज़ीकरण',
        '06 • COORDINATION': '06 • समन्वय',
        '07 • LIVE ANIMALS': '07 • जीवित पशु',
        'We Care For Your Cargo': 'हम आपके कार्गो की देखभाल करते हैं',
        'We Care For Your Cargo.': 'हम आपके कार्गो की देखभाल करते हैं।',
        'Connecting businesses across India and international markets with reliable cargo, freight forwarding, and logistics coordination.': 'विश्वसनीय कार्गो, फ्रेट फॉरवर्डिंग और लॉजिस्टिक्स समन्वय के साथ भारत और अंतर्राष्ट्रीय बाजारों में व्यवसायों को जोड़ना।',
        '© 2026 SR CAARGO LOGISTICS. All rights reserved.': '© 2026 SR CAARGO LOGISTICS. सर्वाधिकार सुरक्षित।',
        'A Group of Marinair Cargo Services | Since 1998': 'Marinair Cargo Services का एक समूह | 1998 से',
        'SR CAARGO LOGISTICS': 'SR कार्गो लॉजिस्टिक्स',
        '501, M.K.N. Road, D.No.10,': '501, एम.के.एन. रोड, नंबर 10,',
        'Alonkar Anugraha Building,': 'अलंकार अनुग्रह बिल्डिंग,',
        'Alandur, Chennai – 600016, India.': 'आलंदूर, चेन्नई – 600016, भारत।',
        '501, M.K.N. Road, Alandur, Chennai – 600016, India': '501, एम.के.एन. रोड, आलंदूर, चेन्नई – 600016, भारत'
      },
      kn: {
        'Home': 'ಮುಖಪುಟ',
        'About Us': 'ನಮ್ಮ ಬಗ್ಗೆ',
        'Our Services': 'ನಮ್ಮ ಸೇವೆಗಳು',
        'Global Network': 'ಜಾಗತಿಕ ಜಾಲ',
        'Our Team': 'ನಮ್ಮ ತಂಡ',
        'Contact Us': 'ಸಂಪರ್ಕಿಸಿ',
        'Connecting Businesses Across Borders': 'ಗಡಿಗಳಾಚೆ ವ್ಯಾಪಾರಗಳನ್ನು ಸಂಪರ್ಕಿಸುತ್ತಿದ್ದೇವೆ',
        'Our Working Process': 'ನಮ್ಮ ಕಾರ್ಯ ವಿಧಾನ',
        'Comprehensive Cargo & Logistics Solutions': 'ಸಮಗ್ರ ಸರಕು ಮತ್ತು ಲಾಜಿಸ್ಟಿಕ್ಸ್ ಪರಿಹಾರಗಳು',
        'Air Cargo Services': 'ವಾಯು ಸರಕು ಸೇವೆಗಳು',
        'International Cargo Logistics': 'ಅಂತಾರಾಷ್ಟ್ರೀಯ ಸರಕು ಲಾಜಿಸ್ಟಿಕ್ಸ್',
        'Freight Forwarding': 'ಸರಕು ಸಾಗಣೆ',
        'Import & Export Cargo Support': 'ಆಮದು ಮತ್ತು ರಫ್ತು ಸರಕು ಬೆಂಬಲ',
        'Cargo Documentation Assistance': 'ಸರಕು ದಾಖಲೆ ನೆರವು',
        'Global Logistics Coordination': 'ಜಾಗತಿಕ ಲಾಜಿಸ್ಟಿಕ್ಸ್ ಸಮನ್ವಯ',
        'Live Animal & Pet Cargo': 'ಜೀವಂತ ಪ್ರಾಣಿ ಮತ್ತು ಸಾಕುಪ್ರಾಣಿ ಸರಕು',
        'Your Cargo Matters. Let\'s Move It Forward.': 'ನಿಮ್ಮ ಸರಕು ಮುಖ್ಯವಾಗಿದೆ. ಅದನ್ನು ಮುಂದಕ್ಕೆ ಸಾಗಿಸೋಣ.',
        'Discover Our Company': 'ನಮ್ಮ ಕಂಪನಿಯನ್ನು ತಿಳಿಯಿರಿ',
        'Contact Our Team': 'ನಮ್ಮ ತಂಡವನ್ನು ಸಂಪರ್ಕಿಸಿ',
        'Learn More': 'ಇನ್ನಷ್ಟು ತಿಳಿಯಿರಿ',
        'Quick Links': 'ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು',
        'Contact Information': 'ಸಂಪರ್ಕ ಮಾಹಿತಿ',
        'Enquiry & Consultation': 'ವಿಚಾರಣೆ ಮತ್ತು ಸಮಾಲೋಚನೆ',
        'Cargo & Route Planning': 'ಸರಕು ಮತ್ತು ಮಾರ್ಗ ಯೋಜನೆ',
        'Documentation Support': 'ದಾಖಲೆ ಬೆಂಬಲ',
        'Coordination & Delivery': 'ಸಮನ್ವಯ ಮತ್ತು ವಿತರಣೆ',
        'Since 1998': '1998 ರಿಂದ',
        'Global Reach': 'ಜಾಗತಿಕ ಸಂಪರ್ಕ',
        'Established 1998': 'ಸ್ಥಾಪನೆ 1998',
        'How We Work': 'ನಾವು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತೇವೆ',
        'We Care For Your Cargo': 'ನಿಮ್ಮ ಸರಕನ್ನು ನಾವು ಕಾಳಜಿ ವಹಿಸುತ್ತೇವೆ',
        'We Care For Your Cargo.': 'ನಿಮ್ಮ ಸರಕನ್ನು ನಾವು ಕಾಳಜಿ ವಹಿಸುತ್ತೇವೆ.'
      },
      fr: {
        'Home': 'Accueil',
        'About Us': 'À Propos',
        'Our Services': 'Nos Services',
        'Global Network': 'Réseau Mondial',
        'Our Team': 'Notre Équipe',
        'Contact Us': 'Contactez-Nous',
        'Connecting Businesses Across Borders': 'Connecter les Entreprises au-delà des Frontières',
        'Our Working Process': 'Notre Processus de Travail',
        'Comprehensive Cargo & Logistics Solutions': 'Solutions Complètes de Fret et Logistique',
        'Air Cargo Services': 'Services de Fret Aérien',
        'International Cargo Logistics': 'Logistique de Fret International',
        'Freight Forwarding': 'Transit de Fret',
        'Import & Export Cargo Support': 'Support Fret Import & Export',
        'Cargo Documentation Assistance': 'Assistance Documentaire Fret',
        'Global Logistics Coordination': 'Coordination Logistique Mondiale',
        'Live Animal & Pet Cargo': 'Transport d\'Animaux Vivants',
        'Your Cargo Matters. Let\'s Move It Forward.': 'Votre Fret Compte. Faisons-le Avancer.',
        'Discover Our Company': 'Découvrir Notre Entreprise',
        'Contact Our Team': 'Contacter Notre Équipe',
        'Learn More': 'En Savoir Plus',
        'Quick Links': 'Liens Rapides',
        'Contact Information': 'Coordonnées',
        'Enquiry & Consultation': 'Demande & Consultation',
        'Cargo & Route Planning': 'Planification du Fret & Itinéraire',
        'Documentation Support': 'Support Documentaire',
        'Coordination & Delivery': 'Coordination & Livraison',
        'Since 1998': 'Depuis 1998',
        'Global Reach': 'Portée Mondiale',
        'Established 1998': 'Établi en 1998',
        'How We Work': 'Notre Méthode',
        'We Care For Your Cargo': 'Nous Prenons Soin de Votre Fret',
        'We Care For Your Cargo.': 'Nous Prenons Soin de Votre Fret.'
      },
      de: {
        'Home': 'Startseite',
        'About Us': 'Über Uns',
        'Our Services': 'Unsere Leistungen',
        'Global Network': 'Globales Netzwerk',
        'Our Team': 'Unser Team',
        'Contact Us': 'Kontakt',
        'Connecting Businesses Across Borders': 'Unternehmen Grenzenlos Verbinden',
        'Our Working Process': 'Unser Arbeitsprozess',
        'Comprehensive Cargo & Logistics Solutions': 'Umfassende Fracht- & Logistiklösungen',
        'Air Cargo Services': 'Luftfracht-Services',
        'International Cargo Logistics': 'Internationale Frachtlogistik',
        'Freight Forwarding': 'Spedition',
        'Import & Export Cargo Support': 'Import- & Export-Frachtsupport',
        'Cargo Documentation Assistance': 'Frachtdokumentationshilfe',
        'Global Logistics Coordination': 'Globale Logistikkoordination',
        'Live Animal & Pet Cargo': 'Lebendtier- & Haustiertransport',
        'Your Cargo Matters. Let\'s Move It Forward.': 'Ihre Fracht Zählt. Bringen Wir Sie Voran.',
        'Discover Our Company': 'Unser Unternehmen Entdecken',
        'Contact Our Team': 'Team Kontaktieren',
        'Learn More': 'Mehr Erfahren',
        'Quick Links': 'Schnelllinks',
        'Contact Information': 'Kontaktinformationen',
        'Enquiry & Consultation': 'Anfrage & Beratung',
        'Cargo & Route Planning': 'Fracht- & Routenplanung',
        'Documentation Support': 'Dokumentationssupport',
        'Coordination & Delivery': 'Koordination & Lieferung',
        'Since 1998': 'Seit 1998',
        'Global Reach': 'Globale Reichweite',
        'Established 1998': 'Gegründet 1998',
        'How We Work': 'Wie Wir Arbeiten',
        'We Care For Your Cargo': 'Wir Kümmern Uns Um Ihre Fracht',
        'We Care For Your Cargo.': 'Wir Kümmern Uns Um Ihre Fracht.'
      },
      es: {
        'Home': 'Inicio',
        'About Us': 'Sobre Nosotros',
        'Our Services': 'Nuestros Servicios',
        'Global Network': 'Red Global',
        'Our Team': 'Nuestro Equipo',
        'Contact Us': 'Contáctenos',
        'Connecting Businesses Across Borders': 'Conectando Empresas Más Allá de las Fronteras',
        'Our Working Process': 'Nuestro Proceso de Trabajo',
        'Comprehensive Cargo & Logistics Solutions': 'Soluciones Integrales de Carga y Logística',
        'Air Cargo Services': 'Servicios de Carga Aérea',
        'International Cargo Logistics': 'Logística de Carga Internacional',
        'Freight Forwarding': 'Transporte de Carga',
        'Import & Export Cargo Support': 'Soporte de Carga Importación y Exportación',
        'Cargo Documentation Assistance': 'Asistencia en Documentación de Carga',
        'Global Logistics Coordination': 'Coordinación Logística Global',
        'Live Animal & Pet Cargo': 'Carga de Animales Vivos y Mascotas',
        'Your Cargo Matters. Let\'s Move It Forward.': 'Su Carga Importa. Hagámosla Avanzar.',
        'Discover Our Company': 'Descubrir Nuestra Empresa',
        'Contact Our Team': 'Contactar a Nuestro Equipo',
        'Learn More': 'Saber Más',
        'Quick Links': 'Enlaces Rápidos',
        'Contact Information': 'Información de Contacto',
        'Enquiry & Consultation': 'Consulta y Asesoramiento',
        'Cargo & Route Planning': 'Planificación de Carga y Ruta',
        'Documentation Support': 'Soporte Documental',
        'Coordination & Delivery': 'Coordinación y Entrega',
        'Since 1998': 'Desde 1998',
        'Global Reach': 'Alcance Global',
        'Established 1998': 'Establecido en 1998',
        'How We Work': 'Cómo Trabajamos',
        'We Care For Your Cargo': 'Cuidamos Su Carga',
        'We Care For Your Cargo.': 'Cuidamos Su Carga.'
      },
      ar: {
        'Home': 'الرئيسية',
        'About Us': 'من نحن',
        'Our Services': 'خدماتنا',
        'Global Network': 'الشبكة العالمية',
        'Our Team': 'فريقنا',
        'Contact Us': 'اتصل بنا',
        'Connecting Businesses Across Borders': 'ربط الأعمال عبر الحدود',
        'Our Working Process': 'آلية عملنا',
        'Comprehensive Cargo & Logistics Solutions': 'حلول شاملة للشحن والخدمات اللوجستية',
        'Air Cargo Services': 'خدمات الشحن الجوي',
        'International Cargo Logistics': 'الخدمات اللوجستية للشحن الدولي',
        'Freight Forwarding': 'شحن البضائع',
        'Import & Export Cargo Support': 'دعم شحن الاستيراد والتصدير',
        'Cargo Documentation Assistance': 'المساعدة في وثائق الشحن',
        'Global Logistics Coordination': 'التنسيق اللوجستي العالمي',
        'Live Animal & Pet Cargo': 'شحن الحيوانات الحية والأليفة',
        'Your Cargo Matters. Let\'s Move It Forward.': 'شحنتك تهمنا. لننقلها إلى الأمام.',
        'Discover Our Company': 'اكتشف شركتنا',
        'Contact Our Team': 'تواصل مع فريقنا',
        'Learn More': 'اعرف المزيد',
        'Quick Links': 'روابط سريعة',
        'Contact Information': 'معلومات الاتصال',
        'Enquiry & Consultation': 'الاستفسار والاستشارة',
        'Cargo & Route Planning': 'تخطيط الشحن والمسار',
        'Documentation Support': 'دعم الوثائق',
        'Coordination & Delivery': 'التنسيق والتسليم',
        'Since 1998': 'منذ 1998',
        'Global Reach': 'انتشار عالمي',
        'Established 1998': 'تأسست 1998',
        'How We Work': 'كيف نعمل',
        'We Care For Your Cargo': 'نحن نهتم بشحنتك',
        'We Care For Your Cargo.': 'نحن نهتم بشحنتك.'
      },
      ru: {
        'Home': 'Главная',
        'About Us': 'О нас',
        'Our Services': 'Наши услуги',
        'Global Network': 'Глобальная сеть',
        'Our Team': 'Наша команда',
        'Contact Us': 'Контакты',
        'Connecting Businesses Across Borders': 'Соединяем бизнес через границы',
        'Our Working Process': 'Наш рабочий процесс',
        'Comprehensive Cargo & Logistics Solutions': 'Комплексные решения для грузов и логистики',
        'Air Cargo Services': 'Авиагрузовые перевозки',
        'International Cargo Logistics': 'Международная грузовая логистика',
        'Freight Forwarding': 'Экспедирование грузов',
        'Import & Export Cargo Support': 'Поддержка импорта и экспорта',
        'Cargo Documentation Assistance': 'Помощь с документацией',
        'Global Logistics Coordination': 'Глобальная координация логистики',
        'Live Animal & Pet Cargo': 'Перевозка животных',
        'Your Cargo Matters. Let\'s Move It Forward.': 'Ваш груз важен. Давайте двигать его вперёд.',
        'Discover Our Company': 'О нашей компании',
        'Contact Our Team': 'Связаться с нами',
        'Learn More': 'Подробнее',
        'Quick Links': 'Быстрые ссылки',
        'Contact Information': 'Контактная информация',
        'Enquiry & Consultation': 'Запрос и консультация',
        'Cargo & Route Planning': 'Планирование груза и маршрута',
        'Documentation Support': 'Документальная поддержка',
        'Coordination & Delivery': 'Координация и доставка',
        'Since 1998': 'С 1998 года',
        'Global Reach': 'Глобальный охват',
        'Established 1998': 'Основана в 1998',
        'How We Work': 'Как мы работаем',
        'We Care For Your Cargo': 'Мы заботимся о вашем грузе',
        'We Care For Your Cargo.': 'Мы заботимся о вашем грузе.'
      },
      el: {
        'Home': 'Αρχική',
        'About Us': 'Σχετικά με εμάς',
        'Our Services': 'Υπηρεσίες',
        'Global Network': 'Παγκόσμιο Δίκτυο',
        'Contact Us': 'Επικοινωνία',
        'Connecting Businesses Across Borders': 'Συνδέοντας Επιχειρήσεις Πέρα από τα Σύνορα',
        'Our Working Process': 'Η Διαδικασία Μας',
        'Comprehensive Cargo & Logistics Solutions': 'Ολοκληρωμένες Λύσεις Φορτίου & Logistics',
        'Quick Links': 'Γρήγοροι Σύνδεσμοι',
        'Contact Information': 'Στοιχεία Επικοινωνίας'
      },
      nl: {
        'Home': 'Home',
        'About Us': 'Over Ons',
        'Our Services': 'Onze Diensten',
        'Global Network': 'Wereldwijd Netwerk',
        'Contact Us': 'Contact',
        'Connecting Businesses Across Borders': 'Bedrijven Verbinden Over Grenzen Heen',
        'Our Working Process': 'Ons Werkproces',
        'Comprehensive Cargo & Logistics Solutions': 'Uitgebreide Vracht- & Logistieke Oplossingen',
        'Quick Links': 'Snelle Links',
        'Contact Information': 'Contactgegevens'
      },
      zh: {
        'Home': '首页',
        'About Us': '关于我们',
        'Our Services': '我们的服务',
        'Global Network': '全球网络',
        'Contact Us': '联系我们',
        'Connecting Businesses Across Borders': '跨国界连接商业伙伴',
        'Our Working Process': '我们的工作流程',
        'Comprehensive Cargo & Logistics Solutions': '全面的货运与物流解决方案',
        'Quick Links': '快速链接',
        'Contact Information': '联系信息'
      }
    };

    const textNodes = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      const normalized = node.nodeValue.replace(/\s+/g, ' ').replace(' ▾', '').replace(' →', '').trim();
      if (normalized && node.parentElement && !['SCRIPT', 'STYLE', 'SELECT', 'OPTION'].includes(node.parentElement.tagName)) {
        textNodes.push({ node, original: node.nodeValue, normalized });
      }
    }

    function applyLanguage(lang) {
      const dict = translations[lang] || {};
      textNodes.forEach(({ node, original, normalized }) => {
        if (lang === 'en') {
          node.nodeValue = original;
        } else if (dict[normalized]) {
          let suffix = '';
          if (original.includes('▾')) suffix = ' ▾';
          else if (original.includes('→')) suffix = ' →';
          node.nodeValue = dict[normalized] + suffix;
        }
      });
      localStorage.setItem('sr_cargo_lang', lang);
    }

    const savedLang = localStorage.getItem('sr_cargo_lang') || 'en';
    if (savedLang !== 'en') applyLanguage(savedLang);

  // Scroll-Triggered Zoom-In for Why SR Caargo Orbital Items, Why Cards & Lifecycle Nodes
  const orbitalItems = document.querySelectorAll('.why-orbital-item, .why-card, .lifecycle-node, .lifecycle-center');
  if (orbitalItems.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.2 }
    );
    orbitalItems.forEach((item) => observer.observe(item));
  } else {
    orbitalItems.forEach((item) => item.classList.add('visible'));
  }

  // Sticky Header Shadow
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener(
      'scroll',
      () => {
        header.classList.toggle('scrolled', window.scrollY > 16);
      },
      { passive: true }
    );
  }

  // Mobile Menu Toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
      mobileToggle.textContent = isOpen ? '✕' : '☰';
    });
  }

  // Back to Top Button
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    window.addEventListener(
      'scroll',
      () => {
        backToTop.classList.toggle('visible', window.scrollY > 400);
      },
      { passive: true }
    );
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Interactive Global Map
  const mapButtons = document.querySelectorAll('[data-map-target]');
  const mapLabel = document.getElementById('active-map-label');
  const mapMarkers = document.querySelectorAll('[data-marker-id]');

  function selectMapCountry(id) {
    mapButtons.forEach((btn) => {
      const active = btn.getAttribute('data-map-target') === id;
      btn.style.backgroundColor = active ? 'var(--orange)' : 'transparent';
      btn.style.borderColor = active ? 'var(--orange)' : 'rgba(255,255,255,0.25)';
    });
    mapMarkers.forEach((marker) => {
      const active = marker.getAttribute('data-marker-id') === id;
      const halo = marker.querySelector('.marker-halo');
      const dot = marker.querySelector('.marker-dot');
      if (halo) halo.setAttribute('r', active ? '18' : '12');
      if (dot) {
        dot.setAttribute('r', active ? '7' : '5');
        dot.setAttribute('fill', active ? '#F28C28' : '#FFFFFF');
      }
    });
    if (mapLabel) {
      const labels = {
        india: 'India (8 Hubs)',
        greece: 'Greece',
        hongkong: 'Hong Kong',
        netherlands: 'Netherlands',
      };
      mapLabel.textContent = labels[id] || id;
    }
  }

  mapButtons.forEach((btn) => {
    btn.addEventListener('click', () => selectMapCountry(btn.getAttribute('data-map-target')));
  });
  mapMarkers.forEach((marker) => {
    marker.addEventListener('click', () => selectMapCountry(marker.getAttribute('data-marker-id')));
  });

  // Custom Service Required Dropdown (Contact Page)
  const serviceDropdown = document.getElementById('custom-service-dropdown');
  const serviceTrigger = document.getElementById('service-trigger');
  const serviceInput = document.getElementById('service');
  const serviceLabel = document.getElementById('service-current-label');
  if (serviceDropdown && serviceTrigger && serviceInput) {
    serviceTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      serviceDropdown.classList.toggle('open');
    });
    document.addEventListener('click', () => serviceDropdown.classList.remove('open'));
    serviceDropdown.querySelectorAll('.service-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-value');
        serviceInput.value = val;
        if (serviceLabel) serviceLabel.textContent = val;
        serviceDropdown.classList.remove('open');
      });
    });
  }

  // Contact Form Validation
  const contactForm = document.getElementById('enquiry-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const honeypot = document.getElementById('website-honeypot');
      if (honeypot && honeypot.value.trim() !== '') return;

      const fullName = document.getElementById('fullName');
      const companyName = document.getElementById('companyName');
      const email = document.getElementById('email');
      const phone = document.getElementById('phone');
      const service = document.getElementById('service');
      const origin = document.getElementById('origin');
      const destination = document.getElementById('destination');
      const message = document.getElementById('message');

      let valid = true;
      const setErr = (id, msg) => {
        const el = document.getElementById('err-' + id);
        if (el) el.textContent = msg;
        if (msg) valid = false;
      };

      setErr('fullName', !fullName.value.trim() ? 'Full Name is required.' : '');
      setErr(
        'email',
        !email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())
          ? 'Please enter a valid email address.'
          : ''
      );
      setErr(
        'phone',
        !phone.value.trim() || !/^[+]?[\d\s\-()]{7,18}$/.test(phone.value.trim())
          ? 'Please enter a valid phone number.'
          : ''
      );
      setErr('origin', !origin.value.trim() ? 'Origin Country / City is required.' : '');
      setErr('destination', !destination.value.trim() ? 'Destination Country / City is required.' : '');
      setErr('message', !message.value.trim() ? 'Please enter your enquiry message.' : '');

      if (!valid) return;

      const notice = document.getElementById('form-notice');
      const mailtoLink = document.getElementById('mailto-fallback');
      if (mailtoLink) {
        const subject = encodeURIComponent(`Cargo Enquiry: ${service.value} (${origin.value} to ${destination.value})`);
        const body = encodeURIComponent(
          `Full Name: ${fullName.value}\nCompany: ${companyName.value}\nEmail: ${email.value}\nPhone: ${phone.value}\nService: ${service.value}\nOrigin: ${origin.value}\nDestination: ${destination.value}\n\nMessage:\n${message.value}`
        );
        mailtoLink.href = `mailto:sales@srcaargo.com?subject=${subject}&body=${body}`;
      }
      if (notice) notice.style.display = 'block';
    });
  }
});


document.querySelectorAll('.mobile-nav .mobile-link[href="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const sub = link.nextElementSibling;
    if (sub && sub.classList.contains('mobile-sub')) {
      sub.classList.toggle('is-open');
    }
  });
});
document.querySelectorAll('.mobile-nav-list .mobile-nav-link[href="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const sub = link.nextElementSibling;
    if (sub && sub.classList.contains('mobile-sub-links')) {
      sub.classList.toggle('is-open');
    }
  });
});
const mobileNavIcons = {
  'home': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:10px;flex-shrink:0;"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
  'about us': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:10px;flex-shrink:0;"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',
  'our services': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:10px;flex-shrink:0;"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>',
  'global network': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:10px;flex-shrink:0;"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>',
  'our team': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:10px;flex-shrink:0;"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  'contact us': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:10px;flex-shrink:0;"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'
};
document.querySelectorAll('.mobile-nav-list .mobile-nav-link').forEach((link) => {
  const label = link.textContent.replace('+', '').trim().toLowerCase();
  if (mobileNavIcons[label] && !link.querySelector('svg')) {
    const span = document.createElement('span');
    span.style.cssText = 'display:inline-flex;align-items:center;';
    span.innerHTML = mobileNavIcons[label];
    const textNode = link.firstChild;
    if (textNode && textNode.nodeType === 3) {
      span.appendChild(textNode);
      link.insertBefore(span, link.firstChild);
    }
  }
});
document.querySelectorAll('.mobile-sub-links .mobile-sub-link').forEach((item) => {
  const key = item.textContent.trim().toLowerCase();
  if (typeof submenuIcons !== 'undefined' && submenuIcons[key] && !item.querySelector('svg')) {
    item.style.display = 'flex';
    item.style.alignItems = 'center';
    item.style.gap = '10px';
    item.insertAdjacentHTML('afterbegin', '<span style="color:var(--orange);display:inline-flex;flex-shrink:0;">' + submenuIcons[key] + '</span>');
  }
});
const mobileSubIcons = {
  'air freight': '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>',
  'sea freight': '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/><path d="M12 10v4"/><path d="M12 2v3"/></svg>',
  'road freight': '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 17h4V5H2v12h3"/><path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>',
  'live animal & pet cargo': '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/></svg>',
  'flower & mango export': '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7.5a4.5 4.5 0 1 1 4.5 4.5M12 7.5A4.5 4.5 0 1 0 7.5 12M12 7.5V9m-4.5 3a4.5 4.5 0 1 0 4.5 4.5M7.5 12H9m7.5 0a4.5 4.5 0 1 1-4.5 4.5m4.5-4.5H15m-3 4.5V15"/><circle cx="12" cy="12" r="2"/></svg>',
  'greece': '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  'netherlands': '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  'india': '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  'hong kong': '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  'china': '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>'
};
document.querySelectorAll('.mobile-sub-links .mobile-sub-link').forEach((item) => {
  const key = item.textContent.trim().toLowerCase();
  if (mobileSubIcons[key] && !item.querySelector('svg')) {
    item.style.display = 'flex';
    item.style.alignItems = 'center';
    item.style.gap = '10px';
    item.insertAdjacentHTML('afterbegin', '<span style="color:var(--orange);display:inline-flex;flex-shrink:0;">' + mobileSubIcons[key] + '</span>');
  }
});
const mobileDrawerHeader = document.querySelector('.mobile-nav-drawer > div:first-child');
const topBarLeft = document.querySelector('.top-bar-left');
const topBarRight = document.querySelector('.top-bar-right');
if (mobileDrawerHeader && (topBarLeft || topBarRight) && !mobileDrawerHeader.querySelector('.mobile-nav-extras')) {
  const logoImg = mobileDrawerHeader.querySelector('img');
  if (logoImg) logoImg.style.display = 'none';
  const extras = document.createElement('div');
  extras.className = 'mobile-nav-extras';
  extras.style.cssText = 'display:flex;flex-direction:column;align-items:flex-start;gap:6px;padding:8px 10px;background:#1E1B4B;border-radius:10px;color:#fff;font-size:0.74rem;flex:1;margin-right:10px;';
  const topHtml = topBarRight ? '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">' + topBarRight.innerHTML + '</div>' : '';
  const leftHtml = topBarLeft ? '<div style="display:flex;flex-direction:column;gap:3px;color:rgba(255,255,255,0.9);">' + topBarLeft.innerHTML + '</div>' : '';
  extras.innerHTML = topHtml + leftHtml;
  mobileDrawerHeader.insertBefore(extras, mobileDrawerHeader.firstChild);
}