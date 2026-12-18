// Corrections for the reader edition. Keep question numbers stable for bookmarks.
const solutions = [
  'B. A five-cycle needs a third color because alternating two colors gives both ends of the closing edge the same color. Use red, blue, red, blue, green.',
  'B. A binary heap keeps its highest-priority item at the root. Insertion and extraction each take logarithmic time.',
  'B. SSTF can repeatedly favor nearby requests while a distant request waits indefinitely.',
  'B. ICMP reports network problems such as an unreachable destination or an expired time to live.',
  'A. The shared B values are 2 and 4. Each matches once, giving two tuples. The value 7 has no partner.',
  'A. A rejecting start state with a sink recognizes the empty language. An accepting start state that rejects after any input recognizes just the empty string.',
  'B. LR parsers reduce completed handles from the bottom up. A left-recursive production need not trigger a recursive call before consuming input.',
  'B. Two select bits encode four possibilities, from 00 to 11.',
  'A. An immediate operand is the literal value encoded in the instruction.',
  'B. A max-heap keeps the largest key at the root, so reading the maximum takes constant time.',
  'A. Under FIFO page replacement, adding frames can increase page faults on the same reference string.',
  'A. With n sequence bits there are 2ⁿ values. Leaving one value outside the sender window prevents confusion after wraparound.',
  'D. The tables share BD. Since B determines C, BD determines all of BCD, making the join lossless. ABD preserves A to D and BCD preserves B to C.',
  'B. The grammar S → 0S11 or ε generates the language. Pumping a nonempty block of leading zeros alone breaks the required two-to-one ratio, ruling out regularity.',
  'A. The rule computes the parent value from child values. Information travels up the parse tree.',
  'C. Tying the two NAND inputs together gives NOT. Inverting a NAND output gives AND. These operations suffice to build any Boolean function.',
  'A. There are 2²⁴ distinct word addresses. At four bytes per word the capacity is 64 MiB.',
  'B. Inserting sorted keys into an ordinary unbalanced BST can form a chain with n minus one edges.',
  'B. A buddy allocator splits larger memory blocks into equal halves and merges free buddies when possible.',
  'A. Start with X and repeatedly add attributes determined by those already present. Stop when nothing new can be added.',
  'C. IP delivers independent datagrams at the network layer. UDP is a transport protocol.',
  'D. Each tree shape has one labeling with that sorted inorder traversal. The seventh Catalan number is C(14,7) divided by 8, giving 3432 divided by 8, or 429.',
  'C. Convert 10 ms to 10,000,000 ns. A fault probability of 0.0001 adds about 1,000 ns per access to the usual 100 ns.',
  'A. Eight bits at 4,000 bits per second take 2 ms. Ignoring ACK transmission time, a cycle takes 2 + 25 + 25 = 52 ms. Utilization is 2/52, about 3.85%.',
  'D. Both serial schedules preserve the sum of A and B. In C both transactions can read stale values and overwrite each other’s changes.',
  'C. A linear-bounded machine can mark matching triples of symbols in the input. A single context-free stack cannot enforce all three equal counts for arbitrary n.',
  'A. Each alternative for S begins with a terminal, either a or b. The nullable A occurs after b and cannot remove that terminal.',
  'A. The first and third terms combine to A. Then A OR (NOT A AND B) simplifies to A OR B.',
  'B. Two billion cycles per second divided by four cycles per instruction gives 500 million instructions per second.',
  'A. Start at (1,4). The first iteration gives (3,7), the second gives (5,12). The condition now fails.',
  'A. A full trip crosses 100 links. The propagation delay alone is 100 × 5 microseconds, or 0.5 ms. Token holding time affects waiting time separately.',
];

export function correctMock(md, id) {
  if (id === 'gate-cs-preparation--15-mock-test-1') {
    return md
      .replace('(B) {A}, {BC}, {D}', '(B) {AC}, {BC}, {CD}')
      .replace(
        /^\*\*Q44:\*\* A -> B, BC -> D, D -> A\.[\s\S]*?(?=^\*\*Q45:\*\*)/m,
        '**Q44:** B. Every candidate key must contain C because no dependency produces C. C alone cannot determine another attribute.\n\n' +
          '- AC gives B through A, then D through BC.\n- BC gives D, then A through D.\n- CD gives A through D, then B through A.\n\n' +
          'Each pair is minimal. Any larger set containing C includes one of those pairs, so the complete list is AC, BC and CD.\n\n',
      );
  }
  if (id !== 'gate-cs-preparation--21-mock-test-7') return md;
  return md
    .replace('Identify the correct sentence:', 'Identify the correct present continuous sentence:')
    .replace(
      /All squares are rectangles\. Some rectangles are not polygons\. No squares overlap circles\.[\s\S]*?\(D\) All rectangles are not circles\./,
      'Every red card is numbered. Some blue cards are unnumbered. Which conclusion must follow?\n\n(A) All blue cards are red.\n(B) Every numbered card is red.\n(C) Some blue cards are not red.\n(D) No blue card is numbered.',
    )
    .replace(
      /^\*\*Q5:\*\* Since all squares.*$/m,
      '**Q5:** C. Pick an unnumbered blue card. It cannot be red because every red card has a number.',
    )
    .replace('His profit % is:', 'His profit percentage rounded to the nearest whole percent is:')
    .replace('| 9 | C | 20 |', '| 9 | B | 20 |')
    .replace(
      /^\*\*Q9:\*\* Let CP[\s\S]*?(?=^\*\*Q10:\*\*)/m,
      '**Q9:** B. If a kilogram costs 100, the dealer pays 95 for 950 g but charges 130 × 0.9 = 117. The profit is 22 on a cost of 95, or 23.16% before rounding.\n\n',
    )
    .replace(
      'window size in Go-Back-N ARQ?',
      'sender window size in Go-Back-N ARQ with n-bit sequence numbers?',
    )
    .replace('R2(ACD) with FDs A→B, C→D', 'R2(ACD) with FDs A→B, B→D')
    .replace('R2(ADE) with FDs A→BC, D→E', 'R2(ADE) with FDs A→BC, B→E')
    .replace('The value 5 in the grammar rule', 'The parent value computed by the grammar rule')
    .replace('A → cA | Îµ', 'A → cA | ε')
    .replace('| 48 | B |', '| 48 | A |')
    .replace(
      'Which interleaving preserves consistency?',
      'Which choices guarantee that the sum of A and B is preserved?',
    )
    .replace(/then writes\s+\(D\) All of the above/, 'then writes\n(D) Both A and B only')
    .replace('(A) 5, 13', '(A) 5, 12')
    .replace('| 54 | B |', '| 54 | A |')
    .replace(
      'Total ring latency is:',
      'Ignoring station processing and holding time, the propagation delay around the ring is:',
    )
    .replace(
      /^Wait, Catalan\(7\) = 429[\s\S]*?(?=^## Summary)/m,
      solutions.map((text, i) => '**Q' + (25 + i) + ':** ' + text).join('\n\n') + '\n\n',
    );
}
