'use strict';

// ==========================================================================
// Complete Bilingual Dictionary (EN / ES)
// ==========================================================================
const translations = {
    en: {
        '_meta.title': 'StartCare PPEC | Prescribed Pediatric Extended Care in Sarasota, FL',
        '_meta.description': 'StartCare PPEC is a state-licensed Prescribed Pediatric Extended Care center in Sarasota, FL providing skilled nursing, physical, occupational, speech & respiratory therapies for medically complex children. Se habla español.',
        'a11y.skip': 'Skip to main content',
        'nav.home': 'Home',
        'nav.about': 'About',
        'nav.services': 'Services',
        'nav.whoWeServe': 'Who Can Attend',
        'nav.whyUs': 'Why Us',
        'nav.contact': 'Contact',
        'nav.cta': 'Schedule a Tour',
        'hero.badge': 'Prescribed Pediatric Extended Care · Se Habla Español',
        'hero.title1': 'Compassionate Care',
        'hero.title2': 'For Every Child',
        'hero.slogan': 'Because every child deserves expert care and every family deserves peace of mind.',
        'hero.description': 'At StartCare PPEC, we provide a safe, nurturing medical day center with skilled pediatric nursing and integrated therapy services — helping medically complex children grow, play, and thrive.',
        'hero.cta1': 'Schedule a Facility Tour',
        'hero.cta2': 'Explore Services',
        'hero.hoursNote': 'Mon – Fri, 7:00 AM – 6:00 PM · Sarasota, FL',
        'hero.stat1': 'State-Licensed Care',
        'hero.stat2': 'Pediatric Services',
        'hero.stat3': 'On-Site Skilled Nursing',
        'hero.stat4': 'Bilingual Team',
        'hero.float1': 'Family-Centered Care',
        'hero.float1Sub': 'Individualized medical plans',
        'hero.float2': 'Licensed PPEC Center',
        'hero.float2Sub': 'Clinical safety protocols',
        'about.badge': 'Trusted & State-Licensed',
        'about.badgeSub': 'Pediatric Medical Day Center',
        'about.label': 'Our Mission & About Us',
        'about.title': 'A Safe Haven Where Medically Complex Children Thrive',
        'about.lead': 'StartCare PPEC (Prescribed Pediatric Extended Care) is a licensed pediatric healthcare center dedicated to delivering exceptional medical care, therapies, and developmental support.',
        'about.text1': 'Our center provides a warm, clinically supervised environment where children receive skilled nursing care, physical, occupational, speech, and respiratory therapies, and enriching developmental activities — all in one modern facility.',
        'about.text2': "Every child deserves the opportunity to learn, grow, play, and thrive regardless of their medical needs. Our multidisciplinary team partners closely with parents and physicians to build individualized care plans tailored to each child's medical, developmental, and emotional wellbeing.",
        'about.feature1': 'State-Licensed Facility',
        'about.feature2': 'Experienced RN & LPN Team',
        'about.feature3': 'Individualized Care Plans',
        'about.feature4': 'Transportation & Coordination',
        'services.label': 'Clinical Excellence',
        'services.title': 'Comprehensive Pediatric Services',
        'services.subtitle': "Our multidisciplinary specialists deliver coordinated nursing, therapy, and developmental care tailored to every child's prescription and goals.",
        'services.nursing.title': 'Skilled Nursing Care',
        'services.nursing.desc': 'Continuous clinical supervision by licensed RNs and LPNs, including medication administration, feeding tube management, tracheostomy care, seizure and oxygen monitoring.',
        'services.physical.title': 'Physical Therapy',
        'services.physical.desc': 'Individualized pediatric physical therapy focused on building mobility, core strength, posture, balance, and gross motor milestones in a supportive play setting.',
        'services.occupational.title': 'Occupational Therapy',
        'services.occupational.desc': 'Targeted therapy helping children master fine motor coordination, sensory integration, adaptive play, and essential daily living skills for greater independence.',
        'services.speech.title': 'Speech Therapy',
        'services.speech.desc': 'Evidence-based speech-language pathology supporting expressive and receptive communication, AAC devices, swallowing safety, and pediatric feeding skills.',
        'services.respiratory.title': 'Respiratory Care',
        'services.respiratory.desc': 'Specialized respiratory support including airway management, nebulizer treatments, oxygen saturation monitoring, and individualized pulmonary protocols.',
        'services.developmental.title': 'Developmental Activities',
        'services.developmental.desc': 'Age-appropriate educational, social, and sensory enrichment activities that encourage joyful peer interaction and cognitive growth in a safe setting.',
        'services.extra1.title': 'Medical Transportation',
        'services.extra1.desc': 'Safe, reliable transportation assistance coordinated for eligible families so children arrive comfortably each day.',
        'services.extra2.title': 'Care Coordination & Family Support',
        'services.extra2.desc': 'Seamless communication with pediatricians, specialists, and case managers to keep every prescription and milestone aligned.',
        'eligibility.label': 'Who Can Attend',
        'eligibility.title': 'Specialized Support for Medically Complex Needs',
        'eligibility.intro': 'Children from birth through age 20 who require skilled nursing or ongoing medical supervision prescribed by a physician may qualify for PPEC care. We routinely support children with:',
        'eligibility.c1': 'Cerebral Palsy',
        'eligibility.c2': 'Seizure Disorders',
        'eligibility.c3': 'Respiratory Conditions',
        'eligibility.c4': 'Genetic Disorders',
        'eligibility.c5': 'Prematurity Complications',
        'eligibility.c6': 'Feeding Tubes (G-Tube / NG)',
        'eligibility.c7': 'Tracheostomy Care',
        'eligibility.c8': 'Developmental Delays',
        'eligibility.c9': 'Other Complex Medical Conditions',
        'enrollment.label': 'Getting Started',
        'enrollment.title': 'Simple 3-Step Admission Process',
        'enrollment.s1.title': 'Connect With Admissions',
        'enrollment.s1.desc': 'Call, message on WhatsApp, or schedule a private tour of our Sarasota center. Our bilingual staff will answer all your questions.',
        'enrollment.s2.title': 'Physician Order & Verification',
        'enrollment.s2.desc': "We coordinate directly with your child's pediatrician and health plan to verify PPEC eligibility and authorizations.",
        'enrollment.s3.title': 'Personalized Care Plan & Start',
        'enrollment.s3.desc': 'Our nursing and therapy directors create a customized clinical and developmental plan so your child transitions with comfort and confidence.',
        'enrollment.cta': 'Start Your Inquiry Today',
        'whyUs.label': 'Why StartCare',
        'whyUs.title': 'The StartCare Difference',
        'whyUs.subtitle': 'We combine hospital-grade clinical safety with the warmth, joy, and belonging of a nurturing pediatric community.',
        'whyUs.card1.title': 'Safe & Secure Facility',
        'whyUs.card1.desc': 'Controlled access, pediatric emergency readiness, rigorous infection control, and a clean, child-friendly clinical space.',
        'whyUs.card2.title': 'Expert Pediatric Team',
        'whyUs.card2.desc': 'Dedicated registered nurses, licensed practical nurses, and pediatric therapists experienced in medically complex care.',
        'whyUs.card3.title': 'Family-Centered Partnership',
        'whyUs.card3.desc': 'Bilingual education, daily care updates, and open communication with parents so families feel informed and supported.',
        'whyUs.card4.title': 'Personalized Care Plans',
        'whyUs.card4.desc': 'Every child receives a tailored nursing and therapy plan developed collaboratively with their physician and family.',
        'cta.pill': 'Se Habla Español · Accepting Referrals',
        'cta.title': 'Ready to Visit StartCare PPEC?',
        'cta.desc': 'Meet our nursing team, tour our pediatric therapy rooms, and discover how we can support your child and family.',
        'cta.btn1': 'Schedule a Tour',
        'cta.btn2': 'Chat on WhatsApp',
        'contact.label': 'Get in Touch',
        'contact.title': 'Contact StartCare PPEC',
        'contact.subtitle': 'Have questions about eligibility, physician referrals, or scheduling a facility tour? Our bilingual team is here to help.',
        'contact.address.label': 'Address',
        'contact.address.getDirections': 'Get Directions →',
        'contact.whatsapp.label': 'Phone & WhatsApp',
        'contact.whatsapp.value': 'Chat on WhatsApp →',
        'contact.instagram.label': 'Instagram',
        'contact.instagram.value': 'Follow us on Instagram →',
        'contact.email.label': 'Email',
        'contact.email.value': 'Send Email →',
        'contact.hours.label': 'Center Hours',
        'contact.hours.value': 'Monday – Friday: 7:00 AM – 6:00 PM',
        'contact.form.heading': 'Send Us a Message',
        'contact.form.subheading': 'Fill out the form below to prepare your inquiry and send it directly via WhatsApp or Email.',
        'contact.form.name': 'Full Name',
        'contact.form.namePh': 'Parent, guardian, or provider name',
        'contact.form.email': 'Email Address',
        'contact.form.emailPh': 'name@example.com',
        'contact.form.phone': 'Phone Number',
        'contact.form.phonePh': '(941) 000-0000',
        'contact.form.topic': 'How Can We Help?',
        'contact.form.topicTour': 'Schedule a Facility Tour',
        'contact.form.topicAdmissions': 'Admissions & Eligibility',
        'contact.form.topicReferral': 'Physician / Case Manager Referral',
        'contact.form.topicGeneral': 'General Inquiry',
        'contact.form.message': 'Message',
        'contact.form.messagePh': "Tell us a little about your child's needs or preferred tour time (please avoid sharing sensitive medical IDs).",
        'contact.form.privacy': "For your child's privacy, please do not include Social Security or Medicaid ID numbers in this form.",
        'contact.form.submitWhatsapp': 'Send via WhatsApp',
        'contact.form.submitEmail': 'Send via Email',
        'contact.form.errRequired': 'Please complete your name, a valid email address, and your message.',
        'contact.form.sentWhatsapp': 'Opening WhatsApp with your message ready to send to StartCare PPEC.',
        'contact.form.sentEmail': 'Opening your email app with your message addressed to info@startcareppec.com.',
        'footer.desc': 'Providing compassionate skilled nursing, pediatric therapies, and family-centered support for medically complex children in Sarasota, Florida.',
        'footer.bilingual': 'Se Habla Español',
        'footer.quickLinks': 'Quick Links',
        'footer.services': 'Services',
        'footer.rights': 'All rights reserved.'
    },
    es: {
        '_meta.title': 'StartCare PPEC | Cuidado Pediátrico Extendido en Sarasota, FL',
        '_meta.description': 'StartCare PPEC es un centro médico pediátrico licenciado en Sarasota, FL que brinda enfermería especializada, terapia física, ocupacional, del habla y respiratoria para niños médicamente complejos.',
        'a11y.skip': 'Ir al contenido principal',
        'nav.home': 'Inicio',
        'nav.about': 'Nosotros',
        'nav.services': 'Servicios',
        'nav.whoWeServe': 'Quiénes Califican',
        'nav.whyUs': 'Por Qué Elegirnos',
        'nav.contact': 'Contacto',
        'nav.cta': 'Agendar Visita',
        'hero.badge': 'Cuidado Pediátrico Extendido · Se Habla Español',
        'hero.title1': 'Cuidado Compasivo',
        'hero.title2': 'Para Cada Niño',
        'hero.slogan': 'Porque cada niño merece atención experta y cada familia merece tranquilidad.',
        'hero.description': 'En StartCare PPEC ofrecemos un centro médico diurno seguro y acogedor con enfermería pediátrica especializada y terapias integrales para que los niños médicamente complejos crezcan, jueguen y prosperen.',
        'hero.cta1': 'Agendar una Visita',
        'hero.cta2': 'Ver Servicios',
        'hero.hoursNote': 'Lun – Vie, 7:00 AM – 6:00 PM · Sarasota, FL',
        'hero.stat1': 'Centro Licenciado',
        'hero.stat2': 'Servicios Pediátricos',
        'hero.stat3': 'Enfermería Especializada',
        'hero.stat4': 'Equipo Bilingüe',
        'hero.float1': 'Cuidado Centrado en la Familia',
        'hero.float1Sub': 'Planes médicos individualizados',
        'hero.float2': 'Centro PPEC Licenciado',
        'hero.float2Sub': 'Protocolos de seguridad clínica',
        'about.badge': 'Confiable y Licenciado',
        'about.badgeSub': 'Centro Médico Pediátrico Diurno',
        'about.label': 'Nuestra Misión y Quiénes Somos',
        'about.title': 'Un Refugio Seguro Donde los Niños Médicamente Complejos Prosperan',
        'about.lead': 'StartCare PPEC (Cuidado Pediátrico Extendido Prescrito) es un centro de salud pediátrico licenciado dedicado a brindar atención médica excepcional, terapias y apoyo al desarrollo.',
        'about.text1': 'Nuestro centro ofrece un ambiente cálido y supervisado clínicamente donde los niños reciben enfermería especializada, terapia física, ocupacional, del habla y respiratoria, además de actividades de desarrollo en una sola instalación moderna.',
        'about.text2': 'Cada niño merece la oportunidad de aprender, crecer, jugar y prosperar sin importar sus necesidades médicas. Nuestro equipo multidisciplinario colabora estrechamente con padres y médicos para diseñar planes de cuidado individualizados.',
        'about.feature1': 'Centro con Licencia Estatal',
        'about.feature2': 'Equipo Experto de RN y LPN',
        'about.feature3': 'Planes de Cuidado Individualizados',
        'about.feature4': 'Transporte y Coordinación Médica',
        'services.label': 'Excelencia Clínica',
        'services.title': 'Servicios Pediátricos Integrales',
        'services.subtitle': 'Nuestros especialistas multidisciplinarios brindan enfermería, terapias y apoyo al desarrollo adaptados a la prescripción y metas de cada niño.',
        'services.nursing.title': 'Enfermería Especializada',
        'services.nursing.desc': 'Supervisión clínica continua por enfermeros licenciados (RN y LPN), incluyendo administración de medicamentos, manejo de sondas de alimentación, cuidado de traqueostomía y monitoreo respiratorio y de convulsiones.',
        'services.physical.title': 'Terapia Física',
        'services.physical.desc': 'Programas individualizados de fisioterapia pediátrica orientados a fortalecer la movilidad, el equilibrio, la postura y las habilidades motoras gruesas en un entorno estimulante.',
        'services.occupational.title': 'Terapia Ocupacional',
        'services.occupational.desc': 'Terapia enfocada en desarrollar la motricidad fina, la integración sensorial, el juego adaptado y las habilidades esenciales de la vida diaria para mayor independencia.',
        'services.speech.title': 'Terapia del Habla',
        'services.speech.desc': 'Servicios basados en evidencia para fortalecer la comunicación expresiva y receptiva, sistemas de comunicación aumentativa (CAA), deglución segura y alimentación pediátrica.',
        'services.respiratory.title': 'Terapia Respiratoria',
        'services.respiratory.desc': 'Atención respiratoria especializada que incluye manejo de vías aéreas, nebulizaciones, monitoreo de oxígeno y protocolos pulmonares individualizados.',
        'services.developmental.title': 'Actividades de Desarrollo',
        'services.developmental.desc': 'Actividades educativas, sociales y sensoriales apropiadas para cada edad que fomentan la interacción alegre y el crecimiento cognitivo en un entorno seguro.',
        'services.extra1.title': 'Transporte Médico',
        'services.extra1.desc': 'Asistencia de transporte seguro y confiable coordinada para familias elegibles, asegurando que cada niño llegue cómodo todos los días.',
        'services.extra2.title': 'Coordinación de Cuidado y Apoyo Familiar',
        'services.extra2.desc': 'Comunicación continua con pediatras, especialistas y coordinadores de caso para mantener alineadas todas las órdenes y metas médicas.',
        'eligibility.label': 'Quiénes Pueden Asistir',
        'eligibility.title': 'Apoyo Especializado Para Necesidades Médicas Complejas',
        'eligibility.intro': 'Los niños desde el nacimiento hasta los 20 años que requieren enfermería especializada o supervisión médica prescrita por un médico pueden calificar para PPEC. Atendemos habitualmente:',
        'eligibility.c1': 'Parálisis Cerebral',
        'eligibility.c2': 'Trastornos Convulsivos',
        'eligibility.c3': 'Condiciones Respiratorias',
        'eligibility.c4': 'Trastornos Genéticos',
        'eligibility.c5': 'Complicaciones de Prematuridad',
        'eligibility.c6': 'Sondas de Alimentación (G-Tube / NG)',
        'eligibility.c7': 'Cuidado de Traqueostomía',
        'eligibility.c8': 'Retrasos del Desarrollo',
        'eligibility.c9': 'Otras Condiciones Médicas Complejas',
        'enrollment.label': 'Cómo Comenzar',
        'enrollment.title': 'Proceso de Admisión en 3 Pasos',
        'enrollment.s1.title': 'Comunícate con Admisiones',
        'enrollment.s1.desc': 'Llámanos, escríbenos por WhatsApp o agenda una visita privada a nuestro centro en Sarasota. Nuestro equipo bilingüe resolverá todas tus dudas.',
        'enrollment.s2.title': 'Orden Médica y Verificación',
        'enrollment.s2.desc': 'Coordinamos directamente con el pediatra y el plan de salud de tu hijo para verificar elegibilidad y autorizaciones de PPEC.',
        'enrollment.s3.title': 'Plan Personalizado e Inicio',
        'enrollment.s3.desc': 'Nuestras directoras de enfermería y terapias crean un plan clínico y de desarrollo a medida para una transición tranquila y segura.',
        'enrollment.cta': 'Inicia Tu Consulta Hoy',
        'whyUs.label': 'Por Qué StartCare',
        'whyUs.title': 'La Diferencia StartCare',
        'whyUs.subtitle': 'Combinamos seguridad clínica de nivel hospitalario con la calidez, alegría y cercanía de una comunidad pediátrica familiar.',
        'whyUs.card1.title': 'Instalación Segura y Protegida',
        'whyUs.card1.desc': 'Acceso controlado, protocolos de emergencia pediátrica, estricto control de infecciones y espacios limpios pensados para niños.',
        'whyUs.card2.title': 'Equipo Pediátrico Experto',
        'whyUs.card2.desc': 'Enfermeros registrados (RN), enfermeros prácticos licenciados (LPN) y terapeutas con amplia experiencia pediátrica.',
        'whyUs.card3.title': 'Alianza Centrada en la Familia',
        'whyUs.card3.desc': 'Educación bilingüe, reportes diarios y comunicación abierta con los padres para brindar tranquilidad en cada paso.',
        'whyUs.card4.title': 'Planes de Atención Personalizados',
        'whyUs.card4.desc': 'Cada niño cuenta con un plan de enfermería y terapias diseñado en conjunto con su médico y su familia.',
        'cta.pill': 'Se Habla Español · Aceptamos Referencias',
        'cta.title': '¿Listo Para Conocer StartCare PPEC?',
        'cta.desc': 'Conoce a nuestro equipo de enfermería, recorre las salas de terapia pediátrica y descubre cómo podemos apoyar a tu familia.',
        'cta.btn1': 'Agendar una Visita',
        'cta.btn2': 'Chatear por WhatsApp',
        'contact.label': 'Ponte en Contacto',
        'contact.title': 'Contacta a StartCare PPEC',
        'contact.subtitle': '¿Tienes preguntas sobre elegibilidad, referencias médicas o visitas al centro? Nuestro equipo bilingüe está listo para ayudarte.',
        'contact.address.label': 'Dirección',
        'contact.address.getDirections': 'Cómo Llegar →',
        'contact.whatsapp.label': 'Teléfono y WhatsApp',
        'contact.whatsapp.value': 'Chatear por WhatsApp →',
        'contact.instagram.label': 'Instagram',
        'contact.instagram.value': 'Síguenos en Instagram →',
        'contact.email.label': 'Correo Electrónico',
        'contact.email.value': 'Enviar Correo →',
        'contact.hours.label': 'Horario de Atención',
        'contact.hours.value': 'Lunes – Viernes: 7:00 AM – 6:00 PM',
        'contact.form.heading': 'Envíanos un Mensaje',
        'contact.form.subheading': 'Completa el formulario para preparar tu consulta y enviarla directamente por WhatsApp o correo electrónico.',
        'contact.form.name': 'Nombre Completo',
        'contact.form.namePh': 'Nombre del padre, tutor o médico',
        'contact.form.email': 'Correo Electrónico',
        'contact.form.emailPh': 'nombre@ejemplo.com',
        'contact.form.phone': 'Número de Teléfono',
        'contact.form.phonePh': '(941) 000-0000',
        'contact.form.topic': '¿Cómo Podemos Ayudarte?',
        'contact.form.topicTour': 'Agendar una Visita al Centro',
        'contact.form.topicAdmissions': 'Admisiones y Elegibilidad',
        'contact.form.topicReferral': 'Referencia Médica / Coordinador de Caso',
        'contact.form.topicGeneral': 'Consulta General',
        'contact.form.message': 'Mensaje',
        'contact.form.messagePh': 'Cuéntanos brevemente sobre las necesidades de tu hijo o el horario ideal para visitarnos (no incluyas números médicos confidenciales).',
        'contact.form.privacy': 'Por la privacidad de tu hijo, por favor no incluyas números de Seguro Social ni de Medicaid en este formulario.',
        'contact.form.submitWhatsapp': 'Enviar por WhatsApp',
        'contact.form.submitEmail': 'Enviar por Correo',
        'contact.form.errRequired': 'Por favor completa tu nombre, un correo electrónico válido y tu mensaje.',
        'contact.form.sentWhatsapp': 'Abriendo WhatsApp con tu mensaje listo para enviar a StartCare PPEC.',
        'contact.form.sentEmail': 'Abriendo tu aplicación de correo con tu mensaje dirigido a info@startcareppec.com.',
        'footer.desc': 'Brindando enfermería pediátrica especializada, terapias y apoyo centrado en la familia para niños médicamente complejos en Sarasota, Florida.',
        'footer.bilingual': 'Se Habla Español',
        'footer.quickLinks': 'Enlaces Rápidos',
        'footer.services': 'Servicios',
        'footer.rights': 'Todos los derechos reservados.'
    }
};

