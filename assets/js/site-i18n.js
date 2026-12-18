(function () {
  const STORAGE_KEY = "yuguang-site-language-v3";
  const SUPPORTED_LANGUAGES = ["en", "fr", "zh"];
  const HTML_LANG = {
    en: "en",
    fr: "fr",
    zh: "zh-CN",
  };

  const KEYED_TRANSLATIONS = {
    "contact.office": { en: "Office", fr: "Bureau", zh: "办公室" },
    "nav.translations": {
      en: "Translations",
      fr: "Traductions",
      zh: "译讲义",
    },
    "home.about.title": {
      en: "About me",
      fr: "À propos",
      zh: "关于我",
    },
    "home.hero.eyebrow": {
      en: "PhD student in mathematics · LAMA, Université Gustave Eiffel",
      fr: "Doctorant en mathématiques · LAMA, Université Gustave Eiffel",
      zh: "数学博士生 · LAMA，Université Gustave Eiffel",
    },
    "home.hero.badge.role": {
      en: "Doctoral researcher",
      fr: "Doctorant contractuel",
      zh: "博士研究人员",
    },
    "home.employment.title": {
      en: "Employment",
      fr: "Emploi",
      zh: "工作经历",
    },
    "home.employment.phd.title": {
      en: "Doctoral researcher · Fixed-term doctoral contract (non-permanent position)",
      fr: "Doctorant contractuel · Contrat doctoral à durée déterminée (poste non permanent)",
      zh: "博士研究人员 · 定期博士合同（非永久职位）",
    },
    "home.hero.badge.since": {
      en: "Since October 2026",
      fr: "Depuis octobre 2026",
      zh: "自 2026 年 10 月起",
    },
    "home.offices.title": {
      en: "Where to find me",
      fr: "Où me trouver",
      zh: "办公地点",
    },
    "home.offices.intro": {
      en: "You can find me in either of my two offices.",
      fr: "Vous pouvez me retrouver dans l’un de mes deux bureaux.",
      zh: "您可以在以下两间办公室找到我。",
    },
    "home.about.offices_intro": {
      en: "You can find me in either of my two offices:",
      fr: "Vous pouvez me retrouver dans l’un de mes deux bureaux :",
      zh: "您可以在以下办公室找到我：",
    },
    "home.about.office": {
      en: "UPEC office:",
      fr: "Bureau à l’UPEC :",
      zh: "UPEC 办公室：",
    },
    "home.about.uge_office": {
      en: "UGE office:",
      fr: "Bureau à l’UGE :",
      zh: "UGE 办公室：",
    },
    "home.about.view_map": {
      en: "View on map",
      fr: "Voir sur la carte",
      zh: "查看地图",
    },
    "home.about.map_google": {
      en: "Google Maps",
      fr: "Google Maps",
      zh: "Google 地图",
    },
    "home.about.map_apple": {
      en: "Apple Maps",
      fr: "Apple Plans",
      zh: "Apple 地图",
    },
    "home.about.uge_map": {
      en: "Map of the UGE office. Open it in Google Maps or Apple Maps.",
      fr: "Carte du bureau à l’UGE. L’ouvrir dans Google Maps ou Apple Plans.",
      zh: "UGE 办公室地图，可在 Google 地图或 Apple 地图中打开。",
    },
    "home.about.upec_map": {
      en: "Map of the UPEC office. Open it in Google Maps or Apple Maps.",
      fr: "Carte du bureau à l’UPEC. L’ouvrir dans Google Maps ou Apple Plans.",
      zh: "UPEC 办公室地图，可在 Google 地图或 Apple 地图中打开。",
    },
    "home.featured.title": {
      en: "Selected research",
      fr: "Travaux de recherche",
      zh: "代表性研究",
    },
    "home.directions.title": {
      en: "Research interests",
      fr: "Intérêts de recherche",
      zh: "研究兴趣",
    },
    "home.directions.processes": {
      en: "<strong>Stochastic processes</strong> — random walks and Markovian or non-Markovian dynamics.",
      fr: "<strong>Processus stochastiques</strong> — marches aléatoires et dynamiques markoviennes ou non markoviennes.",
      zh: "<strong>随机过程</strong>：随机游走，以及马尔可夫与非马尔可夫动力学。",
    },
    "home.directions.interfaces": {
      en: "<strong>Statistical mechanics</strong> — Ising models, percolation, height models and random interfaces.",
      fr: "<strong>Mécanique statistique</strong> — modèles d’Ising, percolation, modèles de hauteur et interfaces aléatoires.",
      zh: "<strong>统计力学</strong>：Ising 模型、渗流、高度模型与随机界面。",
    },
    "home.directions.future": {
      en: "<strong>Further interests</strong> — SLE and KPZ universality.",
      fr: "<strong>Autres centres d’intérêt</strong> — SLE et universalité KPZ.",
      zh: "<strong>进一步感兴趣的方向</strong>：SLE 与 KPZ 普适性。",
    },
    "home.education.title": {
      en: "Education",
      fr: "Formation",
      zh: "教育背景",
    },
    "home.education.phd.period": {
      en: "1 October 2026 – 30 September 2029",
      fr: "1er octobre 2026 – 30 septembre 2029",
      zh: "2026 年 10 月 1 日至 2029 年 9 月 30 日",
    },
    "home.education.phd.degree": {
      en: "PhD in Mathematics · Doctoral researcher",
      fr: "Doctorat en mathématiques · Doctorant contractuel",
      zh: "数学博士 · 博士研究人员",
    },
    "home.education.current": {
      en: "Current",
      fr: "En cours",
      zh: "在读",
    },
    "home.education.m2.degree": {
      en: "Master 2 in Probability and Random Models (PMA)",
      fr: "Master 2 Probabilités et Modèles Aléatoires (PMA)",
      zh: "概率与随机模型硕士二年级（M2-PMA）",
    },
    "home.education.completed": {
      en: "Completed",
      fr: "Diplôme obtenu",
      zh: "已完成",
    },
    "home.news.title": {
      en: "News",
      fr: "Actualités",
      zh: "动态",
    },
    "home.news.october": {
      en: "1 October 2026",
      fr: "1er octobre 2026",
      zh: "2026 年 10 月 1 日",
    },
    "home.news.september": {
      en: "September 2026",
      fr: "Septembre 2026",
      zh: "2026 年 9 月",
    },
    "home.news.august": {
      en: "August 2026",
      fr: "Août 2026",
      zh: "2026 年 8 月",
    },
    "home.news.july": {
      en: "July 2026",
      fr: "Juillet 2026",
      zh: "2026 年 7 月",
    },
    "home.news.upcoming": {
      en: "Upcoming:",
      fr: "À venir :",
      zh: "即将举行：",
    },
    "home.news.workshop.date": {
      en: "8-9 October 2026",
      fr: "8-9 octobre 2026",
      zh: "2026 年 10 月 8-9 日",
    },
    "home.materials.translations": {
      en: "Four mathematical texts in Chinese, from integration to stochastic calculus.",
      fr: "Quatre textes mathématiques traduits en chinois, de l’intégration au calcul stochastique.",
      zh: "四份中文数学译著，从积分理论到随机微积分。",
    },
    "home.materials.essays": {
      en: "Mathematical essays",
      fr: "Essais mathématiques",
      zh: "数学随笔",
    },
    "home.materials.essays.summary": {
      en: "Ising models, self-avoiding walks and interactive explanations.",
      fr: "Modèles d’Ising, marches auto-évitantes et explications interactives.",
      zh: "Ising 模型、自回避随机游走与交互式讲解。",
    },
    "home.materials.mathreader": {
      en: "A macOS reader for mathematical papers, annotations and AI-assisted reading.",
      fr: "Un lecteur macOS pour les articles mathématiques, les annotations et la lecture assistée par IA.",
      zh: "用于数学论文阅读、批注与 AI 辅助阅读的 macOS 应用。",
    },
    "home.materials.pma": {
      en: "M2-PMA guide",
      fr: "Guide du M2-PMA",
      zh: "M2-PMA 指引",
    },
    "home.materials.pma.summary": {
      en: "Course choices and personal experience from the 2025–2026 cohort.",
      fr: "Choix de cours et retour d’expérience de la promotion 2025–2026.",
      zh: "2025–2026 学年的课程选择与个人学习经验。",
    },
    "home.materials.cv.summary": {
      en: "Academic background.",
      fr: "Formation universitaire.",
      zh: "教育背景。",
    },
    "home.materials.notes.summary": {
      en: "Personal notes, still in progress.",
      fr: "Notes personnelles en cours de rédaction.",
      zh: "个人整理的笔记，仍在编写中。",
    },
    "research.title": {
      en: "Probability and random interfaces",
      fr: "Probabilités et interfaces aléatoires",
      zh: "概率论与随机界面",
    },
    "research.lede": {
      en: "My work connects stochastic processes, mathematical statistical mechanics, and the geometry of random models.",
      fr: "Mes travaux relient les processus stochastiques, la mécanique statistique mathématique et la géométrie des modèles aléatoires.",
      zh: "我的工作涉及随机过程、数学统计力学与随机模型的几何。",
    },
    "research.internship": {
      en: "Research internship",
      fr: "Stage de recherche",
      zh: "研究实习",
    },
    "research.advisor": {
      en: "Supervisor:",
      fr: "Direction :",
      zh: "导师：",
    },
    "research.report": {
      en: "Report",
      fr: "Rapport",
      zh: "报告",
    },
    "research.slides": {
      en: "Slides",
      fr: "Diapositives",
      zh: "幻灯片",
    },
    "research.all": {
      en: "All research projects",
      fr: "Tous les projets de recherche",
      zh: "全部研究项目",
    },
    "research.doctoral": {
      en: "Doctoral research · 2026–2029",
      fr: "Recherche doctorale · 2026–2029",
      zh: "博士研究 · 2026–2029",
    },
    "research.doctoral.context": {
      en: "Based at <a href=\"https://lama-umr8050.fr/\" target=\"_blank\" rel=\"noopener noreferrer\">LAMA</a>, I have been a PhD student at <a href=\"https://www.univ-gustave-eiffel.fr/\" target=\"_blank\" rel=\"noopener noreferrer\">Université Gustave Eiffel</a> since 1 October 2026. The research lies at the intersection of probability, statistical mechanics, and ergodic theory.",
      fr: "Rattaché au <a href=\"https://lama-umr8050.fr/\" target=\"_blank\" rel=\"noopener noreferrer\">LAMA</a>, je suis doctorant à l’<a href=\"https://www.univ-gustave-eiffel.fr/\" target=\"_blank\" rel=\"noopener noreferrer\">Université Gustave Eiffel</a> depuis le 1er octobre 2026. Le projet se situe à l’interface des probabilités, de la mécanique statistique et de la théorie ergodique.",
      zh: "自 2026 年 10 月 1 日起，我在 <a href=\"https://www.univ-gustave-eiffel.fr/\" target=\"_blank\" rel=\"noopener noreferrer\">Université Gustave Eiffel</a> 攻读博士，并在 <a href=\"https://lama-umr8050.fr/\" target=\"_blank\" rel=\"noopener noreferrer\">LAMA</a> 开展研究。课题涉及概率论、统计力学与遍历理论的交叉方向。",
    },
    "research.reports": {
      en: "Internship reports",
      fr: "Rapports de stage",
      zh: "实习研究报告",
    },
    "research.reading": {
      en: "Expository writing and experiments",
      fr: "Textes de présentation et expériences",
      zh: "数学讲解与实验",
    },
    "research.ising.lab": {
      en: "Ising interfaces: an interactive experiment",
      fr: "Interfaces d’Ising : une expérience interactive",
      zh: "Ising 界面：交互式实验",
    },
    "research.m2.summary": {
      en: "A study of the critical magnetisation jump through FK renormalisation and random currents, with a comparison to the inverse-square Discrete Gaussian Chain.",
      fr: "Une étude du saut d’aimantation critique par la renormalisation FK et les courants aléatoires, avec une comparaison à la chaîne gaussienne discrète à décroissance en carré inverse.",
      zh: "通过 FK 重整化与随机流研究临界磁化强度的跃变，并与平方反比衰减的离散高斯链进行比较。",
    },
    "research.m2.result": {
      en: "The report reconstructs the Ising renormalisation argument and examines the limits of transferring random-current methods to the discrete Gaussian setting; the motivating open problem remains unresolved.",
      fr: "Le rapport reconstruit l’argument de renormalisation du modèle d’Ising et étudie les limites du transfert des méthodes de courants aléatoires au cadre gaussien discret ; le problème ouvert à l’origine du travail reste non résolu.",
      zh: "报告重建了 Ising 模型的重整化论证，并考察随机流方法向离散高斯情形推广的局限；作为研究动机的开放问题仍未解决。",
    },
    "research.m1.title": {
      en: "Bi-Lipschitz equivalence of separated nets in Banach spaces",
      fr: "Équivalence bi-lipschitzienne de réseaux séparés dans les espaces de Banach",
      zh: "Banach 空间中分离网的双 Lipschitz 等价",
    },
    "research.m1.summary": {
      en: "A research internship in the geometry of Banach spaces, focusing on bi-Lipschitz equivalence of separated nets.",
      fr: "Un stage de recherche en géométrie des espaces de Banach, consacré à l’équivalence bi-lipschitzienne de réseaux séparés.",
      zh: "关于 Banach 空间几何的研究实习，重点考察分离网的双 Lipschitz 等价。",
    },
    "research.l3.title": {
      en: "Collective motion modeling",
      fr: "Modélisation du mouvement collectif",
      zh: "集体运动建模",
    },
    "research.l3.summary": {
      en: "Modeling and Python simulations of collective motion in the presence of predators.",
      fr: "Modélisation et simulations Python du mouvement collectif en présence de prédateurs.",
      zh: "对存在捕食者时的集体运动进行建模与 Python 数值模拟。",
    },
    "cv.lede": {
      en: "Academic training, research experience and teaching.",
      fr: "Formation, expériences de recherche et enseignement.",
      zh: "教育背景、研究经历与教学。",
    },
    "home.education.phd": {
      en: "PhD in Mathematics · LAMA",
      fr: "Doctorat en mathématiques · LAMA",
      zh: "数学博士 · LAMA",
    },
    "cv.doctoral.period": {
      en: "2026 – Present",
      fr: "2026 – aujourd’hui",
      zh: "2026 – 至今",
    },
    "cv.doctoral.degree": {
      en: "PhD in Mathematics · Doctoral researcher",
      fr: "Doctorat en mathématiques · Doctorant contractuel",
      zh: "数学博士 · 博士研究人员",
    },
    "cv.doctoral.status": {
      en: "Current",
      fr: "En cours",
      zh: "在读",
    },
    "cv.doctoral.unit": {
      en: "Research unit: LAMA (UMR 8050, UGE & UPEC).",
      fr: "Unité de recherche : LAMA (UMR 8050, UGE et UPEC).",
      zh: "研究单位：LAMA（UMR 8050、UGE 与 UPEC）。",
    },
    "cv.research_team": {
      en: "Probability & Statistics research team",
      fr: "Équipe Probabilités et statistiques",
      zh: "概率与统计研究团队",
    },
    "cv.contact_details": {
      en: "Contact details",
      fr: "Coordonnées",
      zh: "联系方式",
    },
    "cv.office": {
      en: "Office 2P 244",
      fr: "Bureau 2P 244",
      zh: "办公室 2P 244",
    },
    "cv.m2.status": {
      en: "Completed",
      fr: "Diplôme obtenu",
      zh: "已完成",
    },
    "cv.tutoring.period": {
      en: "September 2023 - June 2026",
      fr: "Septembre 2023 - juin 2026",
      zh: "2023 年 9 月至 2026 年 6 月",
    },
    "cv.tutoring": {
      en: "Continuous one-to-one mathematics tutoring for the same École Polytechnique Bachelor of Science student over three academic years, covering the full mathematics curriculum, questions and problem-solving practice.",
      fr: "Accompagnement individuel du même étudiant du Bachelor of Science de l’École polytechnique pendant trois années académiques : ensemble du programme de mathématiques, réponses aux questions et résolution d’exercices.",
      zh: "连续三个学年为巴黎综合理工学院 Bachelor of Science 项目的同一名学生提供一对一辅导，贯穿其全部数学课程的教学、答疑与习题训练。",
    },
    "cv.projects": {
      en: "Mathematical projects",
      fr: "Projets mathématiques",
      zh: "数学项目",
    },
    "publications.status": {
      en: "No publications or preprints are listed at present.",
      fr: "Aucune publication ni prépublication n’est répertoriée pour le moment.",
      zh: "目前暂无已列出的论文或预印本。",
    },
    "publications.empty_title": {
      en: "In preparation",
      fr: "En préparation",
      zh: "筹备中",
    },
    "publications.empty_body": {
      en: "My doctoral research is under way — preprints will appear here as they are released. In the meantime, you are welcome to read my essays or look at my CV.",
      fr: "Mes recherches doctorales sont en cours — les prépublications paraîtront ici au fur et à mesure. En attendant, vous pouvez lire mes essais ou consulter mon CV.",
      zh: "我的博士研究正在进行中——预印本发布后将陆续在此列出。在此期间，欢迎阅读我的数学随笔或查看我的简历。",
    },
    "publications.empty_essays": {
      en: "Read my essays",
      fr: "Lire mes essais",
      zh: "阅读我的随笔",
    },
    "publications.empty_cv": {
      en: "View CV",
      fr: "Voir mon CV",
      zh: "查看简历",
    },
    "teaching.student": {
      en: "Individual tutoring for an École Polytechnique Bachelor of Science student",
      fr: "Tutorat individuel d’un étudiant du Bachelor of Science de l’École polytechnique",
      zh: "为巴黎综合理工学院 Bachelor of Science 项目学生提供一对一辅导",
    },
    "mathreader.screenshot.open": {
      en: "Open the full-size screenshot",
      fr: "Ouvrir la capture en taille réelle",
      zh: "打开原尺寸截图",
    },
    "mathreader.screenshot.alt": {
      en: "MathReader showing a mathematical PDF, a selected formula and its explanation",
      fr: "MathReader avec un PDF mathématique, une formule sélectionnée et son explication",
      zh: "MathReader 中的数学 PDF、选中的公式及对应解释",
    },
    "mathreader.screenshot.caption": {
      en: "MathReader in use: a selected formula in the PDF, with recognition and explanation alongside it.",
      fr: "MathReader en situation : une formule sélectionnée dans le PDF, avec sa reconnaissance et son explication à côté.",
      zh: "MathReader 实际界面：选中 PDF 中的公式，在旁侧查看识别结果与解释。",
    },
    "notebook.title": {
      en: "Mathematics, reading and places",
      fr: "Mathématiques, lectures et lieux",
      zh: "数学、阅读与行迹",
    },
    "notebook.lede": {
      en: "Essays, translations and photographs from my mathematical life.",
      fr: "Essais, traductions et photographies au fil de mon parcours mathématique.",
      zh: "数学学习与研究中的随笔、翻译和摄影。",
    },
    "notebook.categories": {
      en: "Notebook categories",
      fr: "Rubriques du carnet",
      zh: "札记分类",
    },
    "notebook.lab": {
      en: "Experiments",
      fr: "Expériences",
      zh: "数学实验",
    },
    "notebook.photos": {
      en: "Photographs",
      fr: "Photographies",
      zh: "摄影",
    },
    "notebook.projects": {
      en: "Projects",
      fr: "Projets",
      zh: "项目",
    },
    "notebook.writing": {
      en: "Selected writing",
      fr: "Textes choisis",
      zh: "精选文字",
    },
    "notebook.all_photos": {
      en: "View the photo journal",
      fr: "Voir le carnet photo",
      zh: "查看摄影札记",
    },
    "translations.catalog.title": {
      en: "Reading guide",
      fr: "Parcours de lecture",
      zh: "阅读指引",
    },
    "translations.catalog.intro": {
      en: "A suggested progression from foundational analysis to advanced probability. All PDFs are in Chinese.",
      fr: "Un parcours conseillé, de l’analyse fondamentale aux probabilités avancées. Tous les PDF sont en chinois.",
      zh: "建议按从基础分析到高阶概率论的顺序阅读。所有 PDF 均为中文。",
    },
    "translations.catalog.work": {
      en: "Text and authors",
      fr: "Texte et auteurs",
      zh: "资料与作者",
    },
    "translations.catalog.prerequisite": {
      en: "Suggested prerequisites",
      fr: "Prérequis conseillés",
      zh: "建议先修知识",
    },
    "translations.catalog.version": {
      en: "Version",
      fr: "Version",
      zh: "版本",
    },
    "translations.catalog.analysis.title": {
      en: "Integration, convolution, Fourier and Laplace transforms",
      fr: "Intégration, convolution, transformées de Fourier et de Laplace",
      zh: "积分理论、卷积、Fourier 与 Laplace 变换",
    },
    "translations.catalog.analysis.prerequisite": {
      en: "Calculus and linear algebra",
      fr: "Calcul différentiel et algèbre linéaire",
      zh: "微积分与线性代数",
    },
    "translations.catalog.integration.title": {
      en: "Integration, probability and stochastic processes",
      fr: "Intégration, probabilités et processus aléatoires",
      zh: "积分、概率与随机过程",
    },
    "translations.catalog.integration.prerequisite": {
      en: "Analysis and elementary probability",
      fr: "Analyse et probabilités élémentaires",
      zh: "数学分析与基础概率论",
    },
    "translations.catalog.brownian.title": {
      en: "Brownian motion, martingales and stochastic calculus",
      fr: "Mouvement brownien, martingales et calcul stochastique",
      zh: "布朗运动、鞅与随机微积分",
    },
    "translations.catalog.brownian.prerequisite": {
      en: "Measure-theoretic probability and discrete martingales",
      fr: "Probabilités fondées sur la mesure et martingales discrètes",
      zh: "测度论概率基础与离散鞅",
    },
    "translations.catalog.continuous.title": {
      en: "Continuous martingales and Brownian motion",
      fr: "Martingales continues et mouvement brownien",
      zh: "连续鞅与布朗运动",
    },
    "translations.catalog.continuous.prerequisite": {
      en: "Brownian motion and stochastic integration",
      fr: "Mouvement brownien et intégration stochastique",
      zh: "布朗运动与随机积分",
    },
    "language.selector": {
      en: "Language selector",
      fr: "Sélecteur de langue",
      zh: "语言切换",
    },
    "accessibility.skip": {
      en: "Skip to main content",
      fr: "Aller au contenu principal",
      zh: "跳到主要内容",
    },
    "language.switch.en": {
      en: "Switch to English",
      fr: "Passer en anglais",
      zh: "切换到英文",
    },
    "language.switch.fr": {
      en: "Switch to French",
      fr: "Passer en français",
      zh: "切换到法语",
    },
    "language.switch.zh": {
      en: "Switch to Chinese",
      fr: "Passer en chinois",
      zh: "切换到中文",
    },
    "nav.home": {
      en: "Home",
      fr: "Accueil",
      zh: "首页",
    },
    "nav.research": {
      en: "Research",
      fr: "Recherche",
      zh: "研究",
    },
    "nav.publications": {
      en: "Publications",
      fr: "Publications",
      zh: "论文",
    },
    "nav.teaching": {
      en: "Teaching",
      fr: "Enseignement",
      zh: "教学",
    },
    "nav.cv": {
      en: "CV",
      fr: "CV",
      zh: "简历",
    },
    "nav.pma": {
      en: "M2-PMA",
      fr: "M2-PMA",
      zh: "M2-PMA",
    },
    "nav.mathreader": {
      en: "MathReader",
      fr: "MathReader",
      zh: "MathReader",
    },
    "nav.misc": {
      en: "Notebook",
      fr: "Carnet",
      zh: "札记",
    },
    "nav.more": {
      en: "More",
      fr: "Plus",
      zh: "更多",
    },
    "theme.toggle": {
      en: "Toggle dark mode",
      fr: "Changer le mode sombre",
      zh: "切换深色模式",
    },
    "contact.reveal": {
      en: "Copy email address",
      fr: "Copier l'adresse e-mail",
      zh: "复制邮箱地址",
    },
    "home.hero.kicker": {
      en: "Probability · Statistical Mechanics · Random Interfaces",
      fr: "Probabilités · Mécanique statistique · Interfaces aléatoires",
      zh: "概率论 · 统计力学 · 随机界面",
    },
    "home.hero.status": {
      en: "Mathematics PhD student · Doctoral researcher",
      fr: "Doctorant contractuel en mathématiques",
      zh: "数学博士生 · 博士研究人员",
    },
    "home.hero.intro": {
      en: "My research focuses on models of statistical mechanics, particularly long-range models.",
      fr: "Mes recherches portent sur les modèles de mécanique statistique, notamment les modèles à longue portée.",
      zh: "我的研究关注统计力学模型，尤其是长程模型。",
    },
    "home.hero.cv": {
      en: "View CV",
      fr: "Voir le CV",
      zh: "查看简历",
    },
    "home.hero.publications": {
      en: "Publications",
      fr: "Publications",
      zh: "论文",
    },
    "home.hero.scroll": {
      en: "Scroll down",
      fr: "Faire défiler",
      zh: "向下滚动",
    },
    "home.hero.scroll_label": {
      en: "Continue to About Me",
      fr: "Accéder à la présentation",
      zh: "继续查看个人简介",
    },
    "home.hero.contact": {
      en: "Contact",
      fr: "Contact",
      zh: "联系我",
    },
    "essay.ising.kicker": {
      en: "Popular exposition · Statistical mechanics",
      fr: "Vulgarisation · mécanique statistique",
      zh: "科普 · 统计力学",
    },
    "essay.ising.title": {
      en: "From Plus and Minus Signs to Phase Transitions: A Century of the Ising Model",
      fr: "Des signes plus et moins aux transitions de phase : un siècle du modèle d’Ising",
      zh: "从正负号到相变：伊辛模型的一百年",
    },
    "essay.ising.summary": {
      en: "How a two-state lattice model connects magnetism, critical phenomena, conformal invariance, and long-range interactions.",
      fr: "Comment un modèle de réseau à deux états relie magnétisme, phénomènes critiques, invariance conforme et interactions à longue portée.",
      zh: "一个只有正负两种状态的格点模型，如何连接磁性、临界现象、共形不变性与长程相互作用。",
    },
    "essay.ising.action": {
      en: "Read essay",
      fr: "Lire l’essai",
      zh: "阅读全文",
    },
    "essay.saw.kicker": {
      en: "Popular exposition · Probability",
      fr: "Vulgarisation · Probabilités",
      zh: "科普 · 概率论",
    },
    "essay.saw.title": {
      en: "Self-Avoiding Walks: Geometry, Polymers, and Criticality",
      fr: "Marches auto-évitantes : géométrie, polymères et criticalité",
      zh: "自回避随机游走：几何、聚合物与临界性",
    },
    "essay.saw.summary": {
      en: "How one local prohibition connects polymer geometry, combinatorial growth, critical exponents, and SLE.",
      fr: "Comment une interdiction locale relie géométrie des polymères, croissance combinatoire, exposants critiques et SLE.",
      zh: "一条局部禁令，如何连接聚合物几何、组合增长、临界指数与 SLE。",
    },
    "essay.saw.action": {
      en: "Read essay",
      fr: "Lire l’essai",
      zh: "阅读全文",
    },
    "home.directions.related_essay": {
      en: "Related essay",
      fr: "Essai associé",
      zh: "相关文章",
    },
    "home.research.m2.period": {
      en: "April–July 2026",
      fr: "avril–juillet 2026",
      zh: "2026 年 4 月至 7 月",
    },
    "home.research.m2.topic": {
      en: "The Long-Range Ising Model in 1D at Inverse-Square Decay",
      fr: "Le modèle d’Ising à longue portée en dimension 1 à décroissance en carré inverse",
      zh: "具有平方反比衰减的一维长程 Ising 模型",
    },
    "home.research.m1.period": {
      en: "February–May 2025",
      fr: "février–mai 2025",
      zh: "2025 年 2 月至 5 月",
    },
    "home.research.l3.period": {
      en: "February–May 2024",
      fr: "février–mai 2024",
      zh: "2024 年 2 月至 5 月",
    },
    "home.research.supervision": {
      en: "Supervisor:",
      fr: "Encadrement :",
      zh: "指导教师：",
    },
    "home.research.supervisors": {
      en: "Supervisors:",
      fr: "Direction de thèse :",
      zh: "导师：",
    },
    "home.research.phd.kind": {
      en: "PhD Project",
      fr: "Projet de thèse",
      zh: "博士课题",
    },
    "home.research.phd.topic": {
      en: "Interface Models in Mathematical Statistical Mechanics",
      fr: "Modèles d’interfaces en mécanique statistique mathématique",
      zh: "数学统计力学中的界面模型",
    },
    "home.last_updated": {
      en: "Last updated:",
      fr: "Dernière mise à jour :",
      zh: "最后更新：",
    },
    "home.last_updated.timezone": {
      en: "(Paris time)",
      fr: "(heure de Paris)",
      zh: "（巴黎时间）",
    },
    "footer.copyright": {
      en: "© 2026 Yuguang XIAO. All rights reserved.",
      fr: "© 2026 Yuguang XIAO. Tous droits réservés.",
      zh: "© 2026 肖煜光。保留所有权利。",
    },
    "pma.breadcrumb.home": {
      en: "Home",
      fr: "Accueil",
      zh: "首页",
    },
    "pma.campus.caption": {
      en: "Campus Jussieu, Sorbonne Université, Paris",
      fr: "Campus de Jussieu, Sorbonne Université, Paris",
      zh: "Jussieu 校区，索邦大学，巴黎",
    },
    "mathreader.chateau.caption": {
      en: "Château d'If, Marseille (famous through The Count of Monte Cristo)",
      fr: "Château d'If, Marseille (rendu célèbre par Le Comte de Monte-Cristo)",
      zh: "Château d'If, Marseille（因《基督山伯爵》而出名）",
    },
    "cv.academic_profile": {
      en: "Academic profile",
      fr: "Profil académique",
      zh: "学术概况",
    },
    "cv.born": {
      en: "Born 15 February 2001, <a href='https://fr.wikipedia.org/wiki/Wuhan' target='_blank' rel='noopener noreferrer'>Wuhan</a>, China",
      fr: "Naissance : 15 février 2001, <a href='https://fr.wikipedia.org/wiki/Wuhan' target='_blank' rel='noopener noreferrer'>Wuhan</a> (Chine)",
      zh: "2001 年 2 月 15 日生于中国<a href='https://fr.wikipedia.org/wiki/Wuhan' target='_blank' rel='noopener noreferrer'>武汉</a>",
    },
    "cv.born_map": {
      en: "Wuhan, where I was born, in central China",
      fr: "Wuhan, ma ville natale, au centre de la Chine",
      zh: "武汉，我的出生地，位于中国中部",
    },
    "cv.employment.status": {
      en: "Current",
      fr: "En cours",
      zh: "在职",
    },
    // The PDF CV exists in English only, so the French and Chinese labels say so.
    "cv.download_pdf": {
      en: "Download PDF",
      fr: "Télécharger le PDF (en anglais)",
      zh: "下载 PDF（英文版）",
    },
    "cv.employment.contract": {
      en: "Fixed-term doctoral contract (non-permanent position), since October 2026.",
      fr: "Contrat doctoral à durée déterminée (poste non permanent), depuis octobre 2026.",
      zh: "定期博士合同（非永久职位），自 2026 年 10 月起。",
    },
    "cv.employment.lab": {
      en: "Laboratory: LAMA (UMR 8050).",
      fr: "Laboratoire : LAMA (UMR 8050).",
      zh: "所属实验室：LAMA（UMR 8050）。",
    },
    "cv.doctoral.project": {
      en: "Doctoral project: <strong><em>Modèles d’Interfaces en Mécanique Statistique Mathématique</em></strong>.",
      fr: "Sujet de thèse : <strong><em>Modèles d’Interfaces en Mécanique Statistique Mathématique</em></strong>.",
      zh: "博士课题：<strong><em>Modèles d’Interfaces en Mécanique Statistique Mathématique</em></strong>（数学统计力学中的界面模型）。",
    },
    "cv.doctoral.supervisors_plain": {
      en: "Supervisor: Arnaud LE NY (UPEC). Co-supervisor: Pierre MONMARCHÉ (UGE).",
      fr: "Directeur de thèse : Arnaud LE NY (UPEC). Co-directeur : Pierre MONMARCHÉ (UGE).",
      zh: "导师：Arnaud LE NY（UPEC）；共同导师：Pierre MONMARCHÉ（UGE）。",
    },
    "cv.doctoral.supervisors": {
      en: 'Supervisor: <a href="https://perso.math.u-pem.fr/leny.arnaud/" target="_blank" rel="noopener noreferrer">Arnaud LE NY</a> (UPEC). Co-supervisor: <a href="https://perso.math.u-pem.fr/pmonmarc/" target="_blank" rel="noopener noreferrer">Pierre MONMARCHÉ</a> (UGE).',
      fr: 'Directeur de thèse : <a href="https://perso.math.u-pem.fr/leny.arnaud/" target="_blank" rel="noopener noreferrer">Arnaud LE NY</a> (UPEC). Co-directeur : <a href="https://perso.math.u-pem.fr/pmonmarc/" target="_blank" rel="noopener noreferrer">Pierre MONMARCHÉ</a> (UGE).',
      zh: '导师：<a href="https://perso.math.u-pem.fr/leny.arnaud/" target="_blank" rel="noopener noreferrer">Arnaud LE NY</a>（UPEC）；共同导师：<a href="https://perso.math.u-pem.fr/pmonmarc/" target="_blank" rel="noopener noreferrer">Pierre MONMARCHÉ</a>（UGE）。',
    },
    "translations.card.kicker": {
      en: "Mathematical translations",
      fr: "Traductions mathématiques",
      zh: "数学翻译",
    },
    "translations.card.title": {
      en: "Mathematical texts in Chinese",
      fr: "Textes mathématiques en chinois",
      zh: "数学资料中译",
    },
    "translations.card.summary": {
      en: "Personal translations and typesetting projects that make carefully written French mathematics more accessible to Chinese readers.",
      fr: "Des traductions et mises en page personnelles pour rendre de beaux textes mathématiques français plus accessibles aux lecteurs chinois.",
      zh: "将我喜欢的法语数学资料译校并重新排版，让优质内容更方便地抵达中文读者。",
    },
    "translations.card.action": {
      en: "Browse translations",
      fr: "Voir les traductions",
      zh: "浏览译作",
    },
    "translations.hero.kicker": {
      en: "Mathematical translations",
      fr: "Traductions mathématiques",
      zh: "数学翻译",
    },
    "translations.hero.title": {
      en: "Mathematical texts in Chinese",
      fr: "Textes mathématiques en chinois",
      zh: "数学资料中译",
    },
    "translations.hero.lede": {
      en: "A personal collection of mathematical lecture notes and books that I translate, revise, and typeset for Chinese-speaking mathematics students and researchers. The collection is arranged from foundational material to more advanced references.",
      fr: "Une collection personnelle de polycopiés et de livres de mathématiques que je traduis, révise et mets en page pour les étudiants et chercheurs en mathématiques sinophones. La collection est présentée des bases vers les références les plus avancées.",
      zh: "我把喜欢的数学讲义与著作译校并重新排版成中文，分享给中国的数学学生与数学工作者。以下译作按由基础到进阶的顺序排列。",
    },
    "translations.why.kicker": {
      en: "Why I translate",
      fr: "Pourquoi je traduis",
      zh: "为何翻译",
    },
    "translations.why.title": {
      en: "Sharing good mathematics across languages",
      fr: "Faire circuler de belles mathématiques entre les langues",
      zh: "让好的数学跨越语言",
    },
    "translations.why.body": {
      en: "Alongside research and teaching, I translate and typeset French mathematical lecture notes that I particularly value. I do this as a personal interest, hoping to make carefully written French resources more accessible to mathematics students and researchers in China while preserving their notation, proofs, and mathematical voice.",
      fr: "À côté de la recherche et de l’enseignement, je traduis et remets en page en chinois des polycopiés de mathématiques en français que j’apprécie particulièrement. C’est un travail personnel qui me tient à cœur : je souhaite rendre de bonnes ressources françaises plus accessibles aux étudiants et aux chercheurs en mathématiques en Chine, tout en préservant les notations, les démonstrations et la voix mathématique du texte original.",
      zh: "除研究与教学之外，我也会把自己喜欢的法语数学 polycopié 译校并重新排版成中文。这是我的个人爱好：我希望将法国数学传统中结构清晰、证明完整的优质资料分享给中国的数学学生与数学工作者，同时尽量保留原文的记号、论证和数学风格。",
    },
    "translations.work.kicker": {
      en: "Chinese edition",
      fr: "Édition chinoise",
      zh: "中文译本",
    },
    "translations.analysis.summary": {
      en: "An independent Chinese edition based on the eighth edition (2023) of Marc BRIANE and Gilles PAGÈS's L3–M1 textbook. Across 451 pages it develops measure theory and Lebesgue integration from foundational material through Lp spaces, Fubini and change-of-variables theorems, convolution, and Fourier and Laplace transforms, with exercises, multiple-choice questions, and exam problems.",
      fr: "Une édition chinoise indépendante établie à partir de la huitième édition (2023) du manuel de niveau L3–M1 de Marc BRIANE et Gilles PAGÈS. En 451 pages, elle développe la théorie de la mesure et l’intégration de Lebesgue depuis les fondements jusqu’aux espaces Lp, aux théorèmes de Fubini et de changement de variables, à la convolution ainsi qu’aux transformées de Fourier et de Laplace, avec des exercices, des QCM et des problèmes d’examen.",
      zh: "依据 Marc BRIANE 与 Gilles PAGÈS 第 8 版法语教材（2023）译校并重新排版的独立中文讲义。全书 451 页，从 L3/M1 所需的测度论与 Lebesgue 积分基础出发，系统讨论 Lp 空间、Fubini 定理、变量替换、卷积以及 Fourier 与 Laplace 变换，并配有练习、选择题与考试问题。",
    },
    "translations.analysis.source_value": {
      en: "Eighth French edition (2023) · De Boeck Supérieur",
      fr: "Huitième édition française (2023) · De Boeck Supérieur",
      zh: "法语第 8 版（2023）· De Boeck Supérieur",
    },
    "translations.analysis.contents_value": {
      en: "Measure theory · Lebesgue integration · Fourier and Laplace transforms",
      fr: "Théorie de la mesure · Intégration de Lebesgue · Transformées de Fourier et de Laplace",
      zh: "测度论 · Lebesgue 积分 · Fourier 与 Laplace 变换",
    },
    "translations.analysis.action.original": {
      en: "Original French book",
      fr: "Livre français original",
      zh: "查看法语原著",
    },
    "translations.analysis.cover.alt": {
      en: "Cover of the Chinese edition of Integration Theory, Convolution, Fourier and Laplace Transforms",
      fr: "Couverture de l’édition chinoise de Théorie de l’intégration, convolution, transformées de Fourier et de Laplace",
      zh: "《分析：积分理论、卷积、Fourier 与 Laplace 变换》中文讲义封面",
    },
    "translations.analysis.cover.open_label": {
      en: "Open the Chinese PDF of Integration Theory, Convolution, Fourier and Laplace Transforms",
      fr: "Ouvrir le PDF chinois de Théorie de l’intégration, convolution, transformées de Fourier et de Laplace",
      zh: "打开《分析：积分理论、卷积、Fourier 与 Laplace 变换》中文 PDF",
    },
    "translations.analysis.cover.caption": {
      en: "Independent Chinese edition · August 2026",
      fr: "Édition chinoise indépendante · août 2026",
      zh: "独立中文讲义 · 2026 年 8 月",
    },
    "translations.analysis.disclaimer": {
      en: "This is an unofficial, non-commercial translation shared for study and exchange. Copyright in the original French book remains with its authors and publisher; the source is linked above.",
      fr: "Il s’agit d’une traduction non officielle et non commerciale, diffusée à des fins d’étude et d’échange. Les droits sur le livre français original restent ceux de ses auteurs et de son éditeur ; la source est indiquée ci-dessus.",
      zh: "这是用于学习与交流的非官方、非商业中文译本。法语原著的著作权归原作者与出版社所有，原著链接见上。",
    },
    "translations.work.summary": {
      en: "An independent Chinese edition based on Jean-François LE GALL's September 2006 lecture notes, carefully translated, checked, and typeset. Across 200 pages it develops integration and measure theory, probability, martingales, Markov chains, and an introduction to Brownian motion.",
      fr: "Une édition chinoise indépendante, traduite, révisée et remise en page à partir du polycopié de septembre 2006 de Jean-François LE GALL. En 200 pages, elle développe l’intégration et la théorie de la mesure, les probabilités, les martingales, les chaînes de Markov et une introduction au mouvement brownien.",
      zh: "依据 Jean-François LE GALL 2006 年 9 月法语课程讲义译校并重新排版的独立中文版本。全书 200 页，内容涵盖积分与测度、概率论、鞅、马尔可夫链以及布朗运动导论。",
    },
    "translations.meta.author": {
      en: "Original author",
      fr: "Auteur du texte original",
      zh: "原作者",
    },
    "translations.meta.authors": {
      en: "Original authors",
      fr: "Auteurs du texte original",
      zh: "原作者",
    },
    "translations.meta.translation": {
      en: "Chinese translation, revision, and typesetting",
      fr: "Traduction chinoise, révision et mise en page",
      zh: "中文译校与排版",
    },
    "translations.meta.based_on": {
      en: "Based on",
      fr: "Texte de référence",
      zh: "翻译依据",
    },
    "translations.meta.source_value": {
      en: "September 2006 French course notes",
      fr: "Polycopié français de septembre 2006",
      zh: "2006 年 9 月法语课程讲义",
    },
    "translations.meta.contents": {
      en: "Contents",
      fr: "Contenu",
      zh: "内容",
    },
    "translations.meta.contents_value": {
      en: "Integration · Probability · Stochastic processes",
      fr: "Intégration · Probabilités · Processus aléatoires",
      zh: "积分 · 概率 · 随机过程",
    },
    "translations.action.open": {
      en: "Open Chinese PDF",
      fr: "Ouvrir le PDF chinois",
      zh: "打开中文 PDF",
    },
    "translations.action.download": {
      en: "Download PDF",
      fr: "Télécharger le PDF",
      zh: "下载 PDF",
    },
    "translations.action.original": {
      en: "Original French notes",
      fr: "Polycopié français original",
      zh: "查看原法文讲义",
    },
    "translations.cover.alt": {
      en: "Cover of the Chinese edition of Integration, Probability and Stochastic Processes",
      fr: "Couverture de l’édition chinoise d’Intégration, probabilités et processus aléatoires",
      zh: "《积分、概率与随机过程》中文讲义封面",
    },
    "translations.cover.open_label": {
      en: "Open the Chinese PDF",
      fr: "Ouvrir le PDF chinois",
      zh: "打开中文 PDF",
    },
    "translations.cover.caption": {
      en: "Independent Chinese edition · August 2026",
      fr: "Édition chinoise indépendante · août 2026",
      zh: "独立中文译本 · 2026 年 8 月",
    },
    "translations.brownian.summary": {
      en: "An independent Chinese edition translated, revised, and typeset from Jean-François LE GALL's 2016 English edition. Across 257 pages it develops Gaussian processes, Brownian motion, martingales, continuous semimartingales, stochastic integration, Markov processes, connections with partial differential equations, stochastic differential equations, and local times, together with solutions to exercises.",
      fr: "Une édition chinoise indépendante, traduite, révisée et remise en page à partir de l’édition anglaise de 2016 de Jean-François LE GALL. En 257 pages, elle développe les processus gaussiens, le mouvement brownien, les martingales, les semi-martingales continues, l’intégration stochastique, les processus de Markov, les liens avec les équations aux dérivées partielles, les équations différentielles stochastiques et les temps locaux, avec des solutions aux exercices.",
      zh: "依据 Jean-François LE GALL 2016 年英文版译校并重新排版的独立中文讲义。全书 257 页，系统介绍高斯过程、布朗运动、鞅、连续半鞅、随机积分、马尔可夫过程及其与偏微分方程的联系、随机微分方程和局部时，并附有练习解答。",
    },
    "translations.brownian.source_value": {
      en: "2016 English edition · Graduate Texts in Mathematics 274",
      fr: "Édition anglaise de 2016 · Graduate Texts in Mathematics 274",
      zh: "2016 年英文版 · Graduate Texts in Mathematics 274",
    },
    "translations.brownian.contents_value": {
      en: "Brownian motion · Martingales · Stochastic calculus",
      fr: "Mouvement brownien · Martingales · Calcul stochastique",
      zh: "布朗运动 · 鞅 · 随机微积分",
    },
    "translations.brownian.action.original": {
      en: "Original book",
      fr: "Livre original",
      zh: "查看英文原著",
    },
    "translations.brownian.cover.alt": {
      en: "Cover of the Chinese edition of Brownian Motion, Martingales, and Stochastic Calculus",
      fr: "Couverture de l’édition chinoise de Mouvement brownien, martingales et calcul stochastique",
      zh: "《布朗运动、鞅与随机微积分》中文讲义封面",
    },
    "translations.brownian.cover.open_label": {
      en: "Open the Chinese PDF of Brownian Motion, Martingales, and Stochastic Calculus",
      fr: "Ouvrir le PDF chinois de Mouvement brownien, martingales et calcul stochastique",
      zh: "打开《布朗运动、鞅与随机微积分》中文 PDF",
    },
    "translations.brownian.cover.caption": {
      en: "Independent Chinese edition · August 2026",
      fr: "Édition chinoise indépendante · août 2026",
      zh: "独立中文讲义 · 2026 年 8 月",
    },
    "translations.brownian.disclaimer": {
      en: "This is an unofficial, non-commercial translation shared for study and exchange. Copyright in the original English book remains with its author and publisher; the source is linked above.",
      fr: "Il s’agit d’une traduction non officielle et non commerciale, diffusée à des fins d’étude et d’échange. Les droits sur le livre anglais original restent ceux de son auteur et de son éditeur ; la source est indiquée ci-dessus.",
      zh: "这是用于学习与交流的非官方、非商业中文译本。英文原著的著作权归原作者与出版社所有，原著链接见上。",
    },
    "translations.continuous_martingales.summary": {
      en: "An independent Chinese edition translated, revised, and typeset from the third edition, third corrected printing (2005) of Daniel REVUZ and Marc YOR's monograph. Across 632 pages it develops Brownian motion, martingales, Markov processes, stochastic integration, martingale representation, local times, time reversal, Girsanov theory, stochastic differential equations, additive functionals, Bessel processes, Ray–Knight theorems, excursion theory, and distributional limit theorems.",
      fr: "Une édition chinoise indépendante, traduite, révisée et remise en page à partir de la troisième édition de la monographie de Daniel REVUZ et Marc YOR, dans son troisième tirage corrigé (2005). En 632 pages, elle développe le mouvement brownien, les martingales, les processus de Markov, l’intégration stochastique, la représentation des martingales, les temps locaux, le retournement du temps, la théorie de Girsanov, les équations différentielles stochastiques, les fonctionnelles additives, les processus de Bessel, les théorèmes de Ray–Knight, la théorie des excursions et les théorèmes limites en loi.",
      zh: "依据 Daniel REVUZ 与 Marc YOR 原著第三版第三次修订印刷（2005）译校并重新排版的独立中文讲义。全书 632 页，系统介绍布朗运动、鞅、马尔可夫过程、随机积分、鞅表示、局部时、时间反演、Girsanov 理论、随机微分方程、加性泛函、Bessel 过程、Ray–Knight 定理、游程理论与分布极限定理。",
    },
    "translations.continuous_martingales.source_value": {
      en: "Third edition, third corrected printing (2005) · Grundlehren 293",
      fr: "Troisième édition, troisième tirage corrigé (2005) · Grundlehren 293",
      zh: "第三版第三次修订印刷（2005）· Grundlehren 293",
    },
    "translations.continuous_martingales.contents_value": {
      en: "Brownian motion · Continuous martingales · Excursion theory",
      fr: "Mouvement brownien · Martingales continues · Théorie des excursions",
      zh: "布朗运动 · 连续鞅 · 游程理论",
    },
    "translations.continuous_martingales.action.original": {
      en: "Original book",
      fr: "Livre original",
      zh: "查看英文原著",
    },
    "translations.continuous_martingales.cover.alt": {
      en: "Cover of the Chinese edition of Continuous Martingales and Brownian Motion",
      fr: "Couverture de l’édition chinoise de Martingales continues et mouvement brownien",
      zh: "《连续鞅与布朗运动》中文讲义封面",
    },
    "translations.continuous_martingales.cover.open_label": {
      en: "Open the Chinese PDF of Continuous Martingales and Brownian Motion",
      fr: "Ouvrir le PDF chinois de Martingales continues et mouvement brownien",
      zh: "打开《连续鞅与布朗运动》中文 PDF",
    },
    "translations.continuous_martingales.cover.caption": {
      en: "Independent Chinese edition · August 2026",
      fr: "Édition chinoise indépendante · août 2026",
      zh: "独立中文讲义 · 2026 年 8 月",
    },
    "translations.continuous_martingales.disclaimer": {
      en: "This is an unofficial, non-commercial translation shared for study and exchange. Copyright in the original English book remains with its authors and publisher; the source is linked above.",
      fr: "Il s’agit d’une traduction non officielle et non commerciale, diffusée à des fins d’étude et d’échange. Les droits sur le livre anglais original restent ceux de ses auteurs et de son éditeur ; la source est indiquée ci-dessus.",
      zh: "这是用于学习与交流的非官方、非商业中文译本。英文原著的著作权归原作者与出版社所有，原著链接见上。",
    },
    "translations.disclaimer": {
      en: "This is an unofficial, non-commercial translation shared for study and exchange. Copyright in the original French text remains with its author; the source is linked above.",
      fr: "Il s’agit d’une traduction non officielle et non commerciale, diffusée à des fins d’étude et d’échange. Les droits sur le texte français original restent ceux de son auteur ; la source est indiquée ci-dessus.",
      zh: "这是用于学习与交流的非官方、非商业中文译本。原法文内容的著作权归原作者所有，原始资料链接见上。",
    },
  };

  const TEXT_TRANSLATIONS = {
    "Mathematical Translations": {
      en: "Mathematical Translations",
      fr: "Traductions mathématiques",
      zh: "数学译讲义",
    },
    "Yuguang XIAO - Homepage": {
      en: "Yuguang XIAO - Homepage",
      fr: "Yuguang XIAO - Accueil",
      zh: "肖煜光 - 主页",
    },
    "Publications": {
      en: "Publications",
      fr: "Publications",
      zh: "论文",
    },
    "Teaching": {
      en: "Teaching",
      fr: "Enseignement",
      zh: "教学",
    },
    "Curriculum Vitae": {
      en: "Curriculum Vitae",
      fr: "Curriculum vitae",
      zh: "个人简历",
    },
    "Miscellaneous": {
      en: "Miscellaneous",
      fr: "Divers",
      zh: "杂项",
    },
    "Notebook": {
      en: "Notebook",
      fr: "Carnet",
      zh: "札记",
    },
    "A quieter place for experiments and notes": {
      en: "A quieter place for experiments and notes",
      fr: "Un lieu plus calme pour les expériences et les notes",
      zh: "一个更安静的实验与笔记空间",
    },
    "Mathematical experiments, project notes, photographs, and occasional writing gathered away from the main academic pages.": {
      en: "Mathematical experiments, project notes, photographs, and occasional writing gathered away from the main academic pages.",
      fr: "Expériences mathématiques, notes de projet, photographies et textes occasionnels, à l'écart des pages académiques principales.",
      zh: "数学实验、项目札记、照片和偶尔写下的文章，都放在主学术页面之外。",
    },
    "Rooms": {
      en: "Rooms",
      fr: "Espaces",
      zh: "分区",
    },
    "Mathematical Lab": {
      en: "Mathematical Lab",
      fr: "Laboratoire mathématique",
      zh: "数学实验室",
    },
    "Interactive mathematical experiments": {
      en: "Interactive mathematical experiments",
      fr: "Expériences mathématiques interactives",
      zh: "交互式数学实验",
    },
    "Probability, statistical mechanics, collective motion, and celestial mechanics in visual form.": {
      en: "Probability, statistical mechanics, collective motion, and celestial mechanics in visual form.",
      fr: "Probabilités, mécanique statistique, mouvement collectif et mécanique céleste sous forme visuelle.",
      zh: "以可视化形式呈现概率、统计力学、集体运动和天体力学。",
    },
    "simulation": {
      en: "simulation",
      fr: "simulation",
      zh: "模拟",
    },
    "stochastic models": {
      en: "stochastic models",
      fr: "modèles stochastiques",
      zh: "随机模型",
    },
    "Project Notes": {
      en: "Project Notes",
      fr: "Notes de projet",
      zh: "项目札记",
    },
    "Small tools and development notes": {
      en: "Small tools and development notes",
      fr: "Petits outils et notes de développement",
      zh: "小工具与开发笔记",
    },
    "A home for MathReader notes and future research utilities.": {
      en: "A home for MathReader notes and future research utilities.",
      fr: "Un espace pour les notes de MathReader et de futurs outils de recherche.",
      zh: "用于放置 MathReader 札记和未来研究小工具的空间。",
    },
    "apps": {
      en: "apps",
      fr: "apps",
      zh: "应用",
    },
    "workflow": {
      en: "workflow",
      fr: "flux de travail",
      zh: "工作流",
    },
    "AI tools": {
      en: "AI tools",
      fr: "outils IA",
      zh: "AI 工具",
    },
    "Essays": {
      en: "Essays",
      fr: "Essais",
      zh: "文章",
    },
    "Short writing and reading notes": {
      en: "Short writing and reading notes",
      fr: "Textes courts et notes de lecture",
      zh: "短文与阅读笔记",
    },
    "A concise home for unfinished mathematical writing and reading notes.": {
      en: "A concise home for unfinished mathematical writing and reading notes.",
      fr: "Un espace concis pour les textes mathématiques inachevés et les notes de lecture.",
      zh: "一个用于存放未完成数学写作和阅读笔记的简洁空间。",
    },
    "A place for mathematical notes, reading reflections, and longer academic writing.": {
      en: "A place for mathematical notes, reading reflections, and longer academic writing.",
      fr: "Un espace pour des notes mathématiques, des réflexions de lecture et des textes académiques plus longs.",
      zh: "用于放置数学笔记、阅读反思和较长学术文章的空间。",
    },
    "Mathematical Notes": {
      en: "Mathematical Notes",
      fr: "Notes mathématiques",
      zh: "数学笔记",
    },
    "measure theory": {
      en: "measure theory",
      fr: "théorie de la mesure",
      zh: "测度论",
    },
    "in progress": {
      en: "in progress",
      fr: "en cours",
      zh: "未完成",
    },
    "Open notes": {
      en: "Open notes",
      fr: "Ouvrir les notes",
      zh: "打开笔记",
    },
    "More essays later": {
      en: "More essays later",
      fr: "D'autres textes plus tard",
      zh: "之后会加入更多文章",
    },
    "In progress": {
      en: "In progress",
      fr: "En cours",
      zh: "未完成",
    },
    "A working document": {
      en: "A working document",
      fr: "Un document de travail",
      zh: "一份正在写作中的文档",
    },
    "These notes are still being written. I keep them here as a working document rather than as a finished publication.": {
      en: "These notes are still being written. I keep them here as a working document rather than as a finished publication.",
      fr: "Ces notes sont encore en cours de rédaction. Je les garde ici comme document de travail plutôt que comme publication achevée.",
      zh: "这些笔记仍在写作中。我把它们作为工作文档放在这里，而不是作为完成版出版物。",
    },
    "Built from my personal study notes on sigma-algebras, measurable maps, Borel sets, measures, and integration.": {
      en: "Built from my personal study notes on sigma-algebras, measurable maps, Borel sets, measures, and integration.",
      fr: "Construit à partir de mes notes personnelles sur les tribus, les applications mesurables, les boréliens, les mesures et l'intégration.",
      zh: "整理自我关于 sigma-代数、可测映射、Borel 集、测度与积分的个人学习笔记。",
    },
    "Open PDF": {
      en: "Open PDF",
      fr: "Ouvrir le PDF",
      zh: "打开 PDF",
    },
    "notes": {
      en: "notes",
      fr: "notes",
      zh: "笔记",
    },
    "reading": {
      en: "reading",
      fr: "lecture",
      zh: "阅读",
    },
    "ideas": {
      en: "ideas",
      fr: "idées",
      zh: "想法",
    },
    "Photo Journal": {
      en: "Photo Journal",
      fr: "Carnet photo",
      zh: "照片札记",
    },
    "Places, campuses, and city fragments": {
      en: "Places, campuses, and city fragments",
      fr: "Lieux, campus et fragments de ville",
      zh: "地点、校园与城市片段",
    },
    "Photographs grouped by city and campus, with concise captions rather than scattered decorations.": {
      en: "Photographs grouped by city and campus, with concise captions rather than scattered decorations.",
      fr: "Des photographies regroupées par ville et par campus, avec des légendes concises plutôt que des images dispersées.",
      zh: "照片按城市和校园归类，并配简洁说明，而不是散落在各处作装饰。",
    },
    "travel": {
      en: "travel",
      fr: "voyage",
      zh: "旅行",
    },
    "Open": {
      en: "Open",
      fr: "Ouvrir",
      zh: "打开",
    },
    "Back to Mathematical Lab": {
      en: "Back to Mathematical Lab",
      fr: "Retour au laboratoire mathématique",
      zh: "返回数学实验室",
    },
    "Interactive visual mathematics": {
      en: "Interactive visual mathematics",
      fr: "Mathématiques visuelles interactives",
      zh: "交互式可视化数学",
    },
    "Simulations and visual results from probability, statistical mechanics, collective motion, and celestial mechanics.": {
      en: "Simulations and visual results from probability, statistical mechanics, collective motion, and celestial mechanics.",
      fr: "Simulations et résultats visuels en probabilités, mécanique statistique, mouvement collectif et mécanique céleste.",
      zh: "来自概率、统计力学、集体运动和天体力学的模拟与可视化结果。",
    },
    "Statistical mechanics": {
      en: "Statistical mechanics",
      fr: "Mécanique statistique",
      zh: "统计力学",
    },
    "3D simulation": {
      en: "3D simulation",
      fr: "Simulation 3D",
      zh: "三维模拟",
    },
    "Collective dynamics": {
      en: "Collective dynamics",
      fr: "Dynamique collective",
      zh: "集体动力学",
    },
    "Celestial mechanics": {
      en: "Celestial mechanics",
      fr: "Mécanique céleste",
      zh: "天体力学",
    },
    "A 2D square-lattice experiment for connectivity and phase transition intuition.": {
      en: "A 2D square-lattice experiment for connectivity and phase transition intuition.",
      fr: "Une expérience sur réseau carré 2D pour visualiser la connectivité et les transitions de phase.",
      zh: "一个二维方格实验，用来直观看到连通性与相变。",
    },
    "A Dobrushin-boundary interface where temperature controls disorder.": {
      en: "A Dobrushin-boundary interface where temperature controls disorder.",
      fr: "Une interface avec conditions au bord de Dobrushin où la température contrôle le désordre.",
      zh: "一个带 Dobrushin 边界条件的界面，温度控制其无序程度。",
    },
    "A cubic L x L x L box with a rotatable random interface surface.": {
      en: "A cubic L x L x L box with a rotatable random interface surface.",
      fr: "Une boîte cubique L x L x L avec une surface d'interface aléatoire rotative.",
      zh: "一个 L x L x L 的立方体盒子，包含可旋转的随机界面曲面。",
    },
    "Two animations from an L3 internship on predator-prey collective dynamics.": {
      en: "Two animations from an L3 internship on predator-prey collective dynamics.",
      fr: "Deux animations issues d'un stage de L3 sur la dynamique collective proie-prédateur.",
      zh: "来自本科三年级捕食者-猎物集体动力学实习的两段动画。",
    },
    "A visual comparison of real and simulated Earth-Moon-satellite trajectories.": {
      en: "A visual comparison of real and simulated Earth-Moon-satellite trajectories.",
      fr: "Une comparaison visuelle entre trajectoires réelles et simulées du système Terre-Lune-satellite.",
      zh: "真实与模拟的地球-月球-卫星轨迹对比图。",
    },
    "Open experiment": {
      en: "Open experiment",
      fr: "Ouvrir l'expérience",
      zh: "打开实验",
    },
    "Open result": {
      en: "Open result",
      fr: "Ouvrir le résultat",
      zh: "打开结果",
    },
    "An interactive square-lattice visualization of open bonds and connectivity.": {
      en: "An interactive square-lattice visualization of open bonds and connectivity.",
      fr: "Une visualisation interactive des arêtes ouvertes et de la connectivité sur un réseau carré.",
      zh: "一个展示开放边与连通性的方格交互可视化。",
    },
    "A two-dimensional Dobrushin-boundary simulation controlled by temperature.": {
      en: "A two-dimensional Dobrushin-boundary simulation controlled by temperature.",
      fr: "Une simulation bidimensionnelle avec conditions au bord de Dobrushin contrôlée par la température.",
      zh: "一个由温度控制的二维 Dobrushin 边界模拟。",
    },
    "A rotatable L x L x L box with boundary phases and an estimated random interface.": {
      en: "A rotatable L x L x L box with boundary phases and an estimated random interface.",
      fr: "Une boîte L x L x L rotative avec phases au bord et interface aléatoire estimée.",
      zh: "一个可旋转的 L x L x L 盒子，展示边界相与估计随机界面。",
    },
    "Two visualization results from my L3 internship on predator-prey collective motion.": {
      en: "Two visualization results from my L3 internship on predator-prey collective motion.",
      fr: "Deux résultats de visualisation issus de mon stage de L3 sur le mouvement collectif proie-prédateur.",
      zh: "我本科三年级捕食者-猎物集体运动实习中的两个可视化结果。",
    },
    "An L3 physics internship result comparing real and simulated trajectories.": {
      en: "An L3 physics internship result comparing real and simulated trajectories.",
      fr: "Un résultat de stage de L3 en physique comparant trajectoires réelles et simulées.",
      zh: "一个本科三年级物理实习结果，用于比较真实轨迹与模拟轨迹。",
    },
    "A place for project logs, implementation notes, and small research utilities.": {
      en: "A place for project logs, implementation notes, and small research utilities.",
      fr: "Un espace pour des journaux de projet, des notes d'implémentation et de petits outils de recherche.",
      zh: "用于项目日志、实现笔记和研究小工具的空间。",
    },
    "Current project": {
      en: "Current project",
      fr: "Projet actuel",
      zh: "当前项目",
    },
    "A macOS reader for mathematical PDFs, annotations, references, and AI-assisted reading.": {
      en: "A macOS reader for mathematical PDFs, annotations, references, and AI-assisted reading.",
      fr: "Un lecteur macOS pour PDF mathématiques, annotations, références et lecture assistée par IA.",
      zh: "一个用于数学 PDF、批注、文献和 AI 辅助阅读的 macOS 阅读器。",
    },
    "Open project": {
      en: "Open project",
      fr: "Ouvrir le projet",
      zh: "打开项目",
    },
    "Later": {
      en: "Later",
      fr: "Plus tard",
      zh: "稍后",
    },
    "Development notes": {
      en: "Development notes",
      fr: "Notes de développement",
      zh: "开发笔记",
    },
    "Short logs for future versions, design decisions, and mathematical software experiments.": {
      en: "Short logs for future versions, design decisions, and mathematical software experiments.",
      fr: "Courtes notes sur les versions futures, les choix de conception et les expériences de logiciel mathématique.",
      zh: "记录未来版本、设计决策和数学软件实验的短札记。",
    },
    "A reserved space for mathematical notes, reading reflections, and longer academic writing.": {
      en: "A reserved space for mathematical notes, reading reflections, and longer academic writing.",
      fr: "Un espace réservé aux notes mathématiques, réflexions de lecture et textes académiques plus longs.",
      zh: "为数学笔记、阅读反思和较长学术文章预留的空间。",
    },
    "Coming later": {
      en: "Coming later",
      fr: "À venir",
      zh: "即将加入",
    },
    "No essays yet": {
      en: "No essays yet",
      fr: "Pas encore d'essais",
      zh: "暂时还没有文章",
    },
    "Future posts can live here without mixing with simulations or photographs.": {
      en: "Future posts can live here without mixing with simulations or photographs.",
      fr: "Les futurs textes pourront vivre ici sans se mélanger aux simulations ou aux photographies.",
      zh: "之后的文章可以放在这里，不会和模拟或照片混在一起。",
    },
    "A reserved space for photographs grouped by city, campus, and memory.": {
      en: "A reserved space for photographs grouped by city, campus, and memory.",
      fr: "Un espace réservé aux photographies regroupées par ville, campus et souvenir.",
      zh: "为按城市、校园和记忆归类的照片预留的空间。",
    },
    "Campus courtyard": {
      en: "Campus courtyard",
      fr: "Cour intérieure du campus",
      zh: "校园庭院",
    },
    "photo.campus_courtyard.alt": {
      en: "Campus courtyard between modern buildings under a blue sky",
      fr: "Cour intérieure du campus entre des bâtiments modernes sous un ciel bleu",
      zh: "蓝天下现代建筑之间的校园庭院",
    },
    "Paris": {
      en: "Paris",
      fr: "Paris",
      zh: "巴黎",
    },
    "Wuhan": {
      en: "Wuhan",
      fr: "Wuhan",
      zh: "武汉",
    },
    "Rome": {
      en: "Rome",
      fr: "Rome",
      zh: "罗马",
    },
    "404 — Page Not Found | Yuguang XIAO": {
      en: "404 — Page Not Found | Yuguang XIAO",
      fr: "404 — Page introuvable | Yuguang XIAO",
      zh: "404 — 页面未找到 | 肖煜光",
    },
    "About Me": {
      en: "About Me",
      fr: "À propos",
      zh: "关于我",
    },
    "Interests": {
      en: "Interests",
      fr: "Centres d'intérêt",
      zh: "研究兴趣",
    },
    "Research": {
      en: "Research",
      fr: "Recherche",
      zh: "研究",
    },
    "News": {
      en: "News",
      fr: "Actualités",
      zh: "动态",
    },
    "Education": {
      en: "Education",
      fr: "Formation",
      zh: "教育背景",
    },
    "Research Experience": {
      en: "Research Experience",
      fr: "Expériences de recherche",
      zh: "研究经历",
    },
    "Various Notes": {
      en: "Various Notes",
      fr: "Notes diverses",
      zh: "学习笔记",
    },
    "Selected Resources": {
      en: "Selected Resources",
      fr: "Sélection de ressources",
      zh: "精选资源",
    },
    "Probability": {
      en: "Probability",
      fr: "Probabilités",
      zh: "概率论",
    },
    "Random walks": {
      en: "Random walks",
      fr: "Marches aléatoires",
      zh: "随机游走",
    },
    "Statistical physics": {
      en: "Statistical physics",
      fr: "Physique statistique",
      zh: "统计物理",
    },
    "Probability theory and stochastic processes": {
      en: "Probability theory and stochastic processes",
      fr: "Théorie des probabilités et processus stochastiques",
      zh: "概率论与随机过程",
    },
    "Non-Markovian random walks and memory effects": {
      en: "Non-Markovian random walks and memory effects",
      fr: "Marches aléatoires non markoviennes et effets de mémoire",
      zh: "非马尔可夫随机游走与记忆效应",
    },
    "Interacting particle systems and stochastic dynamics": {
      en: "Interacting particle systems and stochastic dynamics",
      fr: "Systèmes de particules en interaction et dynamiques stochastiques",
      zh: "相互作用粒子系统与随机动力学",
    },
    "Statistical mechanics: Ising-type models, XY models, height functions, and phase transitions": {
      en: "Statistical mechanics: Ising-type models, XY models, height functions, and phase transitions",
      fr: "Mécanique statistique : modèles de type Ising, modèles XY, fonctions de hauteur et transitions de phase",
      zh: "统计力学：Ising 型模型、XY 模型、高度函数与相变",
    },
    "Mathematical neuroscience: Hawkes processes and stochastic models of neural activity": {
      en: "Mathematical neuroscience: Hawkes processes and stochastic models of neural activity",
      fr: "Neurosciences mathématiques : processus de Hawkes et modèles stochastiques de l'activité neuronale",
      zh: "数学神经科学：Hawkes 过程与神经活动的随机模型",
    },
    "Statistical Mechanics": {
      en: "Statistical Mechanics",
      fr: "Mécanique statistique",
      zh: "统计力学",
    },
    "Ising and Potts models, percolation, height models, and random interfaces.": {
      en: "Ising and Potts models, percolation, height models, and random interfaces.",
      fr: "Modèles d’Ising et de Potts, percolation, modèles de hauteur et interfaces aléatoires.",
      zh: "伊辛模型、Potts 模型、渗流、高度模型和随机界面。",
    },
    "Research Perspectives": {
      en: "Research Perspectives",
      fr: "Perspectives de recherche",
      zh: "研究展望",
    },
    "Glauber dynamics for the Ising model and Schramm–Loewner evolution (SLE).": {
      en: "Glauber dynamics for the Ising model and Schramm–Loewner evolution (SLE).",
      fr: "Dynamique de Glauber du modèle d’Ising et évolution de Schramm–Loewner (SLE).",
      zh: "伊辛模型的 Glauber 动力学与 Schramm–Loewner 演化（SLE）。",
    },
    "M2-PMA · Stochastic Processes": {
      en: "M2-PMA · Stochastic Processes",
      fr: "M2-PMA · Processus stochastiques",
      zh: "M2-PMA · 随机过程",
    },
    "LAMA / UPEC · M2 internship": {
      en: "LAMA / UPEC · M2 internship",
      fr: "LAMA / UPEC · Stage de M2",
      zh: "LAMA / UPEC · M2 实习",
    },
    "Long-range Ising model": {
      en: "Long-range Ising model",
      fr: "Modèle d'Ising à longue portée",
      zh: "长程 Ising 模型",
    },
    "Academic background and research experience.": {
      en: "Academic background and research experience.",
      fr: "Formation académique et expériences de recherche.",
      zh: "教育背景与研究经历。",
    },
    "PMA Path": {
      en: "PMA Path",
      fr: "Parcours PMA",
      zh: "PMA 课程路径",
    },
    "Guide to the M2 Probability and Random Models program.": {
      en: "Guide to the M2 Probability and Random Models program.",
      fr: "Guide du M2 Probabilités et Modèles Aléatoires.",
      zh: "M2 概率与随机模型项目指引。",
    },
    "A macOS tool for reading and organizing mathematical papers.": {
      en: "A macOS tool for reading and organizing mathematical papers.",
      fr: "Un outil macOS pour lire et organiser des articles mathématiques.",
      zh: "用于阅读和整理数学论文的 macOS 工具。",
    },
    "Measure Theory Notes": {
      en: "Measure Theory Notes",
      fr: "Notes de théorie de la mesure",
      zh: "测度论笔记",
    },
    "Self-compiled notes, currently in progress.": {
      en: "Self-compiled notes, currently in progress.",
      fr: "Notes personnelles en cours de rédaction.",
      zh: "个人整理的笔记，目前仍在完善中。",
    },
    "Apr 2026": {
      en: "Apr 2026",
      fr: "avr. 2026",
      zh: "2026 年 4 月",
    },
    "Oct 2026": {
      en: "Oct 2026",
      fr: "oct. 2026",
      zh: "2026 年 10 月",
    },
    "Dec 2026": {
      en: "Dec 2026",
      fr: "déc. 2026",
      zh: "2026 年 12 月",
    },
    "[Apr 2026]": {
      en: "[Apr 2026]",
      fr: "[avr. 2026]",
      zh: "[2026 年 4 月]",
    },
    "[Jul 2026]": {
      en: "[Jul 2026]",
      fr: "[juil. 2026]",
      zh: "[2026 年 7 月]",
    },
    "[Oct 2026]": {
      en: "[Oct 2026]",
      fr: "[oct. 2026]",
      zh: "[2026 年 10 月]",
    },
    "Master 2 in Probability and Random Models (PMA)": {
      en: "Master 2 in Probability and Random Models (PMA)",
      fr: "Master 2 Probabilités et Modèles Aléatoires (PMA)",
      zh: "概率与随机模型硕士二年级（PMA）",
    },
    "Master 1 in Mathematics and Applications": {
      en: "Master 1 in Mathematics and Applications",
      fr: "Master 1 Mathématiques et Applications",
      zh: "数学与应用硕士一年级",
    },
    "Bachelor’s degrees in Mathematics and Physics": {
      en: "Bachelor’s degrees in Mathematics and Physics",
      fr: "Licences en mathématiques et en physique",
      zh: "数学学士与物理学士学位",
    },
    "M2 Research Internship": {
      en: "M2 Research Internship",
      fr: "Stage de recherche de M2",
      zh: "硕士二年级研究实习",
    },
    "M1 Research Internship": {
      en: "M1 Research Internship",
      fr: "Stage de recherche de M1",
      zh: "硕士一年级研究实习",
    },
    "L3 Research Internship": {
      en: "L3 Research Internship",
      fr: "Stage de recherche de L3",
      zh: "本科三年级研究实习",
    },
    "Topic:": {
      en: "Topic:",
      fr: "Sujet :",
      zh: "课题：",
    },
    "Advisor:": {
      en: "Advisor:",
      fr: "Encadrant :",
      zh: "导师：",
    },
    "Long-range Ising model": {
      en: "Long-range Ising model",
      fr: "Modèle d'Ising à longue portée",
      zh: "长程 Ising 模型",
    },
    "Bi-Lipschitz equivalence of separated nets in Banach spaces": {
      en: "Bi-Lipschitz equivalence of separated nets in Banach spaces",
      fr: "Équivalence bi-lipschitzienne de réseaux séparés dans les espaces de Banach",
      zh: "Banach 空间中分离网的双 Lipschitz 等价",
    },
    "Collective motion modeling": {
      en: "Collective motion modeling",
      fr: "Modélisation du mouvement collectif",
      zh: "集体运动建模",
    },
    "Report": {
      en: "Report",
      fr: "Rapport",
      zh: "报告",
    },
    "Slides": {
      en: "Slides",
      fr: "Diaporama",
      zh: "幻灯片",
    },
    "Measure Theory": {
      en: "Measure Theory",
      fr: "Théorie de la mesure",
      zh: "测度论",
    },
    "(Work in progress)": {
      en: "(Work in progress)",
      fr: "(en cours)",
      zh: "（仍在整理）",
    },
    "Self-compiled notes": {
      en: "Self-compiled notes",
      fr: "Notes personnelles compilées",
      zh: "个人整理笔记",
    },
    "Updated recently": {
      en: "Updated recently",
      fr: "Mis à jour récemment",
      zh: "最近更新",
    },
    "PDF": {
      en: "PDF",
      fr: "PDF",
      zh: "PDF",
    },
    "Publications & Preprints": {
      en: "Publications & Preprints",
      fr: "Publications et prépublications",
      zh: "论文与预印本",
    },
    "My academic research and working papers.": {
      en: "My academic research and working papers.",
      fr: "Mes travaux de recherche et textes en préparation.",
      zh: "我的学术研究与工作论文。",
    },
    "Photographed in Rome, Italy": {
      en: "Photographed in Rome, Italy",
      fr: "Photographié à Rome, Italie",
      zh: "拍摄于 Rome, Italy",
    },
    "No Publications Yet": {
      en: "No Publications Yet",
      fr: "Aucune publication pour le moment",
      zh: "暂无论文",
    },
    "I have no publications to date, but I will certainly have some in the future. Check back later for updates.": {
      en: "I have no publications to date, but I will certainly have some in the future. Check back later for updates.",
      fr: "Je n'ai pas encore de publications, mais elles viendront certainement. Revenez plus tard pour les mises à jour.",
      zh: "目前我还没有正式发表的论文，但以后一定会有。欢迎之后再来看看更新。",
    },
    "Talks & Seminars": {
      en: "Talks & Seminars",
      fr: "Exposés et séminaires",
      zh: "报告与研讨班",
    },
    "Seminars attended, workshops, and presentations.": {
      en: "Seminars attended, workshops, and presentations.",
      fr: "Séminaires suivis, ateliers et présentations.",
      zh: "参加的研讨班、工作坊与报告。",
    },
    "Photographed on Jiefang Park Road, Wuhan, China": {
      en: "Photographed on Jiefang Park Road, Wuhan, China",
      fr: "Photographié sur Jiefang Park Road, Wuhan, Chine",
      zh: "拍摄于 解放公园路，Wuhan, Chine",
    },
    "No Talks Yet": {
      en: "No Talks Yet",
      fr: "Aucun exposé pour le moment",
      zh: "暂无报告",
    },
    "I don't have any scheduled talks at the moment.": {
      en: "I don't have any scheduled talks at the moment.",
      fr: "Je n'ai pas d'exposé prévu pour le moment.",
      zh: "目前还没有已安排的报告。",
    },
    "Speaker:": {
      en: "Speaker:",
      fr: "Intervenant :",
      zh: "主讲人：",
    },
    "Apr. 2026": {
      en: "Apr. 2026",
      fr: "avr. 2026",
      zh: "2026 年 4 月",
    },
    "21 May 2026": {
      en: "21 May 2026",
      fr: "21 mai 2026",
      zh: "2026 年 5 月 21 日",
    },
    "May 2026": {
      en: "May 2026",
      fr: "mai 2026",
      zh: "2026 年 5 月",
    },
    "Talk:": {
      en: "Talk:",
      fr: "Exposé :",
      zh: "报告题目：",
    },
    "Teaching Experience": {
      en: "Teaching Experience",
      fr: "Expérience d'enseignement",
      zh: "教学经历",
    },
    "My academic teaching and tutoring records.": {
      en: "My academic teaching and tutoring records.",
      fr: "Mes expériences d'enseignement et de tutorat.",
      zh: "我的教学与辅导经历。",
    },
    "Photographed on the sixth floor of Université Paris Dauphine - PSL": {
      en: "Photographed on the sixth floor of Université Paris Dauphine - PSL",
      fr: "Photographié au sixième étage de l'Université Paris Dauphine - PSL",
      zh: "拍摄于Université Paris Dauphine - PSL 六楼",
    },
    "Before June 2026": {
      en: "Before June 2026",
      fr: "Avant juin 2026",
      zh: "2026 年 6 月以前",
    },
    "Private Mathematics Tutor": {
      en: "Private Mathematics Tutor",
      fr: "Tuteur privé en mathématiques",
      zh: "私人数学辅导",
    },
    "Bachelor of Science Student at École Polytechnique": {
      en: "Bachelor of Science Student at École Polytechnique",
      fr: "Étudiant en Bachelor of Science à l'École polytechnique",
      zh: "巴黎综合理工学院 Bachelor of Science 学生",
    },
    "Sept. 2023 – June 2026": {
      en: "Sept. 2023 – June 2026",
      fr: "sept. 2023 – juin 2026",
      zh: "2023 年 9 月 – 2026 年 6 月",
    },
    "Provided continuous one-to-one mathematics tutoring for the same student over three academic years, covering the full mathematics curriculum of the Bachelor of Science program.": {
      en: "Provided continuous one-to-one mathematics tutoring for the same student over three academic years, covering the full mathematics curriculum of the Bachelor of Science program.",
      fr: "Accompagnement individuel continu du même étudiant pendant trois années académiques, couvrant l'ensemble du programme de mathématiques du Bachelor of Science.",
      zh: "连续三年为同一位学生提供一对一数学辅导，覆盖其 Bachelor of Science 阶段的全部数学课程。",
    },
    "Led question-answer sessions, conceptual explanations, and problem-solving practice across the student's mathematics coursework.": {
      en: "Led question-answer sessions, conceptual explanations, and problem-solving practice across the student's mathematics coursework.",
      fr: "Séances de questions-réponses, explications conceptuelles et entraînement à la résolution d'exercices tout au long de son parcours en mathématiques.",
      zh: "围绕该学生的数学课程进行答疑、概念讲解与习题训练，贯穿其三年的数学学习。",
    },
    "Education & Academic Background": {
      en: "Education & Academic Background",
      fr: "Formation et parcours académique",
      zh: "教育与学术背景",
    },
    "My academic journey and curriculum vitae.": {
      en: "My academic journey and curriculum vitae.",
      fr: "Mon parcours académique et mon curriculum vitae.",
      zh: "我的学术经历与个人简历。",
    },
    "Education, academic background, research experience, and skills.": {
      en: "Education, academic background, research experience, and skills.",
      fr: "Formation, parcours académique, expérience de recherche et compétences.",
      zh: "教育背景、学术经历、研究经验与技能。",
    },
    "A concise record of my academic training and doctoral path.": {
      en: "A concise record of my academic training and doctoral path.",
      fr: "Un aperçu concis de ma formation académique et de mon parcours doctoral.",
      zh: "我的学术训练与博士阶段经历概览。",
    },
    "Probability & Mathematical Statistical Mechanics": {
      en: "Probability & Mathematical Statistical Mechanics",
      fr: "Probabilités et mécanique statistique mathématique",
      zh: "概率论与数学统计力学",
    },
    "PhD in Mathematics": {
      en: "PhD in Mathematics",
      fr: "Doctorat en mathématiques",
      zh: "数学博士",
    },
    "Doctoral project:": {
      en: "Doctoral project:",
      fr: "Sujet de thèse :",
      zh: "博士课题：",
    },
    "Interface Models in Mathematical Statistical Mechanics": {
      en: "Interface Models in Mathematical Statistical Mechanics",
      fr: "Modèles d’interfaces en mécanique statistique mathématique",
      zh: "数学统计力学中的界面模型",
    },
    "Probability and random models": {
      en: "Probability and random models",
      fr: "Probabilités et modèles aléatoires",
      zh: "概率与随机模型",
    },
    "Born on 15 February 2001 in Wuhan, China": {
      en: "Born on 15 February 2001 in Wuhan, China",
      fr: "Né le 15 février 2001 à Wuhan, Chine",
      zh: "2001年2月15日出生于中国武汉",
    },
    "Paris": {
      en: "Paris",
      fr: "Paris",
      zh: "巴黎",
    },
    "Yellow Crane Tower, Wuhan": {
      en: "Yellow Crane Tower, Wuhan",
      fr: "Tour de la Grue jaune, Wuhan",
      zh: "武汉黄鹤楼",
    },
    "Photographed near Guanghua Road and Aomen Road, Wuhan": {
      en: "Photographed near Guanghua Road and Aomen Road, Wuhan",
      fr: "Photographié près de Guanghua Road et Aomen Road, Wuhan",
      zh: "拍摄于武汉光华路与澳门路附近",
    },
    "Paris at night over the Seine": {
      en: "Paris at night over the Seine",
      fr: "Paris la nuit, vue sur la Seine",
      zh: "塞纳河畔的巴黎夜景",
    },
    "Campus Jussieu, Sorbonne Université, Paris": {
      en: "Campus Jussieu, Sorbonne Université, Paris",
      fr: "Campus de Jussieu, Sorbonne Université, Paris",
      zh: "Jussieu 校区，索邦大学，巴黎",
    },
    "Collective motion with one predator": {
      en: "Collective motion with one predator",
      fr: "Mouvement collectif avec un prédateur",
      zh: "一个捕食者下的集体运动",
    },
    "Collective motion with three predators": {
      en: "Collective motion with three predators",
      fr: "Mouvement collectif avec trois prédateurs",
      zh: "三个捕食者下的集体运动",
    },
    "Three-body simulation: Earth, Moon, and satellite trajectories": {
      en: "Three-body simulation: Earth, Moon, and satellite trajectories",
      fr: "Simulation à trois corps : trajectoires de la Terre, de la Lune et d'un satellite",
      zh: "三体模拟：地球、月球与卫星轨道",
    },
    "M.S. in Probability": {
      en: "M.S. in Probability",
      fr: "Master en probabilités",
      zh: "概率论硕士",
    },
    "B.S. in Mathematics": {
      en: "B.S. in Mathematics",
      fr: "Licence de mathématiques",
      zh: "数学学士",
    },
    "Completed an intensive one-year program to obtain a second Bachelor's degree in Mathematics.": {
      en: "Completed an intensive one-year program to obtain a second Bachelor's degree in Mathematics.",
      fr: "Programme intensif d'un an pour obtenir une seconde licence en mathématiques.",
      zh: "完成一年制强化项目，取得第二个数学学士学位。",
    },
    "B.S. in Physics (Minor in Mathematics)": {
      en: "B.S. in Physics (Minor in Mathematics)",
      fr: "Licence de physique (mineure en mathématiques)",
      zh: "物理学士（数学辅修）",
    },
    "Completed the MIPI (Math, CS, Physics, Engineering) track in the first year, followed by a Physics Major and Mathematics Minor.": {
      en: "Completed the MIPI (Math, CS, Physics, Engineering) track in the first year, followed by a Physics Major and Mathematics Minor.",
      fr: "Première année en parcours MIPI (mathématiques, informatique, physique, ingénierie), puis majeure physique et mineure mathématiques.",
      zh: "第一年完成 MIPI（数学、计算机、物理、工程）方向，之后主修物理并辅修数学。",
    },
    "Skills": {
      en: "Skills",
      fr: "Compétences",
      zh: "技能",
    },
    "Languages": {
      en: "Languages",
      fr: "Langues",
      zh: "语言",
    },
    "Mandarin": {
      en: "Mandarin",
      fr: "Chinois mandarin",
      zh: "中文普通话",
    },
    "(Native)": {
      en: "(Native)",
      fr: "(langue maternelle)",
      zh: "（母语）",
    },
    "French": {
      en: "French",
      fr: "Français",
      zh: "法语",
    },
    "English": {
      en: "English",
      fr: "Anglais",
      zh: "英语",
    },
    "(Fluent)": {
      en: "(Fluent)",
      fr: "(courant)",
      zh: "（流利）",
    },
    "Technical Skills": {
      en: "Technical Skills",
      fr: "Compétences techniques",
      zh: "技术技能",
    },
    "(Proficient)": {
      en: "(Proficient)",
      fr: "(maîtrisé)",
      zh: "（熟练）",
    },
    "Miscellaneous & Interesting Results": {
      en: "Miscellaneous & Interesting Results",
      fr: "Divers et résultats visuels",
      zh: "杂项与有趣结果",
    },
    "Some pictures or animations illustrating my research, created with Python. Enjoy visual mathematics and Physics!": {
      en: "Some pictures or animations illustrating my research, created with Python. Enjoy visual mathematics and Physics!",
      fr: "Quelques images ou animations créées avec Python pour illustrer mes travaux. Bonne exploration des mathématiques et de la physique visuelles !",
      zh: "这里放一些用 Python 制作、用来展示我研究内容的图片或动画。欢迎享受可视化的数学与物理！",
    },
    "Bond Percolation": {
      en: "Bond Percolation",
      fr: "Percolation par arêtes",
      zh: "边渗流",
    },
    "Ising Random Interface": {
      en: "Ising Random Interface",
      fr: "Interface aléatoire d'Ising",
      zh: "Ising 随机界面",
    },
    "3D Ising Random Interface": {
      en: "3D Ising Random Interface",
      fr: "Interface aléatoire d'Ising en 3D",
      zh: "三维 Ising 随机界面",
    },
    "Collective Motion with Predators": {
      en: "Collective Motion with Predators",
      fr: "Mouvement collectif avec prédateurs",
      zh: "带捕食者的集体运动",
    },
    "N-body Model in Astrophysics": {
      en: "N-body Model in Astrophysics",
      fr: "Modèle à N corps en astrophysique",
      zh: "天体物理中的 N 体模型",
    },
    "Interactive visualization of Bond Percolation on a 2D square lattice. In this model, p represents the probability of a bond (edge) being open. Unlike site percolation, nodes are only colored if they are connected to at least one open bond, preventing isolated colored nodes. Try varying p around the critical threshold (0.5) to observe the phase transition in connectivity.": {
      en: "Interactive visualization of Bond Percolation on a 2D square lattice. In this model, p represents the probability of a bond (edge) being open. Unlike site percolation, nodes are only colored if they are connected to at least one open bond, preventing isolated colored nodes. Try varying p around the critical threshold (0.5) to observe the phase transition in connectivity.",
      fr: "Visualisation interactive de la percolation par arêtes sur un réseau carré en dimension 2. Ici, p désigne la probabilité qu'une arête soit ouverte. Contrairement à la percolation par sites, les sommets ne sont colorés que s'ils sont reliés à au moins une arête ouverte. Faites varier p autour du seuil critique 0,5 pour observer la transition de connectivité.",
      zh: "二维方格上的边渗流交互可视化。在这个模型中，p 表示一条边处于开放状态的概率。不同于点渗流，只有连接到至少一条开放边的节点才会被着色，从而避免孤立彩色点。试着在临界阈值 0.5 附近改变 p，观察连通性的相变。",
    },
    "Interactive simulation of the two-dimensional Ising model with Dobrushin boundary conditions: the upper part of the boundary is fixed to +1 and the lower part to -1. Change the temperature T = 1 / beta to see how the random interface becomes sharper below the critical temperature and more disordered above it.": {
      en: "Interactive simulation of the two-dimensional Ising model with Dobrushin boundary conditions: the upper part of the boundary is fixed to +1 and the lower part to -1. Change the temperature T = 1 / beta to see how the random interface becomes sharper below the critical temperature and more disordered above it.",
      fr: "Simulation interactive du modèle d'Ising bidimensionnel avec conditions au bord de Dobrushin : la partie supérieure du bord est fixée à +1 et la partie inférieure à -1. Modifiez la température T = 1 / beta pour voir l'interface devenir plus nette sous la température critique et plus désordonnée au-dessus.",
      zh: "二维 Ising 模型在 Dobrushin 边界条件下的交互模拟：边界上半部分固定为 +1，下半部分固定为 -1。改变温度 T = 1 / beta，可以看到随机界面在临界温度以下更清晰，在临界温度以上更无序。",
    },
    "A true three-dimensional L × L × L Ising box with Dobrushin boundary conditions. The translucent red and blue shell shows the fixed boundary phases on the cubic box, while the yellow surface tracks the estimated two-dimensional random interface inside the volume. Change T = 1 / beta and rotate the box to inspect how the interface roughens.": {
      en: "A true three-dimensional L × L × L Ising box with Dobrushin boundary conditions. The translucent red and blue shell shows the fixed boundary phases on the cubic box, while the yellow surface tracks the estimated two-dimensional random interface inside the volume. Change T = 1 / beta and rotate the box to inspect how the interface roughens.",
      fr: "Une véritable boîte d'Ising tridimensionnelle L × L × L avec conditions au bord de Dobrushin. L'enveloppe rouge et bleue translucide indique les phases fixées sur le cube, tandis que la surface jaune suit l'interface aléatoire bidimensionnelle estimée à l'intérieur du volume. Modifiez T = 1 / beta et faites tourner la boîte pour observer le rugosité de l'interface.",
      zh: "一个真正的三维 L × L × L Ising 盒子，带 Dobrushin 边界条件。半透明的红蓝外壳表示立方体边界上的固定相，黄色曲面追踪体内部估计出的二维随机界面。改变 T = 1 / beta 并旋转盒子，可以观察界面如何变粗糙。",
    },
    "Visualization results from my L3 internship on collective motion in the presence of predators. The left animation shows the dynamics of a flock of 50 green agents when a single red predator is introduced, while the right one shows the same system with three predators. I mainly focused on the modeling and analysis of such predator–prey interactions with Python code in my report.": {
      en: "Visualization results from my L3 internship on collective motion in the presence of predators. The left animation shows the dynamics of a flock of 50 green agents when a single red predator is introduced, while the right one shows the same system with three predators. I mainly focused on the modeling and analysis of such predator–prey interactions with Python code in my report.",
      fr: "Résultats de visualisation issus de mon stage de L3 sur le mouvement collectif en présence de prédateurs. L'animation de gauche montre la dynamique d'un groupe de 50 agents verts avec un prédateur rouge, tandis que celle de droite montre le même système avec trois prédateurs. Mon rapport portait surtout sur la modélisation et l'analyse de ces interactions proie-prédateur en Python.",
      zh: "这是我本科三年级关于带捕食者集体运动实习中的可视化结果。左图展示了 50 个绿色个体在加入一个红色捕食者后的动力学，右图展示了同一系统中有三个捕食者时的情况。我的报告主要用 Python 对这类捕食者-猎物相互作用进行建模与分析。",
    },
    "Result from my L3 physics internship on celestial mechanics. We studied the classical N-body model in astrophysics and plotted the trajectories of the Moon and an Earth-orbiting satellite relative to the Earth. The black dot represents the Earth, the blue curve corresponds to the actual satellite trajectory, and the red curve represents the actual Moon trajectory (real data obtained from NASA). Using the 3-body model, we simulated the green trajectory for the satellite and the yellow trajectory for the Moon.": {
      en: "Result from my L3 physics internship on celestial mechanics. We studied the classical N-body model in astrophysics and plotted the trajectories of the Moon and an Earth-orbiting satellite relative to the Earth. The black dot represents the Earth, the blue curve corresponds to the actual satellite trajectory, and the red curve represents the actual Moon trajectory (real data obtained from NASA). Using the 3-body model, we simulated the green trajectory for the satellite and the yellow trajectory for the Moon.",
      fr: "Résultat de mon stage de L3 en physique sur la mécanique céleste. Nous avons étudié le modèle classique à N corps en astrophysique et tracé les trajectoires de la Lune et d'un satellite en orbite terrestre par rapport à la Terre. Le point noir représente la Terre, la courbe bleue la trajectoire réelle du satellite, et la courbe rouge la trajectoire réelle de la Lune (données NASA). Avec le modèle à trois corps, nous avons simulé la trajectoire verte du satellite et la trajectoire jaune de la Lune.",
      zh: "这是我本科三年级物理实习中关于天体力学的结果。我们研究了天体物理中的经典 N 体模型，并绘制了月球和绕地卫星相对于地球的轨迹。黑点表示地球，蓝色曲线是真实卫星轨迹，红色曲线是真实月球轨迹（数据来自 NASA）。利用三体模型，我们模拟了卫星的绿色轨迹和月球的黄色轨迹。",
    },
    "macOS research tool · SwiftUI + PDFKit": {
      en: "macOS research tool · SwiftUI + PDFKit",
      fr: "Outil de recherche macOS · SwiftUI + PDFKit",
      zh: "macOS 研究工具 · SwiftUI + PDFKit",
    },
    "MathReader is a personal macOS app for reading mathematical papers and lecture notes with an AI assistant beside the PDF. It is built around the actual workflow of doing mathematics: selecting a passage, recognizing formulas, asking for a derivation, annotating the PDF, and keeping references organized.": {
      en: "MathReader is a personal macOS app for reading mathematical papers and lecture notes with an AI assistant beside the PDF. It is built around the actual workflow of doing mathematics: selecting a passage, recognizing formulas, asking for a derivation, annotating the PDF, and keeping references organized.",
      fr: "MathReader est une application macOS personnelle pour lire des articles mathématiques et des notes de cours avec un assistant IA à côté du PDF. Elle suit le vrai flux de travail mathématique : sélectionner un passage, reconnaître des formules, demander une dérivation, annoter le PDF et organiser les références.",
      zh: "MathReader 是一个个人 macOS 应用，用来阅读数学论文和课程讲义，并在 PDF 旁边放置一个 AI 助手。它围绕真实的数学阅读流程设计：选择段落、识别公式、请求推导、标注 PDF，并整理参考文献。",
    },
    "Release V2.2": {
      en: "Release V2.2",
      fr: "Version V2.2",
      zh: "V2.2 版本",
    },
    "Workflow": {
      en: "Workflow",
      fr: "Flux de travail",
      zh: "工作流",
    },
    "MathReader interface preview": {
      en: "MathReader interface preview",
      fr: "Aperçu de l'interface de MathReader",
      zh: "MathReader 界面预览",
    },
    "Probability": {
      en: "Probability",
      fr: "Probabilités",
      zh: "概率论",
    },
    "Markov chains": {
      en: "Markov chains",
      fr: "Chaînes de Markov",
      zh: "马尔可夫链",
    },
    "Lecture notes": {
      en: "Lecture notes",
      fr: "Notes de cours",
      zh: "课程讲义",
    },
    "Recognize the selected formula and derive it step by step.": {
      en: "Recognize the selected formula and derive it step by step.",
      fr: "Reconnaître la formule sélectionnée et la dériver étape par étape.",
      zh: "识别选中的公式，并逐步推导。",
    },
    "LaTeX ready": {
      en: "LaTeX ready",
      fr: "Prêt pour LaTeX",
      zh: "可直接用于 LaTeX",
    },
    "What It Is For": {
      en: "What It Is For",
      fr: "À quoi sert MathReader",
      zh: "它用来做什么",
    },
    "The project is a reader for mathematically dense PDFs. Instead of switching between a PDF viewer, a browser, a note-taking app, and a bibliography manager, MathReader puts those actions into one reading surface.": {
      en: "The project is a reader for mathematically dense PDFs. Instead of switching between a PDF viewer, a browser, a note-taking app, and a bibliography manager, MathReader puts those actions into one reading surface.",
      fr: "Ce projet est un lecteur pour des PDF mathématiquement denses. Au lieu de passer d'un lecteur PDF à un navigateur, une application de notes et un gestionnaire bibliographique, MathReader rassemble ces actions dans une même surface de lecture.",
      zh: "这个项目是一个面向高密度数学 PDF 的阅读器。它把 PDF 阅读器、浏览器、笔记软件和文献管理器里的动作合并到同一个阅读界面里。",
    },
    "Read and Annotate": {
      en: "Read and Annotate",
      fr: "Lire et annoter",
      zh: "阅读与标注",
    },
    "Highlight, underline, strike out, add notes, erase annotations, and save changes back to the PDF.": {
      en: "Highlight, underline, strike out, add notes, erase annotations, and save changes back to the PDF.",
      fr: "Surligner, souligner, barrer, ajouter des notes, effacer des annotations et enregistrer les modifications dans le PDF.",
      zh: "高亮、下划线、删除线、添加笔记、擦除标注，并把修改保存回 PDF。",
    },
    "Formula OCR": {
      en: "Formula OCR",
      fr: "OCR de formules",
      zh: "公式 OCR",
    },
    "Drag a rectangle over formulas, figures, or text and send the captured region to a vision model.": {
      en: "Drag a rectangle over formulas, figures, or text and send the captured region to a vision model.",
      fr: "Tracer un rectangle sur une formule, une figure ou du texte, puis envoyer la zone capturée à un modèle de vision.",
      zh: "在公式、图像或文本上框选一个矩形区域，并把截图发送给视觉模型。",
    },
    "Mathematical AI": {
      en: "Mathematical AI",
      fr: "IA mathématique",
      zh: "数学 AI",
    },
    "Ask for translations, explanations, citation parsing, or rigorous step-by-step derivations.": {
      en: "Ask for translations, explanations, citation parsing, or rigorous step-by-step derivations.",
      fr: "Demander des traductions, des explications, l'analyse de citations ou des dérivations rigoureuses étape par étape.",
      zh: "请求翻译、解释、解析引用，或进行严谨的逐步推导。",
    },
    "Reference Tools": {
      en: "Reference Tools",
      fr: "Outils bibliographiques",
      zh: "文献工具",
    },
    "Store paper metadata, copy LaTeX citations, generate BibTeX, and export Markdown notes.": {
      en: "Store paper metadata, copy LaTeX citations, generate BibTeX, and export Markdown notes.",
      fr: "Stocker les métadonnées d'articles, copier des citations LaTeX, générer du BibTeX et exporter des notes Markdown.",
      zh: "保存论文元数据、复制 LaTeX 引用、生成 BibTeX，并导出 Markdown 笔记。",
    },
    "Reading Workflow": {
      en: "Reading Workflow",
      fr: "Flux de lecture",
      zh: "阅读流程",
    },
    "Import papers into topics": {
      en: "Import papers into topics",
      fr: "Importer les articles par thème",
      zh: "按主题导入论文",
    },
    "Build a small research library by topic, or paste an arXiv link to fetch metadata and download the PDF.": {
      en: "Build a small research library by topic, or paste an arXiv link to fetch metadata and download the PDF.",
      fr: "Construire une petite bibliothèque de recherche par thème, ou coller un lien arXiv pour récupérer les métadonnées et télécharger le PDF.",
      zh: "按主题建立一个小型研究文库，或粘贴 arXiv 链接以获取元数据并下载 PDF。",
    },
    "Read with context": {
      en: "Read with context",
      fr: "Lire avec le contexte",
      zh: "带上下文阅读",
    },
    "The reader remembers your last position and uses the current PDF page as background context for AI answers.": {
      en: "The reader remembers your last position and uses the current PDF page as background context for AI answers.",
      fr: "Le lecteur mémorise la dernière position et utilise la page PDF courante comme contexte pour les réponses de l'IA.",
      zh: "阅读器会记住上次位置，并把当前 PDF 页面作为 AI 回答的背景上下文。",
    },
    "Select, capture, or ask": {
      en: "Select, capture, or ask",
      fr: "Sélectionner, capturer ou demander",
      zh: "选择、截图或提问",
    },
    "Select text for translation, capture a formula as an image, or ask a follow-up in the side panel.": {
      en: "Select text for translation, capture a formula as an image, or ask a follow-up in the side panel.",
      fr: "Sélectionner du texte à traduire, capturer une formule comme image ou poser une question complémentaire dans le panneau latéral.",
      zh: "选择文本进行翻译，把公式截图成图像，或在侧边栏继续提问。",
    },
    "Export usable notes": {
      en: "Export usable notes",
      fr: "Exporter des notes utilisables",
      zh: "导出可用笔记",
    },
    "Save paper notes together with BibTeX and AI conversations as a Markdown file.": {
      en: "Save paper notes together with BibTeX and AI conversations as a Markdown file.",
      fr: "Enregistrer les notes de lecture avec le BibTeX et les conversations IA dans un fichier Markdown.",
      zh: "把论文笔记、BibTeX 和 AI 对话一起保存为 Markdown 文件。",
    },
    "Implementation Notes": {
      en: "Implementation Notes",
      fr: "Notes d'implémentation",
      zh: "实现说明",
    },
    "Native macOS foundation": {
      en: "Native macOS foundation",
      fr: "Base native macOS",
      zh: "原生 macOS 基础",
    },
    "The app is written in SwiftUI with PDFKit, WebKit, Vision, and AppKit. The interface combines a topic-based library, a continuous PDF reader, and a resizable assistant panel.": {
      en: "The app is written in SwiftUI with PDFKit, WebKit, Vision, and AppKit. The interface combines a topic-based library, a continuous PDF reader, and a resizable assistant panel.",
      fr: "L'application est écrite en SwiftUI avec PDFKit, WebKit, Vision et AppKit. L'interface combine une bibliothèque par thèmes, un lecteur PDF continu et un panneau assistant redimensionnable.",
      zh: "这个应用使用 SwiftUI 编写，并结合 PDFKit、WebKit、Vision 和 AppKit。界面包含按主题组织的文库、连续 PDF 阅读器和可调整大小的助手面板。",
    },
    "Multiple assistant modes": {
      en: "Multiple assistant modes",
      fr: "Plusieurs modes d'assistant",
      zh: "多种助手模式",
    },
    "MathReader supports API-based analysis and web assistant modes, including DeepSeek Web, Gemini Web, ChatGPT Web, and Claude Web. Text models and vision models can be configured separately.": {
      en: "MathReader supports API-based analysis and web assistant modes, including DeepSeek Web, Gemini Web, ChatGPT Web, and Claude Web. Text models and vision models can be configured separately.",
      fr: "MathReader prend en charge l'analyse via API et des modes assistants web, dont DeepSeek Web, Gemini Web, ChatGPT Web et Claude Web. Les modèles texte et vision peuvent être configurés séparément.",
      zh: "MathReader 支持基于 API 的分析和网页助手模式，包括 DeepSeek Web、Gemini Web、ChatGPT Web 和 Claude Web。文本模型与视觉模型可以分别配置。",
    },
    "Academic metadata": {
      en: "Academic metadata",
      fr: "Métadonnées académiques",
      zh: "学术元数据",
    },
    "Imported papers can store authors, year, abstract, DOI, arXiv ID, URL, tags, citation key, and personal notes.": {
      en: "Imported papers can store authors, year, abstract, DOI, arXiv ID, URL, tags, citation key, and personal notes.",
      fr: "Les articles importés peuvent conserver auteurs, année, résumé, DOI, identifiant arXiv, URL, tags, clé de citation et notes personnelles.",
      zh: "导入的论文可以保存作者、年份、摘要、DOI、arXiv ID、URL、标签、引用键和个人笔记。",
    },
    "Multilingual reading": {
      en: "Multilingual reading",
      fr: "Lecture multilingue",
      zh: "多语言阅读",
    },
    "The app interface and assistant prompts support English, Chinese, and French, useful for reading across lecture notes, papers, and seminar materials.": {
      en: "The app interface and assistant prompts support English, Chinese, and French, useful for reading across lecture notes, papers, and seminar materials.",
      fr: "L'interface et les prompts de l'assistant prennent en charge l'anglais, le chinois et le français, ce qui est utile pour lire des notes de cours, articles et supports de séminaire.",
      zh: "应用界面和助手提示词支持英语、中文和法语，适合跨语言阅读讲义、论文和研讨班材料。",
    },
    "Project Status": {
      en: "Project Status",
      fr: "État du projet",
      zh: "项目状态",
    },
    "MathReader is an evolving personal tool. The current public release is V2.2, and the project is especially aimed at students or researchers who read technical PDFs with many formulas.": {
      en: "MathReader is an evolving personal tool. The current public release is V2.2, and the project is especially aimed at students or researchers who read technical PDFs with many formulas.",
      fr: "MathReader est un outil personnel en évolution. La version publique actuelle est V2.2, et le projet vise surtout les étudiants ou chercheurs qui lisent des PDF techniques riches en formules.",
      zh: "MathReader 是一个持续演化的个人工具。当前公开版本是 V2.2，项目尤其面向需要阅读大量公式型技术 PDF 的学生和研究者。",
    },
    "View on GitHub": {
      en: "View on GitHub",
      fr: "Voir sur GitHub",
      zh: "在 GitHub 查看",
    },
    "Page Not Found": {
      en: "Page Not Found",
      fr: "Page introuvable",
      zh: "页面未找到",
    },
    "Looks like this path diverged unexpectedly — the page you're looking for doesn't exist or may have been moved.": {
      en: "Looks like this path diverged unexpectedly — the page you're looking for doesn't exist or may have been moved.",
      fr: "Il semble que ce chemin ait bifurqué de façon inattendue : la page recherchée n'existe pas ou a été déplacée.",
      zh: "看起来这条路径意外地偏离了：你要找的页面不存在，或已经被移动。",
    },
    "Back to Home": {
      en: "Back to Home",
      fr: "Retour à l'accueil",
      zh: "返回首页",
    },
    "M2 – Probabilités et Modèles Aléatoires": {
      en: "M2 - Probability and Random Models",
      fr: "M2 – Probabilités et Modèles Aléatoires",
      zh: "M2 - 概率与随机模型",
    },
    "M2 – Probabilités et Modèles Aléatoires (PMA)": {
      en: "M2 - Probability and Random Models (PMA)",
      fr: "M2 – Probabilités et Modèles Aléatoires (PMA)",
      zh: "M2 - 概率与随机模型（PMA）",
    },
    "Sorbonne Université · 2025–2026": {
      en: "Sorbonne Université · 2025–2026",
      fr: "Sorbonne Université · 2025–2026",
      zh: "索邦大学 · 2025–2026",
    },
    "Guide non officiel rédigé par un étudiant de la promotion 2025–2026 (Majeure Processus stochastiques)": {
      en: "Unofficial guide written by a student in the 2025–2026 cohort (Stochastic Processes track)",
      fr: "Guide non officiel rédigé par un étudiant de la promotion 2025–2026 (Majeure Processus stochastiques)",
      zh: "由 2025–2026 级学生撰写的非官方指南（随机过程方向）",
    },
    "Brochure 2025–2026": {
      en: "Brochure 2025–2026",
      fr: "Brochure 2025–2026",
      zh: "2025–2026 手册",
    },
    "Site officiel M2-PMA": {
      en: "Official M2-PMA website",
      fr: "Site officiel M2-PMA",
      zh: "M2-PMA 官方网站",
    },
    "Présentation du programme": {
      en: "Program overview",
      fr: "Présentation du programme",
      zh: "项目介绍",
    },
    "Candidature & Admission": {
      en: "Application & Admission",
      fr: "Candidature & Admission",
      zh: "申请与录取",
    },
    "Premier semestre": {
      en: "First semester",
      fr: "Premier semestre",
      zh: "第一学期",
    },
    "Deuxième semestre": {
      en: "Second semester",
      fr: "Deuxième semestre",
      zh: "第二学期",
    },
    "Ressources recommandées": {
      en: "Recommended resources",
      fr: "Ressources recommandées",
      zh: "推荐资源",
    },
    "Cours M1 recommandés (pour intégrer le M2-PMA)": {
      en: "Recommended M1 courses for entering M2-PMA",
      fr: "Cours M1 recommandés (pour intégrer le M2-PMA)",
      zh: "进入 M2-PMA 的推荐 M1 课程",
    },
    "★ Fortement recommandé": {
      en: "★ Strongly recommended",
      fr: "★ Fortement recommandé",
      zh: "★ 强烈推荐",
    },
    "✓ Recommandé": {
      en: "✓ Recommended",
      fr: "✓ Recommandé",
      zh: "✓ 推荐",
    },
    "− Optionnel": {
      en: "− Optional",
      fr: "− Optionnel",
      zh: "− 可选",
    },
    "★ Recommandé (parcours)": {
      en: "★ Recommended (track)",
      fr: "★ Recommandé (parcours)",
      zh: "★ 推荐（方向）",
    },
    "Semestre 1": {
      en: "Semester 1",
      fr: "Semestre 1",
      zh: "第一学期",
    },
    "Semestre 2": {
      en: "Semester 2",
      fr: "Semestre 2",
      zh: "第二学期",
    },
    "Mon parcours PMA (Majeure PS)": {
      en: "My PMA path (Stochastic Processes track)",
      fr: "Mon parcours PMA (Majeure PS)",
      zh: "我的 PMA 课程路径（随机过程方向）",
    },
    "Ressources & Informations": {
      en: "Resources & Information",
      fr: "Ressources & Informations",
      zh: "资源与信息",
    },
    "Doctorat (Thèse)": {
      en: "Doctorate (PhD)",
      fr: "Doctorat (Thèse)",
      zh: "博士（论文）",
    },
    "Validation S1 & Redoublement": {
      en: "Semester 1 validation & retake year",
      fr: "Validation S1 & Redoublement",
      zh: "第一学期通过与留级",
    },
    "Règles du Semestre 2": {
      en: "Semester 2 rules",
      fr: "Règles du Semestre 2",
      zh: "第二学期规则",
    },
    "Cours S2 2025–2026": {
      en: "S2 courses 2025–2026",
      fr: "Cours S2 2025–2026",
      zh: "2025–2026 第二学期课程",
    },
    "Validation du Master 2 et Modalités de Fin d'Année": {
      en: "Master 2 validation and end-of-year procedures",
      fr: "Validation du Master 2 et Modalités de Fin d'Année",
      zh: "M2 通过与学年末流程",
    },
    "Détails du cours": {
      en: "Course details",
      fr: "Détails du cours",
      zh: "课程详情",
    },
    "Professeur": {
      en: "Instructor",
      fr: "Professeur",
      zh: "授课教师",
    },
    "Crédits ECTS": {
      en: "ECTS credits",
      fr: "Crédits ECTS",
      zh: "ECTS 学分",
    },
    "Format": {
      en: "Format",
      fr: "Format",
      zh: "形式",
    },
    "Site web": {
      en: "Website",
      fr: "Site web",
      zh: "网站",
    },
    "Contenu du cours": {
      en: "Course content",
      fr: "Contenu du cours",
      zh: "课程内容",
    },
    "Ressources": {
      en: "Resources",
      fr: "Ressources",
      zh: "资源",
    },
    "Ressources du cours": {
      en: "Course resources",
      fr: "Ressources du cours",
      zh: "课程资源",
    },
    "Polycopié": {
      en: "Lecture notes",
      fr: "Polycopié",
      zh: "讲义",
    },
    "Polycopié & TDs": {
      en: "Lecture notes & exercises",
      fr: "Polycopié & TDs",
      zh: "讲义与习题课",
    },
    "Polycopié du cours": {
      en: "Course lecture notes",
      fr: "Polycopié du cours",
      zh: "课程讲义",
    },
    "TDs (énoncés)": {
      en: "Problem sheets",
      fr: "TDs (énoncés)",
      zh: "习题题目",
    },
    "Solutions des TDs": {
      en: "Problem sheet solutions",
      fr: "Solutions des TDs",
      zh: "习题解答",
    },
    "Site officiel du cours": {
      en: "Official course website",
      fr: "Site officiel du cours",
      zh: "课程官方网站",
    },
    "Accéder au site du cours": {
      en: "Open the course website",
      fr: "Accéder au site du cours",
      zh: "打开课程网站",
    },
    "Cours magistral + TD": {
      en: "Lecture + problem session",
      fr: "Cours magistral + TD",
      zh: "大课 + 习题课",
    },
    "Cours magistral + TDs": {
      en: "Lecture + problem sessions",
      fr: "Cours magistral + TDs",
      zh: "大课 + 习题课",
    },
    "Cours magistral (sans TD)": {
      en: "Lecture course (no problem sessions)",
      fr: "Cours magistral (sans TD)",
      zh: "大课（无习题课）",
    },
    "Tableau des cours et modalités d'évaluation": {
      en: "Course table and assessment methods",
      fr: "Tableau des cours et modalités d'évaluation",
      zh: "课程与考核方式表",
    },
    "Enseignant": {
      en: "Instructor",
      fr: "Enseignant",
      zh: "教师",
    },
    "Sujet du cours": {
      en: "Course topic",
      fr: "Sujet du cours",
      zh: "课程主题",
    },
    "Modalités d'évaluation": {
      en: "Assessment",
      fr: "Modalités d'évaluation",
      zh: "考核方式",
    },
    "Examen": {
      en: "Exam",
      fr: "Examen",
      zh: "考试",
    },
    "Examen écrit": {
      en: "Written exam",
      fr: "Examen écrit",
      zh: "笔试",
    },
    "Projet": {
      en: "Project",
      fr: "Projet",
      zh: "项目",
    },
    "Non précisé": {
      en: "Not specified",
      fr: "Non précisé",
      zh: "未说明",
    },
    "Projets personnels": {
      en: "Personal projects",
      fr: "Projets personnels",
      zh: "个人项目",
    },
    "Validation du 1er semestre": {
      en: "Semester 1 validation",
      fr: "Validation du 1er semestre",
      zh: "第一学期通过规则",
    },
    "Cas possibles": {
      en: "Possible cases",
      fr: "Cas possibles",
      zh: "可能情况",
    },
    "Points importants pour la validation du M2": {
      en: "Important points for validating the M2",
      fr: "Points importants pour la validation du M2",
      zh: "M2 通过的重要事项",
    },
    "Redoublement": {
      en: "Retaking the year",
      fr: "Redoublement",
      zh: "留级",
    },
    "Organisation des cours optionnels": {
      en: "Organization of optional courses",
      fr: "Organisation des cours optionnels",
      zh: "选修课安排",
    },
    "Validation du Semestre 2": {
      en: "Semester 2 validation",
      fr: "Validation du Semestre 2",
      zh: "第二学期通过规则",
    },
    "Prise en compte des notes": {
      en: "How grades are counted",
      fr: "Prise en compte des notes",
      zh: "成绩计算方式",
    },
    "Système de bonus": {
      en: "Bonus system",
      fr: "Système de bonus",
      zh: "加分机制",
    },
    "Mention du diplôme": {
      en: "Degree honors",
      fr: "Mention du diplôme",
      zh: "学位等级",
    },
    "Mémoire de M2": {
      en: "M2 thesis",
      fr: "Mémoire de M2",
      zh: "M2 论文",
    },
    "Stage de M2": {
      en: "M2 internship",
      fr: "Stage de M2",
      zh: "M2 实习",
    },
    "Conditions préalables": {
      en: "Prerequisites",
      fr: "Conditions préalables",
      zh: "前置条件",
    },
    "Un encadrant": {
      en: "An advisor",
      fr: "Un encadrant",
      zh: "一位导师",
    },
    "Un sujet de thèse": {
      en: "A thesis topic",
      fr: "Un sujet de thèse",
      zh: "一个博士课题",
    },
    "Un financement": {
      en: "Funding",
      fr: "Un financement",
      zh: "一份经费",
    },
    "Calendrier": {
      en: "Timeline",
      fr: "Calendrier",
      zh: "时间表",
    },
    "Nombre de bourses": {
      en: "Number of fellowships",
      fr: "Nombre de bourses",
      zh: "奖学金名额",
    },
    "Dossier de candidature": {
      en: "Application file",
      fr: "Dossier de candidature",
      zh: "申请材料",
    },
    "Guide de Validation et Fin d'Année": {
      en: "Validation and end-of-year guide",
      fr: "Guide de Validation et Fin d'Année",
      zh: "通过规则与学年末指南",
    },
    "Temperature T": {
      en: "Temperature T",
      fr: "Température T",
      zh: "温度 T",
    },
    "Box size L": {
      en: "Box size L",
      fr: "Taille de la boîte L",
      zh: "盒子大小 L",
    },
    "Sweeps / frame": {
      en: "Sweeps / frame",
      fr: "Balayages / image",
      zh: "每帧扫描次数",
    },
    "Sweeps / tick": {
      en: "Sweeps / tick",
      fr: "Balayages / pas",
      zh: "每步扫描次数",
    },
    "Pause": {
      en: "Pause",
      fr: "Pause",
      zh: "暂停",
    },
    "Run": {
      en: "Run",
      fr: "Lancer",
      zh: "运行",
    },
    "Reset": {
      en: "Reset",
      fr: "Réinitialiser",
      zh: "重置",
    },
    "Thermalize": {
      en: "Thermalize",
      fr: "Thermaliser",
      zh: "热化",
    },
    "Run Simulation": {
      en: "Run Simulation",
      fr: "Lancer la simulation",
      zh: "运行模拟",
    },
    "Size (N)": {
      en: "Size (N)",
      fr: "Taille (N)",
      zh: "大小 (N)",
    },
    "Prob (p)": {
      en: "Prob (p)",
      fr: "Proba (p)",
      zh: "概率 (p)",
    },
    "Ready": {
      en: "Ready",
      fr: "Prêt",
      zh: "就绪",
    },
    "Computing...": {
      en: "Computing...",
      fr: "Calcul...",
      zh: "计算中...",
    },
    "Done. Active clusters:": {
      en: "Done. Active clusters:",
      fr: "Terminé. Composantes actives :",
      zh: "完成。活跃簇数量：",
    },
    "+ phase": {
      en: "+ phase",
      fr: "phase +",
      zh: "+ 相",
    },
    "- phase": {
      en: "- phase",
      fr: "phase -",
      zh: "- 相",
    },
    "estimated interface": {
      en: "estimated interface",
      fr: "interface estimée",
      zh: "估计界面",
    },
    "low T, phase separated": {
      en: "low T, phase separated",
      fr: "basse T, phases séparées",
      zh: "低温，相分离",
    },
    "high T, disordered": {
      en: "high T, disordered",
      fr: "haute T, désordonné",
      zh: "高温，无序",
    },
    "+ boundary": {
      en: "+ boundary",
      fr: "bord +",
      zh: "+ 边界",
    },
    "- boundary": {
      en: "- boundary",
      fr: "bord -",
      zh: "- 边界",
    },
    "+ fixed": {
      en: "+ fixed",
      fr: "+ fixé",
      zh: "+ 固定",
    },
    "- fixed": {
      en: "- fixed",
      fr: "- fixé",
      zh: "- 固定",
    },
    "+ top": {
      en: "+ top",
      fr: "+ haut",
      zh: "+ 顶部",
    },
    "- bottom": {
      en: "- bottom",
      fr: "- bas",
      zh: "- 底部",
    },
    "+ top boundary": {
      en: "+ top boundary",
      fr: "bord supérieur +",
      zh: "+ 顶部边界",
    },
    "- bottom boundary": {
      en: "- bottom boundary",
      fr: "bord inférieur -",
      zh: "- 底部边界",
    },
    "+ fixed side": {
      en: "+ fixed side",
      fr: "côté fixé +",
      zh: "+ 固定侧面",
    },
    "- fixed side": {
      en: "- fixed side",
      fr: "côté fixé -",
      zh: "- 固定侧面",
    },
  };

  const HTML_TRANSLATIONS = {
    "home.hero.affiliation": {
      en: '<a href="https://lama-umr8050.fr/membres/xiao.yuguang" target="_blank" rel="noopener noreferrer">LAMA</a> · <a href="https://www.univ-gustave-eiffel.fr/" target="_blank" rel="noopener noreferrer">UGE</a>',
      fr: '<a href="https://lama-umr8050.fr/membres/xiao.yuguang" target="_blank" rel="noopener noreferrer">LAMA</a> · <a href="https://www.univ-gustave-eiffel.fr/" target="_blank" rel="noopener noreferrer">UGE</a>',
      zh: '<a href="https://lama-umr8050.fr/membres/xiao.yuguang" target="_blank" rel="noopener noreferrer">LAMA</a> · <a href="https://www.univ-gustave-eiffel.fr/" target="_blank" rel="noopener noreferrer">UGE</a>',
    },
    "home.education.phd.detail": {
      en: "<em>Modèles d’Interfaces en Mécanique Statistique Mathématique</em>.",
      fr: "<em>Modèles d’Interfaces en Mécanique Statistique Mathématique</em>.",
      zh: "<em>Modèles d’Interfaces en Mécanique Statistique Mathématique</em>（数学统计力学中的界面模型）。",
    },
    "home.news.started_phd": {
      en: 'I started my PhD and doctoral employment at <a href="https://www.univ-gustave-eiffel.fr/" target="_blank" rel="noopener noreferrer">UGE</a>, joining <a href="https://lama-umr8050.fr/" target="_blank" rel="noopener noreferrer">LAMA</a> to work on interface models in mathematical statistical mechanics.',
      fr: 'J’ai commencé mon doctorat et mon contrat doctoral à <a href="https://www.univ-gustave-eiffel.fr/" target="_blank" rel="noopener noreferrer">UGE</a>, au sein du <a href="https://lama-umr8050.fr/" target="_blank" rel="noopener noreferrer">LAMA</a>, sur les modèles d’interface en mécanique statistique mathématique.',
      zh: '我已在 <a href="https://www.univ-gustave-eiffel.fr/" target="_blank" rel="noopener noreferrer">UGE</a> 开始博士阶段并入职博士研究岗位，在 <a href="https://lama-umr8050.fr/" target="_blank" rel="noopener noreferrer">LAMA</a> 研究数学统计力学中的界面模型。',
    },
    "cv.doctoral.institution": {
      en: "Université Gustave Eiffel, Champs-sur-Marne",
      fr: "Université Gustave Eiffel, Champs-sur-Marne",
      zh: "Université Gustave Eiffel, Champs-sur-Marne",
    },
    "home.news.graduated": {
      en: "I have completed my M2 at Sorbonne Université. My <a href=\"/#experience\">internship report and slides</a> on the inverse-square long-range Ising model are now available.",
      fr: "J’ai obtenu mon M2 à Sorbonne Université. Mon <a href=\"/#experience\">rapport de stage et mes diapositives</a> sur le modèle d’Ising à longue portée à décroissance en carré inverse sont disponibles.",
      zh: "我已从索邦大学 M2 项目毕业。关于平方反比衰减长程 Ising 模型的<a href=\"/#experience\">实习报告与幻灯片</a>现已开放阅读。",
    },
    "home.news.translations": {
      en: "Four <a href=\"/misc/translations/\">Chinese mathematical translations</a> are available, from integration theory to continuous martingales.",
      fr: "Quatre <a href=\"/misc/translations/\">traductions mathématiques en chinois</a> sont disponibles, de la théorie de l’intégration aux martingales continues.",
      zh: "四份<a href=\"/misc/translations/\">中文数学译著</a>已上线，涵盖从积分理论到连续鞅的内容。",
    },
    "home.about.p2": {
      en: 'I have also worked with <a href="https://perso.math.u-pem.fr/leny.arnaud/" target="_blank" rel="noopener noreferrer">Arnaud Le Ny</a> on the long-range Ising model, with <a href="https://www.alexandroseskenazis.com/" target="_blank" rel="noopener noreferrer">Alexandros Eskenazis</a> on the bi-Lipschitz equivalence of separated nets in Banach spaces, and with <a href="https://sites.google.com/site/dianepeurichard/home" target="_blank" rel="noopener noreferrer">Diane Peurichard</a> on collective motion modeling.',
      fr: 'J’ai également travaillé sur le modèle d’Ising à longue portée avec <a href="https://perso.math.u-pem.fr/leny.arnaud/" target="_blank" rel="noopener noreferrer">Arnaud Le Ny</a>, sur l’équivalence bi-lipschitzienne de réseaux séparés dans les espaces de Banach avec <a href="https://www.alexandroseskenazis.com/" target="_blank" rel="noopener noreferrer">Alexandros Eskenazis</a>, ainsi que sur la modélisation du mouvement collectif avec <a href="https://sites.google.com/site/dianepeurichard/home" target="_blank" rel="noopener noreferrer">Diane Peurichard</a>.',
      zh: '我还曾与 <a href="https://perso.math.u-pem.fr/leny.arnaud/" target="_blank" rel="noopener noreferrer">Arnaud Le Ny</a> 研究长程 Ising 模型，与 <a href="https://www.alexandroseskenazis.com/" target="_blank" rel="noopener noreferrer">Alexandros Eskenazis</a> 研究 Banach 空间中分离网的双 Lipschitz 等价，并与 <a href="https://sites.google.com/site/dianepeurichard/home" target="_blank" rel="noopener noreferrer">Diane Peurichard</a> 开展集体运动建模研究。',
    },
    "home.about.p1": {
      en: 'Since 1 October 2026, I have been a PhD student in mathematics at <a href="https://www.univ-gustave-eiffel.fr/">Université Gustave Eiffel</a>, based at <a href="https://lama-umr8050.fr/">LAMA</a>. My thesis, entitled <em>Interface Models in Mathematical Statistical Mechanics</em>, is supervised by <a href="https://perso.math.u-pem.fr/leny.arnaud/" target="_blank" rel="noopener noreferrer">Arnaud Le Ny</a> (LAMA, <a href="https://www.u-pec.fr/">UPEC</a>) and <a href="https://perso.math.u-pem.fr/pmonmarc/" target="_blank" rel="noopener noreferrer">Pierre Monmarché</a> (LAMA, <a href="https://www.univ-gustave-eiffel.fr/">UGE</a>). This work lies at the intersection of probability theory, statistical mechanics, and ergodic theory. Previously, I studied in the <a href="https://www.lpsm.paris/masters/modale/index">M2 Probabilités et Modèles Aléatoires</a> program at <a href="https://www.sorbonne-universite.fr/">Sorbonne Université</a>.',
      fr: 'Je suis doctorant en mathématiques à l’<a href="https://www.univ-gustave-eiffel.fr/">Université Gustave Eiffel</a> depuis le 1er octobre 2026, au sein du <a href="https://lama-umr8050.fr/">LAMA</a>. J’y prépare une thèse intitulée <em>Modèles d’interfaces en mécanique statistique mathématique</em>, sous la direction d’<a href="https://perso.math.u-pem.fr/leny.arnaud/" target="_blank" rel="noopener noreferrer">Arnaud Le Ny</a> (LAMA, <a href="https://www.u-pec.fr/">UPEC</a>) et de <a href="https://perso.math.u-pem.fr/pmonmarc/" target="_blank" rel="noopener noreferrer">Pierre Monmarché</a> (LAMA, <a href="https://www.univ-gustave-eiffel.fr/">UGE</a>). Ce travail se situe à l’interface des probabilités, de la mécanique statistique et de la théorie ergodique. Auparavant, j’ai suivi le <a href="https://www.lpsm.paris/masters/modale/index">M2 Probabilités et Modèles Aléatoires</a> à <a href="https://www.sorbonne-universite.fr/">Sorbonne Université</a>.',
      zh: '自 2026 年 10 月 1 日起，我在 <a href="https://www.univ-gustave-eiffel.fr/">Université Gustave Eiffel</a> 攻读数学博士，并在 <a href="https://lama-umr8050.fr/">LAMA</a> 开展研究。我的博士课题为<em>数学统计力学中的界面模型</em>，由 <a href="https://perso.math.u-pem.fr/leny.arnaud/" target="_blank" rel="noopener noreferrer">Arnaud Le Ny</a>（LAMA，<a href="https://www.u-pec.fr/">UPEC</a>）和 <a href="https://perso.math.u-pem.fr/pmonmarc/" target="_blank" rel="noopener noreferrer">Pierre Monmarché</a>（LAMA，<a href="https://www.univ-gustave-eiffel.fr/">UGE</a>）共同指导。该课题位于概率论、统计力学与遍历理论的交叉领域。此前，我曾就读于 <a href="https://www.sorbonne-universite.fr/">Sorbonne Université</a> 的 <a href="https://www.lpsm.paris/masters/modale/index">M2 Probabilités et Modèles Aléatoires</a> 项目。',
    },
    "home.news.long_range": {
      en: 'I worked on the long-range Ising model with <a href="https://perso.math.u-pem.fr/leny.arnaud/" target="_blank" rel="noopener noreferrer">Arnaud LE NY</a> during my M2 internship at Université Paris-Est Créteil (UPEC), from April 20 to July 20, 2026.',
      fr: 'J’ai travaillé sur le modèle d’Ising à longue portée avec <a href="https://perso.math.u-pem.fr/leny.arnaud/" target="_blank" rel="noopener noreferrer">Arnaud LE NY</a> à l’Université Paris-Est Créteil (UPEC) dans le cadre de mon stage de M2, du 20 avril au 20 juillet 2026.',
      zh: '我于 2026 年 4 月 20 日至 7 月 20 日在 Université Paris-Est Créteil (UPEC) 完成了 M2 实习，跟随 <a href="https://perso.math.u-pem.fr/leny.arnaud/" target="_blank" rel="noopener noreferrer">Arnaud LE NY</a> 研究长程 Ising 模型。',
    },
    "home.news.lama_conference": {
      en: "I presented my PhD project at the LAMA General Assembly (<a href=\"/publications/Talks/phd-project-introduction.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">slides</a>).",
      fr: "J’ai présenté mon projet de thèse à l’Assemblée générale du LAMA (<a href=\"/publications/Talks/phd-project-introduction.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">diapositives</a>).",
      zh: "我在 LAMA 全体大会上介绍了我的博士课题（<a href=\"/publications/Talks/phd-project-introduction.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">幻灯片</a>）。",
    },
    "home.news.stat_mech_creteil": {
      en: "I attended <a href=\"https://statmechcreteil.sciencesconf.org/?lang=en\" target=\"_blank\" rel=\"noopener noreferrer\">Stat-Mech in Créteil 2026</a> on 8–9 October 2026 as an audience member.",
      fr: "J’ai assisté à l’atelier <a href=\"https://statmechcreteil.sciencesconf.org/?lang=en\" target=\"_blank\" rel=\"noopener noreferrer\">Stat-Mech in Créteil 2026</a>, les 8 et 9 octobre 2026, en tant qu’auditeur.",
      zh: "我于 2026 年 10 月 8–9 日作为听众参加了 <a href=\"https://statmechcreteil.sciencesconf.org/?lang=en\" target=\"_blank\" rel=\"noopener noreferrer\">Stat-Mech in Créteil 2026</a> 研讨会。",
    },
    "misc.percolation": {
      en: 'Interactive visualization of <em>Bond Percolation</em> on a 2D square lattice. In this model, <strong>p</strong> represents the probability of a bond (edge) being open. Unlike site percolation, nodes are only colored if they are connected to at least one open bond, preventing isolated colored nodes. Try varying <strong>p</strong> around the critical threshold (0.5) to observe the phase transition in connectivity.',
      fr: 'Visualisation interactive de la <em>percolation par arêtes</em> sur un réseau carré en dimension 2. Ici, <strong>p</strong> désigne la probabilité qu\'une arête soit ouverte. Contrairement à la percolation par sites, les sommets ne sont colorés que s\'ils sont reliés à au moins une arête ouverte. Faites varier <strong>p</strong> autour du seuil critique 0,5 pour observer la transition de connectivité.',
      zh: '二维方格上的<em>边渗流</em>交互可视化。在这个模型中，<strong>p</strong> 表示一条边处于开放状态的概率。不同于点渗流，只有连接到至少一条开放边的节点才会被着色，从而避免孤立彩色点。试着在临界阈值 0.5 附近改变 <strong>p</strong>，观察连通性的相变。',
    },
    "misc.ising2d": {
      en: 'Interactive simulation of the two-dimensional <em>Ising model</em> with <em>Dobrushin boundary conditions</em>: the upper part of the boundary is fixed to <strong>+1</strong> and the lower part to <strong>-1</strong>. Change the temperature <strong>T = 1 / beta</strong> to see how the random interface becomes sharper below the critical temperature and more disordered above it.',
      fr: 'Simulation interactive du <em>modèle d\'Ising</em> bidimensionnel avec <em>conditions au bord de Dobrushin</em> : la partie supérieure du bord est fixée à <strong>+1</strong> et la partie inférieure à <strong>-1</strong>. Modifiez la température <strong>T = 1 / beta</strong> pour voir l\'interface devenir plus nette sous la température critique et plus désordonnée au-dessus.',
      zh: '二维 <em>Ising 模型</em>在 <em>Dobrushin 边界条件</em>下的交互模拟：边界上半部分固定为 <strong>+1</strong>，下半部分固定为 <strong>-1</strong>。改变温度 <strong>T = 1 / beta</strong>，可以看到随机界面在临界温度以下更清晰，在临界温度以上更无序。',
    },
    "misc.ising3d": {
      en: 'A true three-dimensional <em>L &times; L &times; L</em> Ising box with <em>Dobrushin boundary conditions</em>. The translucent red and blue shell shows the fixed boundary phases on the cubic box, while the yellow surface tracks the estimated two-dimensional random interface inside the volume. Change <strong>T = 1 / beta</strong> and rotate the box to inspect how the interface roughens.',
      fr: 'Une véritable boîte d\'Ising tridimensionnelle <em>L &times; L &times; L</em> avec <em>conditions au bord de Dobrushin</em>. L\'enveloppe rouge et bleue translucide indique les phases fixées sur le cube, tandis que la surface jaune suit l\'interface aléatoire bidimensionnelle estimée à l\'intérieur du volume. Modifiez <strong>T = 1 / beta</strong> et faites tourner la boîte pour observer la rugosité de l\'interface.',
      zh: '一个真正的三维 <em>L &times; L &times; L</em> Ising 盒子，带 <em>Dobrushin 边界条件</em>。半透明的红蓝外壳表示立方体边界上的固定相，黄色曲面追踪体内部估计出的二维随机界面。改变 <strong>T = 1 / beta</strong> 并旋转盒子，可以观察界面如何变粗糙。',
    },
    "misc.collective": {
      en: 'Visualization results from my L3 internship on <em>collective motion in the presence of predators</em>. The left animation shows the dynamics of a flock of 50 green agents when a single red predator is introduced, while the right one shows the same system with three predators. I mainly focused on the modeling and analysis of such predator–prey interactions with Python code in my report.',
      fr: 'Résultats de visualisation issus de mon stage de L3 sur le <em>mouvement collectif en présence de prédateurs</em>. L\'animation de gauche montre la dynamique d\'un groupe de 50 agents verts avec un prédateur rouge, tandis que celle de droite montre le même système avec trois prédateurs. Mon rapport portait surtout sur la modélisation et l\'analyse de ces interactions proie-prédateur en Python.',
      zh: '这是我本科三年级关于<em>带捕食者集体运动</em>实习中的可视化结果。左图展示了 50 个绿色个体在加入一个红色捕食者后的动力学，右图展示了同一系统中有三个捕食者时的情况。我的报告主要用 Python 对这类捕食者-猎物相互作用进行建模与分析。',
    },
    "misc.nbody": {
      en: 'Result from my L3 physics internship on celestial mechanics. We studied the classical <em>N-body model</em> in astrophysics and plotted the trajectories of the Moon and an Earth-orbiting satellite relative to the Earth. The black dot represents the Earth, the blue curve corresponds to the actual satellite trajectory, and the red curve represents the actual Moon trajectory (real data obtained from NASA). Using the 3-body model, we simulated the green trajectory for the satellite and the yellow trajectory for the Moon.',
      fr: 'Résultat de mon stage de L3 en physique sur la mécanique céleste. Nous avons étudié le <em>modèle classique à N corps</em> en astrophysique et tracé les trajectoires de la Lune et d\'un satellite en orbite terrestre par rapport à la Terre. Le point noir représente la Terre, la courbe bleue la trajectoire réelle du satellite, et la courbe rouge la trajectoire réelle de la Lune (données NASA). Avec le modèle à trois corps, nous avons simulé la trajectoire verte du satellite et la trajectoire jaune de la Lune.',
      zh: '这是我本科三年级物理实习中关于天体力学的结果。我们研究了天体物理中的经典 <em>N 体模型</em>，并绘制了月球和绕地卫星相对于地球的轨迹。黑点表示地球，蓝色曲线是真实卫星轨迹，红色曲线是真实月球轨迹（数据来自 NASA）。利用三体模型，我们模拟了卫星的绿色轨迹和月球的黄色轨迹。',
    },
  };

  let currentLanguage = "en";
  let textNodes = [];
  let initialized = false;

  function normalizeLanguage(language) {
    const value = String(language || "").toLowerCase();
    if (value.startsWith("zh")) return "zh";
    if (value.startsWith("fr")) return "fr";
    if (value.startsWith("en")) return "en";

    const defaultLanguage = String(document.documentElement.dataset.defaultLang || document.documentElement.lang || "en").toLowerCase();
    if (defaultLanguage.startsWith("zh")) return "zh";
    if (defaultLanguage.startsWith("fr")) return "fr";
    return "en";
  }

  /* The visitor's browser languages, in their order of preference: the first
     one the site is written in wins (null when none of them is). This only
     decides a first visit. A language picked with the switcher, or given as
     ?lang=, is stored and comes first from then on. */
  function getBrowserLanguage() {
    let candidates;
    try {
      candidates = window.navigator.languages && window.navigator.languages.length
        ? Array.from(window.navigator.languages)
        : [window.navigator.language || window.navigator.userLanguage || ""];
    } catch (error) {
      return null;
    }

    for (let index = 0; index < candidates.length; index += 1) {
      const value = String(candidates[index] || "").toLowerCase();
      if (value.startsWith("zh")) return "zh";
      if (value.startsWith("fr")) return "fr";
      if (value.startsWith("en")) return "en";
    }
    return null;
  }

  function normalizeText(text) {
    return String(text || "").replace(/\s+/g, " ").trim();
  }

  function storageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function storageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (error) {
      // Ignore storage errors in restricted browsing contexts.
    }
  }

  function translateKey(key, language, fallback) {
    const entry = KEYED_TRANSLATIONS[key] || HTML_TRANSLATIONS[key];
    if (!entry) return fallback || "";
    return entry[language] || entry.en || entry.fr || entry.zh || fallback || "";
  }

  function translateSource(source, language) {
    const normalized = normalizeText(source);
    const entry = TEXT_TRANSLATIONS[normalized];
    if (!entry) return source;
    return entry[language] || entry.en || entry.fr || entry.zh || source;
  }

  function getInitialLanguage() {
    const params = new URLSearchParams(window.location.search);
    const queryLanguage = params.get("lang");
    if (queryLanguage && SUPPORTED_LANGUAGES.includes(normalizeLanguage(queryLanguage))) {
      const normalized = normalizeLanguage(queryLanguage);
      storageSet(STORAGE_KEY, normalized);
      return normalized;
    }

    const stored = storageGet(STORAGE_KEY);
    if (stored && SUPPORTED_LANGUAGES.includes(normalizeLanguage(stored))) {
      return normalizeLanguage(stored);
    }

    // No choice made yet: open in the visitor's browser language. An essay is
    // the exception: it exists once per language, each at its own address, so
    // there the address decides (the layout marks such pages).
    if (document.documentElement.dataset.langFixed !== "true") {
      const browserLanguage = getBrowserLanguage();
      if (browserLanguage) return browserLanguage;
    }

    return normalizeLanguage(document.documentElement.dataset.defaultLang || document.documentElement.lang || "en");
  }

  function isSkippableTextNode(node) {
    const parent = node.parentElement;
    if (!parent) return true;
    return Boolean(parent.closest(
      "script, style, noscript, iframe, canvas, svg, code, pre, textarea, input, select, option, [data-i18n], [data-i18n-html], [data-pma-i18n-scope]"
    ));
  }

  function collectTextNodes() {
    textNodes = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!normalizeText(node.textContent)) return NodeFilter.FILTER_REJECT;
        if (isSkippableTextNode(node)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });

    let node = walker.nextNode();
    while (node) {
      node.__siteI18nOriginalText = node.textContent;
      node.__siteI18nOriginalKey = normalizeText(node.textContent);
      textNodes.push(node);
      node = walker.nextNode();
    }
  }

  function renderKeyedElements(language) {
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      if (!element.__siteI18nOriginalText) {
        element.__siteI18nOriginalText = element.textContent;
      }
      const translated = translateKey(element.dataset.i18n, language, element.__siteI18nOriginalText);
      element.textContent = translated;
    });

    document.querySelectorAll("[data-i18n-html]").forEach((element) => {
      if (!element.__siteI18nOriginalHTML) {
        element.__siteI18nOriginalHTML = element.innerHTML;
      }
      const translated = translateKey(element.dataset.i18nHtml, language, element.__siteI18nOriginalHTML);
      element.innerHTML = translated;
    });

    document.querySelectorAll("[data-i18n-title]").forEach((element) => {
      const translated = translateKey(element.dataset.i18nTitle, language, element.getAttribute("title") || "");
      element.setAttribute("title", translated);
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
      const translated = translateKey(element.dataset.i18nAriaLabel, language, element.getAttribute("aria-label") || "");
      element.setAttribute("aria-label", translated);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
      const translated = translateKey(element.dataset.i18nAlt, language, element.getAttribute("alt") || "");
      element.setAttribute("alt", translated);
    });

    document.querySelectorAll("[data-i18n-href]").forEach((element) => {
      element.setAttribute("href", translateKey(element.dataset.i18nHref, language, element.getAttribute("href")));
    });
  }

  function renderTextNodes(language) {
    textNodes.forEach((node) => {
      if (!node.isConnected) return;
      if (isSkippableTextNode(node)) return;

      const source = node.__siteI18nOriginalText || node.textContent;
      const translated = translateSource(source, language);
      const leading = String(source).match(/^\s*/)[0];
      const trailing = String(source).match(/\s*$/)[0];
      node.textContent = leading + normalizeText(translated) + trailing;
    });
  }

  function renderDocumentTitle(language) {
    if (!document.__siteI18nOriginalTitle) {
      document.__siteI18nOriginalTitle = document.title;
    }
    document.title = normalizeText(translateSource(document.__siteI18nOriginalTitle, language));
  }

  function renderSwitcher(language) {
    document.querySelectorAll("[data-language-switcher]").forEach((switcher) => {
      switcher.setAttribute("aria-label", translateKey("language.selector", language, "Language selector"));
    });

    document.querySelectorAll("[data-lang-option]").forEach((button) => {
      const targetLanguage = normalizeLanguage(button.dataset.langOption);
      button.hidden = false;
      button.removeAttribute("aria-hidden");
      button.setAttribute("aria-pressed", targetLanguage === language ? "true" : "false");
      button.setAttribute("aria-label", translateKey(`language.switch.${targetLanguage}`, language, ""));
      button.setAttribute("title", translateKey(`language.switch.${targetLanguage}`, language, ""));
    });
  }

  function broadcastLanguage(language) {
    document.querySelectorAll("iframe").forEach((iframe) => {
      try {
        iframe.contentWindow.postMessage({ type: "site-language-change", language }, window.location.origin);
      } catch (error) {
        // Cross-origin frames cannot be notified; same-origin frames will still read localStorage on load.
      }
    });
  }

  function dispatchLanguageEvent(name, detail) {
    let event;
    if (typeof window.CustomEvent === "function") {
      event = new window.CustomEvent(name, { detail });
    } else {
      event = document.createEvent("CustomEvent");
      event.initCustomEvent(name, false, false, detail);
    }
    window.dispatchEvent(event);
  }

  function applyLanguage(language, options = {}) {
    const normalized = normalizeLanguage(language);
    currentLanguage = normalized;
    document.documentElement.lang = HTML_LANG[normalized];
    document.documentElement.dataset.language = normalized;

    renderKeyedElements(normalized);
    renderTextNodes(normalized);
    renderDocumentTitle(normalized);
    renderSwitcher(normalized);

    if (options.persist !== false) {
      storageSet(STORAGE_KEY, normalized);
    }
    if (options.broadcast !== false) {
      broadcastLanguage(normalized);
    }

    dispatchLanguageEvent("site-language-change", { language: normalized });
  }

  function setupSwitcher() {
    document.querySelectorAll("[data-lang-option]").forEach((button) => {
      button.addEventListener("click", () => {
        applyLanguage(button.dataset.langOption);
      });
    });

    document.addEventListener("click", (event) => {
      const button = event.target.closest && event.target.closest("[data-lang-option]");
      if (!button) return;
      event.preventDefault();
      applyLanguage(button.dataset.langOption);
    });
  }

  function init() {
    if (initialized || !document.body) return;
    initialized = true;
    setupSwitcher();
    collectTextNodes();
    applyLanguage(getInitialLanguage(), { persist: false });
  }

  window.SiteI18n = {
    applyLanguage,
    browserLanguage: getBrowserLanguage,
    getLanguage() {
      return currentLanguage;
    },
    text(source, language) {
      return translateSource(source, normalizeLanguage(language || currentLanguage));
    },
    key(key, language, fallback) {
      return translateKey(key, normalizeLanguage(language || currentLanguage), fallback);
    },
  };

  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY && event.newValue) {
      applyLanguage(event.newValue, { persist: false, broadcast: false });
    }
  });

  window.addEventListener("message", (event) => {
    if (event.origin !== window.location.origin) return;
    if (!event.data || event.data.type !== "site-language-change") return;
    applyLanguage(event.data.language, { persist: false, broadcast: false });
  });

  window.addEventListener("site-language-request", (event) => {
    if (!event.detail || !event.detail.language) return;
    applyLanguage(event.detail.language);
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
