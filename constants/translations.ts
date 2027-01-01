export type Language = 'en' | 'es';

export const translations = {
  en: {
    navbar: {
      home: 'Home',
      products: 'Products',
      pricing: 'Pricing',
      resources: 'Resources',
      support: 'Support',
      contact: 'Contact',
      startFreeTrial: 'Start Free Trial',
      productMenu: [
        { label: 'Web Applications', desc: 'Scalable PWAs & SPAs' },
        { label: 'Desktop Applications', desc: 'Windows, Mac & Linux' },
        { label: 'Mobile Applications', desc: 'iOS & Android native' },
      ],
      resourceMenu: [
        { label: 'Knowledge Base', desc: 'Docs & tutorials' },
        { label: 'FAQ', desc: 'Quick answers' },
        { label: 'Support Center', desc: 'Get help fast' },
      ]
    },
    hero: {
      subheading: 'Full Stack Software Development',
      phrases: [
        { line1: 'Turn Your Apps', line2: 'Into Reality', color: 'from-[#93c5fd] to-[#3b82f6]' },
        { line1: 'We Build Robust &', line2: 'Scalable Applications', color: 'from-[#bfdbfe] to-[#60a5fa]' },
        { line1: 'Web · Mobile · Desktop', line2: 'We Cover It All', color: 'from-[#60a5fa] to-[#2563eb]' },
        { line1: 'Navigate the Future', line2: 'With P.dev', color: 'from-[#dbeafe] to-[#3b82f6]' },
      ],
      experience: 'Years Experience',
      projects: 'Projects Delivered',
      clients: 'Enterprise Clients',
      satisfaction: 'Client Satisfaction',
      description: 'Over 9 years building enterprise-grade applications for financial institutions and government entities. From web to mobile to desktop — we deliver scalable, secure, and performant software.',
      watchDemo: 'Watch Demo',
      trustedBy: 'Trusted by',
      majorEnterprises: 'major enterprises',
      services: [
        {
          key: 'web',
          title: 'Web Applications',
          tagline: 'Enterprise portals, dashboards and SaaS platforms.',
          bullets: ['React, Next.js & TypeScript', 'Secure REST & GraphQL APIs', 'Cloud-native deployment'],
          cta: 'View details',
          detail: {
            title: 'Web Applications',
            description: 'We design and build responsive web platforms that scale with your operation.',
            points: ['Progressive web apps', 'Admin dashboards & reporting', 'SSO, roles and audit trails'],
          },
        },
        {
          key: 'mobile',
          title: 'Mobile Applications',
          tagline: 'Native and cross-platform apps for iOS and Android.',
          bullets: ['iOS & Android native', 'React Native & Flutter', 'Offline-first sync'],
          cta: 'View details',
          detail: {
            title: 'Mobile Applications',
            description: 'Apps that feel native, perform smoothly and stay in sync with your backend.',
            points: ['Store-ready releases', 'Push notifications', 'Biometric authentication'],
          },
        },
        {
          key: 'agents',
          title: 'AI Agents',
          tagline: 'Autonomous assistants that automate your workflows.',
          bullets: ['LLM-powered assistants', 'RAG over your data', 'Human hand-off'],
          cta: 'View details',
          detail: {
            title: 'AI Agents',
            description: 'Assistants that understand your business and resolve tasks end to end.',
            points: ['Customer support automation', 'Document processing', 'Integration with your systems'],
          },
        },
        {
          key: 'whatsapp',
          title: 'WhatsApp Integration',
          tagline: 'Bots, alerts and two-way messaging.',
          bullets: ['WhatsApp Business API', 'Automated replies', 'CRM & ERP sync'],
          cta: 'View details',
          detail: {
            title: 'WhatsApp Integration',
            description: 'Reach your customers where they already are, with automated and human conversations.',
            points: ['Order & delivery tracking', 'Alerts and reminders', 'Conversational chatbot flows'],
          },
        },
        {
          key: 'email',
          title: 'Mass Email Sending',
          tagline: 'Campaigns and transactional messages at scale.',
          bullets: ['Bulk campaigns', 'Transactional delivery', 'Templates & analytics'],
          cta: 'View details',
          detail: {
            title: 'Mass Email Sending',
            description: 'Reach thousands of recipients reliably, with tracking and deliverability in mind.',
            points: ['Campaign scheduling', 'Open & click analytics', 'Segmentation and A/B tests'],
          },
        },
        {
          key: 'more',
          title: 'Automation & More',
          tagline: 'Integrations, desktop apps and everything else.',
          bullets: ['Desktop apps (.NET)', 'API & system integrations', 'CI/CD automation'],
          cta: 'View details',
          detail: {
            title: 'Automation & More',
            description: 'Whatever your operation needs — we connect your systems and automate the rest.',
            points: ['Legacy system integration', 'Scheduled jobs & workflows', 'Monitoring and analytics'],
          },
        },
        {
          key: 'products',
          title: 'Digital Products',
          tagline: 'We design and build digital products tailored to the way your business works.',
          bullets: ['Corporate and institutional websites', 'Landing pages, catalogs and online stores', 'CMS-managed and multilingual sites'],
          cta: 'View details',
          detail: {
            title: 'Digital Products',
            description: 'We create custom websites that represent your brand identity, communicate your business value and offer an intuitive experience to your visitors. Every project is designed from scratch, considering your visual preferences, business goals and functional needs.',
            points: ['Custom design according to your brand identity', 'Responsive on phones, tablets and computers', 'Technical SEO optimization', 'Forms and contact channels (WhatsApp, email, external systems)', 'Admin panel when needed', 'Performance and security optimization'],
          },
        },
      ],
      chat: {
        badge: 'WhatsApp Integration',
        header: 'P.dev Assistant',
        time: '10:35 AM',
        messages: [
          { from: 'client', text: 'Hi! Can you build a WhatsApp bot for order tracking?' },
          { from: 'agent', text: 'Of course. We automate replies and sync every order with your ERP in real time.' },
        ],
        input: 'Type a message...',
      },
    },
    compatibility: {
      badge: 'Universal Compatibility',
      title: 'One Team,',
      titleAccent: 'Every Platform',
      description: 'Your software runs everywhere your users are. We build applications that work natively across all major platforms.',
      platforms: [
        { title: 'Web', desc: 'Progressive Web Apps' },
        { title: 'iOS', desc: 'Native iOS apps' },
        { title: 'Android', desc: 'Android applications' },
        { title: 'Windows', desc: 'Enterprise desktop' },
        { title: 'macOS', desc: 'Mac applications' },
        { title: 'Linux', desc: 'Cross-platform' },
      ],
      techTitle: 'Technologies We Master',
    },
    features: {
      badge: 'Why Choose P.dev',
      title: 'Built for',
      titleAccent: 'Enterprise Scale',
      description: 'Every feature designed with robustness, security, and performance in mind.',
      list: [
        { title: 'High Performance', desc: 'Optimized queries and blazing-fast response times for enterprise workloads' },
        { title: 'Bank-Grade Security', desc: 'OAuth 2.0, data encryption, and compliance with financial standards' },
        { title: 'Real-Time Cloud Sync', desc: 'Automatic synchronization across web, mobile, and desktop platforms' },
        { title: 'Scalable Architecture', desc: 'Microservices and clean architecture for horizontal scaling' },
        { title: 'CI/CD Automation', desc: 'Automated pipelines with Jenkins, GitHub Actions, and Azure DevOps' },
        { title: 'Analytics & BI', desc: 'Power BI dashboards, R analytics, and real-time reporting' },
        { title: '24/7 Reliability', desc: '99.9% uptime with proactive monitoring and alerting systems' },
        { title: 'Dedicated Support', desc: 'Direct access to senior engineers for technical assistance' },
      ]
    },
    clients: {
      badge: 'Trusted by Industry Leaders',
      title: 'Enterprise',
      titleAccent: 'Success Stories',
      description: 'Proven track record delivering mission-critical software for financial institutions and government entities.',
      keyAchievements: 'Key Achievements',
      technologies: 'Technologies',
      list: [
        {
          name: 'Yacimientos Petrolíferos Fiscales Bolivianos',
          short: 'YPFB',
          period: 'Oct 2024 – Jun 2025',
          role: 'Full Stack Developer',
          highlights: [
            'HR systems improvement with vacation module and interactive calendar',
            'Pegasus system bug fixes: 25+ issues resolved',
            'Docker containerization and CI/CD pipelines with Jenkins',
            'SQL optimization with clustered and columnstore indexes',
          ]
        },
        {
          name: 'Banco Ganadero',
          short: 'BG',
          period: 'Oct 2021 – Jul 2024',
          role: 'Software Developer',
          highlights: [
            '20,000+ electronic invoices processed with single click',
            'GraphQL API for Farmacorp transaction management',
            'Real-time card validation microservice with OAuth',
            'Spring Boot microservice for Central Bank deposits',
          ]
        },
        {
          name: 'Banco Mercantil Santa Cruz',
          short: 'BMSC',
          period: 'Apr 2018 – Oct 2021',
          role: 'Systems Analyst',
          highlights: [
            'Core banking migration ensuring ATM continuity',
            '150+ ATM error codes automated with JMeter testing',
            'MVC + Oracle application generating Excel reports',
            '90% improvement in result accuracy',
          ]
        },
        {
          name: 'Banco Nacional de Bolivia',
          short: 'BNB',
          period: 'Apr 2017 – Oct 2017',
          role: 'Digital Solutions Analyst',
          highlights: [
            'Interactive dashboard for banking transaction analysis',
            'Power BI integration with R statistical analysis',
            'Windows Service for automated file processing',
            '10+ TXT format automated daily transfers',
          ]
        },
        {
          name: 'Banco de Crédito - BCP',
          short: 'BCP',
          period: 'Mar 2015 – Apr 2017',
          role: 'Technical Analyst III',
          highlights: [
            'Yape app API (Play Store) with orchestrator architecture',
            'MVC administrative system for BCP Bolivia app',
            'Complex database query optimization',
            '50,000+ Excel records mass upload solution',
          ]
        }
      ]
    },
    pricing: {
      badge: 'Flexible Pricing',
      title: 'Plans That',
      titleAccent: 'Scale With You',
      description: 'Transparent pricing with no hidden fees. Choose the plan that fits your project scope.',
      popular: 'Most Popular',
      getStarted: 'Get Started',
      plans: [
        {
          name: 'Starter',
          price: '$1,999',
          period: '/project',
          desc: 'Perfect for MVPs and small applications',
          features: ['Single platform (Web/Mobile/Desktop)', 'Up to 10 screens', 'Basic authentication', '30 days support', 'Source code delivery'],
        },
        {
          name: 'Professional',
          price: '$4,999',
          period: '/project',
          desc: 'Ideal for growing businesses',
          features: ['2 platforms included', 'Up to 25 screens', 'OAuth 2.0 & API integration', '90 days support', 'CI/CD pipeline setup', 'Cloud deployment'],
        },
        {
          name: 'Enterprise',
          price: 'Custom',
          period: 'quote',
          desc: 'For large-scale mission-critical systems',
          features: ['All platforms (Web, Mobile, Desktop)', 'Unlimited screens', 'Bank-grade security', 'Dedicated team', 'SLA guarantee', 'On-site support available', 'Long-term maintenance'],
        }
      ]
    },
    support: {
      badge: 'Support & Resources',
      title: "We're Here to",
      titleAccent: 'Help',
      description: 'Comprehensive documentation, quick answers, and dedicated support to ensure your success.',
      cards: [
        { title: 'Knowledge Base', desc: 'Documentation, tutorials, and step-by-step guides for all platforms.', link: 'Browse Docs' },
        { title: 'FAQ', desc: 'Quick answers to common questions about compatibility and policies.', link: 'View FAQ' },
        { title: 'Changelog', desc: 'Version history with release notes and feature updates.', link: 'See Updates' },
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'What platforms do you support?', a: 'We develop for Web (React, Next.js, Angular), Mobile (iOS, Android), and Desktop (Windows, macOS, Linux) platforms.' },
        { q: 'Do you offer ongoing maintenance?', a: 'Yes, we provide long-term maintenance packages with SLA guarantees for enterprise clients.' },
        { q: 'What is your development process?', a: 'We follow Agile methodologies with 2-week sprints, regular demos, and transparent progress tracking.' },
        { q: 'Can you work with our existing systems?', a: 'Absolutely. We specialize in modernizing legacy systems and integrating with existing infrastructures.' },
      ],
      changelogTitle: 'Recent Updates',
      changelog: [
        { version: '2.5.0', date: 'Jun 2025', changes: ['Dashboard redesign with real-time analytics', 'Mobile app performance improvements', 'New API endpoints for third-party integrations'] },
        { version: '2.4.0', date: 'May 2025', changes: ['OAuth 2.0 implementation', 'Cloud sync optimization', 'Bug fixes and security updates'] },
        { version: '2.3.0', date: 'Apr 2025', changes: ['Cross-platform sync feature', 'Enhanced reporting module', 'Multi-language support'] },
      ]
    },
    contact: {
      badge: 'Get in Touch',
      title: "Let's Build",
      titleAccent: 'Together',
      description: 'Ready to start your next project? Contact our team for a free consultation and quote.',
      cards: {
        email: 'Email Us',
        call: 'Call Us',
        location: 'Location',
      },
      form: {
        name: 'Name',
        namePlaceholder: 'Your name',
        email: 'Email',
        emailPlaceholder: 'your@email.com',
        subject: 'Subject',
        subjectPlaceholder: 'Project inquiry',
        message: 'Message',
        messagePlaceholder: 'Tell us about your project...',
        send: 'Send Message',
      }
    },
    footer: {
      brandDesc: 'Enterprise software development for financial institutions and government entities. 9+ years of proven excellence.',
      copyright: '© 2025 P.dev. All rights reserved.',
      links: [
        { title: 'Products', items: ['Web Applications', 'Mobile Apps', 'Desktop Software', 'Cloud Solutions', 'API Development'] },
        { title: 'Company', items: ['About Us', 'Careers', 'Blog', 'Press', 'Partners'] },
        { title: 'Resources', items: ['Documentation', 'FAQ', 'Changelog', 'Support', 'API Reference'] },
        { title: 'Legal', items: ['Terms of Service', 'Privacy Policy', 'Cookie Policy', 'Refund Policy'] },
      ],
      bottom: ['Terms', 'Privacy', 'Cookies'],
    },
    cookieConsent: {
      title: 'Cookie Preferences',
      desc: 'We use cookies to enhance your experience, analyze site traffic, and personalize content. By clicking "Accept All", you consent to our use of cookies.',
      reject: 'Reject All',
      customize: 'Customize',
      accept: 'Accept All',
    }
  },
  es: {
    navbar: {
      home: 'Inicio',
      products: 'Productos',
      pricing: 'Precios',
      resources: 'Recursos',
      support: 'Soporte',
      contact: 'Contacto',
      startFreeTrial: 'Prueba Gratis',
      productMenu: [
        { label: 'Aplicaciones Web', desc: 'PWAs y SPAs escalables' },
        { label: 'Aplicaciones de Escritorio', desc: 'Windows, Mac y Linux' },
        { label: 'Aplicaciones Móviles', desc: 'Nativo para iOS y Android' },
      ],
      resourceMenu: [
        { label: 'Base de Conocimientos', desc: 'Docs y tutoriales' },
        { label: 'FAQ', desc: 'Respuestas rápidas' },
        { label: 'Centro de Soporte', desc: 'Obtén ayuda rápido' },
      ]
    },
    hero: {
      subheading: 'Desarrollo de Software Full Stack',
      phrases: [
        { line1: 'Convierte tus Apps', line2: 'En Realidad', color: 'from-[#93c5fd] to-[#3b82f6]' },
        { line1: 'Creamos Aplicaciones', line2: 'Robustas y Escalables', color: 'from-[#bfdbfe] to-[#60a5fa]' },
        { line1: 'Web · Móvil · Escritorio', line2: 'Lo Cubrimos Todo', color: 'from-[#60a5fa] to-[#2563eb]' },
        { line1: 'Navega el Futuro', line2: 'Con P.dev', color: 'from-[#dbeafe] to-[#3b82f6]' },
      ],
      experience: 'Años de Experiencia',
      projects: 'Proyectos Entregados',
      clients: 'Clientes Empresariales',
      satisfaction: 'Satisfacción del Cliente',
      description: 'Más de 9 años construyendo aplicaciones de nivel empresarial para instituciones financieras y entidades gubernamentales. Desde web hasta móvil y escritorio — entregamos software escalable, seguro y de alto rendimiento.',
      watchDemo: 'Ver Demo',
      trustedBy: 'De confianza para',
      majorEnterprises: 'grandes empresas',
      services: [
        {
          key: 'web',
          title: 'Aplicaciones Web',
          tagline: 'Portales empresariales, dashboards y plataformas SaaS.',
          bullets: ['React, Next.js y TypeScript', 'APIs REST y GraphQL seguras', 'Despliegue cloud-native'],
          cta: 'Ver detalles',
          detail: {
            title: 'Aplicaciones Web',
            description: 'Diseñamos y construimos plataformas web responsivas que escalan con tu operación.',
            points: ['Aplicaciones web progresivas', 'Dashboards y reportes', 'SSO, roles y auditoría'],
          },
        },
        {
          key: 'mobile',
          title: 'Aplicaciones Móviles',
          tagline: 'Apps nativas y multiplataforma para iOS y Android.',
          bullets: ['Nativo iOS y Android', 'React Native y Flutter', 'Sincronización offline-first'],
          cta: 'Ver detalles',
          detail: {
            title: 'Aplicaciones Móviles',
            description: 'Apps que se sienten nativas, rinden fluido y se mantienen sincronizadas con tu backend.',
            points: ['Publicación en tiendas', 'Notificaciones push', 'Autenticación biométrica'],
          },
        },
        {
          key: 'agents',
          title: 'Agentes de IA',
          tagline: 'Asistentes autónomos que automatizan tus flujos.',
          bullets: ['Asistentes con LLM', 'RAG sobre tus datos', 'Derivación a humanos'],
          cta: 'Ver detalles',
          detail: {
            title: 'Agentes de IA',
            description: 'Asistentes que entienden tu negocio y resuelven tareas de principio a fin.',
            points: ['Automatización de soporte', 'Procesamiento de documentos', 'Integración con tus sistemas'],
          },
        },
        {
          key: 'whatsapp',
          title: 'Integración WhatsApp',
          tagline: 'Bots, alertas y mensajería bidireccional.',
          bullets: ['WhatsApp Business API', 'Respuestas automáticas', 'Sincronización CRM y ERP'],
          cta: 'Ver detalles',
          detail: {
            title: 'Integración WhatsApp',
            description: 'Llega a tus clientes donde ya están, con conversaciones automatizadas y humanas.',
            points: ['Seguimiento de pedidos y envíos', 'Alertas y recordatorios', 'Flujos de chatbot'],
          },
        },
        {
          key: 'email',
          title: 'Envío de Correo Masivo',
          tagline: 'Campañas y mensajes transaccionales a escala.',
          bullets: ['Campañas masivas', 'Envío transaccional', 'Plantillas y analítica'],
          cta: 'Ver detalles',
          detail: {
            title: 'Envío de Correo Masivo',
            description: 'Llega a miles de destinatarios de forma confiable, cuidando la entregabilidad.',
            points: ['Programación de campañas', 'Métricas de apertura y clics', 'Segmentación y pruebas A/B'],
          },
        },
        {
          key: 'more',
          title: 'Automatización y Más',
          tagline: 'Integraciones, apps de escritorio y todo lo demás.',
          bullets: ['Apps de escritorio (.NET)', 'Integración de APIs y sistemas', 'Automatización CI/CD'],
          cta: 'Ver detalles',
          detail: {
            title: 'Automatización y Más',
            description: 'Lo que tu operación necesite — conectamos tus sistemas y automatizamos el resto.',
            points: ['Integración de sistemas legados', 'Tareas y flujos programados', 'Monitoreo y analítica'],
          },
        },
        {
          key: 'products',
          title: 'Productos Digitales',
          tagline: 'Diseñamos y construimos productos digitales adaptados a la forma en que funciona tu negocio.',
          bullets: ['Páginas web corporativas e institucionales', 'Landing pages, catálogos y tiendas virtuales', 'Sitios administrables (CMS) y multidioma'],
          cta: 'Ver detalles',
          detail: {
            title: 'Productos Digitales',
            description: 'Creamos páginas web personalizadas que representan la identidad de tu marca, comunican el valor de tu negocio y ofrecen una experiencia intuitiva a tus visitantes. Cada proyecto se diseña desde cero, considerando tus preferencias visuales, objetivos comerciales y necesidades funcionales.',
            points: ['Diseño personalizado según la identidad de tu marca', 'Adaptabilidad a celulares, tablets y computadoras', 'Optimización SEO técnico', 'Formularios y canales de contacto (WhatsApp, correo, sistemas externos)', 'Panel de administración cuando corresponda', 'Optimización de rendimiento y seguridad'],
          },
        },
      ],
      chat: {
        badge: 'Integración WhatsApp',
        header: 'Asistente P.dev',
        time: '10:35 AM',
        messages: [
          { from: 'client', text: '¡Hola! ¿Pueden construir un bot de WhatsApp para seguimiento de pedidos?' },
          { from: 'agent', text: 'Claro. Automatizamos respuestas y sincronizamos cada pedido con tu ERP en tiempo real.' },
        ],
        input: 'Escribe un mensaje...',
      },
    },
    compatibility: {
      badge: 'Compatibilidad Universal',
      title: 'Un Solo Equipo,',
      titleAccent: 'Todas las Plataformas',
      description: 'Tu software se ejecuta donde estén tus usuarios. Construimos aplicaciones que funcionan de forma nativa en todas las plataformas principales.',
      platforms: [
        { title: 'Web', desc: 'Aplicaciones Web Progresivas' },
        { title: 'iOS', desc: 'Aplicaciones nativas de iOS' },
        { title: 'Android', desc: 'Aplicaciones Android' },
        { title: 'Windows', desc: 'Escritorio empresarial' },
        { title: 'macOS', desc: 'Aplicaciones Mac' },
        { title: 'Linux', desc: 'Multiplataforma' },
      ],
      techTitle: 'Tecnologías que Dominamos',
    },
    features: {
      badge: 'Por qué Elegir P.dev',
      title: 'Construido para',
      titleAccent: 'Escala Empresarial',
      description: 'Cada característica diseñada pensando en la robustez, seguridad y rendimiento.',
      list: [
        { title: 'Alto Rendimiento', desc: 'Consultas optimizadas y tiempos de respuesta ultrarrápidos para cargas de trabajo empresariales' },
        { title: 'Seguridad Bancaria', desc: 'OAuth 2.0, cifrado de datos y cumplimiento de estándares financieros' },
        { title: 'Sincronización Cloud', desc: 'Sincronización automática entre plataformas web, móviles y de escritorio' },
        { title: 'Arquitectura Escalable', desc: 'Microservicios y arquitectura limpia para escalado horizontal' },
        { title: 'Automatización CI/CD', desc: 'Tuberías automatizadas con Jenkins, GitHub Actions y Azure DevOps' },
        { title: 'Analítica y BI', desc: 'Tableros de Power BI, analítica con R y reportes en tiempo real' },
        { title: 'Confiabilidad 24/7', desc: '99.9% de tiempo de actividad con monitoreo proactivo y sistemas de alerta' },
        { title: 'Soporte Dedicado', desc: 'Acceso directo a ingenieros sénior para asistencia técnica' },
      ]
    },
    clients: {
      badge: 'Líderes del Sector Confían en Nosotros',
      title: 'Casos de Éxito',
      titleAccent: 'Empresariales',
      description: 'Trayectoria comprobada entregando software de misión crítica para instituciones financieras y entidades gubernamentales.',
      keyAchievements: 'Logros Clave',
      technologies: 'Tecnologías',
      list: [
        {
          name: 'Yacimientos Petrolíferos Fiscales Bolivianos',
          short: 'YPFB',
          period: 'Oct 2024 – Jun 2025',
          role: 'Desarrollador Full Stack',
          highlights: [
            'Mejora de sistemas de RRHH con módulo de vacaciones y calendario interactivo',
            'Corrección de errores del sistema Pegasus: más de 25 problemas resueltos',
            'Contenedores Docker y tuberías de CI/CD con Jenkins',
            'Optimización SQL con índices agrupados y de almacén de columnas',
          ]
        },
        {
          name: 'Banco Ganadero',
          short: 'BG',
          period: 'Oct 2021 – Jul 2024',
          role: 'Desarrollador de Software',
          highlights: [
            'Más de 20,000 facturas electrónicas procesadas con un solo clic',
            'API GraphQL para la gestión de transacciones de Farmacorp',
            'Microservicio de validación de tarjetas en tiempo real con OAuth',
            'Microservicio Spring Boot para depósitos del Banco Central',
          ]
        },
        {
          name: 'Banco Mercantil Santa Cruz',
          short: 'BMSC',
          period: 'Apr 2018 – Oct 2021',
          role: 'Analista de Sistemas',
          highlights: [
            'Migración del núcleo bancario garantizando la continuidad de los cajeros automáticos',
            'Más de 150 códigos de error de cajeros automáticos automatizados con pruebas JMeter',
            'Aplicación MVC + Oracle que genera informes en Excel',
            'Mejora del 90% en la precisión de los resultados',
          ]
        },
        {
          name: 'Banco Nacional de Bolivia',
          short: 'BNB',
          period: 'Apr 2017 – Oct 2017',
          role: 'Analista de Soluciones Digitales',
          highlights: [
            'Tablero interactivo para el análisis de transacciones bancarias',
            'Integración de Power BI con análisis estadístico en R',
            'Servicio de Windows para el procesamiento automatizado de archivos',
            'Más de 10 transferencias diarias automatizadas en formato TXT',
          ]
        },
        {
          name: 'Banco de Crédito - BCP',
          short: 'BCP',
          period: 'Mar 2015 – Apr 2017',
          role: 'Analista Técnico III',
          highlights: [
            'API de la aplicación Yape (Play Store) con arquitectura orquestadora',
            'Sistema administrativo MVC para la aplicación BCP Bolivia',
            'Optimización de consultas complejas a bases de datos',
            'Solución de carga masiva de más de 50,000 registros de Excel',
          ]
        }
      ]
    },
    pricing: {
      badge: 'Precios Flexibles',
      title: 'Planes que',
      titleAccent: 'Se Adaptan a Ti',
      description: 'Precios transparentes y sin tarifas ocultas. Elige el plan que se adapte al alcance de tu proyecto.',
      popular: 'Más Popular',
      getStarted: 'Comenzar',
      plans: [
        {
          name: 'Starter',
          price: '$1,999',
          period: '/proyecto',
          desc: 'Perfecto para MVPs y aplicaciones pequeñas',
          features: ['Plataforma única (Web/Móvil/Escritorio)', 'Hasta 10 pantallas', 'Autenticación básica', '30 días de soporte', 'Entrega de código fuente'],
        },
        {
          name: 'Professional',
          price: '$4,999',
          period: '/proyecto',
          desc: 'Ideal para empresas en crecimiento',
          features: ['2 plataformas incluidas', 'Hasta 25 pantallas', 'Integración de API y OAuth 2.0', '90 días de soporte', 'Configuración de canalización CI/CD', 'Despliegue en la nube'],
        },
        {
          name: 'Enterprise',
          price: 'Personalizado',
          period: 'cotización',
          desc: 'Para sistemas críticos de gran envergadura',
          features: ['Todas las plataformas (Web, Móvil, Escritorio)', 'Pantallas ilimitadas', 'Seguridad de nivel bancario', 'Equipo dedicado', 'Garantía de SLA', 'Soporte en sitio disponible', 'Mantenimiento a largo plazo'],
        }
      ]
    },
    support: {
      badge: 'Soporte y Recursos',
      title: 'Estamos Aquí para',
      titleAccent: 'Ayudarte',
      description: 'Documentación completa, respuestas rápidas y soporte dedicado para asegurar tu éxito.',
      cards: [
        { title: 'Base de Conocimiento', desc: 'Documentación, tutoriales y guías paso a paso para todas las plataformas.', link: 'Explorar Docs' },
        { title: 'FAQ', desc: 'Respuestas rápidas a preguntas comunes sobre compatibilidad y políticas.', link: 'Ver FAQ' },
        { title: 'Historial de Cambios', desc: 'Historial de versiones con notas de lanzamiento y actualizaciones.', link: 'Ver Cambios' },
      ],
      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '¿Qué plataformas soportan?', a: 'Desarrollamos para Web (React, Next.js, Angular), Móvil (iOS, Android) y Escritorio (Windows, macOS, Linux).' },
        { q: '¿Ofrecen mantenimiento continuo?', a: 'Sí, ofrecemos paquetes de mantenimiento a largo plazo con garantías de SLA para clientes empresariales.' },
        { q: '¿Cómo es su proceso de desarrollo?', a: 'Seguimos metodologías ágiles con sprints de 2 semanas, demostraciones periódicas y seguimiento transparente del progreso.' },
        { q: '¿Pueden trabajar con nuestros sistemas existentes?', a: 'Totalmente. Nos especializamos en modernizar sistemas legados e integrarnos con infraestructuras existentes.' },
      ],
      changelogTitle: 'Actualizaciones Recientes',
      changelog: [
        { version: '2.5.0', date: 'Jun 2025', changes: ['Rediseño del panel de control con analíticas en tiempo real', 'Mejoras de rendimiento en aplicaciones móviles', 'Nuevos endpoints de API para integraciones de terceros'] },
        { version: '2.4.0', date: 'May 2025', changes: ['Implementación de OAuth 2.0', 'Optimización de sincronización en la nube', 'Corrección de errores y actualizaciones de seguridad'] },
        { version: '2.3.0', date: 'Abr 2025', changes: ['Función de sincronización multiplataforma', 'Módulo de informes mejorado', 'Soporte multiidioma'] },
      ]
    },
    contact: {
      badge: 'Ponte en Contacto',
      title: 'Construyamos',
      titleAccent: 'Juntos',
      description: '¿Listo para comenzar tu próximo proyecto? Contáctanos para una consulta y cotización gratuita.',
      cards: {
        email: 'Escríbenos',
        call: 'Llámanos',
        location: 'Ubicación',
      },
      form: {
        name: 'Nombre',
        namePlaceholder: 'Tu nombre',
        email: 'Correo Electrónico',
        emailPlaceholder: 'tu@correo.com',
        subject: 'Asunto',
        subjectPlaceholder: 'Consulta sobre el proyecto',
        message: 'Mensaje',
        messagePlaceholder: 'Cuéntanos sobre tu proyecto...',
        send: 'Enviar Mensaje',
      }
    },
    footer: {
      brandDesc: 'Desarrollo de software empresarial para instituciones financieras y entidades gubernamentales. Más de 9 años de excelencia comprobada.',
      copyright: '© 2025 P.dev. Todos los derechos reservados.',
      links: [
        { title: 'Productos', items: ['Aplicaciones Web', 'Apps Móviles', 'Software de Escritorio', 'Soluciones Cloud', 'Desarrollo de APIs'] },
        { title: 'Empresa', items: ['Sobre Nosotros', 'Empleo', 'Blog', 'Prensa', 'Socios'] },
        { title: 'Recursos', items: ['Documentación', 'FAQ', 'Historial de Cambios', 'Soporte', 'Referencia de API'] },
        { title: 'Legal', items: ['Términos de Servicio', 'Política de Privacidad', 'Política de Cookies', 'Política de Reembolso'] },
      ],
      bottom: ['Términos', 'Privacidad', 'Cookies'],
    },
    cookieConsent: {
      title: 'Preferencias de Cookies',
      desc: 'Utilizamos cookies para mejorar tu experiencia, analizar el tráfico del sitio y personalizar el contenido. Al hacer clic en "Aceptar Todas", aceptas nuestro uso de cookies.',
      reject: 'Rechazar Todas',
      customize: 'Personalizar',
      accept: 'Aceptar Todas',
    }
  }
};
