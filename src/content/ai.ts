import { Locale } from '@/content/siteCopy';

export interface AiPillar {
  id: string;
  title: string;
  description: string;
}

export interface AiSkillArea {
  id: string;
  title: string;
  description: string;
  bullets: string[];
}

export interface AiWorkflowStep {
  id: string;
  title: string;
  description: string;
}

export interface AiModelType {
  id: string;
  title: string;
  description: string;
  examples: string[];
}

export interface AiWorkshopCard {
  id: string;
  title: string;
  description: string;
  bullets: string[];
}

export interface AiWorkshopRole {
  id: string;
  title: string;
  responsibility: string;
}

export interface AiWorkshopSubagent {
  id: string;
  name: string;
  purpose: string;
  inputs: string[];
  output: string;
}

export interface AiWorkshopExample {
  title: string;
  situation: string;
  agentAction: string;
  expectedOutcome: string;
}

export interface AiWorkshopTestCase {
  id: string;
  title: string;
  input: string;
  rule: string;
  expected: string;
}

export interface AiCapability {
  id: string;
  title: string;
  description: string;
  outcomes: string[];
}

export interface AiIndustryUseCase {
  id: string;
  industry: string;
  scenario: string;
  agentRole: string;
  businessImpact: string;
}

export interface AiGovernancePillar {
  id: string;
  title: string;
  description: string;
  controls: string[];
}

export interface AiTechStackLayer {
  id: string;
  layer: string;
  description: string;
  examples: string[];
}

export interface AiMaturityStage {
  id: string;
  stage: string;
  description: string;
  signals: string[];
}

export interface AiService {
  id: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  ideal: string;
}

