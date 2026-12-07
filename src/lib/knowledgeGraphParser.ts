import type { KnowledgeEntry } from '../data/knowledgeRepository';

export type KnowledgeNodeKind = 'root' | 'section' | 'subsection' | 'concept' | 'code';

export interface KnowledgeMindNode {
  id: string;
  label: string;
  fullLabel: string;
  description: string;
  codeSnippet?: string;
  kind: KnowledgeNodeKind;
  sectionIndex: number;
  sectionTitle: string;
  children: KnowledgeMindNode[];
}

export interface KnowledgeRelationNode {
  id: string;
  label: string;
  fullLabel: string;
  description: string;
  codeSnippet?: string;
  kind: KnowledgeNodeKind;
  sectionIndex: number;
  sectionTitle: string;
  degree: number;
}

export interface KnowledgeRelationLink {
  id: string;
  source: string;
  target: string;
  kind: 'hierarchy' | 'relation';
  reason?: string;
}

export interface ParsedKnowledgeGraph {
  root: KnowledgeMindNode;
  allNodes: Map<string, KnowledgeMindNode>;
  relationNodes: KnowledgeRelationNode[];
  relationLinks: KnowledgeRelationLink[];
  sectionCount: number;
  conceptCount: number;
  crossLinkCount: number;
}

const STOP_KEYWORDS = new Set([
  've',
  'veya',
  'ile',
  'için',
  'gibi',
  'daha',
  'olan',
  'temel',
  'genel',
  'örnek',
  'örneği',
  'kullanım',
  'yöntem',
  'süreç',
  'sistem',
  'uygulama',
  'çözüm',
  'kural',
  'nedir',
  'nasıl',
  'farkı',
  'model',
  'yapı',
  'veri',
  'kod',
  'hata',
  'test',
]);

function isCodeBlockLine(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed) return false;
  if (/^\d+\.\s/.test(trimmed)) return false;
  return (
    line.startsWith('  git ') ||
    line.startsWith('  <?php') ||
    line.startsWith('  $pdo') ||
    line.startsWith('  $stmt') ||
    line.startsWith('  $liste') ||
    line.startsWith('  ?>') ||
    line.startsWith('    ') ||
    line.startsWith('  "') ||
    line.startsWith('  {') ||
    line.startsWith('  }') ||
    trimmed.startsWith('kali >') ||
    trimmed.startsWith('mysql >') ||
    trimmed.startsWith('pi >') ||
    trimmed.startsWith('root@kali:') ||
    trimmed.startsWith('public ') ||
    trimmed.startsWith('using ') ||
    trimmed.startsWith('var ') ||
    trimmed.startsWith('dotnet ') ||
    trimmed.startsWith('SELECT ') ||
    trimmed.startsWith('CREATE ') ||
    trimmed.startsWith('INSERT ') ||
    trimmed.startsWith('VALUES ') ||
    trimmed.startsWith('BEGIN TRANSACTION') ||
    trimmed.startsWith('COMMIT') ||
    trimmed.startsWith('SET ') ||
    trimmed.startsWith('INCR ') ||
    trimmed.startsWith('EXPIRE ') ||
    trimmed.startsWith('FROM ') ||
    trimmed.startsWith('WORKDIR ') ||
    trimmed.startsWith('COPY ') ||
    trimmed.startsWith('RUN ') ||
    trimmed.startsWith('USER ') ||
    trimmed.startsWith('EXPOSE ') ||
    trimmed.startsWith('ENTRYPOINT ') ||
    trimmed.startsWith('services:') ||
    trimmed.startsWith('volumes:') ||
    trimmed.startsWith('Assert.') ||
    trimmed.startsWith('// ') ||
    trimmed.startsWith('-- ') ||
    trimmed.startsWith('{') ||
    trimmed.startsWith('}') ||
    trimmed.startsWith('[') ||
    trimmed.startsWith('# ')
  );
}

function truncateText(text: string, maxLen: number): string {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (cleaned.length <= maxLen) return cleaned;
  return `${cleaned.slice(0, maxLen - 1).trimEnd()}…`;
}

