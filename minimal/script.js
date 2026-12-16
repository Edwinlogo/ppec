'use strict';

// ==========================================================================
// Trilingual Dictionary (English / Español / Português)
// ==========================================================================
const i18n = {
    en: {
        '_meta.title': 'StartCare PPEC | Minimalist Family Guide — Sarasota, FL',
        '_meta.description': 'State-licensed Prescribed Pediatric Extended Care (PPEC) in Sarasota, FL. Skilled nursing, therapies, and hands-on Medicaid & insurance support for families. English, Español & Português.',
        'a11y.skip': 'Skip to main content',
        'menu.tapHint': 'Menu',
        'menu.close': 'Close',
        'menu.whatsapp': 'WhatsApp Us',
        'nav.home': 'Home',
        'nav.families': 'Insurance',
        'nav.services': 'Services',
        'nav.eligibility': 'Eligibility',
        'nav.steps': 'Enrollment',
        'nav.contact': 'Contact',

        'hero.eyebrow': 'Sarasota, FL · English · Español · Português',
        'hero.title': 'Pediatric medical care & therapies, simplified for your family.',
        'hero.lead': 'A state-licensed PPEC day center offering skilled nursing, integrated therapies, and hands-on insurance guidance for medically complex children ages 0–20.',
        'hero.ctaPrimary': 'Schedule a Visit',
        'hero.ctaSecondary': 'Insurance & Coverage',
        'hero.fact1Label': 'Coverage',
        'hero.fact1Val': 'Medicaid & Plans',
        'hero.fact2Label': 'Care Team',
        'hero.fact2Val': 'RN, LPN & Therapies',
        'hero.fact3Label': 'Hours',
        'hero.fact3Val': 'Mon–Fri · 7 AM–6 PM',
        'hero.slide1': 'Compassionate RN & LPN supervision every day',
        'hero.slide2': 'Warm, safe developmental play with peers',
        'hero.slide3': 'Physical, occupational, speech & respiratory care on site',

        'families.kicker': 'For Families & Insurance',
        'families.title': 'We help you navigate insurance so your child gets care.',
        'families.desc': 'Paperwork should never stand between a child and skilled medical support. As a licensed Florida PPEC center, our team guides parents through coverage checks, Medicaid questions, and physician authorizations without the stress.',
        'families.calloutTag': 'No-Cost Coverage for Eligible Families',
        'families.calloutText': 'Qualifying children with Florida Medicaid or approved managed care plans can receive full PPEC nursing, on-site therapies, and coordinated medical transportation with zero out-of-pocket fees.',
        'families.calloutLink': 'Ask our Family Coordinator on WhatsApp →',
        'families.p1Title': 'Medicaid & Benefits Guidance',
        'families.p1Desc': "Don't have Medicaid yet or unsure about waivers? We walk your family through applications, renewals, and benefit options.",
        'families.p2Title': 'We Handle Authorizations',
        'families.p2Desc': 'Our admissions team communicates directly with your pediatrician and insurance plan to request orders and track approvals.',
        'families.p3Title': 'Coordinated Transportation',
        'families.p3Desc': 'Safe, reliable daily rides coordinated for eligible families so getting to and from the center is effortless.',
        'families.p4Title': 'Support in Your Language',
        'families.p4Desc': 'Clear communication and family education in English, Spanish, and Portuguese so you always feel heard and confident.',

        'services.kicker': 'All Under One Roof',
        'services.title': 'Clinical & Therapy Services',
        'services.s1Title': 'Skilled Nursing',
        'services.s1Desc': 'Continuous RN & LPN care: medications, feeding tubes, tracheostomy, oxygen and seizure monitoring.',
        'services.s2Title': 'Physical Therapy',
        'services.s2Desc': 'Play-based sessions focused on mobility, strength, balance, and gross motor milestones.',
        'services.s3Title': 'Occupational Therapy',
        'services.s3Desc': 'Fine motor coordination, sensory integration, adaptive play, and everyday independence.',
        'services.s4Title': 'Speech & Feeding',
        'services.s4Desc': 'Communication skills, AAC device support, swallowing safety, and pediatric feeding therapy.',
        'services.s5Title': 'Respiratory Care',
        'services.s5Desc': 'Airway management, nebulizer treatments, oxygen saturation tracking, and pulmonary care.',
        'services.s6Title': 'Developmental Play',
        'services.s6Desc': 'Age-appropriate social, cognitive, and sensory enrichment in a safe, joyful group space.',

        'eligibility.summary': 'Who qualifies for StartCare PPEC? (Ages 0–20)',
        'eligibility.intro': 'Children from birth to age 20 with a physician prescription for ongoing skilled nursing or medical supervision may qualify, including those with:',
        'eligibility.c1': 'Cerebral Palsy',
        'eligibility.c2': 'Seizure Disorders',
        'eligibility.c3': 'Respiratory Conditions',
        'eligibility.c4': 'Genetic Conditions',
        'eligibility.c5': 'Prematurity Care',
        'eligibility.c6': 'Feeding Tubes (G/NG)',
        'eligibility.c7': 'Tracheostomy Care',
        'eligibility.c8': 'Developmental Delays',

        'steps.kicker': 'Getting Started',
        'steps.title': 'From First Call to Welcome Day',
        'steps.s1Title': 'Connect & Tour',
        'steps.s1Desc': 'Call, message on WhatsApp, or visit our Sarasota center. Ask anything about care or insurance.',
        'steps.s2Title': 'Records & Assessment',
        'steps.s2Desc': 'We gather medical records with your permission and complete a gentle nursing intake assessment.',
        'steps.s3Title': 'Care Plan & Doctor Sign-Off',
        'steps.s3Desc': 'Our RN drafts an individualized Plan of Care and coordinates directly with your pediatrician.',
        'steps.s4Title': 'Approval & Start Date',
        'steps.s4Desc': "We submit authorizations to Medicaid or your health plan and schedule your child's first day.",

        'contact.kicker': 'Talk With Us',
        'contact.title': 'Questions about insurance or enrollment?',
        'contact.desc': 'Reach out directly — our team responds in English, Spanish, and Portuguese.',
        'contact.phoneLabel': 'Phone & WhatsApp',
        'contact.emailLabel': 'Email',
        'contact.addressLabel': 'Location',
        'contact.hoursLabel': 'Hours',
        'contact.hoursVal': 'Monday – Friday, 7:00 AM – 6:00 PM',

        'form.name': 'Full Name',
        'form.namePh': 'Parent, guardian, or provider',
        'form.phone': 'Phone / WhatsApp',
        'form.topic': 'Topic',
        'form.tInsurance': 'Insurance & Medicaid Help',
        'form.tTour': 'Schedule a Facility Tour',
        'form.tEnroll': 'Child Enrollment',
        'form.tReferral': 'Physician Referral',
        'form.message': 'How can we help?',
        'form.messagePh': 'Share your question or preferred time to talk (please avoid sensitive medical IDs).',
        'form.privacy': 'For your privacy, please do not enter Medicaid or Social Security numbers here.',
        'form.sendWa': 'Send via WhatsApp',
        'form.sendEmail': 'Send via Email',
        'form.err': 'Please enter your name and a brief message.',
        'form.okWa': 'Opening WhatsApp with your message ready for StartCare PPEC.',
        'form.okEmail': 'Opening your email app addressed to info@startcareppec.com.',
        'form.waGreeting': 'Hello StartCare PPEC,',

        'footer.fullSite': 'Classic View',
        'footer.rights': 'All rights reserved.'
    },

    es: {
        '_meta.title': 'StartCare PPEC | Guía Minimalista para Familias — Sarasota, FL',
        '_meta.description': 'Centro médico pediátrico licenciado (PPEC) en Sarasota, FL. Enfermería especializada, terapias y apoyo paso a paso con Medicaid y seguros para familias. Inglés, Español y Portugués.',
        'a11y.skip': 'Ir al contenido principal',
        'menu.tapHint': 'Menú',
        'menu.close': 'Cerrar',
        'menu.whatsapp': 'Escríbenos por WhatsApp',
        'nav.home': 'Inicio',
        'nav.families': 'Seguros',
        'nav.services': 'Servicios',
        'nav.eligibility': 'Elegibilidad',
        'nav.steps': 'Admisión',
        'nav.contact': 'Contacto',

        'hero.eyebrow': 'Sarasota, FL · English · Español · Português',
        'hero.title': 'Cuidado médico pediátrico y terapias, más simple para tu familia.',
        'hero.lead': 'Centro PPEC con licencia estatal que ofrece enfermería especializada, terapias integradas y acompañamiento con el seguro médico para niños de 0 a 20 años.',
        'hero.ctaPrimary': 'Agendar Visita',
        'hero.ctaSecondary': 'Seguro y Cobertura',
        'hero.fact1Label': 'Cobertura',
        'hero.fact1Val': 'Medicaid y Planes',
        'hero.fact2Label': 'Equipo',
        'hero.fact2Val': 'RN, LPN y Terapias',
        'hero.fact3Label': 'Horario',
        'hero.fact3Val': 'Lun–Vie · 7 AM–6 PM',
        'hero.slide1': 'Supervisión diaria de enfermería RN y LPN con calidez',
        'hero.slide2': 'Actividades de desarrollo seguras junto a otros niños',
        'hero.slide3': 'Terapia física, ocupacional, del habla y respiratoria en un solo lugar',

        'families.kicker': 'Para Familias y Seguros',
        'families.title': 'Te ayudamos con el seguro para que tu hijo acceda al cuidado.',
        'families.desc': 'Los trámites nunca deben ser un obstáculo entre un niño y su atención médica. Como centro PPEC licenciado en Florida, acompañamos a los padres con la verificación de cobertura, dudas sobre Medicaid y autorizaciones médicas sin complicaciones.',
        'families.calloutTag': 'Sin Costo Directo para Familias Elegibles',
        'families.calloutText': 'Los niños que califican con Florida Medicaid o planes de cuidado administrado aprobados pueden recibir enfermería PPEC, terapias en el centro y transporte médico coordinado sin costos de bolsillo.',
        'families.calloutLink': 'Consulta con nuestra Coordinadora por WhatsApp →',
        'families.p1Title': 'Orientación con Medicaid y Beneficios',
        'families.p1Desc': '¿Aún no tienes Medicaid o tienes dudas sobre waivers? Te guiamos paso a paso con solicitudes, renovaciones y beneficios.',
        'families.p2Title': 'Gestionamos las Autorizaciones',
        'families.p2Desc': 'Nuestro equipo de admisiones coordina directamente con tu pediatra y tu aseguradora para solicitar órdenes y aprobar el servicio.',
        'families.p3Title': 'Transporte Médico Coordinado',
        'families.p3Desc': 'Traslados diarios seguros y confiables coordinados para familias elegibles, facilitando la rutina de cada día.',
        'families.p4Title': 'Atención en Tu Idioma',
        'families.p4Desc': 'Comunicación clara y orientación familiar en inglés, español y portugués para que siempre te sientas acompañado.',

        'services.kicker': 'Todo Bajo un Mismo Techo',
        'services.title': 'Servicios Clínicos y Terapias',
        'services.s1Title': 'Enfermería Especializada',
        'services.s1Desc': 'Cuidado continuo por RN y LPN: medicamentos, sondas de alimentación, traqueostomía, oxígeno y control de convulsiones.',
        'services.s2Title': 'Terapia Física',
        'services.s2Desc': 'Sesiones lúdicas enfocadas en movilidad, fuerza, equilibrio y metas motoras gruesas.',
        'services.s3Title': 'Terapia Ocupacional',
        'services.s3Desc': 'Motricidad fina, integración sensorial, juego adaptado e independencia en actividades diarias.',
        'services.s4Title': 'Habla y Alimentación',
        'services.s4Desc': 'Comunicación, apoyo con dispositivos CAA, deglución segura y terapia de alimentación pediátrica.',
        'services.s5Title': 'Cuidado Respiratorio',
        'services.s5Desc': 'Manejo de vías aéreas, nebulizaciones, monitoreo de oxígeno y protocolos pulmonares.',
        'services.s6Title': 'Juego y Desarrollo',
        'services.s6Desc': 'Estimulación social, cognitiva y sensorial adaptada a cada edad en un ambiente seguro y alegre.',

        'eligibility.summary': '¿Quiénes califican para StartCare PPEC? (0 a 20 años)',
        'eligibility.intro': 'Los niños desde recién nacidos hasta los 20 años con orden médica para enfermería especializada o supervisión clínica continua pueden calificar, incluyendo:',
        'eligibility.c1': 'Parálisis Cerebral',
        'eligibility.c2': 'Trastornos Convulsivos',
        'eligibility.c3': 'Condiciones Respiratorias',
        'eligibility.c4': 'Condiciones Genéticas',
        'eligibility.c5': 'Cuidado por Prematuridad',
        'eligibility.c6': 'Sondas de Alimentación (G/NG)',
        'eligibility.c7': 'Cuidado de Traqueostomía',
        'eligibility.c8': 'Retrasos del Desarrollo',

        'steps.kicker': 'Cómo Empezar',
        'steps.title': 'De la Primera Llamada al Día de Bienvenida',
        'steps.s1Title': 'Contáctanos y Visítanos',
        'steps.s1Desc': 'Llámanos, escribe por WhatsApp o agenda una visita en Sarasota para resolver dudas sobre cuidado o seguros.',
        'steps.s2Title': 'Historial y Evaluación',
        'steps.s2Desc': 'Con tu autorización reunimos el historial clínico y realizamos una evaluación inicial de enfermería.',
        'steps.s3Title': 'Plan de Cuidado y Firma Médica',
        'steps.s3Desc': 'Nuestra enfermera registrada diseña el plan personalizado y coordina la firma con tu pediatra.',
        'steps.s4Title': 'Aprobación e Inicio',
        'steps.s4Desc': 'Enviamos las autorizaciones a Medicaid o a tu seguro y coordinamos el primer día de tu hijo.',

        'contact.kicker': 'Hablemos',
        'contact.title': '¿Dudas sobre seguros o inscripción?',
        'contact.desc': 'Escríbenos directamente: te atendemos en inglés, español y portugués.',
        'contact.phoneLabel': 'Teléfono y WhatsApp',
        'contact.emailLabel': 'Correo Electrónico',
        'contact.addressLabel': 'Ubicación',
        'contact.hoursLabel': 'Horario',
        'contact.hoursVal': 'Lunes – Viernes, 7:00 AM – 6:00 PM',

        'form.name': 'Nombre Completo',
        'form.namePh': 'Padre, madre, tutor o médico',
        'form.phone': 'Teléfono / WhatsApp',
        'form.topic': 'Motivo',
        'form.tInsurance': 'Ayuda con Seguro y Medicaid',
        'form.tTour': 'Agendar una Visita',
        'form.tEnroll': 'Inscripción de un Niño',
        'form.tReferral': 'Referencia Médica',
        'form.message': '¿Cómo podemos ayudarte?',
        'form.messagePh': 'Cuéntanos tu consulta o el horario preferido para hablar (no incluyas números médicos confidenciales).',
        'form.privacy': 'Por tu privacidad, por favor no ingreses números de Medicaid ni Seguro Social aquí.',
        'form.sendWa': 'Enviar por WhatsApp',
        'form.sendEmail': 'Enviar por Correo',
        'form.err': 'Por favor ingresa tu nombre y un mensaje breve.',
        'form.okWa': 'Abriendo WhatsApp con tu mensaje listo para StartCare PPEC.',
        'form.okEmail': 'Abriendo tu aplicación de correo hacia info@startcareppec.com.',
        'form.waGreeting': 'Hola StartCare PPEC,',

        'footer.fullSite': 'Versión Clásica',
        'footer.rights': 'Todos los derechos reservados.'
    },

    pt: {
        '_meta.title': 'StartCare PPEC | Guia Minimalista para Famílias — Sarasota, FL',
        '_meta.description': 'Centro pediátrico licenciado (PPEC) em Sarasota, FL. Enfermagem especializada, terapias e apoio completo com Medicaid e planos de saúde para famílias. Inglês, Espanhol e Português.',
        'a11y.skip': 'Ir para o conteúdo principal',
        'menu.tapHint': 'Menu',
        'menu.close': 'Fechar',
        'menu.whatsapp': 'Falar no WhatsApp',
        'nav.home': 'Início',
        'nav.families': 'Seguro',
        'nav.services': 'Serviços',
        'nav.eligibility': 'Elegibilidade',
        'nav.steps': 'Admissão',
        'nav.contact': 'Contato',

        'hero.eyebrow': 'Sarasota, FL · English · Español · Português',
        'hero.title': 'Cuidado médico pediátrico e terapias, simples para sua família.',
        'hero.lead': 'Centro PPEC licenciado pelo estado com enfermagem especializada, terapias integradas e orientação prática com seguro de saúde para crianças de 0 a 20 anos.',
        'hero.ctaPrimary': 'Agendar Visita',
        'hero.ctaSecondary': 'Seguro e Cobertura',
        'hero.fact1Label': 'Cobertura',
        'hero.fact1Val': 'Medicaid e Planos',
        'hero.fact2Label': 'Equipe',
        'hero.fact2Val': 'RN, LPN e Terapias',
        'hero.fact3Label': 'Horário',
        'hero.fact3Val': 'Seg–Sex · 7h–18h',
        'hero.slide1': 'Supervisão diária e acolhedora por enfermeiros RN e LPN',
        'hero.slide2': 'Atividades de desenvolvimento seguras com outras crianças',
        'hero.slide3': 'Fisioterapia, terapia ocupacional, fonoaudiologia e cuidado respiratório no local',

        'families.kicker': 'Para Famílias e Seguros',
        'families.title': 'Ajudamos sua família com o seguro para garantir o atendimento.',
        'families.desc': 'A burocracia nunca deve impedir uma criança de receber cuidados médicos especializados. Como centro PPEC licenciado na Flórida, orientamos os pais na verificação de cobertura, dúvidas sobre o Medicaid e autorizações médicas sem estresse.',
        'families.calloutTag': 'Sem Custo Direto para Famílias Elegíveis',
        'families.calloutText': 'Crianças elegíveis com Florida Medicaid ou planos gerenciados aprovados podem receber enfermagem PPEC, terapias no centro e transporte médico coordenado sem despesas diretas para a família.',
        'families.calloutLink': 'Fale com nossa Coordenadora no WhatsApp →',
        'families.p1Title': 'Orientação sobre Medicaid e Benefícios',
        'families.p1Desc': 'Ainda não tem Medicaid ou tem dúvidas sobre waivers? Ajudamos sua família em solicitações, renovações e opções de cobertura.',
        'families.p2Title': 'Cuidamos das Autorizações',
        'families.p2Desc': 'Nossa equipe fala diretamente com o pediatra e com o plano de saúde para solicitar prescrições e acompanhar a aprovação.',
        'families.p3Title': 'Transporte Médico Coordenado',
        'families.p3Desc': 'Transporte diário seguro e confiável coordenado para famílias elegíveis, trazendo tranquilidade para a sua rotina.',
        'families.p4Title': 'Atendimento no Seu Idioma',
        'families.p4Desc': 'Comunicação clara e apoio às famílias em inglês, espanhol e português para que você se sinta sempre acolhido.',

        'services.kicker': 'Tudo em Um Só Lugar',
        'services.title': 'Serviços Clínicos e Terapias',
        'services.s1Title': 'Enfermagem Especializada',
        'services.s1Desc': 'Cuidado contínuo por RN e LPN: medicações, sondas de alimentação, traqueostomia, oxigênio e monitoramento de crises.',
        'services.s2Title': 'Fisioterapia Pediátrica',
        'services.s2Desc': 'Sessões lúdicas focadas em mobilidade, força, equilíbrio e desenvolvimento motor grosso.',
        'services.s3Title': 'Terapia Ocupacional',
        'services.s3Desc': 'Coordenação motora fina, integração sensorial, brincar adaptado e autonomia nas tarefas do dia a dia.',
        'services.s4Title': 'Fonoaudiologia e Alimentação',
        'services.s4Desc': 'Comunicação, apoio com dispositivos CAA, deglutição segura e terapia alimentar pediátrica.',
        'services.s5Title': 'Cuidado Respiratório',
        'services.s5Desc': 'Manejo de vias aéreas, nebulizações, monitoramento de saturação de oxigênio e protocolos pulmonares.',
        'services.s6Title': 'Atividades de Desenvolvimento',
        'services.s6Desc': 'Estímulo social, cognitivo e sensorial adequado a cada faixa etária em um ambiente seguro e alegre.',

        'eligibility.summary': 'Quem pode participar da StartCare PPEC? (0 a 20 anos)',
        'eligibility.intro': 'Crianças do nascimento aos 20 anos com prescrição médica para enfermagem especializada ou supervisão clínica contínua podem ser elegíveis, incluindo casos de:',
        'eligibility.c1': 'Paralisia Cerebral',
        'eligibility.c2': 'Distúrbios Convulsivos',
        'eligibility.c3': 'Condições Respiratórias',
        'eligibility.c4': 'Condições Genéticas',
        'eligibility.c5': 'Cuidados por Prematuridade',
        'eligibility.c6': 'Sondas de Alimentação (G/NG)',
        'eligibility.c7': 'Cuidados com Traqueostomia',
        'eligibility.c8': 'Atrasos no Desenvolvimento',

        'steps.kicker': 'Como Começar',
        'steps.title': 'Do Primeiro Contato ao Dia de Boas-Vindas',
        'steps.s1Title': 'Converse e Visite',
        'steps.s1Desc': 'Ligue, envie mensagem no WhatsApp ou visite nosso centro em Sarasota para tirar dúvidas sobre cuidados ou seguro.',
        'steps.s2Title': 'Histórico e Avaliação',
        'steps.s2Desc': 'Com sua autorização solicitamos os registros médicos e realizamos uma avaliação inicial de enfermagem.',
        'steps.s3Title': 'Plano de Cuidado e Pediatra',
        'steps.s3Desc': 'Nossa enfermeira registrada cria um Plano de Cuidado individualizado e coordena a assinatura com o pediatra.',
        'steps.s4Title': 'Aprovação e Início',
        'steps.s4Desc': 'Enviamos tudo ao Medicaid ou ao seu plano de saúde e agendamos o primeiro dia da criança assim que aprovado.',

        'contact.kicker': 'Fale Conosco',
        'contact.title': 'Dúvidas sobre seguro ou matrícula?',
        'contact.desc': 'Entre em contato direto — nossa equipe atende em inglês, espanhol e português.',
        'contact.phoneLabel': 'Telefone e WhatsApp',
        'contact.emailLabel': 'E-mail',
        'contact.addressLabel': 'Endereço',
        'contact.hoursLabel': 'Horário',
        'contact.hoursVal': 'Segunda – Sexta, 7:00 AM – 6:00 PM',

        'form.name': 'Nome Completo',
        'form.namePh': 'Mãe, pai, responsável ou médico',
        'form.phone': 'Telefone / WhatsApp',
        'form.topic': 'Assunto',
        'form.tInsurance': 'Ajuda com Seguro e Medicaid',
        'form.tTour': 'Agendar Visita ao Centro',
        'form.tEnroll': 'Matrícula de Criança',
        'form.tReferral': 'Encaminhamento Médico',
        'form.message': 'Como podemos ajudar?',
        'form.messagePh': 'Compartilhe sua dúvida ou melhor horário para conversar (evite informar números médicos sigilosos).',
        'form.privacy': 'Para sua privacidade, não informe números de Medicaid ou Seguro Social neste formulário.',
        'form.sendWa': 'Enviar pelo WhatsApp',
        'form.sendEmail': 'Enviar por E-mail',
        'form.err': 'Por favor, informe seu nome e uma breve mensagem.',
        'form.okWa': 'Abrindo o WhatsApp com sua mensagem pronta para a StartCare PPEC.',
        'form.okEmail': 'Abrindo seu aplicativo de e-mail para info@startcareppec.com.',
        'form.waGreeting': 'Olá StartCare PPEC,',

        'footer.fullSite': 'Versão Clássica',
        'footer.rights': 'Todos os direitos reservados.'
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // 1. Dynamic Year
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    // 2. Theme Toggle
    const themeToggle = document.getElementById('themeToggle');
    const themeMeta = document.querySelector('meta[name="theme-color"]');

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        try { localStorage.setItem('sc_min_theme', theme); } catch (e) {}
        if (themeToggle) themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
        if (themeMeta) themeMeta.setAttribute('content', theme === 'dark' ? '#0D1522' : '#1B3971');
    }

    applyTheme(document.documentElement.getAttribute('data-theme') || 'light');

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            applyTheme(next);
        });
    }

    // 3. Language Management (EN / ES / PT)
    const langButtons = document.querySelectorAll('.lang-btn[data-lang]');
    const metaDesc = document.querySelector('meta[name="description"]');
    let currentLang = 'en';

    try {
        const saved = localStorage.getItem('sc_min_lang');
        if (saved && i18n[saved]) {
            currentLang = saved;
        } else {
            const browserLang = (navigator.language || '').toLowerCase();
            if (browserLang.startsWith('pt')) currentLang = 'pt';
            else if (browserLang.startsWith('es')) currentLang = 'es';
        }
    } catch (e) {}

    function applyLang(lang) {
        if (!i18n[lang]) return;
        currentLang = lang;
        document.documentElement.lang = lang;
        try { localStorage.setItem('sc_min_lang', lang); } catch (e) {}

        const dict = i18n[lang];
        if (dict['_meta.title']) document.title = dict['_meta.title'];
        if (metaDesc && dict['_meta.description']) {
            metaDesc.setAttribute('content', dict['_meta.description']);
        }

        langButtons.forEach((btn) => {
            btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === lang));
        });

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            if (dict[key]) el.textContent = dict[key];
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (dict[key]) el.setAttribute('placeholder', dict[key]);
        });
    }

    applyLang(currentLang);

    langButtons.forEach((btn) => {
        btn.addEventListener('click', () => applyLang(btn.getAttribute('data-lang')));
    });

    // 4. Radial Logo Menu
    const radialTrigger = document.getElementById('radialTrigger');
    const radialOverlay = document.getElementById('radialMenuOverlay');
    const radialBackdrop = document.getElementById('radialBackdrop');
    const radialClose = document.getElementById('radialClose');
    const radialNodes = document.querySelectorAll('.radial-node');

    function setRadialOpen(open) {
        if (!radialOverlay || !radialTrigger) return;
        radialOverlay.classList.toggle('is-open', open);
        radialOverlay.setAttribute('aria-hidden', String(!open));
        radialTrigger.setAttribute('aria-expanded', String(open));
        document.body.classList.toggle('menu-open', open);

        if (open && radialClose) {
            setTimeout(() => radialClose.focus(), 60);
        } else if (!open) {
            radialTrigger.focus();
        }
    }

    if (radialTrigger) {
        radialTrigger.addEventListener('click', () => {
            const isOpen = radialOverlay && radialOverlay.classList.contains('is-open');
            setRadialOpen(!isOpen);
        });
    }

    if (radialClose) radialClose.addEventListener('click', () => setRadialOpen(false));
    if (radialBackdrop) radialBackdrop.addEventListener('click', () => setRadialOpen(false));

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && radialOverlay && radialOverlay.classList.contains('is-open')) {
            setRadialOpen(false);
        }
    });

    radialNodes.forEach((node) => {
        node.addEventListener('click', () => {
            const targetId = node.getAttribute('href');
            setRadialOpen(false);
            if (targetId === '#eligibility') {
                const details = document.getElementById('eligibility');
                if (details && details.tagName === 'DETAILS') details.open = true;
            }
        });
    });

    // 5. Accessible Horizontal Carousels (Scroll-Snap + Arrows + Dots)
    document.querySelectorAll('.carousel[data-carousel]').forEach((carousel) => {
        const name = carousel.getAttribute('data-carousel');
        const track = carousel.querySelector('.carousel-track');
        const slides = Array.from(track ? track.children : []);
        const dotsWrap = carousel.querySelector('.carousel-dots');
        const prevButtons = document.querySelectorAll(
            `[data-carousel="${name}"] .carousel-btn.prev, [data-controls="${name}"] .carousel-btn.prev`
        );
        const nextButtons = document.querySelectorAll(
            `[data-carousel="${name}"] .carousel-btn.next, [data-controls="${name}"] .carousel-btn.next`
        );

        if (!track || slides.length === 0) return;

        let activeIndex = 0;

        // Build dot buttons
        const dots = [];
        if (dotsWrap) {
            dotsWrap.innerHTML = '';
            slides.forEach((_, idx) => {
                const dot = document.createElement('button');
                dot.type = 'button';
                dot.className = 'carousel-dot';
                dot.setAttribute('aria-label', `Slide ${idx + 1}`);
                dot.setAttribute('aria-selected', String(idx === 0));
                dot.addEventListener('click', () => scrollToSlide(idx));
                dotsWrap.appendChild(dot);
                dots.push(dot);
            });
        }

        function setActiveDot(idx) {
            activeIndex = Math.max(0, Math.min(idx, slides.length - 1));
            dots.forEach((d, i) => d.setAttribute('aria-selected', String(i === activeIndex)));
        }

        function scrollToSlide(idx) {
            const targetIdx = (idx + slides.length) % slides.length;
            const slide = slides[targetIdx];
            if (!slide) return;
            track.scrollTo({
                left: slide.offsetLeft - track.offsetLeft,
                behavior: 'smooth'
            });
            setActiveDot(targetIdx);
        }

        prevButtons.forEach((btn) => btn.addEventListener('click', () => scrollToSlide(activeIndex - 1)));
        nextButtons.forEach((btn) => btn.addEventListener('click', () => scrollToSlide(activeIndex + 1)));

        // Keyboard navigation when track is focused
        track.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight') {
                e.preventDefault();
                scrollToSlide(activeIndex + 1);
            } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                scrollToSlide(activeIndex - 1);
            }
        });

        // Sync active dot on manual touch/swipe scroll
        let scrollRaf = false;
        track.addEventListener('scroll', () => {
            if (scrollRaf) return;
            scrollRaf = true;
            window.requestAnimationFrame(() => {
                const trackLeft = track.scrollLeft + track.offsetLeft;
                let closestIdx = 0;
                let closestDist = Infinity;
                slides.forEach((slide, i) => {
                    const dist = Math.abs(slide.offsetLeft - trackLeft);
                    if (dist < closestDist) {
                        closestDist = dist;
                        closestIdx = i;
                    }
                });
                setActiveDot(closestIdx);
                scrollRaf = false;
            });
        }, { passive: true });
    });

    // 6. Contact Form (WhatsApp / Email Dispatch)
    const form = document.getElementById('contactForm');
    const statusEl = document.getElementById('formStatus');

    if (form && statusEl) {
        let channel = 'whatsapp';

        form.querySelectorAll('button[type="submit"][data-channel]').forEach((btn) => {
            btn.addEventListener('click', () => {
                channel = btn.getAttribute('data-channel') || 'whatsapp';
            });
        });

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const dict = i18n[currentLang];
            const nameEl = document.getElementById('fName');
            const phoneEl = document.getElementById('fPhone');
            const topicEl = document.getElementById('fTopic');
            const msgEl = document.getElementById('fMessage');

            const name = nameEl.value.trim();
            const phone = phoneEl ? phoneEl.value.trim() : '';
            const topic = topicEl && topicEl.selectedOptions[0]
                ? topicEl.selectedOptions[0].textContent
                : '';
            const message = msgEl.value.trim();

            nameEl.classList.remove('is-invalid');
            msgEl.classList.remove('is-invalid');

            if (!name || !message) {
                if (!name) nameEl.classList.add('is-invalid');
                if (!message) msgEl.classList.add('is-invalid');
                statusEl.hidden = false;
                statusEl.className = 'form-status is-error';
                statusEl.textContent = dict['form.err'];
                (form.querySelector('.is-invalid') || nameEl).focus();
                return;
            }

            const bodyText = [
                dict['form.waGreeting'],
                '',
                `${dict['form.topic']}: ${topic}`,
                `${dict['form.name']}: ${name}`,
                phone ? `${dict['form.phone']}: ${phone}` : null,
                '',
                message
            ].filter((l) => l !== null).join('\n');

            if (channel === 'email') {
                const subject = encodeURIComponent(`StartCare PPEC — ${topic}`);
                window.location.href = `mailto:info@startcareppec.com?subject=${subject}&body=${encodeURIComponent(bodyText)}`;
                statusEl.hidden = false;
                statusEl.className = 'form-status is-success';
                statusEl.textContent = dict['form.okEmail'];
            } else {
                const waUrl = `https://wa.me/19413406868?text=${encodeURIComponent(bodyText)}`;
                window.open(waUrl, '_blank', 'noopener,noreferrer');
                statusEl.hidden = false;
                statusEl.className = 'form-status is-success';
                statusEl.textContent = dict['form.okWa'];
            }
        });
    }
});