export interface AiPageCta {
  headline: string;
  sub: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export interface AiJourneyItem {
  id: string;
  phase: string;
  title: string;
  description: string;
  tech: string[];
}

export interface AiStat {
  id: string;
  value: string;
  label: string;
}

export interface AiWorkshop {
  badge: string;
  title: string;
  intro: string;
  setupSteps: AiWorkflowStep[];
  roles: AiWorkshopRole[];
  subagents: AiWorkshopSubagent[];
  workstreams: AiWorkshopCard[];
  practicalFlow: string[];
  documentationLoop: string[];
  payrollTesting: string[];
  payrollExample: AiWorkshopExample;
  payrollTestCases: AiWorkshopTestCase[];
}

export interface AiPageContent {
  capabilities: AiCapability[];
  industryUseCases: AiIndustryUseCase[];
  governance: AiGovernancePillar[];
  techStack: AiTechStackLayer[];
  maturity: AiMaturityStage[];
  services: AiService[];
  bottomCta: AiPageCta;
  journey: AiJourneyItem[];
  stats: AiStat[];
  badge: string;
  title: string;
  intro: string;
  summary: string;
  sectionIntro: string;
  ctaLabel: string;
  ctaHref: string;
  pageCtaLabel: string;
  pageCtaHref: string;
  showcaseImage: string;
  architectureImage: string;
  pillars: AiPillar[];
  skillAreas: AiSkillArea[];
  workflowSteps: AiWorkflowStep[];
  modelTypes: AiModelType[];
  gettingStarted: string[];
  workshop: AiWorkshop;
}

export const aiPageContentByLocale: Record<Locale, AiPageContent> = {
  nl: {
    badge: 'Hands-on AI Engineering',
    title: 'AI niet als hype — als gereedschap dat echt werkt',
    intro:
      'Ik ben opgeleid als ICT-elektronicaingenieur en heb de voorbije weken intensief AI bestudeerd als engineer: niet door te kopiëren, maar door te bouwen, te testen en te begrijpen hoe modellen, agents en orchestratie in elkaar passen.',
    summary:
      'Op deze pagina zie je hoe ik dat in de praktijk breng: van multi-agent setups en RAG-pipelines tot legacy code-analyse en enterprise governance. Alles gebouwd, getest en gedocumenteerd als echte software.',
    sectionIntro:
      'Niet hype, geen copy-paste. Concrete patronen die werken in productieteams.',
    ctaLabel: 'Ontdek AI uitleg',
    ctaHref: '/ai',
    pageCtaLabel: 'Bekijk AI-projecten',
    pageCtaHref: '/#projects',
    showcaseImage: '/ai-transformation-roadmap.png',
    architectureImage: '/ai-systeem-architectuur.png',
    stats: [
      { id: 'stat-weeks', value: '8+', label: 'weken intensief geleerd' },
      { id: 'stat-agents', value: '5', label: 'agents gebouwd en geconfigureerd' },
      { id: 'stat-tools', value: '8+', label: 'tools geïntegreerd' },
      { id: 'stat-usecases', value: '12+', label: 'use cases gevalideerd' },
    ],
    journey: [
      {
        id: 'journey-foundation',
        phase: 'Fundament',
        title: 'ICT-elektronica als basis',
        description:
          'Bachelor ICT-elektronica: signaalverwerking, embedded systemen, protocollen en de technische discipline om complexe systemen te begrijpen vanuit de grond op. Die basismentaliteit draag ik mee in elk AI-project.',
        tech: ['signaalverwerking', 'embedded', 'protocollen', 'technische analyse'],
      },
      {
        id: 'journey-first-prompts',
        phase: 'Week 1–2',
        title: 'Van chatbox naar gereedschapskist',
        description:
          'Eerste serieuze prompts, eerste frustraties. Ik leerde snel dat AI niet gaat over de juiste toverwoorden, maar over de juiste context, een duidelijke taak en herhaalbare patronen.',
        tech: ['Claude', 'ChatGPT', 'prompt engineering', 'contextvenster'],
      },
      {
        id: 'journey-agents',
        phase: 'Week 3–4',
        title: 'Eerste agents en skills bouwen',
        description:
          'Ik bouwde mijn eerste multi-agent setup: orchestrator met gerichte subagents, elk met één skill. Niet als demo, maar als werkend systeem met logging, review en duidelijke grenzen.',
        tech: ['orchestratie', 'subagents', 'CLAUDE.md', 'skills-bibliotheek'],
      },
      {
        id: 'journey-integrations',
        phase: 'Week 5–6',
        title: 'Echte integraties via MCP en CLI',
        description:
          'Jira, Confluence, GitLab en de CLI geïntegreerd zodat agents met echte werkinformatie konden werken. Ik schreef shellscripts voor legacy-analyse en liet agents testscenario’s genereren vanuit broncode.',
        tech: ['Atlassian MCP', 'Claude CLI', 'GitLab', 'bash orchestratie'],
      },
      {
        id: 'journey-enterprise',
        phase: 'Week 7–8',
        title: 'Enterprise patronen: RAG, governance en LLMOps',
        description:
          'Ik verdiepte me in productiewaardige patronen: RAG-pipelines met permissies, kwaliteitsframeworks met gouden testsets, governance-pijlers en observability van agent-runs.',
        tech: ['RAG', 'vector store', 'LLMOps', 'evaluatie-pipeline', 'audit trail'],
      },
    ],
    pillars: [
      {
        id: 'ai-basics',
        title: 'Wat is AI?',
        description:
          'AI is software die patronen leert herkennen en op basis daarvan output genereert of beslissingen ondersteunt. In de praktijk gaat het vaak om classificeren, samenvatten, genereren of voorspellen.',
      },
      {
        id: 'language-models',
        title: 'Wat zijn taalmodellen?',
        description:
          'Taalmodellen voorspellen het meest waarschijnlijke volgende token op basis van context. Daardoor kunnen ze tekst schrijven, code genereren, vragen beantwoorden en informatie structureren.',
      },
      {
        id: 'agents',
        title: 'Wat zijn agents?',
        description:
          'Agents voegen proceslogica toe rond een model. Ze nemen een taak aan, gebruiken context of tools, voeren stappen uit en geven daarna een resultaat of voorstel terug.',
      },
    ],
    skillAreas: [
      {
        id: 'prompting',
        title: 'Prompting en taakafbakening',
        description:
          'Goede AI-resultaten beginnen met duidelijke taakomschrijvingen en heldere grenzen.',
        bullets: [
          'maak de opdracht concreet en controleerbaar',
          'geef context, gewenste output en beperkingen mee',
          'vraag geen magie, maar meetbare stappen',
        ],
      },
      {
        id: 'evaluation',
        title: 'Evaluatie en kwaliteit',
        description:
          'AI-output moet nagekeken en gevalideerd worden, net zoals gewone software.',
        bullets: [
          'bepaal eerst wat een goed antwoord is',
          'test edge cases en foutscenario\'s',
          'combineer AI met logging, QA en menselijke review waar nodig',
        ],
      },
      {
        id: 'integration',
        title: 'Integratie in producten',
        description:
          'De meeste waarde ontstaat wanneer AI deel wordt van een bruikbare workflow.',
        bullets: [
          'koppel modellen aan formulieren, dashboards of backoffice flows',
          'gebruik structured output waar betrouwbaarheid telt',
          'bouw AI altijd in een veilige en observeerbare architectuur',
        ],
      },
    ],
    workflowSteps: [
      {
        id: 'intake',
        title: '1. Begrijp de taak',
        description:
          'Vertrek van een echte business- of productvraag: classificatie, assistentie, generatie of analyse.',
      },
      {
        id: 'model-choice',
        title: '2. Kies het juiste model',
        description:
          'Niet elk model is bedoeld voor dezelfde context. Kleinere lokale modellen zijn vaak snel en goedkoop; grotere modellen zijn sterker in complexe reasoning.',
      },
      {
        id: 'tools-context',
        title: '3. Voeg context en tools toe',
        description:
          'Een agent wordt pas echt nuttig wanneer hij data, tools of businessregels kan raadplegen tijdens zijn taak.',
      },
      {
        id: 'review',
        title: '4. Valideer de output',
        description:
          'Meet de kwaliteit van het resultaat en voeg waar nodig guardrails, schema\'s of reviewstappen toe.',
      },
    ],
    modelTypes: [
      {
        id: 'general-llm',
        title: 'Algemene LLMs',
        description:
          'Breed inzetbare taalmodellen voor tekst, code, samenvattingen en assistentie.',
        examples: ['GPT', 'Claude', 'Llama', 'Mistral'],
      },
      {
        id: 'local-models',
        title: 'Lokale modellen',
        description:
          'Interessant wanneer privacy, kostcontrole of lokale deployment belangrijk zijn.',
        examples: ['Llama via Ollama', 'Mistral lokaal', 'Phi lokaal'],
      },
      {
        id: 'specialized',
        title: 'Gespecialiseerde modellen',
        description:
          'Modellen of pipelines die afgestemd zijn op een specifieke taak zoals embeddings, vision of classificatie.',
        examples: ['embeddings', 'vision models', 'rerankers'],
      },
    ],
    gettingStarted: [
      'Kies eerst een concreet probleem dat AI echt helpt oplossen.',
      'Begin klein: een assistent, classifier of structured output flow werkt beter dan meteen een groot platform bouwen.',
      'Meet het resultaat: snelheid, kwaliteit, foutkans en bruikbaarheid voor de eindgebruiker.',
      'Breid pas daarna uit naar agents, orchestratie en multi-step workflows.',
    ],
    workshop: {
      badge: 'Workshop binnen PHR',
      title: 'Aan de slag met Claude Good Boy, agents en businesswaarde',
      intro:
        'Deze workshop is bedoeld als een laagdrempelige start voor teams binnen PHR. Het doel is niet om iedereen AI-engineer te maken, maar om heel duidelijk te tonen hoe je Claude Good Boy opzet, wanneer je agents inzet, waarom skills en plugins nuttig zijn, en hoe je output terugbrengt naar Jira en Confluence zodat het team er echt mee werkt.',
      setupSteps: [
        {
          id: 'workshop-access',
          title: '1. Start met een veilige basissetup',
          description:
            'Geef Claude Good Boy toegang tot de juiste context: projectdoel, teamafspraken, documentatie en toegelaten tools. Zo voorkom je dat het model zomaar losse antwoorden geeft zonder PHR-context.',
        },
        {
          id: 'workshop-skills',
          title: '2. Werk met skills en capabilities',
          description:
            'Laat niet één generieke agent alles doen. Gebruik gerichte skills voor analyse, schrijven, testvoorstellen en documentatie. Daardoor wordt de output consistenter, beter controleerbaar en makkelijker te verbeteren.',
        },
        {
          id: 'workshop-plugins',
          title: '3. Koppel plugins zoals Atlassian MCP',
          description:
            'Met een plugin of MCP-connector kan de agent echte werkinformatie lezen en wegschrijven: Jira-tickets, sprintboards, Confluence-pagina\'s en andere teamartefacten.',
        },
        {
          id: 'workshop-review',
          title: '4. Hou steeds een reviewlus',
          description:
            'AI versnelt het werk, maar PO, business, analisten en testers valideren nog altijd de betekenis. Zo blijft businesswaarde centraal en vermijd je dat onjuiste aannames in productie belanden.',
        },
      ],
      roles: [
        {
          id: 'role-po',
          title: 'PO en business',
          responsibility:
            'brengen de featurevraag, prioriteiten en verwachte businesswaarde aan op het sprintboard.',
        },
        {
          id: 'role-agent',
          title: 'Claude Good Boy en subagents',
          responsibility:
            'structureren de vraag, vatten documentatie samen, stellen tests voor en helpen output documenteren.',
        },
        {
          id: 'role-team',
          title: 'Analisten, developers en QA',
          responsibility:
            'valideren de inhoud, scherpen businessregels aan en beslissen wat effectief gebouwd en getest wordt.',
        },
      ],
      subagents: [
        {
          id: 'subagent-analysis',
          name: 'Analysis Agent',
          purpose:
            'zet een Jira-feature om naar heldere scope, open vragen, afhankelijkheden en risico\'s.',
          inputs: ['Jira-ticket', 'businesscontext', 'bestaande documentatie'],
          output: 'een analyse-overzicht dat development en business samen kunnen reviewen',
        },
        {
          id: 'subagent-documentation',
          name: 'Documentation Agent',
          purpose:
            'maakt van losse inzichten een bruikbaar Confluence-document dat door het hele team gelezen kan worden.',
          inputs: ['analyse-output', 'meetingnotities', 'teamfeedback'],
          output: 'een gestructureerde Confluence-pagina met scope, beslissingen en open punten',
        },
        {
          id: 'subagent-qa',
          name: 'QA Agent',
          purpose:
            'vertaalt businessregels en edge cases naar testideeën, scenario\'s en regressierisico\'s.',
          inputs: ['businessregels', 'acceptatiecriteria', 'historische issues'],
          output: 'een lijst van testscenario\'s en aandachtspunten voor QA en payroll testing',
        },
      ],
      workstreams: [
        {
          id: 'workshop-agents',
          title: 'Hoe we de agents inzetten',
          description:
            'Binnen PHR werkt een eenvoudige agentopdeling vaak beter dan één grote alleskunner.',
          bullets: [
            'een intake-agent leest de vraag van PO, business of delivery',
            'een analyse-agent vertaalt die vraag naar scope, risico\'s en afhankelijkheden',
            'een documentatie-agent zet beslissingen en output om naar Confluence-notities',
            'een QA-agent stelt tests voor op basis van businessregels en edge cases',
          ],
        },
        {
          id: 'workshop-skills-plugins',
          title: 'Waarom skills, capabilities en plugins belangrijk zijn',
          description:
            'Een model zonder gerichte skills blijft te algemeen. De combinatie van skills en plugins maakt AI bruikbaar in een echte organisatiecontext.',
          bullets: [
            'skills sturen het type werk: samenvatten, analyseren, documenteren of testen',
            'capabilities bepalen wat de agent technisch mag doen',
            'plugins zoals Atlassian MCP geven gecontroleerde toegang tot Jira en Confluence',
            'die combinatie maakt output herhaalbaar en auditbaar in plaats van toevallig',
          ],
        },
        {
          id: 'workshop-business-value',
          title: 'Hoe business value zichtbaar blijft',
          description:
            'AI moet niet alleen sneller werken, maar vooral de juiste dingen versnellen.',
          bullets: [
            'de PO en business voeden het sprintboard met features en prioriteiten',
            'de agent helpt die input structureren in scope, acceptatiecriteria en risico\'s',
            'teams koppelen elke AI-output terug aan klantwaarde, proceswinst of risicoreductie',
            'zo blijft AI een hulpmiddel voor betere keuzes, niet alleen voor meer tekst',
          ],
        },
      ],
      practicalFlow: [
        'PO of business zet een feature of probleem op het Jira-sprintboard.',
        'Claude Good Boy leest de context en splitst de vraag op in analyse, documentatie en testimpact.',
        'Gerichte subagents gebruiken hun skills om acceptance criteria, risico\'s en open vragen uit te werken.',
        'De output wordt teruggeschreven naar Confluence zodat het team één gedeelde bron van waarheid heeft.',
        'Development en QA gebruiken die output om implementatie en testaanpak concreet te maken.',
      ],
      documentationLoop: [
        'Lees het Jira-ticket of sprintboard-item dat door PO of business is voorbereid.',
        'Vat de feature samen in heldere taal: doel, scope, afhankelijkheden en open vragen.',
        'Documenteer de output opnieuw in Confluence, zodat analyse, testing en besluitvorming op één plaats zichtbaar blijven.',
        'Werk het document bij na feedback van business, development en QA zodat de kennis niet in chats verloren gaat.',
      ],
      payrollTesting: [
        'Gebruik AI om businessregels uit loonverwerking eerst expliciet te maken: berekeningen, uitzonderingen, statuten en randgevallen.',
        'Laat de agent testscenario\'s voorstellen voor normale flows, grenswaarden, retroactieve aanpassingen en conflicterende regels.',
        'Vraag gestructureerde testgevallen met input, verwachte output en waarom een scenario belangrijk is voor payrollkwaliteit.',
        'Gebruik AI niet als eindbeslisser, maar als versneller voor analyse en testvoorbereiding rond complexe loonlogica.',
      ],
      payrollExample: {
        title: 'Eenvoudig payrollvoorbeeld',
        situation:
          'Een medewerker krijgt een retroactieve looncorrectie terwijl ook een afwezigheidsregel actief was in dezelfde periode.',
        agentAction:
          'De agent maakt de relevante businessregels expliciet, stelt combinaties van testdata voor en benoemt waar de berekening kan afwijken.',
        expectedOutcome:
          'QA krijgt een duidelijke set scenario\'s met input, verwachte loonimpact en extra aandachtspunten voor regressie.',
      },
      payrollTestCases: [
        {
          id: 'payroll-retro-correction',
          title: 'Retroactieve correctie na eerdere loonrun',
          input:
            'Medewerker heeft in april een nabetaling door indexaanpassing, terwijl april al verwerkt en uitbetaald was.',
          rule:
            'Het systeem moet het verschil correct herberekenen zonder de originele loonrun foutief te overschrijven.',
          expected:
            'De test bevestigt een correcte nabetaling, duidelijke audittrail en geen dubbel uitbetaald bedrag.',
        },
        {
          id: 'payroll-absence-overlap',
          title: 'Afwezigheid overlapt met looncomponent',
          input:
            'Een medewerker heeft betaalde afwezigheid, maar ontvangt in dezelfde periode ook een variabele premie.',
          rule:
            'Afwezigheidsregels en looncomponenten moeten samen correct toegepast worden volgens prioriteit en periode.',
          expected:
            'De test toont of premie en afwezigheid juist gecombineerd worden en of de netto-impact klopt.',
        },
        {
          id: 'payroll-status-change',
          title: 'Statuutwijziging midden in de maand',
          input:
            'Een medewerker verandert halverwege de maand van arbeidsregime of contracttype.',
          rule:
            'De loonverwerking moet proratiseren volgens de juiste regels voor beide periodes.',
          expected:
            'De test controleert of beide delen van de maand correct berekend worden en geen regel van het oude statuut blijft hangen.',
        },
      ],
    },
    capabilities: [
      {
        id: 'cap-strategy',
        title: 'AI-strategie en discovery',
        description:
          'Vertaal businessdoelen naar concrete AI-use cases met meetbare impact, scope en haalbaarheid.',
        outcomes: [
          'gevalideerde shortlist van use cases met ROI-indicatie',
          'duidelijke build-vs-buy en make-vs-integrate keuzes',
          'roadmap van pilot naar productie met risico\'s en afhankelijkheden',
        ],
      },
      {
        id: 'cap-agents',
        title: 'Agentplatformen en orchestratie',
        description:
          'Bouw modulaire multi-agent systemen waarin elke agent één duidelijke taak heeft, met controle, logging en herbruikbare skills.',
        outcomes: [
          'orchestrator met gerichte subagents per domein',
          'tool- en pluginbeleid via MCP of vergelijkbare connectoren',
          'observeerbaarheid van prompts, beslissingen en tool-calls',
        ],
      },
      {
        id: 'cap-rag',
        title: 'RAG, kennisbeheer en context',
        description:
          'Maak interne kennis bruikbaar voor agents via retrieval, embeddings en strakke contextcontracten.',
        outcomes: [
          'productiewaardige retrievalpipelines met versiebeheer',
          'permissies en data lineage per kennisbron',
          'lagere hallucinaties dankzij grounded antwoorden',
        ],
      },
      {
        id: 'cap-mlops',
        title: 'LLMOps en evaluatie',
        description:
          'Behandel AI als software: pipelines, evaluaties, regressietests en gestructureerde rollouts.',
        outcomes: [
          'gouden testset en automatische evaluaties per release',
          'A/B-flows tussen modellen en promptversies',
          'incidentbeheer en kwaliteitsmonitoring in productie',
        ],
      },
      {
        id: 'cap-integration',
        title: 'Integratie in bestaande systemen',
        description:
          'Verbind AI met je echte werkomgeving: ERP, CRM, payroll, ticketing, datawarehouses en interne API\'s.',
        outcomes: [
          'API-, event- en MCP-gebaseerde integraties',
          'duidelijke contract- en errorgrenzen per koppeling',
          'AI als onderdeel van de bestaande workflow, niet ernaast',
        ],
      },
      {
        id: 'cap-enablement',
        title: 'Team enablement en adoption',
        description:
          'Versnel adoptie met workshops, prompt patterns, agentrichtlijnen en duidelijke verantwoordelijkheden.',
        outcomes: [
          'gedeelde prompt- en reviewstandaarden per team',
          'change adoption met meetbare gebruiksindicatoren',
          'interne champions die kennis blijvend verankeren',
        ],
      },
    ],
    industryUseCases: [
      {
        id: 'usecase-customer-service',
        industry: 'Customer service',
        scenario:
          'Agents helpen supportmedewerkers met samenvatten, voorstellen van antwoorden en zoeken in kennisbanken.',
        agentRole:
          'Een assistent leest het ticket, haalt relevante artikelen op en stelt een gestructureerd antwoord voor.',
        businessImpact:
          'kortere afhandeltijd, consistentere antwoorden en hogere first-time-right.',
      },
      {
        id: 'usecase-document-automation',
        industry: 'Document- en contractautomatisatie',
        scenario:
          'Inkomende documenten worden geclassificeerd, samengevat en gevalideerd tegen interne regels.',
        agentRole:
          'Een classifier-agent en een review-agent werken samen, met human-in-the-loop voor uitzonderingen.',
        businessImpact:
          'minder handmatig werk, snellere doorlooptijd en betere auditing.',
      },
      {
        id: 'usecase-engineering',
        industry: 'Engineering en delivery',
        scenario:
          'AI versnelt code review, refactoring, testgeneratie en architectuurdocumentatie.',
        agentRole:
          'Coding-agent, documentatie-agent en QA-agent werken op dezelfde repository met duidelijke skills.',
        businessImpact:
          'snellere delivery, betere kwaliteit en lagere onboardingdrempel voor nieuwe collega\'s.',
      },
      {
        id: 'usecase-payroll',
        industry: 'Payroll en HR-systemen',
        scenario:
          'AI helpt complexe loonregels expliciet te maken, testdata voor te stellen en risicoscenario\'s te benoemen.',
        agentRole:
          'Analyse-, documentatie- en QA-agent werken samen rond payroll features in Jira en Confluence.',
        businessImpact:
          'minder regressie in loonruns, sterker testdekking en sneller leertraject voor nieuwe analisten.',
      },
      {
        id: 'usecase-decision',
        industry: 'Decision support en analytics',
        scenario:
          'Agents bouwen overzichten, vatten dashboards samen en stellen vervolgvragen voor.',
        agentRole:
          'Een analyse-agent gebruikt structured tools en een retrieval-laag bovenop datawarehouse-output.',
        businessImpact:
          'snellere besluitvorming met beter onderbouwde inzichten.',
      },
    ],
    governance: [
      {
        id: 'gov-security',
        title: 'Security en toegangscontrole',
        description:
          'AI mag alleen werken op data en tools waarvoor de gebruiker en het systeem toelating hebben.',
        controls: [
          'fijnmazige permissies per kennisbron en tool',
          'secrets en credentials buiten de prompt houden',
          'tool-calls afdwingen via een controleerbare laag',
        ],
      },
      {
        id: 'gov-privacy',
        title: 'Privacy en data governance',
        description:
          'Hou persoonsgegevens en gevoelige bedrijfsdata strikt gescheiden van publieke modelcontext.',
        controls: [
          'data classification en redaction in de pipeline',
          'duidelijke retentie- en logbewaringsregels',
          'voorkeur voor private of lokale modellen waar nodig',
        ],
      },
      {
        id: 'gov-quality',
        title: 'Kwaliteit en evaluatie',
        description:
          'AI-output moet net zo serieus gevalideerd worden als gewone software.',
        controls: [
          'gouden testset per use case met regressie-evaluatie',
          'automatische checks op formaat, structuur en feitelijkheid',
          'menselijke review voor kritieke beslissingen',
        ],
      },
      {
        id: 'gov-observability',
        title: 'Observability en audit',
        description:
          'Je moet kunnen reconstrueren waarom een agent iets heeft beslist of voorgesteld.',
        controls: [
          'logging van prompts, modelversies en tool-calls',
          'tracing van multi-step agent runs',
          'rapportering naar QA, security en compliance',
        ],
      },
      {
        id: 'gov-responsible',
        title: 'Verantwoorde AI',
        description:
          'Bouw AI die past bij interne waarden, klantvertrouwen en geldende regelgeving.',
        controls: [
          'duidelijke do\'s en don\'ts per use case',
          'risico-inschatting per agent en per beslissing',
          'mogelijkheid om altijd menselijke controle af te dwingen',
        ],
      },
    ],
    techStack: [
      {
        id: 'stack-models',
        layer: 'Modellen',
        description:
          'Combinatie van algemene LLMs, lokale modellen en gespecialiseerde modellen per taak.',
        examples: ['Claude', 'GPT', 'Llama via Ollama', 'Mistral', 'embeddings', 'rerankers'],
      },
      {
        id: 'stack-orchestration',
        layer: 'Orchestratie en agents',
        description:
          'Frameworks voor agentlogica, tools, geheugen en multi-step flows.',
        examples: ['custom orchestrators', 'agent frameworks', 'function calling', 'MCP'],
      },
      {
        id: 'stack-knowledge',
        layer: 'Kennis en retrieval',
        description:
          'Vector stores, indexeerpipelines en kennisstructuren voor grounded antwoorden.',
        examples: ['vector DB', 'hybrid search', 'document pipelines', 'metadata filtering'],
      },
      {
        id: 'stack-platform',
        layer: 'Platform en delivery',
        description:
          'Infrastructuur om AI veilig en herhaalbaar in productie te brengen.',
        examples: ['containers', 'CI/CD', 'feature flags', 'observability stack'],
      },
      {
        id: 'stack-integration',
        layer: 'Integraties',
        description:
          'Koppelingen met bestaande systemen via API\'s, events of MCP-connectoren.',
        examples: ['Atlassian MCP', 'ERP/CRM API\'s', 'datawarehouse', 'ticketing'],
      },
    ],
    maturity: [
      {
        id: 'maturity-explore',
        stage: '1. Explore',
        description:
          'Eerste experimenten op kleine, veilige use cases om vertrouwen en begrip op te bouwen.',
        signals: [
          'individuele assistenten en prompts',
          'losse pilots zonder systeemintegratie',
          'leren wat AI wel en niet aankan',
        ],
      },
      {
        id: 'maturity-integrate',
        stage: '2. Integrate',
        description:
          'AI wordt deel van bestaande workflows, met duidelijke eigenaars en review.',
        signals: [
          'gerichte agents per team of domein',
          'integratie met Jira, Confluence of payroll-systemen',
          'eerste evaluatie- en monitoringsbasis',
        ],
      },
      {
        id: 'maturity-scale',
        stage: '3. Scale',
        description:
          'AI wordt platform: herbruikbare skills, governance, observability en KPI-sturing.',
        signals: [
          'gedeelde agentinfrastructuur en standaarden',
          'business value gerapporteerd per use case',
          'AI-roadmap die samenloopt met productroadmap',
        ],
      },
    ],
    services: [
      {
        id: 'service-workshop',
        title: 'AI-kickoff workshop',
        tagline: 'Van nul naar eerste werkende agent in één dag',
        description:
          'Een intensieve sessie voor jouw team: we verkennen de beste use cases, bouwen een eerste agent en leggen de afspraken vast die nodig zijn om zelfstandig verder te gaan.',
        deliverables: [
          'use-case shortlist met prioritering',
          'werkende proof-of-concept agent',
          'teamafspraken over prompts, review en governance',
        ],
        ideal: 'Teams die willen starten maar niet weten waar te beginnen.',
      },
      {
        id: 'service-agent-build',
        title: 'Agent-ontwerp en -bouw',
        tagline: 'Een productiewaardige multi-agent setup voor jouw domein',
        description:
          'Ik ontwerp en bouw een modulair agentsysteem: orchestrator, gerichte subagents, skills en de verbinding met jullie bestaande tools via MCP of API.',
        deliverables: [
          'orchestrator met subagents per domein',
          'skills-bibliotheek in GitLab',
          'observability en logging van agent-runs',
        ],
        ideal: 'Organisaties die AI verder willen gaan dan losse prompts.',
      },
      {
        id: 'service-legacy',
        title: 'Legacy code-analyse',
        tagline: 'Impliciete kennis zichtbaar maken voor het hele team',
        description:
          'Via gerichte agents analyseer ik bestaande modules, maak ik businessregels expliciet en genereer ik testscenario\'s — zonder dat iemand weken door de code moet graven.',
        deliverables: [
          'module-analyse per component',
          'expliciete businessregels in leesbaar formaat',
          'testscenario\'s met input, verwachte output en risico-indicatie',
        ],
        ideal: 'Teams met legacy die niemand meer volledig kent.',
      },
      {
        id: 'service-rag',
        title: 'RAG en kennispipeline',
        tagline: 'Interne kennis bruikbaar maken voor agents',
        description:
          'Ik bouw een retrievalpipeline die interne documenten, wiki\'s en kennisbanken beschikbaar maakt als grounded context voor agents — met permissies, versiebeheer en audittrail.',
        deliverables: [
          'vector store met indexeerpipeline',
          'hybrid search met metadata-filtering',
          'permissies en data lineage per bron',
        ],
        ideal: 'Teams wiens agents te veel hallucineren of interne context missen.',
      },
      {
        id: 'service-llmops',
        title: 'LLMOps en kwaliteitsframework',
        tagline: 'AI behandelen als software met regressie en releases',
        description:
          'Ik help je een evaluatieframework opzetten: gouden testset, automatische checks, A/B-flows en kwaliteitsrapportage — zodat je AI-releases even betrouwbaar worden als softwarereleases.',
        deliverables: [
          'gouden testset per use case',
          'automatische evaluatie in CI/CD',
          'dashboard voor kwaliteitsmonitoring',
        ],
        ideal: 'Teams die AI al in productie hebben maar kwaliteit willen bewaken.',
      },
    ],
    bottomCta: {
      headline: 'Klaar om AI concreet te maken?',
      sub:
        'Of het nu gaat om een eerste workshop, een agent-build of een legacy-analyse — ik help je van idee naar werkende oplossing, stap voor stap.',
      primaryLabel: 'Stuur een bericht',
      primaryHref: '/#contact',
      secondaryLabel: 'Bekijk projecten',
      secondaryHref: '/#projects',
    },
  },
  en: {
    badge: 'Hands-on AI Engineering',
    title: 'AI not as hype — as a tool that actually works',
    intro:
      'I trained as an ICT electronics engineer and have spent the past weeks studying AI as an engineer: not by copying, but by building, testing, and understanding how models, agents, and orchestration fit together.',
    summary:
      'This page shows how I put that into practice: from multi-agent setups and RAG pipelines to legacy code analysis and enterprise governance. Everything built, tested, and documented as real software.',
    sectionIntro:
      'Not hype, not copy-paste. Concrete patterns that work in production teams.',
    ctaLabel: 'Explore AI basics',
    ctaHref: '/ai',
    pageCtaLabel: 'View AI projects',
    pageCtaHref: '/#projects',
    showcaseImage: '/ai-transformation-roadmap.png',
    architectureImage: '/ai-systeem-architectuur.png',
    stats: [
      { id: 'stat-weeks', value: '8+', label: 'weeks of intensive learning' },
      { id: 'stat-agents', value: '5', label: 'agents built and configured' },
      { id: 'stat-tools', value: '8+', label: 'tools integrated' },
      { id: 'stat-usecases', value: '12+', label: 'use cases validated' },
    ],
    journey: [
      {
        id: 'journey-foundation',
        phase: 'Foundation',
        title: 'ICT electronics as a base',
        description:
          'Bachelor in ICT electronics: signal processing, embedded systems, protocols, and the technical discipline to understand complex systems from the ground up. That mindset follows me into every AI project.',
        tech: ['signal processing', 'embedded', 'protocols', 'technical analysis'],
      },
      {
        id: 'journey-first-prompts',
        phase: 'Week 1–2',
        title: 'From chatbox to toolbox',
        description:
          'First serious prompts, first frustrations. I quickly learned that AI is not about the right magic words — it is about the right context, a clear task, and repeatable patterns.',
        tech: ['Claude', 'ChatGPT', 'prompt engineering', 'context window'],
      },
      {
        id: 'journey-agents',
        phase: 'Week 3–4',
        title: 'Building first agents and skills',
        description:
          'I built my first multi-agent setup: orchestrator with focused subagents, each with one skill. Not as a demo, but as a working system with logging, review, and clear boundaries.',
        tech: ['orchestration', 'subagents', 'CLAUDE.md', 'skills library'],
      },
      {
        id: 'journey-integrations',
        phase: 'Week 5–6',
        title: 'Real integrations via MCP and CLI',
        description:
          'Integrated Jira, Confluence, GitLab, and the CLI so agents could work with real information. I wrote shell scripts for legacy analysis and had agents generate test scenarios from source code.',
        tech: ['Atlassian MCP', 'Claude CLI', 'GitLab', 'bash orchestration'],
      },
      {
        id: 'journey-enterprise',
        phase: 'Week 7–8',
        title: 'Enterprise patterns: RAG, governance, LLMOps',
        description:
          'I went deeper into production-grade patterns: RAG pipelines with permissions, quality frameworks with golden test sets, governance pillars, and observability of agent runs.',
        tech: ['RAG', 'vector store', 'LLMOps', 'evaluation pipeline', 'audit trail'],
      },
    ],
    pillars: [
      {
        id: 'ai-basics',
        title: 'What is AI?',
        description:
          'AI is software that learns patterns and uses them to generate output or support decisions. In practice that often means classifying, summarising, generating, or predicting.',
      },
      {
        id: 'language-models',
        title: 'What are language models?',
        description:
          'Language models predict the most likely next token based on context. That allows them to write text, generate code, answer questions, and structure information.',
      },
      {
        id: 'agents',
        title: 'What are agents?',
        description:
          'Agents add process logic around a model. They take on a task, use context or tools, execute steps, and return a result or recommendation.',
      },
    ],
    skillAreas: [
      {
        id: 'prompting',
        title: 'Prompting and task framing',
        description:
          'Strong AI output starts with a clear task definition and explicit boundaries.',
        bullets: [
          'make the assignment concrete and testable',
          'provide context, target output, and constraints',
          'do not ask for magic, ask for measurable steps',
        ],
      },
      {
        id: 'evaluation',
        title: 'Evaluation and quality',
        description:
          'AI output should be reviewed and validated, just like regular software.',
        bullets: [
          'define what a good answer looks like first',
          'test edge cases and failure scenarios',
          'combine AI with logging, QA, and human review where needed',
        ],
      },
      {
        id: 'integration',
        title: 'Product integration',
        description:
          'Most value appears when AI becomes part of a usable workflow.',
        bullets: [
          'connect models to forms, dashboards, or back-office flows',
          'use structured output where reliability matters',
          'always embed AI in a safe and observable architecture',
        ],
      },
    ],
    workflowSteps: [
      {
        id: 'intake',
        title: '1. Understand the task',
        description:
          'Start from a real business or product question: classification, assistance, generation, or analysis.',
      },
      {
        id: 'model-choice',
        title: '2. Choose the right model',
        description:
          'Not every model is built for the same context. Smaller local models are often fast and affordable; larger models are stronger at complex reasoning.',
      },
      {
        id: 'tools-context',
        title: '3. Add context and tools',
        description:
          'An agent becomes truly useful when it can access data, tools, or business rules while performing its task.',
      },
      {
        id: 'review',
        title: '4. Validate the output',
        description:
          'Measure the quality of the result and add guardrails, schemas, or review steps where needed.',
      },
    ],
    modelTypes: [
      {
        id: 'general-llm',
        title: 'General-purpose LLMs',
        description:
          'Broad language models for text, code, summaries, and assistance.',
        examples: ['GPT', 'Claude', 'Llama', 'Mistral'],
      },
      {
        id: 'local-models',
        title: 'Local models',
        description:
          'Useful when privacy, cost control, or local deployment matter.',
        examples: ['Llama via Ollama', 'Local Mistral', 'Local Phi'],
      },
      {
        id: 'specialized',
        title: 'Specialized models',
        description:
          'Models or pipelines tuned for a specific task such as embeddings, vision, or classification.',
        examples: ['embeddings', 'vision models', 'rerankers'],
      },
    ],
    gettingStarted: [
      'Start with a concrete problem that AI can genuinely help solve.',
      'Begin small: an assistant, classifier, or structured output flow works better than trying to build a full platform immediately.',
      'Measure the result: speed, quality, error rate, and usefulness for the end user.',
      'Only then expand toward agents, orchestration, and multi-step workflows.',
    ],
    workshop: {
      badge: 'Workshop inside PHR',
      title: 'Getting started with Claude Good Boy, agents, and business value',
      intro:
        'This workshop is a simple starting point for teams inside PHR. The goal is not to turn everyone into an AI engineer, but to clearly explain how Claude Good Boy is set up, when agents are useful, why skills and plugins matter, and how output flows back into Jira and Confluence so the team can actually use it.',
      setupSteps: [
        {
          id: 'workshop-access',
          title: '1. Start from a safe setup',
          description:
            'Give Claude Good Boy access to the right context: project goals, team agreements, documentation, and approved tools. That prevents the model from producing answers without real PHR context.',
        },
        {
          id: 'workshop-skills',
          title: '2. Work with skills and capabilities',
          description:
            'Do not let one generic agent do everything. Use focused skills for analysis, writing, test design, and documentation. That makes the output more consistent, easier to review, and easier to improve.',
        },
        {
          id: 'workshop-plugins',
          title: '3. Connect plugins such as Atlassian MCP',
          description:
            'A plugin or MCP connector allows the agent to read and write real work artifacts: Jira tickets, sprint boards, Confluence pages, and related team documentation.',
        },
        {
          id: 'workshop-review',
          title: '4. Keep a review loop in place',
          description:
            'AI accelerates work, but product owners, business stakeholders, analysts, and testers still validate the meaning. That keeps business value central and prevents wrong assumptions from reaching production.',
        },
      ],
      roles: [
        {
          id: 'role-po',
          title: 'PO and business',
          responsibility:
            'bring the feature request, priorities, and expected business value onto the sprint board.',
        },
        {
          id: 'role-agent',
          title: 'Claude Good Boy and subagents',
          responsibility:
            'structure the request, summarise documentation, propose tests, and help document the output.',
        },
        {
          id: 'role-team',
          title: 'Analysts, developers, and QA',
          responsibility:
            'validate the content, sharpen the business rules, and decide what will actually be built and tested.',
        },
      ],
      subagents: [
        {
          id: 'subagent-analysis',
          name: 'Analysis Agent',
          purpose:
            'turns a Jira feature into clear scope, open questions, dependencies, and risks.',
          inputs: ['Jira ticket', 'business context', 'existing documentation'],
          output: 'an analysis overview that development and business can review together',
        },
        {
          id: 'subagent-documentation',
          name: 'Documentation Agent',
          purpose:
            'turns scattered insights into a usable Confluence document the whole team can read.',
          inputs: ['analysis output', 'meeting notes', 'team feedback'],
          output: 'a structured Confluence page with scope, decisions, and open points',
        },
        {
          id: 'subagent-qa',
          name: 'QA Agent',
          purpose:
            'translates business rules and edge cases into test ideas, scenarios, and regression risks.',
          inputs: ['business rules', 'acceptance criteria', 'historical issues'],
          output: 'a list of test scenarios and attention points for QA and payroll testing',
        },
      ],
      workstreams: [
        {
          id: 'workshop-agents',
          title: 'How we use the agents',
          description:
            'Inside PHR, a simple split of agent responsibilities often works better than one large all-purpose assistant.',
          bullets: [
            'an intake agent reads the request from PO, business, or delivery',
            'an analysis agent translates that request into scope, risks, and dependencies',
            'a documentation agent turns decisions and output into Confluence notes',
            'a QA agent proposes tests based on business rules and edge cases',
          ],
        },
        {
          id: 'workshop-skills-plugins',
          title: 'Why skills, capabilities, and plugins matter',
          description:
            'A model without focused skills stays too generic. Skills plus plugins make AI usable in a real organisational workflow.',
          bullets: [
            'skills steer the type of work: summarising, analysing, documenting, or testing',
            'capabilities define what the agent is technically allowed to do',
            'plugins such as Atlassian MCP provide controlled access to Jira and Confluence',
            'together they make the output repeatable and auditable instead of accidental',
          ],
        },
        {
          id: 'workshop-business-value',
          title: 'How business value stays visible',
          description:
            'AI should not only make work faster; it should accelerate the right work.',
          bullets: [
            'the PO and business team feed the sprint board with features and priorities',
            'the agent helps structure that input into scope, acceptance criteria, and risks',
            'teams connect every AI output back to customer value, process improvement, or risk reduction',
            'that keeps AI focused on better decisions, not just more text',
          ],
        },
      ],
      practicalFlow: [
        'PO or business places a feature or problem on the Jira sprint board.',
        'Claude Good Boy reads the context and splits the request into analysis, documentation, and test impact.',
        'Focused subagents use their skills to expand acceptance criteria, risks, and open questions.',
        'The output is written back to Confluence so the team has one shared source of truth.',
        'Development and QA use that output to make implementation and testing concrete.',
      ],
      documentationLoop: [
        'Read the Jira ticket or sprint board item prepared by PO or business.',
        'Summarise the feature in clear language: goal, scope, dependencies, and open questions.',
        'Write the output back into Confluence so analysis, testing, and decision-making stay visible in one place.',
        'Update the document after feedback from business, development, and QA so knowledge does not disappear into chat history.',
      ],
      payrollTesting: [
        'Use AI to make payroll business rules explicit first: calculations, exceptions, statuses, and edge cases.',
        'Let the agent propose test scenarios for normal flows, boundary values, retroactive changes, and conflicting rules.',
        'Ask for structured test cases with input, expected output, and why each scenario matters for payroll quality.',
        'Use AI not as the final decision-maker, but as an accelerator for analysis and test preparation around complex payroll logic.',
      ],
      payrollExample: {
        title: 'Simple payroll example',
        situation:
          'An employee receives a retroactive salary correction while an absence rule was also active during the same period.',
        agentAction:
          'The agent makes the relevant business rules explicit, proposes combinations of test data, and highlights where the calculation could diverge.',
        expectedOutcome:
          'QA receives a clear scenario set with input, expected payroll impact, and extra regression attention points.',
      },
      payrollTestCases: [
        {
          id: 'payroll-retro-correction',
          title: 'Retroactive correction after an earlier payroll run',
          input:
            'The employee receives an additional payment in April because of an index correction, while April payroll was already processed and paid.',
          rule:
            'The system must recalculate the difference correctly without incorrectly overwriting the original payroll run.',
          expected:
            'The test confirms a correct additional payment, a clear audit trail, and no duplicate payout.',
        },
        {
          id: 'payroll-absence-overlap',
          title: 'Absence overlaps with a payroll component',
          input:
            'An employee has paid absence but also receives a variable bonus in the same period.',
          rule:
            'Absence rules and payroll components must be applied together correctly based on priority and period.',
          expected:
            'The test shows whether the bonus and absence are combined correctly and whether the net impact is correct.',
        },
        {
          id: 'payroll-status-change',
          title: 'Status change in the middle of the month',
          input:
            'An employee changes work regime or contract type halfway through the month.',
          rule:
            'Payroll processing must prorate correctly according to the rules for both periods.',
          expected:
            'The test checks whether both parts of the month are calculated correctly and whether no rule from the old status remains active.',
        },
      ],
    },
    capabilities: [
      {
        id: 'cap-strategy',
        title: 'AI strategy and discovery',
        description:
          'Translate business goals into concrete AI use cases with measurable impact, scope, and feasibility.',
        outcomes: [
          'validated shortlist of use cases with ROI indication',
          'clear build-vs-buy and make-vs-integrate decisions',
          'roadmap from pilot to production with risks and dependencies',
        ],
      },
      {
        id: 'cap-agents',
        title: 'Agent platforms and orchestration',
        description:
          'Build modular multi-agent systems where each agent has one clear task, with control, logging, and reusable skills.',
        outcomes: [
          'orchestrator with focused subagents per domain',
          'tool and plugin policy via MCP or comparable connectors',
          'observability of prompts, decisions, and tool calls',
        ],
      },
      {
        id: 'cap-rag',
        title: 'RAG, knowledge, and context',
        description:
          'Make internal knowledge usable for agents via retrieval, embeddings, and strict context contracts.',
        outcomes: [
          'production-grade retrieval pipelines with versioning',
          'permissions and data lineage per knowledge source',
          'fewer hallucinations through grounded answers',
        ],
      },
      {
        id: 'cap-mlops',
        title: 'LLMOps and evaluation',
        description:
          'Treat AI like software: pipelines, evaluations, regression tests, and structured rollouts.',
        outcomes: [
          'golden test set and automatic evaluation per release',
          'A/B flows between models and prompt versions',
          'incident handling and quality monitoring in production',
        ],
      },
      {
        id: 'cap-integration',
        title: 'Integration with existing systems',
        description:
          'Connect AI to the real working environment: ERP, CRM, payroll, ticketing, data warehouses, and internal APIs.',
        outcomes: [
          'API, event, and MCP-based integrations',
          'clear contract and error boundaries per integration',
          'AI inside the existing workflow, not next to it',
        ],
      },
      {
        id: 'cap-enablement',
        title: 'Team enablement and adoption',
        description:
          'Accelerate adoption with workshops, prompt patterns, agent guidelines, and clear ownership.',
        outcomes: [
          'shared prompt and review standards per team',
          'change adoption with measurable usage indicators',
          'internal champions that anchor knowledge over time',
        ],
      },
    ],
    industryUseCases: [
      {
        id: 'usecase-customer-service',
        industry: 'Customer service',
        scenario:
          'Agents help support staff with summarising, suggesting answers, and searching knowledge bases.',
        agentRole:
          'An assistant reads the ticket, retrieves relevant articles, and proposes a structured answer.',
        businessImpact:
          'shorter handling time, more consistent answers, and higher first-time-right.',
      },
      {
        id: 'usecase-document-automation',
        industry: 'Document and contract automation',
        scenario:
          'Incoming documents are classified, summarised, and validated against internal rules.',
        agentRole:
          'A classifier agent and a review agent work together, with human-in-the-loop for exceptions.',
        businessImpact:
          'less manual work, faster turnaround, and better auditability.',
      },
      {
        id: 'usecase-engineering',
        industry: 'Engineering and delivery',
        scenario:
          'AI accelerates code review, refactoring, test generation, and architecture documentation.',
        agentRole:
          'A coding agent, documentation agent, and QA agent work on the same repository with clear skills.',
        businessImpact:
          'faster delivery, better quality, and lower onboarding friction for new colleagues.',
      },
      {
        id: 'usecase-payroll',
        industry: 'Payroll and HR systems',
        scenario:
          'AI helps make complex payroll rules explicit, propose test data, and surface risk scenarios.',
        agentRole:
          'Analysis, documentation, and QA agents collaborate on payroll features in Jira and Confluence.',
        businessImpact:
          'less regression in payroll runs, stronger test coverage, and faster ramp-up for new analysts.',
      },
      {
        id: 'usecase-decision',
        industry: 'Decision support and analytics',
        scenario:
          'Agents build overviews, summarise dashboards, and propose follow-up questions.',
        agentRole:
          'An analysis agent uses structured tools and a retrieval layer on top of data warehouse output.',
        businessImpact:
          'faster decision-making with better-supported insights.',
      },
    ],
    governance: [
      {
        id: 'gov-security',
        title: 'Security and access control',
        description:
          'AI may only work on data and tools the user and the system are allowed to access.',
        controls: [
          'fine-grained permissions per knowledge source and tool',
          'keep secrets and credentials out of the prompt',
          'enforce tool calls through a controllable layer',
        ],
      },
      {
        id: 'gov-privacy',
        title: 'Privacy and data governance',
        description:
          'Keep personal data and sensitive business data strictly separated from public model context.',
        controls: [
          'data classification and redaction in the pipeline',
          'clear retention and log retention rules',
          'prefer private or local models where needed',
        ],
      },
      {
        id: 'gov-quality',
        title: 'Quality and evaluation',
        description:
          'AI output should be validated as seriously as regular software.',
        controls: [
          'golden test set per use case with regression evaluation',
          'automatic checks on format, structure, and factuality',
          'human review for critical decisions',
        ],
      },
      {
        id: 'gov-observability',
        title: 'Observability and audit',
        description:
          'You must be able to reconstruct why an agent decided or proposed something.',
        controls: [
          'logging of prompts, model versions, and tool calls',
          'tracing of multi-step agent runs',
          'reporting toward QA, security, and compliance',
        ],
      },
      {
        id: 'gov-responsible',
        title: 'Responsible AI',
        description:
          'Build AI that fits internal values, customer trust, and applicable regulation.',
        controls: [
          'clear do\'s and don\'ts per use case',
          'risk assessment per agent and per decision',
          'ability to enforce human control at any time',
        ],
      },
    ],
    techStack: [
      {
        id: 'stack-models',
        layer: 'Models',
        description:
          'Combination of general-purpose LLMs, local models, and specialised models per task.',
        examples: ['Claude', 'GPT', 'Llama via Ollama', 'Mistral', 'embeddings', 'rerankers'],
      },
      {
        id: 'stack-orchestration',
        layer: 'Orchestration and agents',
        description:
          'Frameworks for agent logic, tools, memory, and multi-step flows.',
        examples: ['custom orchestrators', 'agent frameworks', 'function calling', 'MCP'],
      },
      {
        id: 'stack-knowledge',
        layer: 'Knowledge and retrieval',
        description:
          'Vector stores, indexing pipelines, and knowledge structures for grounded answers.',
        examples: ['vector DB', 'hybrid search', 'document pipelines', 'metadata filtering'],
      },
      {
        id: 'stack-platform',
        layer: 'Platform and delivery',
        description:
          'Infrastructure to bring AI safely and repeatably to production.',
        examples: ['containers', 'CI/CD', 'feature flags', 'observability stack'],
      },
      {
        id: 'stack-integration',
        layer: 'Integrations',
        description:
          'Connections with existing systems via APIs, events, or MCP connectors.',
        examples: ['Atlassian MCP', 'ERP/CRM APIs', 'data warehouse', 'ticketing'],
      },
    ],
    maturity: [
      {
        id: 'maturity-explore',
        stage: '1. Explore',
        description:
          'First experiments on small, safe use cases to build trust and understanding.',
        signals: [
          'individual assistants and prompts',
          'isolated pilots without system integration',
          'learning what AI can and cannot do',
        ],
      },
      {
        id: 'maturity-integrate',
        stage: '2. Integrate',
        description:
          'AI becomes part of existing workflows, with clear ownership and review.',
        signals: [
          'focused agents per team or domain',
          'integration with Jira, Confluence, or payroll systems',
          'first evaluation and monitoring foundations',
        ],
      },
      {
        id: 'maturity-scale',
        stage: '3. Scale',
        description:
          'AI becomes a platform: reusable skills, governance, observability, and KPI-driven steering.',
        signals: [
          'shared agent infrastructure and standards',
          'business value reported per use case',
          'AI roadmap aligned with the product roadmap',
        ],
      },
    ],
    services: [
      {
        id: 'service-workshop',
        title: 'AI kickoff workshop',
        tagline: 'From zero to a working agent in one day',
        description:
          'An intensive session for your team: we explore the best use cases, build a first agent, and establish the agreements needed to continue independently.',
        deliverables: [
          'use-case shortlist with prioritisation',
          'working proof-of-concept agent',
          'team agreements on prompts, review, and governance',
        ],
        ideal: 'Teams that want to start but do not know where to begin.',
      },
      {
        id: 'service-agent-build',
        title: 'Agent design and build',
        tagline: 'A production-grade multi-agent setup for your domain',
        description:
          'I design and build a modular agent system: orchestrator, focused subagents, skills, and the connection to your existing tools via MCP or API.',
        deliverables: [
          'orchestrator with subagents per domain',
          'skills library in GitLab',
          'observability and logging of agent runs',
        ],
        ideal: 'Organisations that want to move AI beyond isolated prompts.',
      },
      {
        id: 'service-legacy',
        title: 'Legacy code analysis',
        tagline: 'Making implicit knowledge visible for the whole team',
        description:
          'Using focused agents I analyse existing modules, make business rules explicit, and generate test scenarios — without anyone spending weeks reading through the code.',
        deliverables: [
          'module analysis per component',
          'explicit business rules in readable format',
          'test scenarios with input, expected output, and risk indication',
        ],
        ideal: 'Teams with legacy code nobody fully understands anymore.',
      },
      {
        id: 'service-rag',
        title: 'RAG and knowledge pipeline',
        tagline: 'Making internal knowledge available to agents',
        description:
          'I build a retrieval pipeline that makes internal documents, wikis, and knowledge bases available as grounded context for agents — with permissions, versioning, and an audit trail.',
        deliverables: [
          'vector store with indexing pipeline',
          'hybrid search with metadata filtering',
          'permissions and data lineage per source',
        ],
        ideal: 'Teams whose agents hallucinate too much or lack internal context.',
      },
      {
        id: 'service-llmops',
        title: 'LLMOps and quality framework',
        tagline: 'Treating AI like software with regression and releases',
        description:
          'I help you set up an evaluation framework: golden test set, automatic checks, A/B flows, and quality reporting — so your AI releases become as reliable as software releases.',
        deliverables: [
          'golden test set per use case',
          'automatic evaluation in CI/CD',
          'quality monitoring dashboard',
        ],
        ideal: 'Teams that already have AI in production but want to control quality.',
      },
    ],
    bottomCta: {
      headline: 'Ready to make AI concrete?',
      sub:
        'Whether it is a first workshop, an agent build, or a legacy analysis — I help you go from idea to working solution, step by step.',
      primaryLabel: 'Send a message',
      primaryHref: '/#contact',
      secondaryLabel: 'View projects',
      secondaryHref: '/#projects',
    },
  },
};

export const aiPageContent: AiPageContent = aiPageContentByLocale.nl;

export function getAiPageContent(locale: Locale): AiPageContent {
  return aiPageContentByLocale[locale];
}