function stripLeadingIndex(text: string): string {
  return text.replace(/^\d+\.\s*/, '').trim();
}

function splitTermAndDefinition(raw: string): { term: string; definition: string } {
  const cleaned = raw.trim();
  const colonIdx = cleaned.indexOf(':');
  if (colonIdx > 1 && colonIdx <= 84) {
    const candidate = cleaned.slice(0, colonIdx).trim();
    const rest = cleaned.slice(colonIdx + 1).trim();
    if (rest && !candidate.includes('http') && !candidate.includes('://')) {
      return { term: candidate, definition: rest };
    }
  }
  const dashIdx = cleaned.indexOf(' — ');
  if (dashIdx > 1 && dashIdx <= 70) {
    return {
      term: cleaned.slice(0, dashIdx).trim(),
      definition: cleaned.slice(dashIdx + 3).trim(),
    };
  }
  const words = cleaned.split(/\s+/);
  const shortTerm = words.slice(0, Math.min(5, words.length)).join(' ');
  return {
    term: shortTerm,
    definition: cleaned,
  };
}

function extractMatchTokens(fullLabel: string): string[] {
  const tokens: string[] = [];
  const lower = fullLabel.toLocaleLowerCase('tr-TR');

  // Extract parenthetical alias e.g. "Durumsuzluk (Statelessness)" -> "statelessness"
  const parenMatches = lower.match(/\(([^)]+)\)/g);
  if (parenMatches) {
    parenMatches.forEach((m) => {
      const inner = m.slice(1, -1).trim();
      inner.split(/[,/—-]/).forEach((part) => {
        const cleaned = part.trim();
        if (cleaned.length >= 3 && !STOP_KEYWORDS.has(cleaned)) {
          tokens.push(cleaned);
        }
      });
    });
  }

  // Extract main label before parenthesis
  const beforeParen = lower.replace(/\([^)]*\)/g, '').trim();
  beforeParen.split(/[/—–]/).forEach((part) => {
    const cleaned = part.replace(/^[a-z]\s*—\s*/i, '').trim();
    if (cleaned.length >= 3 && cleaned.length <= 32 && !STOP_KEYWORDS.has(cleaned)) {
      tokens.push(cleaned);
    }
  });

  // Extract distinct technical acronyms/words (e.g. JWT, OAuth, Redis, Kafka, SQL, HTTP/2)
  const rawWords = fullLabel.match(/[A-Za-zÇĞİÖŞÜçğıöşü0-9][A-Za-zÇĞİÖŞÜçğıöşü0-9.+/-]{2,}/g) ?? [];
  rawWords.forEach((w) => {
    const norm = w.toLocaleLowerCase('tr-TR').replace(/[.,;:!?]+$/, '');
    const isTechnicalAcronym = /^[A-Z0-9/+.-]{2,}$/.test(w) && w.length >= 3;
    if (isTechnicalAcronym && !STOP_KEYWORDS.has(norm)) {
      tokens.push(norm);
    }
  });

  return Array.from(new Set(tokens)).filter((t) => t.length >= 3);
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function textMentionsToken(haystackLower: string, token: string): boolean {
  if (!haystackLower.includes(token)) return false;
  const pattern = new RegExp(`(^|[^a-zçğıöşü0-9])${escapeRegExp(token)}($|[^a-zçğıöşü0-9])`, 'i');
  return pattern.test(haystackLower);
}

