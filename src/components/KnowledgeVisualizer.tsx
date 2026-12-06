import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as d3 from 'd3';
import {
  BookOpen,
  Check,
  ChevronsDownUp,
  ChevronsUpDown,
  Copy,
  GitBranch,
  Maximize2,
  Minimize2,
  Network,
  RotateCcw,
  Search,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { toast } from 'sonner';
import type { KnowledgeEntry } from '../data/knowledgeRepository';
import {
  parseKnowledgeEntryToGraph,
  type KnowledgeMindNode,
  type KnowledgeNodeKind,
  type KnowledgeRelationNode,
} from '../lib/knowledgeGraphParser';

export type VisualizationLayoutMode = 'mindmap' | 'network';

interface KnowledgeVisualizerProps {
  entry: KnowledgeEntry;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onSwitchToReader: (sectionTitle?: string) => void;
}

interface VisualThemeTokens {
  isDark: boolean;
  accent: string;
  accentSoft: string;
  accentBorder: string;
  canvasBg: string;
  canvasDot: string;
  nodeBg: string;
  nodeSectionBg: string;
  nodeBorder: string;
  nodeText: string;
  nodeMuted: string;
  linkStroke: string;
  crossLinkStroke: string;
  branchPalette: string[];
}

function readThemeTokens(): VisualThemeTokens {
  if (typeof document === 'undefined') {
    return {
      isDark: false,
      accent: '#9D174D',
      accentSoft: '#FDF2F8',
      accentBorder: '#FBCFE8',
      canvasBg: '#FCF9FB',
      canvasDot: '#E8DCE4',
      nodeBg: '#FFFFFF',
      nodeSectionBg: '#F9F1F6',
      nodeBorder: '#E6D7E1',
      nodeText: '#1F1622',
      nodeMuted: '#6E6073',
      linkStroke: '#D8C7D3',
      crossLinkStroke: '#9D174D',
      branchPalette: ['#9D174D', '#6D28D9', '#047857', '#1D4ED8', '#B45309', '#BE185D'],
    };
  }

  const rootEl = document.documentElement;
  const isDark = rootEl.classList.contains('dark');
  const palette = rootEl.getAttribute('data-palette') ?? 'rose';

  const paletteMap: Record<string, { light: string; dark: string; softLight: string; softDark: string; borderLight: string }> = {
    rose: { light: '#9D174D', dark: '#F472B6', softLight: '#FDF2F8', softDark: '#2E1826', borderLight: '#F3C6DC' },
    lavender: { light: '#6D28D9', dark: '#C4B5FD', softLight: '#F5F3FF', softDark: '#241B35', borderLight: '#DDD6FE' },
    emerald: { light: '#047857', dark: '#6EE7B7', softLight: '#ECFDF5', softDark: '#132A24', borderLight: '#A7F3D0' },
    sapphire: { light: '#1D4ED8', dark: '#93C5FD', softLight: '#EFF6FF', softDark: '#162238', borderLight: '#BFDBFE' },
    terracotta: { light: '#C2410C', dark: '#FDBA74', softLight: '#FFF7ED', softDark: '#2D1D14', borderLight: '#FED7AA' },
  };

  const p = paletteMap[palette] ?? paletteMap.rose;

  return {
    isDark,
    accent: isDark ? p.dark : p.light,
    accentSoft: isDark ? p.softDark : p.softLight,
    accentBorder: isDark ? `${p.dark}55` : p.borderLight,
    canvasBg: isDark ? '#141118' : '#FCF9FB',
    canvasDot: isDark ? '#272030' : '#E7DAE3',
    nodeBg: isDark ? '#1E1A26' : '#FFFFFF',
    nodeSectionBg: isDark ? p.softDark : p.softLight,
    nodeBorder: isDark ? '#32293D' : '#E6D7E1',
    nodeText: isDark ? '#F2ECF0' : '#1F1622',
    nodeMuted: isDark ? '#A598AE' : '#6E6073',
    linkStroke: isDark ? '#3A3046' : '#D5C3CF',
    crossLinkStroke: isDark ? p.dark : p.light,
    branchPalette: isDark
      ? [p.dark, '#A78BFA', '#6EE7B7', '#7DD3FC', '#FCD34D', '#FDA4AF']
      : [p.light, '#6D28D9', '#047857', '#1D4ED8', '#B45309', '#BE185D'],
  };
}

function getKindLabel(kind: KnowledgeNodeKind): string {
  switch (kind) {
    case 'root':
      return 'Ana Konu';
    case 'section':
      return 'Ana Bölüm';
    case 'subsection':
      return 'Alt Başlık';
    case 'code':
      return 'Kod Şablonu';
    default:
      return 'Kavram & Tanım';
  }
}

interface SimNode extends d3.SimulationNodeDatum, KnowledgeRelationNode {}

interface SimLink extends d3.SimulationLinkDatum<SimNode> {
  id: string;
  kind: 'hierarchy' | 'relation';
  reason?: string;
}

function pruneCollapsedTree(
  node: KnowledgeMindNode,
  collapsedIds: ReadonlySet<string>
): KnowledgeMindNode {
  if (collapsedIds.has(node.id)) {
    return { ...node, children: [] };
  }
  return {
    ...node,
    children: node.children.map((child) => pruneCollapsedTree(child, collapsedIds)),
  };
}

function getDescendantCount(node: KnowledgeMindNode): number {
  return node.children.reduce((acc, child) => acc + 1 + getDescendantCount(child), 0);
}

export const KnowledgeVisualizer: React.FC<KnowledgeVisualizerProps> = ({
  entry,
  isExpanded,
  onToggleExpand,
  onSwitchToReader,
}) => {
  const [layoutMode, setLayoutMode] = useState<VisualizationLayoutMode>('mindmap');
  const [nodeQuery, setNodeQuery] = useState<string>('');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('node_root');
  const [collapsedIds, setCollapsedIds] = useState<Set<string>>(() => new Set());
  const [showCrossLinksOnly, setShowCrossLinksOnly] = useState<boolean>(false);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [theme, setTheme] = useState<VisualThemeTokens>(() => readThemeTokens());
  const [canvasSize, setCanvasSize] = useState<{ width: number; height: number }>({
    width: 780,
    height: 540,
  });

  const containerRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const zoomBehaviorRef = useRef<d3.ZoomBehavior<SVGSVGElement, unknown> | null>(null);
  const fitViewRef = useRef<(() => void) | null>(null);

  const graph = useMemo(() => parseKnowledgeEntryToGraph(entry), [entry]);

  // Reset selection & sensible default collapse state when entry changes
  useEffect(() => {
    setSelectedNodeId('node_root');
    setNodeQuery('');
    setShowCrossLinksOnly(false);

    // For very large documents (>26 total concepts), start with sections 4+ collapsed for an uncluttered initial view
    const initialCollapsed = new Set<string>();
    if (graph.conceptCount > 26 && graph.root.children.length > 4) {
      graph.root.children.slice(4).forEach((sec) => initialCollapsed.add(sec.id));
    }
    setCollapsedIds(initialCollapsed);
  }, [entry.id, graph]);

  // Observe Light/Dark mode and palette switches on <html>
  useEffect(() => {
    const syncTheme = () => setTheme(readThemeTokens());
    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-palette'],
    });
    return () => observer.disconnect();
  }, []);

  // Measure responsive SVG viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      const nextWidth = Math.max(320, Math.round(rect.width));
      const nextHeight = isExpanded ? 600 : 500;
      setCanvasSize((prev) =>
        prev.width === nextWidth && prev.height === nextHeight
          ? prev
          : { width: nextWidth, height: nextHeight }
      );
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isExpanded]);

  const normalizedQuery = nodeQuery.trim().toLocaleLowerCase('tr-TR');

  const matchingNodeIds = useMemo(() => {
    if (!normalizedQuery) return null;
    const matched = new Set<string>();
    graph.allNodes.forEach((n) => {
      const hay = `${n.fullLabel} ${n.description} ${n.codeSnippet ?? ''}`.toLocaleLowerCase('tr-TR');
      if (hay.includes(normalizedQuery)) {
        matched.add(n.id);
      }
    });
    return matched;
  }, [graph, normalizedQuery]);

  // Expand sections automatically when user searches inside mind-map
  useEffect(() => {
    if (normalizedQuery && layoutMode === 'mindmap' && collapsedIds.size > 0) {
      setCollapsedIds(new Set());
    }
  }, [normalizedQuery, layoutMode, collapsedIds.size]);

  const selectedNode = useMemo(() => {
    return graph.allNodes.get(selectedNodeId) ?? graph.root;
  }, [graph, selectedNodeId]);

  const relatedNodesForSelected = useMemo(() => {
    const relatedIds = new Map<string, string | undefined>();
    graph.relationLinks.forEach((l) => {
      if (l.kind !== 'relation') return;
      if (l.source === selectedNode.id) relatedIds.set(l.target, l.reason);
      else if (l.target === selectedNode.id) relatedIds.set(l.source, l.reason);
    });
    const list: { node: KnowledgeMindNode; reason?: string }[] = [];
    relatedIds.forEach((reason, id) => {
      const found = graph.allNodes.get(id);
      if (found) list.push({ node: found, reason });
    });
    return list;
  }, [graph, selectedNode.id]);

  // ==================== D3 MIND-MAP & FORCE NETWORK RENDERER ====================
  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const { width, height } = canvasSize;
    const svg = d3.select(svgEl);
    svg.selectAll('*').remove();

    // Subtle dot grid pattern in SVG defs
    const defs = svg.append('defs');
    const pattern = defs
      .append('pattern')
      .attr('id', 'kb-vis-dots')
      .attr('width', 22)
      .attr('height', 22)
      .attr('patternUnits', 'userSpaceOnUse');
    pattern
      .append('circle')
      .attr('cx', 1.5)
      .attr('cy', 1.5)
      .attr('r', 1)
      .attr('fill', theme.canvasDot);

    svg
      .append('rect')
      .attr('width', width)
      .attr('height', height)
      .attr('fill', theme.canvasBg);
    svg
      .append('rect')
      .attr('width', width)
      .attr('height', height)
      .attr('fill', 'url(#kb-vis-dots)')
      .attr('opacity', 0.65);

    const gStage = svg.append('g').attr('class', 'kb-vis-stage');

    const zoom = d3
      .zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.32, 2.4])
      .on('zoom', (event: d3.D3ZoomEvent<SVGSVGElement, unknown>) => {
        gStage.attr('transform', event.transform.toString());
      });

    zoomBehaviorRef.current = zoom;
    svg.call(zoom);

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const transitionMs = reducedMotion ? 0 : 220;

    // ---------------------- LAYOUT 1: HIERARCHICAL MIND-MAP ----------------------
    if (layoutMode === 'mindmap') {
      const prunedRoot = pruneCollapsedTree(graph.root, collapsedIds);
      const hierarchyRoot = d3.hierarchy<KnowledgeMindNode>(prunedRoot);

      const nodeWidthByKind: Record<KnowledgeNodeKind, number> = {
        root: 224,
        section: 212,
        subsection: 196,
        concept: 204,
        code: 196,
      };
      const nodeHeight = 36;

      const treeLayout = d3
        .tree<KnowledgeMindNode>()
        .nodeSize([50, 268])
        .separation((a, b) => (a.parent === b.parent ? 1.04 : 1.32));

      const treeRoot = treeLayout(hierarchyRoot);
      const nodes = treeRoot.descendants();
      const links = treeRoot.links();

      // Determine active path to highlight branch of selected node
      const activePathIds = new Set<string>();
      const selectedPoint = nodes.find((n) => n.data.id === selectedNodeId);
      if (selectedPoint) {
        selectedPoint.ancestors().forEach((a) => activePathIds.add(a.data.id));
      }

      const linkGen = d3
        .linkHorizontal<
          d3.HierarchyPointLink<KnowledgeMindNode>,
          { x: number; y: number }
        >()
        .x((d) => d.y)
        .y((d) => d.x);

      // Draw curved links
      gStage
        .append('g')
        .attr('fill', 'none')
        .selectAll('path')
        .data(links)
        .join('path')
        .attr('d', (d) => {
          const srcW = nodeWidthByKind[d.source.data.kind] ?? 200;
          return linkGen({
            source: { x: d.source.x, y: d.source.y + srcW },
            target: { x: d.target.x, y: d.target.y },
          } as unknown as d3.HierarchyPointLink<KnowledgeMindNode>);
        })
        .attr('stroke', (d) => {
          const onActivePath =
            activePathIds.has(d.source.data.id) && activePathIds.has(d.target.data.id);
          if (onActivePath) return theme.accent;
          if (d.target.data.sectionIndex >= 0) {
            return theme.branchPalette[d.target.data.sectionIndex % theme.branchPalette.length];
          }
          return theme.linkStroke;
        })
        .attr('stroke-opacity', (d) => {
          const onActivePath =
            activePathIds.has(d.source.data.id) && activePathIds.has(d.target.data.id);
          if (onActivePath) return 0.92;
          return theme.isDark ? 0.42 : 0.36;
        })
        .attr('stroke-width', (d) =>
          activePathIds.has(d.source.data.id) && activePathIds.has(d.target.data.id) ? 2.2 : 1.5
        );

      // Draw interactive node cards
      const nodeGroups = gStage
        .append('g')
        .selectAll('g')
        .data(nodes)
        .join('g')
        .attr('transform', (d) => `translate(${d.y}, ${d.x - nodeHeight / 2})`)
        .attr('cursor', 'pointer')
        .attr('opacity', (d) => {
          if (!matchingNodeIds) return 1;
          if (matchingNodeIds.has(d.data.id) || d.data.kind === 'root') return 1;
          return 0.28;
        })
        .on('click', (event: MouseEvent, d) => {
          event.stopPropagation();
          setSelectedNodeId(d.data.id);
        });

      nodeGroups.each(function (d) {
        const g = d3.select(this);
        const w = nodeWidthByKind[d.data.kind] ?? 200;
        const isRoot = d.data.kind === 'root';
        const isSection = d.data.kind === 'section';
        const isCode = d.data.kind === 'code';
        const isSelected = d.data.id === selectedNodeId;
        const isMatch = Boolean(matchingNodeIds?.has(d.data.id));
        const originalNode = graph.allNodes.get(d.data.id);
        const hasOriginalChildren = (originalNode?.children.length ?? 0) > 0;
        const isCollapsed = collapsedIds.has(d.data.id);
        const branchColor =
          d.data.sectionIndex >= 0
            ? theme.branchPalette[d.data.sectionIndex % theme.branchPalette.length]
            : theme.accent;

        // Card container
        g.append('rect')
          .attr('width', w)
          .attr('height', nodeHeight)
          .attr('rx', 9)
          .attr('ry', 9)
          .attr('fill', () => {
            if (isRoot) return theme.accent;
            if (isMatch) return theme.accentSoft;
            if (isSection) return theme.nodeSectionBg;
            return theme.nodeBg;
          })
          .attr('stroke', () => {
            if (isRoot) return theme.accent;
            if (isSelected || isMatch) return theme.accent;
            if (isSection) return branchColor;
            return theme.nodeBorder;
          })
          .attr('stroke-width', isSelected || isMatch ? 2 : isSection ? 1.35 : 1);

        // Subtle semantic corner dot for section color coding (non-pulsing, strictly data encoding)
        if (!isRoot) {
          g.append('circle')
            .attr('cx', 13)
            .attr('cy', nodeHeight / 2)
            .attr('r', isSection ? 4 : 3)
            .attr('fill', isCode ? theme.nodeMuted : branchColor)
            .attr('opacity', isSection ? 0.95 : 0.72);
        }

        // Node label
        const labelPrefix = isCode ? '{ } ' : '';
        const textX = isRoot ? 14 : 24;
        const maxLabelChars = isRoot ? 26 : hasOriginalChildren && !isRoot ? 21 : 25;
        const displayLabel =
          d.data.label.length > maxLabelChars
            ? `${d.data.label.slice(0, maxLabelChars - 1).trimEnd()}…`
            : d.data.label;

        g.append('text')
          .attr('x', textX)
          .attr('y', nodeHeight / 2 + 4)
          .attr('font-size', isRoot ? '12px' : isSection ? '11.5px' : '11px')
          .attr('font-weight', isRoot || isSection || isSelected ? '600' : '500')
          .attr(
            'font-family',
            isCode
              ? '"JetBrains Mono", ui-monospace, monospace'
              : '"Plus Jakarta Sans", -apple-system, sans-serif'
          )
          .attr('fill', isRoot ? (theme.isDark ? '#141118' : '#FFFFFF') : theme.nodeText)
          .text(`${labelPrefix}${displayLabel}`);

        // Interactive collapse / expand button on branch nodes (except root)
        if (!isRoot && hasOriginalChildren && originalNode) {
          const hiddenCount = getDescendantCount(originalNode);
          const toggleG = g
            .append('g')
            .attr('transform', `translate(${w - 14}, ${nodeHeight / 2})`)
            .attr('cursor', 'pointer')
            .on('click', (event: MouseEvent) => {
              event.stopPropagation();
              setCollapsedIds((prev) => {
                const next = new Set(prev);
                if (next.has(d.data.id)) next.delete(d.data.id);
                else next.add(d.data.id);
                return next;
              });
            });

          toggleG
            .append('circle')
            .attr('r', 10)
            .attr('fill', isCollapsed ? branchColor : theme.nodeBg)
            .attr('stroke', branchColor)
            .attr('stroke-width', 1.25);

          toggleG
            .append('text')
            .attr('text-anchor', 'middle')
            .attr('y', 3.5)
            .attr('font-size', '9.5px')
            .attr('font-weight', '700')
            .attr('font-family', '"JetBrains Mono", ui-monospace, monospace')
            .attr(
              'fill',
              isCollapsed ? (theme.isDark ? '#141118' : '#FFFFFF') : branchColor
            )
            .text(isCollapsed ? `+${hiddenCount}` : '−');
        }
      });

      // Compute tight bounding box and fit comfortably into the viewport
      const fitMindMap = () => {
        let minX = Infinity;
        let maxX = -Infinity;
        let minY = Infinity;
        let maxY = -Infinity;

        nodes.forEach((n) => {
          const w = nodeWidthByKind[n.data.kind] ?? 200;
          if (n.y < minX) minX = n.y;
          if (n.y + w > maxX) maxX = n.y + w;
          if (n.x - nodeHeight / 2 < minY) minY = n.x - nodeHeight / 2;
          if (n.x + nodeHeight / 2 > maxY) maxY = n.x + nodeHeight / 2;
        });

        const contentW = Math.max(240, maxX - minX);
        const contentH = Math.max(160, maxY - minY);
        const pad = 34;
        const scale = Math.min(
          1.05,
          Math.max(0.45, Math.min((width - pad * 2) / contentW, (height - pad * 2) / contentH))
        );
        const tx = pad - minX * scale + Math.max(0, (width - pad * 2 - contentW * scale) / 2);
        const ty = pad - minY * scale + Math.max(0, (height - pad * 2 - contentH * scale) / 2);

        const transform = d3.zoomIdentity.translate(tx, ty).scale(scale);
        if (transitionMs > 0) {
          svg.transition().duration(transitionMs).call(zoom.transform, transform);
        } else {
          svg.call(zoom.transform, transform);
        }
      };

      fitViewRef.current = fitMindMap;
      fitMindMap();

      return () => {
        svg.selectAll('*').remove();
      };
    }

    // ---------------------- LAYOUT 2: FORCE RELATIONSHIP GRAPH ----------------------
    const simNodes: SimNode[] = graph.relationNodes.map((n) => ({ ...n }));
    const nodeById = new Map(simNodes.map((n) => [n.id, n]));
    const simLinks: SimLink[] = graph.relationLinks
      .filter((l) => (showCrossLinksOnly ? l.kind === 'relation' || l.source === 'node_root' : true))
      .filter((l) => nodeById.has(l.source) && nodeById.has(l.target))
      .map((l) => ({
        id: l.id,
        source: l.source,
        target: l.target,
        kind: l.kind,
        reason: l.reason,
      }));

    // Build adjacency map for neighborhood highlight
    const neighbors = new Map<string, Set<string>>();
    simNodes.forEach((n) => neighbors.set(n.id, new Set([n.id])));
    simLinks.forEach((l) => {
      const s = typeof l.source === 'object' ? l.source.id : String(l.source);
      const t = typeof l.target === 'object' ? l.target.id : String(l.target);
      neighbors.get(s)?.add(t);
      neighbors.get(t)?.add(s);
    });

    const nodeRadius = (n: SimNode): number => {
      if (n.kind === 'root') return 26;
      if (n.kind === 'section') return 17;
      return Math.min(13, 9 + Math.min(4, n.degree));
    };

    const simulation = d3
      .forceSimulation<SimNode>(simNodes)
      .force(
        'link',
        d3
          .forceLink<SimNode, SimLink>(simLinks)
          .id((d) => d.id)
          .distance((d) => {
            if (d.kind === 'relation') return 135;
            const src = d.source as SimNode;
            return src.kind === 'root' ? 115 : 74;
          })
          .strength((d) => (d.kind === 'relation' ? 0.22 : 0.72))
      )
      .force(
        'charge',
        d3.forceManyBody<SimNode>().strength((d) => (d.kind === 'root' ? -520 : d.kind === 'section' ? -300 : -180))
      )
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force(
        'collide',
        d3.forceCollide<SimNode>().radius((d) => nodeRadius(d) + 34)
      );

    // Pre-tick synchronously so layout settles cleanly on frame 1
    for (let i = 0; i < 120; i += 1) {
      simulation.tick();
    }

    const linkLayer = gStage.append('g').attr('fill', 'none');
    const linkElements = linkLayer
      .selectAll<SVGPathElement, SimLink>('path')
      .data(simLinks)
      .join('path')
      .attr('stroke', (d) => (d.kind === 'relation' ? theme.crossLinkStroke : theme.linkStroke))
      .attr('stroke-width', (d) => (d.kind === 'relation' ? 1.8 : 1.3))
      .attr('stroke-dasharray', (d) => (d.kind === 'relation' ? '5 4' : null))
      .attr('stroke-opacity', (d) => (d.kind === 'relation' ? 0.85 : 0.65));

    const linkLabelLayer = gStage.append('g');
    const relationLinkLabels = linkLabelLayer
      .selectAll<SVGTextElement, SimLink>('text')
      .data(simLinks.filter((l) => l.kind === 'relation' && l.reason))
      .join('text')
      .attr('text-anchor', 'middle')
      .attr('font-size', '9.5px')
      .attr('font-family', '"JetBrains Mono", ui-monospace, monospace')
      .attr('fill', theme.accent)
      .attr('opacity', 0)
      .attr('pointer-events', 'none')
      .text((d) => d.reason ?? '');

    const nodeLayer = gStage.append('g');
    const nodeElements = nodeLayer
      .selectAll<SVGGElement, SimNode>('g')
      .data(simNodes)
      .join('g')
      .attr('cursor', 'grab');

    nodeElements
      .append('circle')
      .attr('r', (d) => nodeRadius(d))
      .attr('fill', (d) => {
        if (d.kind === 'root') return theme.accent;
        if (d.kind === 'section') {
          return theme.branchPalette[Math.max(0, d.sectionIndex) % theme.branchPalette.length];
        }
        return theme.nodeBg;
      })
      .attr('stroke', (d) => {
        if (d.id === selectedNodeId) return theme.accent;
        if (d.kind === 'root' || d.kind === 'section') return theme.nodeBg;
        return theme.branchPalette[Math.max(0, d.sectionIndex) % theme.branchPalette.length];
      })
      .attr('stroke-width', (d) => (d.id === selectedNodeId ? 3 : d.kind === 'concept' || d.kind === 'code' ? 2 : 2));

    // Clean label backdrop + text beneath each node
    nodeElements
      .append('text')
      .attr('text-anchor', 'middle')
      .attr('y', (d) => nodeRadius(d) + 14)
      .attr('font-size', (d) => (d.kind === 'root' ? '11.5px' : d.kind === 'section' ? '10.5px' : '10px'))
      .attr('font-weight', (d) => (d.kind === 'root' || d.kind === 'section' ? '600' : '500'))
      .attr('font-family', '"Plus Jakarta Sans", -apple-system, sans-serif')
      .attr('fill', theme.nodeText)
      .attr('paint-order', 'stroke')
      .attr('stroke', theme.canvasBg)
      .attr('stroke-width', 3.5)
      .attr('stroke-linejoin', 'round')
      .text((d) => d.label);

    const applyHighlight = (focusId: string | null) => {
      const activeId = focusId ?? (matchingNodeIds ? null : selectedNodeId);
      const connected = activeId ? neighbors.get(activeId) : null;

      nodeElements.attr('opacity', (d) => {
        if (matchingNodeIds) {
          return matchingNodeIds.has(d.id) || d.kind === 'root' ? 1 : 0.22;
        }
        if (!focusId && activeId === 'node_root') return 1;
        if (connected && connected.has(d.id)) return 1;
        return 0.25;
      });

      linkElements.attr('stroke-opacity', (l) => {
        const s = (l.source as SimNode).id;
        const t = (l.target as SimNode).id;
        if (matchingNodeIds) {
          return matchingNodeIds.has(s) || matchingNodeIds.has(t) ? 0.9 : 0.14;
        }
        if (!focusId && activeId === 'node_root') {
          return l.kind === 'relation' ? 0.8 : 0.55;
        }
        if (activeId && (s === activeId || t === activeId)) {
          return 0.95;
        }
        return 0.12;
      });

      relationLinkLabels.attr('opacity', (l) => {
        const s = (l.source as SimNode).id;
        const t = (l.target as SimNode).id;
        if (activeId && (s === activeId || t === activeId)) return 0.95;
        return 0;
      });
    };

    nodeElements
      .on('mouseenter', (_event, d) => applyHighlight(d.id))
      .on('mouseleave', () => applyHighlight(null))
      .on('click', (event: MouseEvent, d) => {
        event.stopPropagation();
        setSelectedNodeId(d.id);
      });

    // Drag interaction
    const dragBehavior = d3
      .drag<SVGGElement, SimNode>()
      .on('start', (event: d3.D3DragEvent<SVGGElement, SimNode, SimNode>, d) => {
        if (!event.active) simulation.alphaTarget(0.25).restart();
        d.fx = d.x;
        d.fy = d.y;
      })
      .on('drag', (event: d3.D3DragEvent<SVGGElement, SimNode, SimNode>, d) => {
        d.fx = event.x;
        d.fy = event.y;
      })
      .on('end', (event: d3.D3DragEvent<SVGGElement, SimNode, SimNode>, d) => {
        if (!event.active) simulation.alphaTarget(0);
        d.fx = null;
        d.fy = null;
      });

    nodeElements.call(dragBehavior);

    const renderPositions = () => {
      linkElements.attr('d', (d) => {
        const s = d.source as SimNode;
        const t = d.target as SimNode;
        const sx = s.x ?? 0;
        const sy = s.y ?? 0;
        const tx = t.x ?? 0;
        const ty = t.y ?? 0;
        if (d.kind === 'relation') {
          const dx = tx - sx;
          const dy = ty - sy;
          const dr = Math.hypot(dx, dy) * 1.15;
          return `M${sx},${sy}A${dr},${dr} 0 0,1 ${tx},${ty}`;
        }
        return `M${sx},${sy}L${tx},${ty}`;
      });

      relationLinkLabels
        .attr('x', (d) => (((d.source as SimNode).x ?? 0) + ((d.target as SimNode).x ?? 0)) / 2)
        .attr('y', (d) => (((d.source as SimNode).y ?? 0) + ((d.target as SimNode).y ?? 0)) / 2 - 6);

      nodeElements.attr('transform', (d) => `translate(${d.x ?? 0}, ${d.y ?? 0})`);
    };

    renderPositions();
    applyHighlight(null);
    simulation.on('tick', renderPositions);

    const fitNetwork = () => {
      let minX = Infinity;
      let maxX = -Infinity;
      let minY = Infinity;
      let maxY = -Infinity;

      simNodes.forEach((n) => {
        const x = n.x ?? width / 2;
        const y = n.y ?? height / 2;
        if (x - 56 < minX) minX = x - 56;
        if (x + 56 > maxX) maxX = x + 56;
        if (y - 36 < minY) minY = y - 36;
        if (y + 36 > maxY) maxY = y + 36;
      });

      const contentW = Math.max(240, maxX - minX);
      const contentH = Math.max(200, maxY - minY);
      const pad = 28;
      const scale = Math.min(
        1.08,
        Math.max(0.45, Math.min((width - pad * 2) / contentW, (height - pad * 2) / contentH))
      );
      const tx = pad - minX * scale + Math.max(0, (width - pad * 2 - contentW * scale) / 2);
      const ty = pad - minY * scale + Math.max(0, (height - pad * 2 - contentH * scale) / 2);
      const transform = d3.zoomIdentity.translate(tx, ty).scale(scale);
      if (transitionMs > 0) {
        svg.transition().duration(transitionMs).call(zoom.transform, transform);
      } else {
        svg.call(zoom.transform, transform);
      }
    };

    fitViewRef.current = fitNetwork;
    fitNetwork();

    return () => {
      simulation.stop();
      svg.selectAll('*').remove();
    };
  }, [
    layoutMode,
    graph,
    collapsedIds,
    selectedNodeId,
    matchingNodeIds,
    showCrossLinksOnly,
    theme,
    canvasSize,
  ]);

  const handleZoomBy = (factor: number) => {
    const svgEl = svgRef.current;
    const zoom = zoomBehaviorRef.current;
    if (!svgEl || !zoom) return;
    d3.select(svgEl).transition().duration(180).call(zoom.scaleBy, factor);
  };

  const handleResetView = () => {
    fitViewRef.current?.();
  };

  const handleExpandAll = () => {
    setCollapsedIds(new Set());
  };

  const handleCollapseBranches = () => {
    const next = new Set<string>();
    graph.root.children.forEach((sec) => {
      if (sec.children.length > 0) next.add(sec.id);
    });
    setCollapsedIds(next);
  };

  const handleCopySnippet = async (snippet: string) => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedCode(true);
      toast.success('Kod örneği kopyalandı');
      window.setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      toast('Kopyalama yapılamadı');
    }
  };

  return (
    <div className="space-y-4">
      {/* Visualization Controls Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-[#FCF9FB] border border-[#EFE7EC]">
        {/* Layout Mode Segmented Control */}
        <div className="flex items-center gap-1 p-1 rounded-lg bg-white border border-[#EFE7EC]">
          <button
            type="button"
            onClick={() => setLayoutMode('mindmap')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              layoutMode === 'mindmap'
                ? 'bg-[#F7EDF2] text-[#881337] font-semibold'
                : 'text-[#5E5262] hover:text-[#1F1622]'
            }`}
          >
            <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Zihin Haritası</span>
          </button>
          <button
            type="button"
            onClick={() => setLayoutMode('network')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              layoutMode === 'network'
                ? 'bg-[#F7EDF2] text-[#881337] font-semibold'
                : 'text-[#5E5262] hover:text-[#1F1622]'
            }`}
          >
            <Network className="w-3.5 h-3.5" aria-hidden="true" />
            <span>İlişki Şeması</span>
          </button>
        </div>

        {/* In-Graph Search Input */}
        <div className="relative flex-1 min-w-[180px] max-w-xs">
          <Search
            className="w-3.5 h-3.5 text-[#8C7A92] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={nodeQuery}
            onChange={(e) => setNodeQuery(e.target.value)}
            placeholder="Haritada kavram ara..."
            className="w-full pl-8 pr-3 h-8 rounded-lg bg-white border border-[#EFE7EC] text-xs text-[#1F1622] placeholder:text-[#8C7A92] focus:outline-none focus:border-[#9D174D]"
          />
        </div>

        {/* Canvas Utility Actions */}
        <div className="flex flex-wrap items-center gap-1.5">
          {layoutMode === 'mindmap' ? (
            <>
              <button
                type="button"
                onClick={handleExpandAll}
                title="Tüm dalları aç"
                className="inline-flex items-center gap-1 px-2.5 h-8 rounded-lg bg-white border border-[#EFE7EC] text-xs font-medium text-[#5E5262] hover:border-[#D4B8C7] hover:text-[#1F1622] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ChevronsUpDown className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Aç</span>
              </button>
              <button
                type="button"
                onClick={handleCollapseBranches}
                title="Dalları topla"
                className="inline-flex items-center gap-1 px-2.5 h-8 rounded-lg bg-white border border-[#EFE7EC] text-xs font-medium text-[#5E5262] hover:border-[#D4B8C7] hover:text-[#1F1622] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ChevronsDownUp className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Topla</span>
              </button>
            </>
          ) : (
            graph.crossLinkCount > 0 && (
              <button
                type="button"
                onClick={() => setShowCrossLinksOnly((v) => !v)}
                className={`inline-flex items-center gap-1 px-2.5 h-8 rounded-lg border text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  showCrossLinksOnly
                    ? 'bg-[#F7EDF2] border-[#9D174D] text-[#881337]'
                    : 'bg-white border-[#EFE7EC] text-[#5E5262] hover:border-[#D4B8C7]'
                }`}
              >
                <span>Çapraz İlişkiler ({graph.crossLinkCount})</span>
              </button>
            )
          )}

          <div className="flex items-center rounded-lg bg-white border border-[#EFE7EC] overflow-hidden">
            <button
              type="button"
              onClick={() => handleZoomBy(1.25)}
              aria-label="Yakınlaştır"
              title="Yakınlaştır"
              className="w-8 h-8 inline-flex items-center justify-center text-[#5E5262] hover:bg-[#FCF9FB] hover:text-[#1F1622] cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleZoomBy(0.8)}
              aria-label="Uzaklaştır"
              title="Uzaklaştır"
              className="w-8 h-8 inline-flex items-center justify-center text-[#5E5262] hover:bg-[#FCF9FB] hover:text-[#1F1622] border-l border-[#EFE7EC] cursor-pointer"
            >
              <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleResetView}
              aria-label="Ekrana sığdır"
              title="Ekrana sığdır"
              className="w-8 h-8 inline-flex items-center justify-center text-[#5E5262] hover:bg-[#FCF9FB] hover:text-[#1F1622] border-l border-[#EFE7EC] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleExpand}
            aria-label={isExpanded ? 'Daralt' : 'Tam genişlik'}
            title={isExpanded ? 'Normal görünüme dön' : 'Tam genişlikte incele'}
            className="inline-flex items-center gap-1 px-2.5 h-8 rounded-lg bg-white border border-[#EFE7EC] text-xs font-medium text-[#5E5262] hover:border-[#D4B8C7] hover:text-[#1F1622] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isExpanded ? (
              <>
                <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Daralt</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Genişlet</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Quiet Unboxed Structural Metadata & Legend Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[#6E6073]">
        <div className="flex flex-wrap items-center gap-2 tabular-nums">
          <span>{graph.sectionCount} ana bölüm</span>
          <span aria-hidden="true">·</span>
          <span>{graph.conceptCount} kavram</span>
          {graph.crossLinkCount > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span>{graph.crossLinkCount} bölümler arası ilişki</span>
            </>
          )}
          {matchingNodeIds && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[#9D174D]">{matchingNodeIds.size} eşleşme</span>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[11px]">
          {layoutMode === 'mindmap' ? (
            <span>Kaydırarak yakınlaştır, sürükleyerek gez, +/- ile dalları aç veya kapat.</span>
          ) : (
            <>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block w-4 border-t border-[#9A8DA3]" aria-hidden="true" />
                <span>Hiyerarşi</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="inline-block w-4 border-t border-dashed border-[#9D174D]"
                  aria-hidden="true"
                />
                <span>Çapraz Kavram İlişkisi</span>
              </span>
              <span>Düğümleri sürükleyebilirsin.</span>
            </>
          )}
        </div>
      </div>

      {/* Interactive D3 SVG Canvas */}
      <div
        ref={containerRef}
        className="w-full rounded-xl border border-[#EFE7EC] overflow-hidden select-none"
      >
        <svg
          ref={svgRef}
          width={canvasSize.width}
          height={canvasSize.height}
          role="img"
          aria-label={`${entry.title} — ${
            layoutMode === 'mindmap' ? 'Zihin Haritası' : 'Kavram İlişki Şeması'
          }`}
          className="block w-full"
        />
      </div>

      {/* Concept Detail Inspector Panel */}
      <div className="p-5 rounded-xl bg-[#FCF9FB] border border-[#EFE7EC] space-y-3.5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E6073]">
              <span className="font-medium text-[#9D174D]">{getKindLabel(selectedNode.kind)}</span>
              {selectedNode.kind !== 'root' && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{selectedNode.sectionTitle}</span>
                </>
              )}
            </div>
            <h3 className="font-display text-lg sm:text-xl font-semibold text-[#1F1622] leading-snug">
              {selectedNode.fullLabel}
            </h3>
          </div>

          <button
            type="button"
            onClick={() =>
              onSwitchToReader(
                selectedNode.kind === 'root' ? undefined : selectedNode.sectionTitle
              )
            }
            className="inline-flex items-center gap-1.5 px-3 h-8 rounded-lg bg-white border border-[#EFE7EC] text-xs font-medium text-[#5E5262] hover:border-[#9D174D] hover:text-[#881337] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Metinde Oku</span>
          </button>
        </div>

        <p className="text-xs sm:text-sm text-[#45384B] leading-[1.7]">{selectedNode.description}</p>

        {/* Attached Code Example if Present */}
        {selectedNode.codeSnippet && (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-[#6E6073]">
              <span className="font-medium">Kod / Şablon Örneği</span>
              <button
                type="button"
                onClick={() => void handleCopySnippet(selectedNode.codeSnippet ?? '')}
                className="inline-flex items-center gap-1 text-[#881337] hover:underline cursor-pointer"
              >
                {copiedCode ? (
                  <>
                    <Check className="w-3 h-3" aria-hidden="true" />
                    <span>Kopyalandı</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" aria-hidden="true" />
                    <span>Kopyala</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-3.5 rounded-lg bg-[#1F1622] border border-[#2D2231] overflow-x-auto font-mono text-xs leading-6 text-[#F5EDF7]">
              {selectedNode.codeSnippet}
            </pre>
          </div>
        )}

        {/* Child Concepts (when root or section is selected) */}
        {selectedNode.children.length > 0 && (
          <div className="pt-2.5 border-t border-[#EFE7EC] flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
            <span className="font-medium text-[#6E6073]">Alt Kavramlar:</span>
            {selectedNode.children.slice(0, 12).map((child) => (
              <button
                key={child.id}
                type="button"
                onClick={() => {
                  if (collapsedIds.has(selectedNode.id)) {
                    setCollapsedIds((prev) => {
                      const next = new Set(prev);
                      next.delete(selectedNode.id);
                      return next;
                    });
                  }
                  setSelectedNodeId(child.id);
                }}
                className="text-left text-[#881337] hover:underline underline-offset-4 cursor-pointer"
              >
                {child.label}
              </button>
            ))}
          </div>
        )}

        {/* Cross-Section Related Concepts */}
        {relatedNodesForSelected.length > 0 && (
          <div className="pt-2.5 border-t border-[#EFE7EC] flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
            <span className="font-medium text-[#6E6073]">İlişkili Kavramlar:</span>
            {relatedNodesForSelected.map(({ node, reason }) => (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedNodeId(node.id)}
                className="text-left text-[#881337] hover:underline underline-offset-4 cursor-pointer"
              >
                {node.label}
                {reason ? ` (${reason})` : ''}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