document.addEventListener('DOMContentLoaded', () => {
    document.documentElement.classList.add('js-enabled');

    // 1. Dynamic Year
    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    // 2. Theme Management
    const themeToggleBtn = document.getElementById('themeToggle');
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        try { localStorage.setItem('theme', theme); } catch (e) {}
        if (themeToggleBtn) {
            const isDark = theme === 'dark';
            themeToggleBtn.setAttribute('aria-pressed', String(isDark));
            themeToggleBtn.setAttribute(
                'aria-label',
                isDark ? 'Switch to light mode' : 'Switch to dark mode'
            );
        }
        if (themeColorMeta) {
            themeColorMeta.setAttribute('content', theme === 'dark' ? '#0D1522' : '#1B3971');
        }
    }

    const initialTheme = document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(initialTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme');
            applyTheme(current === 'dark' ? 'light' : 'dark');
        });
    }

    // 3. Internationalization (EN / ES)
    const langToggleBtn = document.getElementById('langToggle');
    const langLabel = document.getElementById('langLabel');
    const metaDescEl = document.querySelector('meta[name="description"]');
    let currentLang = 'en';

    try {
        const storedLang = localStorage.getItem('lang');
        if (storedLang === 'es' || storedLang === 'en') currentLang = storedLang;
    } catch (e) {}

    function applyLanguage(lang) {
        if (!translations[lang]) return;
        currentLang = lang;
        document.documentElement.lang = lang;
        try { localStorage.setItem('lang', lang); } catch (e) {}

        const dict = translations[lang];
        if (dict['_meta.title']) document.title = dict['_meta.title'];
        if (metaDescEl && dict['_meta.description']) {
            metaDescEl.setAttribute('content', dict['_meta.description']);
        }

        if (langLabel) langLabel.textContent = lang === 'en' ? 'ES' : 'EN';
        if (langToggleBtn) {
            langToggleBtn.setAttribute(
                'aria-label',
                lang === 'en' ? 'Switch language to Spanish' : 'Cambiar idioma a inglés'
            );
        }

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            if (dict[key]) el.textContent = dict[key];
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (dict[key]) el.setAttribute('placeholder', dict[key]);
        });
    }

    applyLanguage(currentLang);

    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', () => {
            applyLanguage(currentLang === 'en' ? 'es' : 'en');
        });
    }

    // 4. Mobile Navigation Drawer
    const navbar = document.getElementById('navbar');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const navBackdrop = document.getElementById('navBackdrop');
    const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

    function setMobileMenu(open) {
        if (!navLinks || !menuToggle) return;
        navLinks.classList.toggle('active', open);
        menuToggle.classList.toggle('menu-open', open);
        menuToggle.setAttribute('aria-expanded', String(open));
        menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
        document.body.classList.toggle('nav-open', open);
        if (navBackdrop) navBackdrop.classList.toggle('active', open);
    }

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navLinks && navLinks.classList.contains('active');
            setMobileMenu(!isOpen);
        });
    }

    if (navBackdrop) {
        navBackdrop.addEventListener('click', () => setMobileMenu(false));
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks && navLinks.classList.contains('active')) {
            setMobileMenu(false);
            menuToggle && menuToggle.focus();
        }
    });

    navAnchors.forEach((link) => {
        link.addEventListener('click', () => setMobileMenu(false));
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 900 && navLinks && navLinks.classList.contains('active')) {
            setMobileMenu(false);
        }
    });

    // 5. Passive Throttled Scroll Handler (Navbar + Back-to-Top)
    const backToTopBtn = document.getElementById('backToTop');
    let scrollTicking = false;

    function updateOnScroll() {
        const y = window.scrollY;
        if (navbar) navbar.classList.toggle('scrolled', y > 24);
        if (backToTopBtn) backToTopBtn.classList.toggle('visible', y > 480);
        scrollTicking = false;
    }

    window.addEventListener('scroll', () => {
        if (!scrollTicking) {
            window.requestAnimationFrame(updateOnScroll);
            scrollTicking = true;
        }
    }, { passive: true });
    updateOnScroll();

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 6. Scroll-Spy Active Section Highlighting via IntersectionObserver (No Layout Reflows)
    const trackedSections = document.querySelectorAll('main section[id]');
    if ('IntersectionObserver' in window && trackedSections.length) {
        const spyObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const id = entry.target.getAttribute('id');
                navAnchors.forEach((a) => {
                    const isMatch = a.getAttribute('href') === `#${id}`;
                    a.classList.toggle('active', isMatch);
                });
            });
        }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

        trackedSections.forEach((section) => spyObserver.observe(section));
    }

    // 7. Scroll Reveal Animations (Unobserves Once Visible)
    const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        revealEls.forEach((el) => el.classList.add('visible'));
    } else {
        const revealObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

        revealEls.forEach((el) => revealObserver.observe(el));
    }

    // 8. Functional Contact Form (Direct WhatsApp or Email Dispatch)
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if (contactForm && formStatus) {
        let selectedChannel = 'whatsapp';

        contactForm.querySelectorAll('button[type="submit"][data-channel]').forEach((btn) => {
            btn.addEventListener('click', () => {
                selectedChannel = btn.getAttribute('data-channel') || 'whatsapp';
            });
        });

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const dict = translations[currentLang];
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const phoneInput = document.getElementById('phone');
            const topicSelect = document.getElementById('topic');
            const messageInput = document.getElementById('message');

            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            const phone = phoneInput ? phoneInput.value.trim() : '';
            const topicText = topicSelect && topicSelect.selectedOptions[0]
                ? topicSelect.selectedOptions[0].textContent
                : 'General Inquiry';
            const message = messageInput.value.trim();

            const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

            [nameInput, emailInput, messageInput].forEach((field) => field.classList.remove('field-error'));

            if (!name || !emailValid || !message) {
                if (!name) nameInput.classList.add('field-error');
                if (!emailValid) emailInput.classList.add('field-error');
                if (!message) messageInput.classList.add('field-error');

                formStatus.hidden = false;
                formStatus.className = 'form-status is-error';
                formStatus.textContent = dict['contact.form.errRequired'];

                const firstInvalid = contactForm.querySelector('.field-error');
                if (firstInvalid) firstInvalid.focus();
                return;
            }

            const summaryLines = [
                `Hello StartCare PPEC,`,
                ``,
                `Topic: ${topicText}`,
                `Name: ${name}`,
                `Email: ${email}`,
                phone ? `Phone: ${phone}` : null,
                ``,
                `Message:`,
                message
            ].filter((line) => line !== null).join('\n');

            if (selectedChannel === 'email') {
                const subject = encodeURIComponent(`StartCare PPEC Inquiry — ${topicText}`);
                const body = encodeURIComponent(summaryLines);
                window.location.href = `mailto:info@startcareppec.com?subject=${subject}&body=${body}`;
                formStatus.hidden = false;
                formStatus.className = 'form-status is-success';
                formStatus.textContent = dict['contact.form.sentEmail'];
            } else {
                const waUrl = `https://wa.me/19413406868?text=${encodeURIComponent(summaryLines)}`;
                window.open(waUrl, '_blank', 'noopener,noreferrer');
                formStatus.hidden = false;
                formStatus.className = 'form-status is-success';
                formStatus.textContent = dict['contact.form.sentWhatsapp'];
            }
        });
    }
});