export function parseKnowledgeEntryToGraph(entry: KnowledgeEntry): ParsedKnowledgeGraph {
  const root: KnowledgeMindNode = {
    id: 'node_root',
    label: truncateText(entry.title, 34),
    fullLabel: entry.title,
    description: entry.summary,
    kind: 'root',
    sectionIndex: -1,
    sectionTitle: entry.title,
    children: [],
  };

  const lines = entry.content.split('\n');
  let currentSection: KnowledgeMindNode | null = null;
  let currentSubsection: KnowledgeMindNode | null = null;
  let codeBuffer: string[] = [];
  let sectionCounter = 0;
  let nodeCounter = 0;

  const ensureSection = (): KnowledgeMindNode => {
    if (currentSection) return currentSection;
    sectionCounter += 1;
    const fallback: KnowledgeMindNode = {
      id: `sec_${sectionCounter}`,
      label: 'Temel Kavramlar',
      fullLabel: 'Temel Kavramlar',
      description: entry.summary,
      kind: 'section',
      sectionIndex: sectionCounter - 1,
      sectionTitle: 'Temel Kavramlar',
      children: [],
    };
    root.children.push(fallback);
    currentSection = fallback;
    return fallback;
  };

  const flushCodeToActiveNode = () => {
    if (codeBuffer.length === 0) return;
    const snippet = codeBuffer.join('\n').replace(/^\n+|\n+$/g, '');
    codeBuffer = [];
    if (!snippet) return;

    if (currentSubsection) {
      currentSubsection.codeSnippet = currentSubsection.codeSnippet
        ? `${currentSubsection.codeSnippet}\n\n${snippet}`
        : snippet;
      if (currentSubsection.children.length === 0) {
        currentSubsection.kind = 'code';
      }
      if (!currentSubsection.description) {
        currentSubsection.description = 'Uygulama kod şablonu ve sözdizimi örneği.';
      }
      return;
    }

    const sec = ensureSection();
    nodeCounter += 1;
    sec.children.push({
      id: `code_${nodeCounter}`,
      label: 'Kod / Şablon Örneği',
      fullLabel: `${sec.fullLabel} — Kod Örneği`,
      description: 'Bu bölüme ait doğrudan uygulanabilir teknik kod şablonu.',
      codeSnippet: snippet,
      kind: 'code',
      sectionIndex: sec.sectionIndex,
      sectionTitle: sec.fullLabel,
      children: [],
    });
  };

  lines.forEach((line, idx) => {
    const trimmed = line.trim();

    if (isCodeBlockLine(line)) {
      codeBuffer.push(line);
      return;
    }

    if (!trimmed) {
      if (codeBuffer.length > 0 && idx + 1 < lines.length && isCodeBlockLine(lines[idx + 1])) {
        codeBuffer.push('');
        return;
      }
      flushCodeToActiveNode();
      return;
    }

    flushCodeToActiveNode();

    if (trimmed.startsWith('## ')) {
      sectionCounter += 1;
      const rawHeading = trimmed.slice(3).trim();
      const secNode: KnowledgeMindNode = {
        id: `sec_${sectionCounter}`,
        label: truncateText(stripLeadingIndex(rawHeading), 30),
        fullLabel: rawHeading,
        description: '',
        kind: 'section',
        sectionIndex: sectionCounter - 1,
        sectionTitle: rawHeading,
        children: [],
      };
      root.children.push(secNode);
      currentSection = secNode;
      currentSubsection = null;
      return;
    }

    if (trimmed.startsWith('### ')) {
      const sec = ensureSection();
      nodeCounter += 1;
      const rawSub = trimmed.slice(4).trim();
      const subNode: KnowledgeMindNode = {
        id: `sub_${nodeCounter}`,
        label: truncateText(rawSub, 28),
        fullLabel: rawSub,
        description: '',
        kind: 'subsection',
        sectionIndex: sec.sectionIndex,
        sectionTitle: sec.fullLabel,
        children: [],
      };
      sec.children.push(subNode);
      currentSubsection = subNode;
      return;
    }

    if (trimmed.startsWith('- ') || /^\d+\.\s+/.test(trimmed)) {
      const sec = ensureSection();
      const body = trimmed.startsWith('- ')
        ? trimmed.slice(2).trim()
        : trimmed.replace(/^\d+\.\s+/, '').trim();
      const { term, definition } = splitTermAndDefinition(body);
      nodeCounter += 1;
      const conceptNode: KnowledgeMindNode = {
        id: `con_${nodeCounter}`,
        label: truncateText(term, 28),
        fullLabel: term,
        description: definition,
        kind: 'concept',
        sectionIndex: sec.sectionIndex,
        sectionTitle: sec.fullLabel,
        children: [],
      };

      const targetParent = currentSubsection ?? sec;
      targetParent.children.push(conceptNode);
      return;
    }

    // Plain prose paragraph
    const sec = ensureSection();
    if (currentSubsection && !currentSubsection.description) {
      currentSubsection.description = trimmed;
    } else if (!sec.description) {
      sec.description = trimmed;
    } else {
      nodeCounter += 1;
      const { term, definition } = splitTermAndDefinition(trimmed);
      const targetParent = currentSubsection ?? sec;
      targetParent.children.push({
        id: `con_${nodeCounter}`,
        label: truncateText(term, 28),
        fullLabel: term,
        description: definition,
        kind: 'concept',
        sectionIndex: sec.sectionIndex,
        sectionTitle: sec.fullLabel,
        children: [],
      });
    }
  });

  flushCodeToActiveNode();

  // Fill section descriptions from their child count if empty
  root.children.forEach((sec) => {
    if (!sec.description) {
      const childLabels = sec.children.slice(0, 4).map((c) => c.label).join(', ');
      sec.description = childLabels
        ? `Bu bölümdeki ana başlıklar: ${childLabels}${sec.children.length > 4 ? ' ve devamı.' : '.'}`
        : sec.fullLabel;
    }
  });

  // Collect flat map of all mind-map nodes
  const allNodes = new Map<string, KnowledgeMindNode>();
  const flatConcepts: KnowledgeMindNode[] = [];

  const traverse = (node: KnowledgeMindNode) => {
    allNodes.set(node.id, node);
    if (node.kind === 'concept' || node.kind === 'code' || node.kind === 'subsection') {
      flatConcepts.push(node);
    }
    node.children.forEach(traverse);
  };
  traverse(root);

  // Build Force-Directed Relationship Graph (smartly bounded for visual clarity)
  const MAX_CONCEPTS_PER_SECTION = root.children.length > 6 ? 4 : 6;
  const relationNodes: KnowledgeRelationNode[] = [];
  const relationLinks: KnowledgeRelationLink[] = [];
  const includedIds = new Set<string>();

  relationNodes.push({
    id: root.id,
    label: truncateText(root.fullLabel, 24),
    fullLabel: root.fullLabel,
    description: root.description,
    kind: 'root',
    sectionIndex: -1,
    sectionTitle: root.fullLabel,
    degree: 0,
  });
  includedIds.add(root.id);

  root.children.forEach((sec) => {
    relationNodes.push({
      id: sec.id,
      label: truncateText(stripLeadingIndex(sec.fullLabel), 22),
      fullLabel: sec.fullLabel,
      description: sec.description,
      kind: 'section',
      sectionIndex: sec.sectionIndex,
      sectionTitle: sec.fullLabel,
      degree: 0,
    });
    includedIds.add(sec.id);
    relationLinks.push({
      id: `h_${root.id}_${sec.id}`,
      source: root.id,
      target: sec.id,
      kind: 'hierarchy',
    });

    // Flatten immediate concepts & subsection children under this section
    const sectionItems: KnowledgeMindNode[] = [];
    sec.children.forEach((child) => {
      if (child.kind === 'subsection' && child.children.length > 0) {
        sectionItems.push(child);
        child.children.slice(0, 3).forEach((grand) => sectionItems.push(grand));
      } else {
        sectionItems.push(child);
      }
    });

    sectionItems.slice(0, MAX_CONCEPTS_PER_SECTION).forEach((item) => {
      if (includedIds.has(item.id)) return;
      relationNodes.push({
        id: item.id,
        label: truncateText(item.fullLabel, 22),
        fullLabel: item.fullLabel,
        description: item.description,
        codeSnippet: item.codeSnippet,
        kind: item.kind,
        sectionIndex: item.sectionIndex,
        sectionTitle: item.sectionTitle,
        degree: 0,
      });
      includedIds.add(item.id);
      relationLinks.push({
        id: `h_${sec.id}_${item.id}`,
        source: sec.id,
        target: item.id,
        kind: 'hierarchy',
      });
    });
  });

  // Detect authentic cross-section semantic relationships between included concept nodes
  const conceptRelNodes = relationNodes.filter(
    (n) => n.kind !== 'root' && n.kind !== 'section'
  );
  const tokensByNodeId = new Map<string, string[]>();
  conceptRelNodes.forEach((n) => {
    tokensByNodeId.set(n.id, extractMatchTokens(n.fullLabel));
  });

  const pairSeen = new Set<string>();
  const crossCountPerNode = new Map<string, number>();
  let crossLinkCount = 0;
  const MAX_CROSS_LINKS = 22;

  for (let i = 0; i < conceptRelNodes.length && crossLinkCount < MAX_CROSS_LINKS; i += 1) {
    const sourceNode = conceptRelNodes[i];
    const sourceText = `${sourceNode.fullLabel} ${sourceNode.description}`.toLocaleLowerCase('tr-TR');

    for (let j = 0; j < conceptRelNodes.length && crossLinkCount < MAX_CROSS_LINKS; j += 1) {
      if (i === j) continue;
      const targetNode = conceptRelNodes[j];
      if (sourceNode.sectionIndex === targetNode.sectionIndex) continue;

      const pairKey = [sourceNode.id, targetNode.id].sort().join('__');
      if (pairSeen.has(pairKey)) continue;

      const srcCount = crossCountPerNode.get(sourceNode.id) ?? 0;
      const tgtCount = crossCountPerNode.get(targetNode.id) ?? 0;
      if (srcCount >= 3 || tgtCount >= 3) continue;

      const targetTokens = tokensByNodeId.get(targetNode.id) ?? [];
      const matchedToken = targetTokens.find((tok) => textMentionsToken(sourceText, tok));

      if (matchedToken) {
        pairSeen.add(pairKey);
        crossCountPerNode.set(sourceNode.id, srcCount + 1);
        crossCountPerNode.set(targetNode.id, tgtCount + 1);
        crossLinkCount += 1;
        relationLinks.push({
          id: `r_${pairKey}`,
          source: sourceNode.id,
          target: targetNode.id,
          kind: 'relation',
          reason: matchedToken,
        });
      }
    }
  }

  // Secondary pass: connect cross-section concepts sharing explicit document tags if cross links are sparse
  if (crossLinkCount < 4 && entry.tags.length > 0) {
    const normalizedTags = entry.tags
      .map((t) => t.trim().toLocaleLowerCase('tr-TR'))
      .filter((t) => t.length >= 3);

    for (const tag of normalizedTags) {
      if (crossLinkCount >= 10) break;
      const matching = conceptRelNodes.filter((n) =>
        textMentionsToken(`${n.fullLabel} ${n.description}`.toLocaleLowerCase('tr-TR'), tag)
      );
      if (matching.length >= 2) {
        const first = matching[0];
        const second = matching.find((m) => m.sectionIndex !== first.sectionIndex);
        if (second) {
          const pairKey = [first.id, second.id].sort().join('__');
          if (!pairSeen.has(pairKey)) {
            pairSeen.add(pairKey);
            crossLinkCount += 1;
            relationLinks.push({
              id: `r_${pairKey}`,
              source: first.id,
              target: second.id,
              kind: 'relation',
              reason: tag,
            });
          }
        }
      }
    }
  }

  // Compute node degrees
  const degreeMap = new Map<string, number>();
  relationLinks.forEach((l) => {
    degreeMap.set(l.source, (degreeMap.get(l.source) ?? 0) + 1);
    degreeMap.set(l.target, (degreeMap.get(l.target) ?? 0) + 1);
  });
  relationNodes.forEach((n) => {
    n.degree = degreeMap.get(n.id) ?? 0;
  });

  return {
    root,
    allNodes,
    relationNodes,
    relationLinks,
    sectionCount: root.children.length,
    conceptCount: flatConcepts.length,
    crossLinkCount,
  };
}
