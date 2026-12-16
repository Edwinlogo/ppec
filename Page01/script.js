'use strict';

// ==========================================================================
// Trilingual Dictionary (English / Español / Português)
// ==========================================================================
const i18n = {
    en: {
        '_meta.title.home': 'StartCare PPEC | Minimalist Family Guide — Sarasota, FL',
        '_meta.title.services': 'Services & Eligibility | StartCare PPEC — Sarasota, FL',
        '_meta.title.contact': 'Contact & Tours | StartCare PPEC — Sarasota, FL',
        '_meta.description': 'State-licensed Prescribed Pediatric Extended Care (PPEC) in Sarasota, FL. Skilled nursing, therapies, and Medicaid & insurance guidance for families.',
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
        'nav.backHome': '← Back to Home',

        'hero.title': 'Pediatric medical care & therapies, simplified for your family.',
        'hero.lead': 'A state-licensed PPEC day center offering skilled nursing, integrated therapies, and hands-on insurance guidance for medically complex children ages 0–20.',
        'hero.ctaPrimary': 'Schedule a Visit',
        'hero.ctaServices': 'Explore Services',
        'hero.fact1Label': 'Coverage',
        'hero.fact1Val': 'Medicaid & Plans',
        'hero.fact2Label': 'Care Team',
        'hero.fact2Val': 'RN, LPN & Therapies',
        'hero.fact3Label': 'Hours',
        'hero.fact3Val': 'Mon–Fri · 7 AM–6 PM',
        'hero.slide1': 'Compassionate RN & LPN supervision every day',
        'hero.slide2': 'Warm, safe developmental play with peers',
        'hero.slide3': 'Physical, occupational, speech & respiratory care on site',

        'families.kicker': 'Insurance & Families',
        'families.title': 'We help with your insurance.',
        'families.desc': 'Florida Medicaid and qualifying plans typically cover PPEC nursing, therapies, and transport at no direct cost to eligible families.',
        'families.calloutTag': 'No-Cost Coverage for Eligible Families',
        'families.calloutText': 'Our coordinators verify coverage, assist with Medicaid steps, and manage approvals for you.',
        'families.calloutLink': 'Ask on WhatsApp →',
        'families.p1Title': 'Medicaid & Benefits Guidance',
        'families.p1Desc': 'Step-by-step help with Medicaid applications, renewals, and waiver questions.',
        'families.p2Title': 'We Handle Authorizations',
        'families.p2Desc': 'We work directly with your pediatrician and health plan to secure approvals.',
        'families.p3Title': 'Coordinated Transportation',
        'families.p3Desc': 'Safe daily rides coordinated for eligible families to and from the center.',

        'steps.kicker': 'Getting Started',
        'steps.title': 'From First Call to Welcome Day',
        'steps.s1Title': 'Connect & Tour',
        'steps.s1Desc': 'Call, WhatsApp, or visit our Sarasota center to ask about care or insurance.',
        'steps.s2Title': 'Records & Assessment',
        'steps.s2Desc': 'We request medical records with your consent and do a gentle nursing review.',
        'steps.s3Title': 'Care Plan & Doctor Sign-Off',
        'steps.s3Desc': 'Our RN drafts a personalized Plan of Care and coordinates with your pediatrician.',
        'steps.s4Title': 'Approval & Start Date',
        'steps.s4Desc': "We submit insurance authorizations and schedule your child's welcome day.",

        'homeLinks.servicesKicker': 'Clinical Care',
        'homeLinks.servicesTitle': 'Explore Services & Eligibility →',
        'homeLinks.servicesDesc': 'Skilled nursing, PT, OT, speech, respiratory care, and who qualifies.',
        'homeLinks.contactKicker': 'Next Step',
        'homeLinks.contactTitle': 'Contact & Schedule a Tour →',
        'homeLinks.contactDesc': 'Message us on WhatsApp, email our team, or get Sarasota directions.',

        'services.kicker': 'All Under One Roof',
        'services.title': 'Clinical & Therapy Services',
        'services.pageDesc': "Coordinated pediatric nursing, therapies, and developmental support tailored to each child's care plan.",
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
        'services.ctaTitle': 'Ready to check eligibility or tour our center?',
        'services.ctaDesc': 'Our team helps verify your insurance and coordinate with your pediatrician.',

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
        '_meta.title.home': 'StartCare PPEC | Guía Minimalista para Familias — Sarasota, FL',
        '_meta.title.services': 'Servicios y Elegibilidad | StartCare PPEC — Sarasota, FL',
        '_meta.title.contact': 'Contacto y Visitas | StartCare PPEC — Sarasota, FL',
        '_meta.description': 'Centro médico pediátrico licenciado (PPEC) en Sarasota, FL. Enfermería especializada, terapias y apoyo con Medicaid y seguros para familias.',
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
        'nav.backHome': '← Volver al Inicio',

        'hero.title': 'Cuidado médico pediátrico y terapias, más simple para tu familia.',
        'hero.lead': 'Centro PPEC con licencia estatal que ofrece enfermería especializada, terapias integradas y acompañamiento con el seguro médico para niños de 0 a 20 años.',
        'hero.ctaPrimary': 'Agendar Visita',
        'hero.ctaServices': 'Ver Servicios',
        'hero.fact1Label': 'Cobertura',
        'hero.fact1Val': 'Medicaid y Planes',
        'hero.fact2Label': 'Equipo',
        'hero.fact2Val': 'RN, LPN y Terapias',
        'hero.fact3Label': 'Horario',
        'hero.fact3Val': 'Lun–Vie · 7 AM–6 PM',
        'hero.slide1': 'Supervisión diaria de enfermería RN y LPN con calidez',
        'hero.slide2': 'Actividades de desarrollo seguras junto a otros niños',
        'hero.slide3': 'Terapia física, ocupacional, del habla y respiratoria en un solo lugar',

        'families.kicker': 'Seguros y Familias',
        'families.title': 'Te ayudamos con tu seguro.',
        'families.desc': 'Florida Medicaid y planes elegibles suelen cubrir enfermería PPEC, terapias y transporte sin costo directo para las familias.',
        'families.calloutTag': 'Sin Costo Directo para Familias Elegibles',
        'families.calloutText': 'Verificamos tu cobertura, te guiamos con Medicaid y gestionamos las autorizaciones por ti.',
        'families.calloutLink': 'Consultar por WhatsApp →',
        'families.p1Title': 'Orientación con Medicaid y Beneficios',
        'families.p1Desc': 'Guía paso a paso con solicitudes de Medicaid, renovaciones y dudas sobre waivers.',
        'families.p2Title': 'Gestionamos las Autorizaciones',
        'families.p2Desc': 'Coordinamos directamente con tu pediatra y tu plan de salud para aprobar el servicio.',
        'families.p3Title': 'Transporte Médico Coordinado',
        'families.p3Desc': 'Traslados diarios seguros y coordinados para familias elegibles desde y hacia el centro.',

        'steps.kicker': 'Cómo Empezar',
        'steps.title': 'De la Primera Llamada al Día de Bienvenida',
        'steps.s1Title': 'Contáctanos y Visítanos',
        'steps.s1Desc': 'Llámanos, escribe por WhatsApp o visita el centro en Sarasota para resolver dudas.',
        'steps.s2Title': 'Historial y Evaluación',
        'steps.s2Desc': 'Con tu permiso reunimos el historial clínico y hacemos una evaluación de enfermería.',
        'steps.s3Title': 'Plan de Cuidado y Pediatra',
        'steps.s3Desc': 'Nuestra RN diseña un plan personalizado y coordina la firma con tu pediatra.',
        'steps.s4Title': 'Aprobación e Inicio',
        'steps.s4Desc': 'Enviamos las autorizaciones al seguro y coordinamos el primer día de tu hijo.',

        'homeLinks.servicesKicker': 'Atención Clínica',
        'homeLinks.servicesTitle': 'Ver Servicios y Elegibilidad →',
        'homeLinks.servicesDesc': 'Enfermería, terapia física, ocupacional, del habla, respiratoria y requisitos.',
        'homeLinks.contactKicker': 'Siguiente Paso',
        'homeLinks.contactTitle': 'Contacto y Agendar Visita →',
        'homeLinks.contactDesc': 'Escríbenos por WhatsApp, correo electrónico o consulta cómo llegar en Sarasota.',

        'services.kicker': 'Todo Bajo un Mismo Techo',
        'services.title': 'Servicios Clínicos y Terapias',
        'services.pageDesc': 'Enfermería pediátrica coordinada, terapias y apoyo al desarrollo adaptados al plan médico de cada niño.',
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
        'services.ctaTitle': '¿Listo para verificar elegibilidad o visitar el centro?',
        'services.ctaDesc': 'Nuestro equipo verifica tu seguro y coordina directamente con tu pediatra.',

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
        '_meta.title.home': 'StartCare PPEC | Guia Minimalista para Famílias — Sarasota, FL',
        '_meta.title.services': 'Serviços e Elegibilidade | StartCare PPEC — Sarasota, FL',
        '_meta.title.contact': 'Contato e Visitas | StartCare PPEC — Sarasota, FL',
        '_meta.description': 'Centro pediátrico licenciado (PPEC) em Sarasota, FL. Enfermagem especializada, terapias e orientação com Medicaid e planos de saúde para famílias.',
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
        'nav.backHome': '← Voltar ao Início',

        'hero.title': 'Cuidado médico pediátrico e terapias, simples para sua família.',
        'hero.lead': 'Centro PPEC licenciado pelo estado com enfermagem especializada, terapias integradas e orientação prática com seguro de saúde para crianças de 0 a 20 anos.',
        'hero.ctaPrimary': 'Agendar Visita',
        'hero.ctaServices': 'Ver Serviços',
        'hero.fact1Label': 'Cobertura',
        'hero.fact1Val': 'Medicaid e Planos',
        'hero.fact2Label': 'Equipe',
        'hero.fact2Val': 'RN, LPN e Terapias',
        'hero.fact3Label': 'Horário',
        'hero.fact3Val': 'Seg–Sex · 7h–18h',
        'hero.slide1': 'Supervisão diária e acolhedora por enfermeiros RN e LPN',
        'hero.slide2': 'Atividades de desenvolvimento seguras com outras crianças',
        'hero.slide3': 'Fisioterapia, terapia ocupacional, fonoaudiologia e cuidado respiratório no local',

        'families.kicker': 'Seguros e Famílias',
        'families.title': 'Ajudamos com o seu seguro.',
        'families.desc': 'O Florida Medicaid e planos elegíveis geralmente cobrem enfermagem PPEC, terapias e transporte sem custo direto às famílias.',
        'families.calloutTag': 'Sem Custo Direto para Famílias Elegíveis',
        'families.calloutText': 'Verificamos sua cobertura, orientamos no Medicaid e cuidamos das autorizações por você.',
        'families.calloutLink': 'Perguntar no WhatsApp →',
        'families.p1Title': 'Orientação sobre Medicaid e Benefícios',
        'families.p1Desc': 'Ajuda passo a passo com solicitações do Medicaid, renovações e dúvidas sobre waivers.',
        'families.p2Title': 'Cuidamos das Autorizações',
        'families.p2Desc': 'Falamos diretamente com o pediatra e o plano de saúde para obter as aprovações.',
        'families.p3Title': 'Transporte Médico Coordenado',
        'families.p3Desc': 'Transporte diário seguro e coordenado para famílias elegíveis até o centro.',

        'steps.kicker': 'Como Começar',
        'steps.title': 'Do Primeiro Contato ao Dia de Boas-Vindas',
        'steps.s1Title': 'Converse e Visite',
        'steps.s1Desc': 'Ligue, chame no WhatsApp ou visite nosso centro em Sarasota para tirar dúvidas.',
        'steps.s2Title': 'Histórico e Avaliação',
        'steps.s2Desc': 'Com sua autorização pedimos o histórico médico e fazemos uma avaliação de enfermagem.',
        'steps.s3Title': 'Plano de Cuidado e Pediatra',
        'steps.s3Desc': 'Nossa RN cria o Plano de Cuidado individualizado e coordena com o pediatra.',
        'steps.s4Title': 'Aprovação e Início',
        'steps.s4Desc': 'Enviamos as autorizações ao seguro e agendamos o primeiro dia da criança.',

        'homeLinks.servicesKicker': 'Cuidado Clínico',
        'homeLinks.servicesTitle': 'Ver Serviços e Elegibilidade →',
        'homeLinks.servicesDesc': 'Enfermagem, fisioterapia, terapia ocupacional, fonoaudiologia, respiratória e requisitos.',
        'homeLinks.contactKicker': 'Próximo Passo',
        'homeLinks.contactTitle': 'Contato e Agendar Visita →',
        'homeLinks.contactDesc': 'Fale conosco no WhatsApp, envie e-mail ou veja o endereço em Sarasota.',

        'services.kicker': 'Tudo em Um Só Lugar',
        'services.title': 'Serviços Clínicos e Terapias',
        'services.pageDesc': 'Enfermagem pediátrica coordenada, terapias e apoio ao desenvolvimento adaptados ao plano de cada criança.',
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
        'services.ctaTitle': 'Pronto para verificar elegibilidade ou visitar nosso centro?',
        'services.ctaDesc': 'Nossa equipe verifica seu seguro e coordena diretamente com o pediatra.',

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
    const pageKey = document.body.getAttribute('data-page') || 'home';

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

    // 3. Dropdown Language Selector (EN / ES / PT)
    const langDropdown = document.getElementById('langDropdown');
    const langToggle = document.getElementById('langToggle');
    const langMenu = document.getElementById('langMenu');
    const langCurrent = document.getElementById('langCurrent');
    const langOptions = document.querySelectorAll('.lang-option[data-lang]');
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

    function setLangMenuOpen(open) {
        if (!langToggle || !langMenu) return;
        langToggle.setAttribute('aria-expanded', String(open));
        langMenu.classList.toggle('is-open', open);
        langMenu.hidden = !open;
    }

    function applyLang(lang) {
        if (!i18n[lang]) return;
        currentLang = lang;
        document.documentElement.lang = lang;
        try { localStorage.setItem('sc_min_lang', lang); } catch (e) {}

        const dict = i18n[lang];
        const titleKey = `_meta.title.${pageKey}`;
        if (dict[titleKey]) document.title = dict[titleKey];
        if (metaDesc && dict['_meta.description']) {
            metaDesc.setAttribute('content', dict['_meta.description']);
        }

        if (langCurrent) langCurrent.textContent = lang.toUpperCase();
        langOptions.forEach((opt) => {
            opt.setAttribute('aria-checked', String(opt.getAttribute('data-lang') === lang));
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

    if (langToggle && langMenu) {
        langToggle.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const isOpen = langMenu.classList.contains('is-open');
            setLangMenuOpen(!isOpen);
        });

        langOptions.forEach((opt) => {
            opt.addEventListener('click', (e) => {
                e.stopPropagation();
                applyLang(opt.getAttribute('data-lang'));
                setLangMenuOpen(false);
                langToggle.focus();
            });
        });

        document.addEventListener('click', (e) => {
            if (langMenu.classList.contains('is-open') && langDropdown && !langDropdown.contains(e.target)) {
                setLangMenuOpen(false);
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && langMenu.classList.contains('is-open')) {
                setLangMenuOpen(false);
                langToggle.focus();
            }
        });
    }

    // 4. Radial Logo Menu
    const radialTrigger = document.getElementById('radialTrigger');
    const radialOverlay = document.getElementById('radialMenuOverlay');
    const radialBackdrop = document.getElementById('radialBackdrop');
    const radialClose = document.getElementById('radialClose');
    const radialNodes = document.querySelectorAll('.radial-node');

    function setRadialOpen(open) {
        if (!radialOverlay || !radialTrigger) return;
        if (open) setLangMenuOpen(false);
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
            const href = node.getAttribute('href') || '';
            setRadialOpen(false);
            if (href === '#eligibility') {
                const details = document.getElementById('eligibility');
                if (details && details.tagName === 'DETAILS') details.open = true;
            }
        });
    });

    // Auto-open eligibility details when navigating directly to #eligibility
    if (window.location.hash === '#eligibility') {
        const details = document.getElementById('eligibility');
        if (details && details.tagName === 'DETAILS') details.open = true;
    }

    // 5. Standard Horizontal Carousels (Hero & Services)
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

        track.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight') {
                e.preventDefault();
                scrollToSlide(activeIndex + 1);
            } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                scrollToSlide(activeIndex - 1);
            }
        });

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

    // 6. Mobile-Only Auto-Transfer Carousels (Insurance Cards & Enrollment Steps)
    const mobileQuery = window.matchMedia('(max-width: 640px)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.querySelectorAll('.mobile-auto-carousel[data-mobile-carousel]').forEach((wrap) => {
        const track = wrap.querySelector('.mobile-carousel-track');
        const slides = Array.from(track ? track.children : []);
        const dotsWrap = wrap.querySelector('.carousel-dots');
        const intervalMs = Number(wrap.getAttribute('data-interval')) || 4000;

        if (!track || slides.length < 2) return;

        let activeIndex = 0;
        let timerId = null;
        let pauseTimeout = null;
        const dots = [];

        if (dotsWrap) {
            dotsWrap.innerHTML = '';
            slides.forEach((_, idx) => {
                const dot = document.createElement('button');
                dot.type = 'button';
                dot.className = 'carousel-dot';
                dot.setAttribute('aria-label', `Slide ${idx + 1}`);
                dot.setAttribute('aria-selected', String(idx === 0));
                dot.addEventListener('click', () => {
                    goTo(idx);
                    pauseTemporarily();
                });
                dotsWrap.appendChild(dot);
                dots.push(dot);
            });
        }

        function setDot(idx) {
            activeIndex = Math.max(0, Math.min(idx, slides.length - 1));
            dots.forEach((d, i) => d.setAttribute('aria-selected', String(i === activeIndex)));
        }

        function goTo(idx) {
            const targetIdx = (idx + slides.length) % slides.length;
            const slide = slides[targetIdx];
            if (!slide) return;
            track.scrollTo({
                left: slide.offsetLeft - track.offsetLeft,
                behavior: 'smooth'
            });
            setDot(targetIdx);
        }

        function stopAuto() {
            if (timerId) {
                clearInterval(timerId);
                timerId = null;
            }
        }

        function startAuto() {
            stopAuto();
            if (!mobileQuery.matches || reducedMotion || document.hidden) return;
            timerId = setInterval(() => {
                if (!mobileQuery.matches || document.hidden) {
                    stopAuto();
                    return;
                }
                goTo(activeIndex + 1);
            }, intervalMs);
        }

        function pauseTemporarily() {
            stopAuto();
            clearTimeout(pauseTimeout);
            pauseTimeout = setTimeout(startAuto, 6500);
        }

        track.addEventListener('touchstart', pauseTemporarily, { passive: true });
        track.addEventListener('pointerdown', pauseTemporarily, { passive: true });

        let raf = false;
        track.addEventListener('scroll', () => {
            if (!mobileQuery.matches || raf) return;
            raf = true;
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
                setDot(closestIdx);
                raf = false;
            });
        }, { passive: true });

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) stopAuto();
            else startAuto();
        });

        const onMediaChange = () => {
            if (mobileQuery.matches) {
                startAuto();
            } else {
                stopAuto();
                track.scrollLeft = 0;
                setDot(0);
            }
        };

        if (mobileQuery.addEventListener) mobileQuery.addEventListener('change', onMediaChange);
        else mobileQuery.addListener(onMediaChange);

        startAuto();
    });

    // 7. Contact Form (WhatsApp / Email Dispatch on Contact Page)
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
