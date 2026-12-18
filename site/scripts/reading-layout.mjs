// Reader-only repairs for legacy imports. Process complete prose blocks so
// no line break can cross a fenced listing or a disclosure boundary.
const sentences = new Intl.Segmenter('en', { granularity: 'sentence' });

function splitProse(p) {
  if (
    p.length <= 600 ||
    !/^(?:["“*]*[\p{L}]|\*\*\d+\.)/u.test(p) ||
    /^\s*(?:[#+|>\x60-]|\d+[.)] )/m.test(p) ||
    /\n[ \t]|<\/?\w+\b|\$\$|[{}];|\n\s*\|/.test(p)
  )
    return p;
  const pieces = [];
  let current = '';
  for (const { segment } of sentences.segment(p)) {
    if (
      current.length >= 130 &&
      (current.length + segment.length > 365 || current.length > 290) &&
      !/(?:Dr|Mr|Ms|Prof|Fig|e\.g|i\.e|vs)\.\s*$/i.test(current) &&
      !/^(?:\d+[.)] |[-#+>*] )/.test(segment) &&
      ['*', '\x60', '$'].every(
        (mark) =>
          current
            .replace(/\x60[^\x60]*\x60/g, '')
            .replaceAll('\\$', '')
            .split(mark).length %
            2 ===
          1,
      ) &&
      !/\[[^\]]*$/.test(current)
    ) {
      pieces.push(current.trimEnd());
      current = '';
    }
    current += segment;
  }
  return [...pieces, current].join('\n\n');
}

function reflow(block) {
  // Some diagrams and frame traces use spacing to align columns.
  if (
    /^(?:╔═+╗|┌[─┬]+┐|(?:Time|Ref) +\| [^\n]+\n-+\|)/.test(block) &&
    block.length > 540 &&
    !block.includes('\x60\x60\x60')
  )
    return '\x60\x60\x60text\n' + block + '\n\x60\x60\x60';
  if (block.length <= 600) return block;
  const spaced = block
    .replace(/\n(?=## |### |\*\*Answer:\*\* )/g, '\n\n')
    .replace(/^(#{2,4} [^\n]+)\n(?=\p{L})/gmu, '$1\n\n')
    .replace(/(?<=[,:;]) (?=\(\d{1,2}\) [A-Za-z*])/g, '\n\n')
    .replace(
      'CUDA is the programming model that powers all GPU-accelerated AI frameworks.',
      'CUDA lets developers run parallel computations on NVIDIA GPUs.',
    )
    .replace(/\n(?=(?:\*\*(?:Step \d+|Q\d+|A:|\d+\.|Problem Scenario:)|[📊📂🧩✅🏷]))/gu, '\n\n')
    .replace(/(?<=[.!?]) (?=(?:\(\d\)|\d\)|\*\*Pass \d+:) )/g, '\n\n');
  return spaced.split('\n\n').map(splitProse).join('\n\n');
}

const audited = new Set([
  'ai-engineering-placement--15-ai-evaluation-observability--02-llm-as-judge',
  'ai-engineering-placement--22-advanced-ai-agents--01-agent-fundamentals-harness',
  'ai-engineering-placement--22-advanced-ai-agents--02-context-engineering',
  'ai-engineering-placement--22-advanced-ai-agents--03-user-memory-knowledge-bases',
  'ai-engineering-placement--22-advanced-ai-agents--04-mcp-protocol-tools',
  'ai-engineering-placement--22-advanced-ai-agents--05-coding-agents',
  'ai-engineering-placement--22-advanced-ai-agents--06-agent-evaluation',
  'ai-engineering-placement--22-advanced-ai-agents--07-model-post-training',
  'ai-engineering-placement--22-advanced-ai-agents--08-agent-self-evolution',
  'ai-engineering-placement--22-advanced-ai-agents--09-multimodal-real-time-agents',
  'ai-engineering-placement--22-advanced-ai-agents--10-advanced-multi-agent-collaboration',
  'ai-engineering-placement--22-advanced-ai-agents--15-a2a-protocol',
  'ai-engineering-placement--23-trending-aiml-platforms--05-open-source-llm-landscape',
  'ai-engineering-placement--23-trending-aiml-platforms--06-model-selection-evaluation',
  'ai-engineering-placement--23-trending-aiml-platforms--07-fine-tuning-platforms',
  'ai-engineering-placement--24-statistics-mathematics--08-statistics-for-ml-practical',
  'ai-engineering-placement--26-ai-product-thinking--03-experiment-design-metrics',
  'ai-engineering-placement--26-ai-product-thinking--04-ai-product-metrics',
  'ai-engineering-placement--27-ai-infrastructure--01-gpu-architecture',
  'ai-engineering-placement--27-ai-infrastructure--02-cuda-programming',
  'ai-engineering-placement--27-ai-infrastructure--04-inference-serving',
  'ai-engineering-placement--27-ai-infrastructure--05-distributed-inference',
  'ai-engineering-placement--27-ai-infrastructure--07-knowledge-distillation',
  'ai-engineering-placement--27-ai-infrastructure--08-attention-kv-cache',
  'ai-engineering-placement--28-certifications--02-aws-ai-certifications',
  'ai-engineering-placement--28-certifications--03-google-cloud-ai',
  'ai-engineering-placement--29-research-reading--01-reading-research-papers',
  'ai-engineering-placement--29-research-reading--04-reproducing-papers',
  'ai-engineering-placement--31-mobile-ai--01-onnx-runtime-mobile',
  'ai-engineering-placement--31-mobile-ai--03-edge-ai-frameworks',
  'ai-engineering-placement--32-competitive-programming--03-contest-simulation',
  'ai-powered-learning--ch11-verification-anti-hallucination',
  'ai-powered-learning--ch12-capstone-ai-study-system',
  'artificial-intelligence--12-nlp',
  'artificial-intelligence--13-computer-vision',
  'artificial-intelligence--15-ethics-ai',
  'artificial-intelligence--17-modern-ai',
  'artificial-intelligence--18-ai-applications',
  'coding-problems--02-strings',
  'coding-problems--03-linked-lists',
  'coding-problems--08-greedy',
  'coding-problems--09-backtracking',
  'computer-networks--17-troubleshooting',
  'cyber-security--01-fundamentals',
  'cyber-security--08-forensics-ir',
  'cyber-security--09-grc',
  'data-structures--17-segment-tree',
  'database-management-systems--02-er-model',
  'discrete-mathematics--06-recurrence',
  'engineering-mathematics--02-calculus-i',
  'english-language--01-reading-comprehension',
  'english-language--05-descriptive-english',
  'gate-cs-preparation--02-theory-of-computation',
  'gate-cs-preparation--03-compiler-design',
  'gate-cs-preparation--07-operating-systems',
  'gate-cs-preparation--08-database-management-systems',
  'gate-cs-preparation--09-computer-networks',
  'gate-cs-preparation--11-computer-architecture',
  'gate-cs-preparation--15-mock-test-1',
  'gate-cs-preparation--16-mock-test-2',
  'gate-cs-preparation--31-gate-2017-solved',
  'gate-cs-preparation--32-gate-2016-solved',
  'geeta-darshan--15-purushottama-yoga',
  'government-pyqs--03-ibps-so-2022',
  'government-pyqs--06-ibps-so-2019',
  'interview-preparation--02-coding-problem-solving',
  'interview-preparation--15-company-microsoft-sde',
  'java--29-junit5',
  'java--66-interview-behavioral',
  'job-preparation--03-aptitude-test-preparation',
  'laravel--14-ai-sdk-media',
  'laravel--40-interview-finance',
  'laravel--45-interview-customer-service',
  'laravel--47-interview-legal',
  'laravel--48-interview-manufacturing',
  'laravel--51-interview-html',
  'modern-ai-engineering--12-capstone-customer-support-platform',
  'operating-systems--09-virtual-memory',
  'placement-preparation--01-resume-aptitude',
  'placement-preparation--07-company-wise-pyqs',
  'reasoning-ability--01-puzzles',
  'software-engineering--16-capstone',
  'system-design--05-partitioning-sharding',
  'vigyan-bhairav-tantra--abhyas-diary',
  'vigyan-bhairav-tantra--chapter-mindmaps',
]);

export function readingLayout(md, id) {
  if (!audited.has(id)) return md;
  if (id === 'placement-preparation--01-resume-aptitude') {
    md = md
      .replace(
        '**Q18.** If 7 × 3 = 28, 8 × 4 = 48, 9 × 5 = 72, then 6 × 2 = ?',
        '**Q18.** Define a custom operation a ◇ b = 2a(b − 1). For example, 7 ◇ 3 = 28 and 8 ◇ 4 = 48. What is 6 ◇ 2?',
      )
      .replace(
        /^\| 18 \| d\) 16 \| Pattern: a × b =[\s\S]*?^Answer: 12 \(a\)\n+(?=\| 19 \|)/m,
        '| 18 | a) 12 | Substitute a = 6 and b = 2. Twice 6 times (2 − 1) gives 12. |\n',
      );
  }
  const parts = md.split(/(^\x60{3,}[^\n]*\n[\s\S]*?^\x60{3,}[ \t]*$)/gm);
  return parts
    .map((part, i) => {
      if (i % 2) return part;
      // Legacy code fences lost two ticks during import.
      return part
        .replace(
          /^\x60(\typescript|typescript|sql|python|java|cpp)\n((?:(?!^\x60|^## |^<details)[\s\S])+?)^\x60$/gm,
          (_, language, code) =>
            '\x60\x60\x60' + language.replace(/^\t/, 't') + '\n' + code + '\x60\x60\x60',
        )
        .split(/(^\x60{3,}[^\n]*\n[\s\S]*?^\x60{3,}[ \t]*$|<details\b[^>]*>[\s\S]*?<\/details>)/gm)
        .map((text, j) =>
          j % 2
            ? text
            : text
                .replace(/^<summary>(.+)<\/summary>$/gm, (line, body, offset, all) =>
                  all.lastIndexOf('<details', offset) > all.lastIndexOf('</details>', offset)
                    ? line
                    : body + '\n',
                )
                .split(/\n{2,}/)
                .map(reflow)
                .join('\n\n'),
        )
        .join('');
    })
    .join('');
}
