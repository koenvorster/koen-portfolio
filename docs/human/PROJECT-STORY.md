# Project Story

Dit document legt in gewone taal uit wat er tot nu toe in het project gebeurd is.

---

## Fase 1: Basisidee

Het project begon als het plan om een moderne portfolio-site te bouwen voor Koen Vorsters.

De ambitie was duidelijk:
- strakke vormgeving
- goede performance
- goede toegankelijkheid
- nette codebasis

---

## Fase 2: AI-werkafspraken

Daarna is de focus verschoven naar de manier van werken.

In plaats van meteen componenten te bouwen, is eerst vastgelegd:
- welke soorten agents er zijn
- wie waarvoor verantwoordelijk is
- hoe reviews en quality gates werken
- hoe taken worden opgevolgd

Dat is slim, want anders krijg je later veel herwerk.

---

## Fase 3: Van losse docs naar systeem

De eerste documenten waren bruikbaar, maar nog te vlak en te verspreid.

Daarom is de setup later uitgebreid met:
- een execution board
- een prompt library
- een output contract voor agents
- repo conventions
- release checklist
- decisions log

Hiermee werd het project bestuurbaar in plaats van alleen gedocumenteerd.

---

## Fase 4: Structuur en leesbaarheid

Daarna bleek dat de root van het project vol begon te raken met belangrijke documenten.

Dat is goed voor volledigheid, maar minder goed voor leesbaarheid.

Daarom is nu ook een aparte `docs/` map toegevoegd met:
- korte uitleg voor mensen
- compacte onboarding voor AI
- een leesbare route door de projectdocumentatie

---

## Waar staat het project nu?

Huidige status:
- documentatie en governance: sterk
- uitvoeringsmodel: sterk
- app-code: nog niet gestart

Dat betekent:
het project is klaar om goed te starten, maar de website zelf moet nog gebouwd worden.

---

## Waarom is deze aanpak nuttig?

Omdat dit fouten voorkomt die in veel projecten terugkomen:
- te snel bouwen zonder afspraken
- te veel losse prompt-stijl per agent
- onduidelijke ownership
- geen vaste release-aanpak
- beslissingen die nergens duurzaam worden bijgehouden

---

## Praktische conclusie

Wat er in mensentaal gebeurd is:
- eerst is de bouwplaats georganiseerd
- daarna zijn de regels vastgezet
- nu is de informatie leesbaar gemaakt
- de volgende echte stap is de applicatie opzetten en bouwen

---

---

# Deel 2 — Voor developers en technische testers

> Dit deel legt uit hoe je als developer of technisch tester concreet aan de slag gaat met Claude, de agent skills en het project Claude Good Boy op GitLab.

---

## Wat is Claude Good Boy?

Claude Good Boy is geen gewone chatbot-instantie.
Het is een geconfigureerde Claude-omgeving die op maat is ingesteld voor een softwareteam binnen PHR.

Dat betekent:
- de juiste context staat ingeladen: projectdoel, teamafspraken, documentatieconventies
- er zijn gerichte skills voor analyse, documentatie en QA
- er zijn plugins die gekoppeld zijn aan de echte werkomgeving
- de agent mag alleen doen wat het team hem expliciet heeft toegelaten

De naam "Good Boy" verwijst naar dat gedisciplineerde gedrag: een model dat zijn grenzen kent, in het keefje blijft en correct output geeft.

---

## Hoe staat het project op GitLab?

Het project leeft in een GitLab-repository.
De repository bevat niet alleen de broncode, maar ook de configuratie van de agents:

```
.claude/
  CLAUDE.md           ← systeeminstructies voor de agent
  agents/             ← per-agent instructies en skills
  skills/             ← gedeelde skills die meerdere agents gebruiken
  mcp-config/         ← configuratie voor plugins en connectors
```

