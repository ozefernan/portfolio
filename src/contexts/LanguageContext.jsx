import { createContext, useContext, useState, useEffect } from 'react'

const LanguageContext = createContext()

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    // Get from localStorage or default to English
    return localStorage.getItem('language') || 'en'
  })

  useEffect(() => {
    // Save to localStorage whenever language changes
    localStorage.setItem('language', language)
    // Update HTML lang attribute for accessibility
    document.documentElement.lang = language
  }, [language])

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'pt' ? 'en' : 'pt')
  }

  const value = {
    language,
    setLanguage,
    toggleLanguage,
    t: (key) => translations[language][key] || key
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

// Translations
const translations = {
  pt: {
    // Hero
    'hero.title': 'Engenheiro de Software',
    'hero.description': 'Engenheiro de Software com 7+ anos de experiência construindo produtos financeiros, especializado em frontend. Hoje no Nubank, trabalhando no novo app dos EUA.',
    'hero.nav.about': 'Sobre',
    'hero.nav.skills': 'Habilidades',
    'hero.nav.experience': 'Experiência',
    'hero.nav.projects': 'Projetos',
    'hero.starwars': 'May the Force be with you',
    'hero.devNotice': 'Portfólio em desenvolvimento',
    'hero.easterEggHint': 'tente clicar em mim',
    'hero.resume': 'Ver Currículo',

    // About
    'about.p1.intro': 'Sou um',
    'about.p1.title': 'Engenheiro de Software',
    'about.p1.text': 'com mais de 7 anos de experiência construindo produtos financeiros no Nubank, Itaú e Santander, especializado em frontend com TypeScript, React e Angular. Sou formado em Sistemas de Informação pela Faculdade Impacta de Tecnologia (2017-2020).',
    'about.p2.text1': 'Atualmente trabalho no',
    'about.p2.company1': 'Nubank',
    'about.p2.text2': ', com os times de Global Credit Card e Design & Research. Construí a tela de transações do cartão e a experiência de cashback do novo app do Nubank nos EUA, usando Clojure e BDC (Backend-Driven Content). Meu time foi o primeiro do Nubank a lançar animações em Rive em um fluxo do app, e também contribuo com componentes para o design system.',
    'about.p3.text1': 'Antes, liderei a modernização da plataforma de pós-venda de seguros corporativos do Itaú Unibanco, construí o frontend do Dealertrack Brasil na',
    'about.p3.company1': 'Cox Automotive',
    'about.p3.text2': 'com um time internacional e comecei a carreira no',
    'about.p3.company2': 'Santander Tecnologia',
    'about.p3.text3': 'mantendo o programa COBOL que lança débitos e créditos nas contas correntes do banco.',
    'about.p4.text': 'Além de código, sou apaixonado por música e tenho o sonho de ser produtor musical ou tocar guitarra para alguma banda. A música é minha válvula de escape e fonte de inspiração criativa.',
    'about.interests.title': 'Quando não estou programando:',
    'about.interests.item1': 'Explorando novas tecnologias e frameworks',
    'about.interests.item2': 'Tocando guitarra ou qualquer outro instrumento',
    'about.interests.item3': 'Fazendo levantamento de peso olímpico, na academia ou correndo',
    'about.interests.item4': 'Jogando CS2 (6000 horas de jogo) ou assistindo Dark (série favorita)',

    // Skills
    'skills.frontend.title': 'Frontend',
    'skills.mobile.title': 'Mobile',
    'skills.backend.title': 'Backend',
    'skills.state.title': 'State & Data',
    'skills.libs.title': 'Libraries',
    'skills.testing.title': 'Testes',
    'skills.tools.title': 'Ferramentas',
    'skills.cloud.title': 'Cloud & DevOps',
    'skills.other.title': 'Outros',

    // Experience
    'exp.nubank.period': 'Jan 2026 — Presente',
    'exp.nubank.role': 'Engenheiro de Software',
    'exp.nubank.company': 'Nubank',
    'exp.nubank.description': 'Construção da tela de transações do cartão e da experiência de cashback do novo app do Nubank nos EUA, lançado em setembro de 2026. Desenvolvimento de server-driven UI com Clojure e BDC (Backend-Driven Content), plataforma que atualiza telas sem novas versões do app. No primeiro time do Nubank a lançar animações em Rive em um fluxo do app, com contribuições de componentes para o design system.',

    'exp.itau.period': 'Abr 2023 — Out 2025',
    'exp.itau.role': 'Engenheiro de Software',
    'exp.itau.company': 'Itaú Unibanco',
    'exp.itau.description': 'Liderança da modernização visual e de UX da plataforma de pós-venda de seguros corporativos, usada por milhares de clientes empresariais. Expansão da arquitetura de microfrontends na AWS com novos módulos de deploy independente. Aplicações em Angular, TypeScript, RxJS e NgRx com cobertura de testes acima de 80% em Jest, e introdução de testes E2E com Cypress antes das releases.',

    'exp.cox.period': 'Abr 2020 — Abr 2023',
    'exp.cox.role': 'Engenheiro de Software',
    'exp.cox.company': 'Cox Automotive (Dealertrack Brasil, remoto)',
    'exp.cox.description': 'Desenvolvimento do frontend em React e TypeScript do Dealertrack Brasil, plataforma que conecta compradores, concessionárias e os bancos que financiam veículos. Consolidação dos repositórios do produto em um monorepo com Lerna. Integração de dados de avaliação de veículos (Molicar), APIs de financeiras e CMS. Mentoria de 2 desenvolvedores júnior em um time internacional.',

    'exp.santander.period': 'Jan 2018 — Abr 2020',
    'exp.santander.role': 'Engenheiro de Software Júnior (estágio em 2018)',
    'exp.santander.company': 'Santander Tecnologia',
    'exp.santander.description': 'Manutenção e evolução do programa COBOL/JCL que lança débitos e créditos nas contas correntes do mainframe do Santander Brasil, banco com mais de 26 milhões de clientes ativos. Releases em janelas de madrugada, validadas com testes em caixas eletrônicos nos fins de semana.',

    // Projects
    'proj.examinus.title': 'Examinus',
    'proj.examinus.description': 'App para iOS e Android do qual sou cofundador, que simplifica resultados de exames laboratoriais a partir de uma foto ou PDF. Desenvolvido de ponta a ponta, com app em React Native, backend em .NET no Azure e landing page na Vercel. Mais de 2.000 downloads e cerca de 1.500 usuários ativos.',
    'proj.mag.title': 'MAG Zona Sul',
    'proj.mag.description': 'Site do MAG, ministério de adolescentes e jovens que lidero na minha igreja. Reúne agenda, galeria de fotos dos eventos e o MAG Hub, uma área com login para planos de leitura bíblica, cadernos de estudo e agenda devocional.',
    'proj.toolkit.title': 'Toolkit Dev',
    'proj.toolkit.description': 'Plataforma all-in-one para desenvolvedores com navegador de documentação offline-first (15+ linguagens), 20+ ferramentas úteis (formatters, generators, calculators, references) e code snippets. Arquitetura 100% client-side com cache IndexedDB integrado à DevDocs API.',
    'proj.timetracker.title': 'Time Tracker',
    'proj.timetracker.description': 'Aplicação web para freelancers controlarem horas trabalhadas com timer interativo, entrada manual de registros, estatísticas automáticas (hoje/semana/mês), banco de dados SQLite local e exportação CSV. Interface minimalista dark com edição e histórico completo.',

    // Footer
    'footer.built': 'Built with',
    'footer.and': 'and',

    // Resume
    'resume.back': 'Voltar ao portfólio',
    'resume.download': 'Baixar PDF',
    'resume.title': 'Currículo',

    // Mentoria
    'mentoria.back': 'Voltar ao portfólio',
    'mentoria.title': 'Mentoria em Tecnologia',
    'mentoria.description': '6 meses de acompanhamento para te ajudar a evoluir como dev.',
    'mentoria.vagas': 'vagas restantes',
    'mentoria.inclui.title': 'O que está incluso:',
    'mentoria.inclui.item1': 'Sessões semanais de 1h30 via videoconferência',
    'mentoria.inclui.item2': 'Plano de estudos personalizado',
    'mentoria.inclui.item3': 'Code review e feedback em projetos reais',
    'mentoria.inclui.item4': 'Suporte assíncrono via WhatsApp/Discord',
    'mentoria.inclui.item5': 'Preparação para entrevistas técnicas',
    'mentoria.inclui.item6': 'Acesso a materiais exclusivos e projetos práticos',
    'mentoria.form.title': 'Inscreva-se agora',
    'mentoria.form.nome': 'Nome completo',
    'mentoria.form.nome.placeholder': 'Seu nome completo',
    'mentoria.form.email': 'E-mail',
    'mentoria.form.email.placeholder': 'seu@email.com',
    'mentoria.form.telefone': 'Telefone / WhatsApp',
    'mentoria.form.telefone.placeholder': '(11) 99999-9999',
    'mentoria.form.linkedin': 'LinkedIn (opcional)',
    'mentoria.form.area': 'Área de interesse',
    'mentoria.form.area.placeholder': 'Selecione uma área',
    'mentoria.form.nivel': 'Nível de experiência',
    'mentoria.form.nivel.placeholder': 'Selecione seu nível',
    'mentoria.form.submit': 'Enviar inscrição',
    'mentoria.form.submitting': 'Enviando...',
    'mentoria.area.frontend': 'Frontend',
    'mentoria.area.backend': 'Backend',
    'mentoria.area.fullstack': 'Fullstack',
    'mentoria.area.mobile': 'Mobile',
    'mentoria.area.devops': 'DevOps',
    'mentoria.area.naosei': 'Ainda não sei',
    'mentoria.nivel.iniciante': 'Iniciante (estou começando)',
    'mentoria.nivel.junior': 'Júnior (0-2 anos)',
    'mentoria.nivel.pleno': 'Pleno (2-5 anos)',
    'mentoria.nivel.transicao': 'Em transição de carreira',
    'mentoria.success.title': 'Inscrição enviada!',
    'mentoria.success.message': 'Obrigado pelo interesse! Entrarei em contato em breve para agendar uma conversa inicial.',
    'mentoria.error': 'Ocorreu um erro ao enviar sua inscrição. Por favor, tente novamente.',
    'mentoria.error.email': 'Digite um e-mail válido',
    'mentoria.error.telefone': 'Digite um telefone válido com DDD',
  },
  en: {
    // Hero
    'hero.title': 'Software Engineer',
    'hero.description': 'Software Engineer with 7+ years of experience building financial products, specializing in frontend. Now at Nubank, working on its new US app.',
    'hero.nav.about': 'About',
    'hero.nav.skills': 'Skills',
    'hero.nav.experience': 'Experience',
    'hero.nav.projects': 'Projects',
    'hero.starwars': 'May the Force be with you',
    'hero.devNotice': 'Portfolio under development',
    'hero.easterEggHint': 'try clicking me',
    'hero.resume': 'View Resume',

    // About
    'about.p1.intro': 'I am a',
    'about.p1.title': 'Software Engineer',
    'about.p1.text': 'with 7+ years of experience building financial products at Nubank, Itaú and Santander, specializing in frontend with TypeScript, React and Angular. I hold a degree in Information Systems from Faculdade Impacta de Tecnologia (2017-2020).',
    'about.p2.text1': 'Currently working at',
    'about.p2.company1': 'Nubank',
    'about.p2.text2': ', with the Global Credit Card and Design & Research teams. I built the card transactions screen and the cashback experience of Nubank\'s new US app, using Clojure and BDC (Backend-Driven Content). My team was the first at Nubank to ship Rive animations in an app flow, and I also contribute components to the design system.',
    'about.p3.text1': 'Before that, I led the modernization of Itaú Unibanco\'s corporate insurance after-sales platform, built the frontend of Dealertrack Brazil at',
    'about.p3.company1': 'Cox Automotive',
    'about.p3.text2': 'with an international team, and started my career at',
    'about.p3.company2': 'Santander Tecnologia',
    'about.p3.text3': 'maintaining the COBOL program that posts debits and credits to the bank\'s checking accounts.',
    'about.p4.text': 'Beyond code, I\'m passionate about music and dream of being a music producer or playing guitar in a band. Music is my escape valve and source of creative inspiration.',
    'about.interests.title': 'When I\'m not coding:',
    'about.interests.item1': 'Exploring new technologies and frameworks',
    'about.interests.item2': 'Playing guitar or any other instrument',
    'about.interests.item3': 'Doing Olympic weightlifting, at the gym or running',
    'about.interests.item4': 'Playing CS2 (6000 hours of gameplay) or watching Dark (favorite series)',

    // Skills
    'skills.frontend.title': 'Frontend',
    'skills.mobile.title': 'Mobile',
    'skills.backend.title': 'Backend',
    'skills.state.title': 'State & Data',
    'skills.libs.title': 'Libraries',
    'skills.testing.title': 'Testing',
    'skills.tools.title': 'Tools',
    'skills.cloud.title': 'Cloud & DevOps',
    'skills.other.title': 'Other',

    // Experience
    'exp.nubank.period': 'Jan 2026 — Present',
    'exp.nubank.role': 'Software Engineer',
    'exp.nubank.company': 'Nubank',
    'exp.nubank.description': 'Built the card transactions screen and the cashback experience of Nubank\'s new US app, launched in September 2026. Develop server-driven UI with Clojure and BDC (Backend-Driven Content), the platform that updates app screens without new releases. On the first Nubank team to ship Rive animations in an app flow, and contributed components to the design system.',

    'exp.itau.period': 'Apr 2023 — Oct 2025',
    'exp.itau.role': 'Software Engineer',
    'exp.itau.company': 'Itaú Unibanco',
    'exp.itau.description': 'Led the visual and UX modernization of the corporate insurance after-sales platform, used by thousands of corporate clients. Expanded its microfrontend architecture on AWS with new, independently deployable modules. Built Angular apps with TypeScript, RxJS and NgRx, keeping unit test coverage above 80% with Jest, and introduced Cypress end-to-end tests into pre-release checks.',

    'exp.cox.period': 'Apr 2020 — Apr 2023',
    'exp.cox.role': 'Software Engineer',
    'exp.cox.company': 'Cox Automotive (Dealertrack Brazil, remote)',
    'exp.cox.description': 'Built the React and TypeScript frontend of Dealertrack Brazil, a platform connecting car buyers, dealerships and the banks that finance vehicle purchases. Consolidated the product\'s repositories into a Lerna monorepo. Integrated vehicle valuation data (Molicar), lender APIs and CMS platforms. Mentored 2 junior developers in an international team.',

    'exp.santander.period': 'Jan 2018 — Apr 2020',
    'exp.santander.role': 'Junior Software Engineer (intern in 2018)',
    'exp.santander.company': 'Santander Tecnologia',
    'exp.santander.description': 'Maintained and evolved the COBOL/JCL program that posts debits and credits to Santander Brasil\'s mainframe checking accounts, a bank serving 26M+ active customers. Shipped releases in overnight deployment windows and validated them through weekend ATM testing.',

    // Projects
    'proj.examinus.title': 'Examinus',
    'proj.examinus.description': 'iOS and Android app I co-founded that turns lab test results into plain language from a photo or PDF. Built end to end with a React Native app, a .NET backend on Azure and a landing page on Vercel. 2,000+ downloads and ~1,500 active users.',
    'proj.mag.title': 'MAG Zona Sul',
    'proj.mag.description': 'Website for MAG, the youth ministry I lead at my church. It brings together the event schedule, photo galleries and MAG Hub, a signed-in area with Bible reading plans, study notebooks and a devotional planner.',
    'proj.toolkit.title': 'Toolkit Dev',
    'proj.toolkit.description': 'All-in-one platform for developers with offline-first documentation browser (15+ languages), 20+ useful tools (formatters, generators, calculators, references) and code snippets. 100% client-side architecture with IndexedDB cache integrated with DevDocs API.',
    'proj.timetracker.title': 'Time Tracker',
    'proj.timetracker.description': 'Web application for freelancers to track working hours with interactive timer, manual entry, automatic statistics (today/week/month), local SQLite database and CSV export. Minimalist dark interface with full edit and history features.',

    // Footer
    'footer.built': 'Built with',
    'footer.and': 'and',

    // Resume
    'resume.back': 'Back to portfolio',
    'resume.download': 'Download PDF',
    'resume.title': 'Resume',

    // Mentoria
    'mentoria.back': 'Back to portfolio',
    'mentoria.title': 'Tech Mentorship',
    'mentoria.description': '6 months of guidance to help you grow as a dev.',
    'mentoria.vagas': 'spots remaining',
    'mentoria.inclui.title': "What's included:",
    'mentoria.inclui.item1': 'Weekly 1.5-hour sessions via video call',
    'mentoria.inclui.item2': 'Personalized study plan',
    'mentoria.inclui.item3': 'Code review and feedback on real projects',
    'mentoria.inclui.item4': 'Async support via WhatsApp/Discord',
    'mentoria.inclui.item5': 'Technical interview preparation',
    'mentoria.inclui.item6': 'Access to exclusive materials and hands-on projects',
    'mentoria.form.title': 'Sign up now',
    'mentoria.form.nome': 'Full name',
    'mentoria.form.nome.placeholder': 'Your full name',
    'mentoria.form.email': 'Email',
    'mentoria.form.email.placeholder': 'you@email.com',
    'mentoria.form.telefone': 'Phone / WhatsApp',
    'mentoria.form.telefone.placeholder': '+1 (555) 123-4567',
    'mentoria.form.linkedin': 'LinkedIn (optional)',
    'mentoria.form.area': 'Area of interest',
    'mentoria.form.area.placeholder': 'Select an area',
    'mentoria.form.nivel': 'Experience level',
    'mentoria.form.nivel.placeholder': 'Select your level',
    'mentoria.form.submit': 'Submit application',
    'mentoria.form.submitting': 'Submitting...',
    'mentoria.area.frontend': 'Frontend',
    'mentoria.area.backend': 'Backend',
    'mentoria.area.fullstack': 'Fullstack',
    'mentoria.area.mobile': 'Mobile',
    'mentoria.area.devops': 'DevOps',
    'mentoria.area.naosei': "I don't know yet",
    'mentoria.nivel.iniciante': 'Beginner (just starting)',
    'mentoria.nivel.junior': 'Junior (0-2 years)',
    'mentoria.nivel.pleno': 'Mid-level (2-5 years)',
    'mentoria.nivel.transicao': 'Career transition',
    'mentoria.success.title': 'Application submitted!',
    'mentoria.success.message': "Thanks for your interest! I'll reach out soon to schedule an initial conversation.",
    'mentoria.error': 'An error occurred while submitting your application. Please try again.',
    'mentoria.error.email': 'Enter a valid email',
    'mentoria.error.telefone': 'Enter a valid phone number',
  }
}
