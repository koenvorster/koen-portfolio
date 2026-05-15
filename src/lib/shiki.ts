import { createHighlighter, type Highlighter } from 'shiki';

let highlighterPromise: Promise<Highlighter> | null = null;

function getHighlighter(): Promise<Highlighter> {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: ['github-dark'],
      langs: [
        'typescript', 'javascript', 'python', 'bash', 'json', 'yaml',
        'html', 'css', 'rust', 'go', 'sql', 'text',
      ],
    });
  }
  return highlighterPromise;
}

export async function highlightCode(code: string, lang: string): Promise<string> {
  const highlighter = await getHighlighter();
  const supportedLangs = highlighter.getLoadedLanguages();
  const safeLang = supportedLangs.includes(lang as Parameters<typeof highlighter.codeToHtml>[1]['lang']) ? lang : 'text';

  return highlighter.codeToHtml(code, {
    lang: safeLang as Parameters<typeof highlighter.codeToHtml>[1]['lang'],
    theme: 'github-dark',
  });
}