De mappenstructuur volgt een duidelijke logica:
- **CLAUDE.md** is het fundament — wat de agent is, wat hij mag, wat niet
- **agents/** bevat gerichte rollen: Analysis Agent, Documentation Agent, QA Agent
- **skills/** bevat herbruikbare bouwblokken die agents inzetten: samenvatten, analyseren, testcase-generatie
- **mcp-config/** bevat de connectorconfiguratie voor Jira en Confluence

Als developer clone je de repository en werk je mee aan dezelfde configuratie als de rest van het team.

---

## Hoe begin je als developer?

### Stap 1: Clone de repository

```bash
git clone git@gitlab.com:phrbv/claude-good-boy.git
cd claude-good-boy
```

### Stap 2: Lees CLAUDE.md

Dat document is de basis voor alles wat de agent doet.
Het staat in de root of in `.claude/CLAUDE.md`.
Lees het door voor je de agent configureert of aanpast — het legt uit welke context verplicht is, welke tools zijn toegelaten en wat de tone of voice is.

### Stap 3: Controleer de MCP-configuratie

De Atlassian MCP-connector geeft de agent toegang tot Jira en Confluence.
Controleer of je lokale `.env` of `mcp-config/atlassian.json` correct is ingevuld:

```json
{
  "jira": {
    "baseUrl": "https://jira.phrbv.be",
    "projectKey": "PHR"
  },
  "confluence": {
    "baseUrl": "https://wiki.phrbv.be",
    "space": "PHR-DOCS"
  }
}
```

Credentials doe je **nooit in de config-bestanden** — die komen uit een veilige `.env` of credential store.

### Stap 4: Selecteer de juiste agent voor jouw taak

| Je wil...                        | Gebruik deze agent         |
|----------------------------------|----------------------------|
| Een Jira-feature analyseren      | Analysis Agent             |
| Confluence-documentatie opstellen| Documentation Agent        |
| Testscenario's laten voorstellen | QA Agent                   |
| Een multi-step vraag aanpakken   | Claude Good Boy (orchestrator) |

---

## Hoe werkt de orchestrator?

Als je een brede vraag stelt aan Claude Good Boy, verdeelt het systeem de taak automatisch:

1. **Inname** — de orchestrator leest de vraag en bepaalt welke subagent of skill nodig is
2. **Uitvoering** — de juiste agent neemt het werk over met zijn gerichte skill
3. **Output** — het resultaat komt terug bij jou en kan rechtstreeks naar Jira of Confluence

Voorbeeld:

> "Analyseer ticket PHR-1042 en stel testscenario's voor de retroactieve loonberekening voor."

Wat er dan achterliggend gebeurt:
- Analysis Agent leest het Jira-ticket via MCP
- QA Agent stelt testscenario's voor op basis van de uitgelichte businessregels
- Jij reviewed de output en beslist wat in Confluence en Jira terechtkomt

Je hoeft niet zelf te wisselen tussen tools — de orchestrator doet de routing.

---

## Hoe werken de skills?

Een **skill** is een gespecialiseerde aanpak die een agent inzet voor een specifiek type werk.
Skills staan in `.claude/skills/` als markdown-bestanden met een duidelijke naam.

Voorbeeldstructuur van een skill:

```
.claude/skills/
  summarize-jira-ticket.md
  generate-test-cases.md
  write-confluence-page.md
  analyze-payroll-rule.md
```

Een skill-bestand beschrijft:
- het **doel** van de skill (één zin)
- de **verwachte input** (ticket, document, businessregel)
- het **verwachte outputformaat** (gestructureerde tekst, tabel, lijst)
- eventuele **beperkingen of guardrails** voor die specifieke taak

Als je een nieuwe skill wil toevoegen, maak je een nieuw bestand in `skills/` en koppel je het aan de juiste agent in `agents/`.
Open een MR op GitLab met een korte omschrijving van wat de skill doet en waarom ze nuttig is.

---

## Hoe werk je als technisch tester met Claude Good Boy?

### Testscenario's laten genereren

Start met een duidelijke prompt over de businessregel die je wil testen:

> "Beschrijf de loonregel voor proratisering bij een statuutwijziging halverwege de maand en stel testscenario's voor met input, verwachte output en aandachtspunten voor regressie."

De QA Agent geeft je:
- een **scenario-lijst** met normale flow, grenswaarden en uitzonderingen
- voor elk scenario: **input**, **verwachte output** en **waarom dit scenario risico draagt**
- extra aandacht voor retroactieve aanpassingen, conflicterende regels en payroll-specifieke randgevallen

### Output terugkoppelen naar het testplan

Gebruik de Documentation Agent om de gegenereerde testcases rechtstreeks als Confluence-pagina te laten opstellen:

> "Zet de QA-output van PHR-1042 om naar een Confluence-testpagina in de ruimte PHR-DOCS, met de secties Scope, Testscenario's, Randgevallen en Openstaande vragen."

De agent schrijft het document en legt het ter review voor — jij beslist wat erin blijft.

### Wat de agent niet doet

De QA Agent beslist **nooit** dat een feature klaar is.
Hij stelt voor, structureert en versnelt — maar de technisch tester valideert of de businessregel klopt, of het scenario realistisch is en of de verwachte output logisch is.

---

## Hoe draag je bij aan de agent-configuratie?

De configuratie is gewone code in GitLab.
Bijdragen werkt hetzelfde als aan de broncode:

1. Maak een branch aan voor je wijziging: `feat/skill-add-retro-correction`
2. Pas het relevante bestand aan in `.claude/`
3. Test lokaal of de agent zich gedraagt zoals verwacht
4. Open een MR met een korte uitleg van wat je hebt aangepast en waarom
5. Laat tenminste één collega de MR reviewen voor het mergen

Wijzigingen aan `CLAUDE.md` of de orchestrator-configuratie vereisen een extra reviewronde van de architect of teamlead.

---

## Veelgemaakte fouten bij de eerste keer

| Fout                                               | Beter                                             |
|----------------------------------------------------|---------------------------------------------------|
| De agent alles in één grote prompt laten doen      | Gebruik gerichte skills per taak                  |
| Credentials hardcoderen in de config               | Gebruik `.env` of een credential store            |
| Output direct in productie zetten zonder review    | Review altijd voor je naar Jira/Confluence schrijft |
| Een skill maken die te breed is                    | Één skill = één duidelijk type werk               |
| De context weglaten uit de prompt                  | Geef altijd ticket, businessregel of documentlink mee |

---

## Waar vind je wat?

| Wat je zoekt                           | Waar                              |
|----------------------------------------|-----------------------------------|
| Systeeminstructies voor de agent       | `.claude/CLAUDE.md`               |
| Agentconfiguraties                     | `.claude/agents/`                 |
| Skills-bibliotheek                     | `.claude/skills/`                 |
| MCP/plugin-configuratie                | `.claude/mcp-config/`             |
| Open issues en feature requests        | GitLab Issues — label `AI-config` |
| Documentatie van outputformaten        | Confluence — ruimte PHR-DOCS      |

---

## Samenvatting voor developers en testers

Claude Good Boy is een teamtool, geen persoonlijk hulpmiddel.
De configuratie staat in GitLab, werkt via MR's en reviews, en is bewust beperkt tot wat het team heeft goedgekeurd.

Als developer:
- je werkt mee aan de skills en agent-configuratie als aan gewone code
- je koppelt de agent aan echte Jira-context zodat output werkbaar is

Als technisch tester:
- je gebruikt de QA Agent om testscenario's te versnellen
- je valideert de output en beslist wat in het testplan terechtkomt
- je blijft de eindverantwoordelijke voor kwaliteit en businesslogica
