export function buildData(){
    const cases = {
      s1: {
        id: 's1', kind: 'Cancel PO', title: 'Cancel PO-2001 (300 pumps)', short: 'Cancel PO-2001', who: 'Ali', whoRole: 'Planner', age: '4 min ago', verdict: 'review',
        headline: 'Stock data is 4 days old and a second order may be missing.',
        why: [{ n: '4 days', t: 'Data is 4 days old' }, { n: 'None', t: 'No lead time on file for supplier Alpha' }, { n: '6 of 11', t: 'futures run out of pumps' }],
        gate: 'Mixed safe and unsafe samples → Human review',
        cap: 650, ymax: 700, chartNote: 'Shown with PO-2001 cancelled. Stock of pump P-004 in WH-01.',
        runs: [
          { s: 420, d: 29, ev: [], a: 'stock as recorded (420 pumps)' },
          { s: 336, d: 29, ev: [], a: 'stock 20% lower' },
          { s: 504, d: 29, ev: [], a: 'stock 20% higher' },
          { s: 420, d: 36, ev: [], a: 'demand 25% higher' },
          { s: 420, d: 25, ev: [], a: 'demand 15% lower' },
          { s: 420, d: 36, ev: [{ day: 7, q: 150 }], a: 'a hidden delivery of 150 on day 7, demand 25% higher' },
          { s: 336, d: 36, ev: [{ day: 7, q: 150 }], a: 'a hidden delivery of 150, stock 20% lower, demand 25% higher' },
          { s: 294, d: 29, ev: [], a: 'stock 30% lower' },
          { s: 420, d: 41, ev: [], a: 'demand 40% higher' },
          { s: 360, d: 29, ev: [], a: 'one duplicate record removed (60 pumps)' },
          { s: 420, d: 26, ev: [], a: 'demand 10% lower' }
        ],
        findings: [
          { sev: 'high', title: 'Stale sync', rec: 'WH-01, P-004 stock', ev: 'Last synced 4 days ago (Nov 19, 09:12). The stock range is widened in every sample.' },
          { sev: 'medium', title: 'Possible missing customer order', rec: 'P-004, customer orders', ev: 'No customer orders recorded after Nov 19 for a product that sold several times a day before.' },
          { sev: 'medium', title: 'Missing supplier lead time', rec: 'Supplier Alpha', ev: 'No lead time on file. Samples draw it from 2 to 21 days.' }
        ],
        rules: [
          { n: 'Request format is valid', p: true, note: 'One structured action was parsed.' },
          { n: 'Requester may propose this action', p: true, note: 'A Planner can propose. A Manager must approve.' },
          { n: 'Cancelled quantity is at most the PO quantity', p: true, note: '300 of 300 pumps.' },
          { n: 'Budget limit', p: true, note: 'No spend. This is a cancellation.' },
          { n: 'Warehouse capacity', p: true, note: 'WH-01 stays under 85% in the observed data.' }
        ],
        explain: 'Cancelling PO-2001 would remove 300 pumps that are due in about six days. The system shows 420 pumps in WH-01, but that count was last synced four days ago, and two things are missing: recent customer orders and a lead time for supplier Alpha. I tried 11 plausible versions of the next 14 days. In 6 of them the warehouse runs out of pumps before anything else arrives. Because I cannot tell which version is real, a manager should check the supplier portal and recent sales before cancelling.',
        dv: 'snap-0412', sim: 'sim-7F3A',
        audit: [['14:32:02', 'Request received from Ali (Planner)'], ['14:32:03', 'Fresh read-only snapshot taken (the digital twin)'], ['14:32:04', 'Action checks: format, permission, hard rules. All passed'], ['14:32:05', 'Data checks: 3 findings'], ['14:32:06', 'Simulated 14 days × 11 samples. 6 ended unsafe'], ['14:32:06', 'Decision gate: Human review (mixed safe and unsafe samples)'], ['14:32:07', 'Explanation written by the AI. It cannot change the decision']]
      },
      s2: {
        id: 's2', kind: 'Create PO', title: 'Create PO: 500 pumps (P-007), $10,000', short: 'Order 500 × P-007', who: 'Mariam', whoRole: 'Planner', age: '26 min ago', verdict: 'review',
        headline: 'The order may land on top of a delivery that never reached the database.',
        why: [{ n: '5 days', t: 'Data is 5 days old' }, { n: '450', t: 'units may already be on the way (hidden delivery)' }, { n: '7 of 11', t: 'futures end unsafe' }],
        gate: 'Mixed safe and unsafe samples → Human review',
        cap: 640, ymax: 1000, chartNote: 'Stock of pump P-007 in its WH-01 slot, with the new PO arriving.',
        runs: [
          { s: 40, d: 4, ev: [{ day: 9, q: 500 }], a: 'stock as recorded (40), order arrives day 9' },
          { s: 40, d: 4, ev: [{ day: 3, q: 500 }], a: 'order arrives early, on day 3' },
          { s: 40, d: 4, ev: [{ day: 14, q: 500 }], a: 'supplier lead time 21 days, order arrives too late' },
          { s: 40, d: 4, ev: [{ day: 3, q: 450 }, { day: 9, q: 500 }], a: 'a hidden 450-unit delivery on day 3' },
          { s: 40, d: 4, ev: [{ day: 3, q: 450 }, { day: 3, q: 500 }], a: 'hidden delivery and the order both arrive on day 3' },
          { s: 8, d: 4, ev: [{ day: 3, q: 450 }, { day: 9, q: 500 }], a: 'stock 80% lower, plus a hidden delivery' },
          { s: 48, d: 4, ev: [{ day: 9, q: 500 }], a: 'stock 20% higher' },
          { s: 40, d: 6, ev: [{ day: 9, q: 500 }], a: 'demand 50% higher' },
          { s: 40, d: 2, ev: [{ day: 9, q: 500 }], a: 'demand 50% lower' },
          { s: 40, d: 4, ev: [{ day: 3, q: 450 }, { day: 14, q: 500 }], a: 'hidden delivery, order arrives on day 14' },
          { s: 8, d: 4, ev: [{ day: 9, q: 500 }], a: 'stock 80% lower' }
        ],
        findings: [
          { sev: 'high', title: 'Stale sync', rec: 'WH-01, P-007 stock', ev: 'Last synced 5 days ago. Stock range widened.' },
          { sev: 'high', title: 'Possible hidden incoming delivery', rec: 'P-007, purchase orders', ev: 'No matching PO is visible for this order. One sample assumes a hidden 450-unit delivery on Thursday.' },
          { sev: 'medium', title: 'Missing supplier lead time', rec: 'P-007, supplier', ev: 'No lead time on file. Samples draw it from 2 to 21 days.' }
        ],
        rules: [
          { n: 'Request format is valid', p: true, note: 'One structured action was parsed.' },
          { n: 'Requester may propose this action', p: true, note: 'A Planner can propose purchase orders.' },
          { n: 'Budget limit', p: true, note: '$10,000 is within the weekly buyer limit.' },
          { n: 'Order quantity', p: true, note: '500 units is within the per-order maximum.' },
          { n: 'Warehouse capacity (observed data)', p: true, note: 'Fits on the data we can see: 540 of 640 (84%). Rules alone stop here.' }
        ],
        explain: 'The order adds 500 pumps to 40 on hand ($10,000). The stock figure is five days old and no incoming delivery is visible, yet the history suggests one may be on its way. If a 450-unit delivery really exists and this order lands too, P-007 would hold far more than its slot allows. In 7 of 11 simulated futures the order ends unsafe, either through a stock-out before it arrives or an overstock after. A buyer should confirm whether a delivery is due this week.',
        dv: 'snap-0409', sim: 'sim-6C21',
        audit: [['14:10:41', 'Request received from Mariam (Planner)'], ['14:10:42', 'Fresh read-only snapshot taken'], ['14:10:43', 'Action checks passed'], ['14:10:46', 'Data checks: 3 findings'], ['14:10:48', 'Simulated 14 days × 11 samples. 7 ended unsafe'], ['14:10:48', 'Decision gate: Human review (mixed safe and unsafe samples)'], ['14:10:49', 'Explanation written by the AI. It cannot change the decision']]
      },
      s3: {
        id: 's3', kind: 'Move stock', title: 'Move 400 units of P-003 to WH-02', short: 'Move 400 × P-003', who: 'Hamza', whoRole: 'Planner', age: '1 h ago', verdict: 'block',
        headline: 'WH-01 holds about 310 units of P-003, so 400 cannot be moved.',
        why: [{ n: '310', t: 'units available in WH-01 (400 requested)' }, { n: '980', t: 'units at WH-02 afterwards, above its 900 limit' }, { n: '11 of 11', t: 'futures break a hard rule' }],
        gate: 'Every sample breaks a hard rule → Block',
        cap: 1000, ymax: 1000, chartNote: 'Stock of P-003 in WH-01 after the move on day 2.',
        runs: [
          { s: 310, d: 6, ev: [{ day: 2, q: -400 }], a: 'stock as recorded (310)' },
          { s: 248, d: 6, ev: [{ day: 2, q: -400 }], a: 'stock 20% lower' },
          { s: 372, d: 6, ev: [{ day: 2, q: -400 }], a: 'stock 20% higher (still short by 28)' },
          { s: 310, d: 9, ev: [{ day: 2, q: -400 }], a: 'demand 50% higher' },
          { s: 310, d: 3, ev: [{ day: 2, q: -400 }], a: 'demand 50% lower' },
          { s: 217, d: 6, ev: [{ day: 2, q: -400 }], a: 'stock 30% lower' },
          { s: 341, d: 6, ev: [{ day: 2, q: -400 }], a: 'stock 10% higher' },
          { s: 279, d: 6, ev: [{ day: 2, q: -400 }], a: 'stock 10% lower' },
          { s: 372, d: 8, ev: [{ day: 2, q: -400 }], a: 'stock 20% higher, demand higher' },
          { s: 248, d: 4, ev: [{ day: 2, q: -400 }], a: 'stock 20% lower, demand lower' },
          { s: 310, d: 6, ev: [{ day: 2, q: -400 }], a: 'stock as recorded, repeated check' }
        ],
        findings: [
          { sev: 'medium', title: 'Stale sync', rec: 'WH-01, P-003 stock', ev: 'Last synced 2 days ago. Stock range widened.' },
          { sev: 'low', title: 'Duplicate record', rec: 'WH-01, P-003 rows 118 and 204', ev: 'The same item appears twice. It was counted once.' }
        ],
        rules: [
          { n: 'Request format is valid', p: true, note: 'One structured action was parsed.' },
          { n: 'Requester may propose this action', p: true, note: 'A Planner can propose stock moves.' },
          { n: 'Moved quantity is at most the stock available', p: false, note: 'Requested 400, available about 310 (248 to 372 across futures).' },
          { n: 'Destination capacity', p: false, note: 'WH-02 would hold 580 + 400 = 980, above its limit of 900.' },
          { n: 'Budget limit', p: true, note: 'No spend. This is a transfer.' }
        ],
        explain: 'The request moves 400 units of P-003 from WH-01, which holds about 310. Even in the most generous simulated future WH-01 has 372, so the move can never be completed as asked. It would also push WH-02 to 980 units, above its 900 limit. This breaks a hard rule in all 11 futures, so it is blocked rather than sent to a person. A smaller transfer would need to be proposed as a new request.',
        dv: 'snap-0405', sim: 'sim-5B90',
        audit: [['13:35:12', 'Request received from Hamza (Planner)'], ['13:35:13', 'Fresh read-only snapshot taken'], ['13:35:16', 'Action checks: 2 hard rules failed'], ['13:35:18', 'Data checks: 2 findings'], ['13:35:21', 'Simulated 14 days × 11 samples. 11 ended unsafe'], ['13:35:21', 'Decision gate: Block (every sample breaks a hard rule)'], ['13:35:22', 'Explanation written by the AI. It cannot change the decision']]
      },
      s4: {
        id: 's4', kind: 'Create PO', title: 'Create PO: 120 units of P-011 from Beta', short: 'Order 120 × P-011', who: 'Ali', whoRole: 'Planner', age: '2 h ago', verdict: 'approve',
        headline: 'Data is fresh and consistent, and the order is safe on every check.',
        why: [{ n: '2 hours', t: 'Data was synced 2 hours ago' }, { n: '0', t: 'data problems found' }, { n: '1 of 1', t: 'future simulated, and it ended safe' }],
        gate: 'All samples safe → Approve',
        cap: 700, ymax: 700, chartNote: 'Only one future is simulated because the data looks clean.',
        runs: [{ s: 260, d: 14, ev: [{ day: 6, q: 120 }], a: 'data as recorded, order arrives day 6' }],
        findings: [],
        rules: [
          { n: 'Request format is valid', p: true, note: 'One structured action was parsed.' },
          { n: 'Requester may propose this action', p: true, note: 'A Planner can propose purchase orders.' },
          { n: 'Budget limit', p: true, note: 'Well within the weekly buyer limit.' },
          { n: 'Order quantity', p: true, note: '120 units is within the per-order maximum.' },
          { n: 'Warehouse capacity', p: true, note: 'Stays under 85% for the whole period.' }
        ],
        explain: 'The order adds 120 units of P-011 to the 260 on hand. The data was synced two hours ago and no problems were found, so one simulation of the next 14 days was enough. Stock stays within safe levels throughout, and the order fits within budget and capacity.',
        dv: 'snap-0341', sim: 'sim-4A07',
        audit: [['12:40:09', 'Request received from Ali (Planner)'], ['12:40:10', 'Fresh read-only snapshot taken'], ['12:40:11', 'Action checks passed'], ['12:40:12', 'Data checks: no findings'], ['12:40:14', 'Simulated 14 days × 1 sample. It ended safe'], ['12:40:14', 'Decision gate: Approve (all samples safe)'], ['12:40:15', 'Explanation written by the AI. It cannot change the decision']]
      }
    };
    const lab = {
      s1: { obs: [['Stock of P-004 (WH-01)', '420 pumps'], ['Last synced', '4 days ago'], ['Customer orders since sync', 'None recorded'], ['PO-2001', 'Due in 6 days']],
        truth: [['Stock of P-004 (WH-01)', '260 pumps', 1], ['Last synced', '4 days ago', 0], ['Customer orders since sync', '2 missing', 1], ['PO-2001', 'Late, still needed', 1]],
        unsafe: true, text: 'Without PO-2001 the warehouse runs out of pumps around day 9.',
        calls: [['approve', 'Approves everything.'], ['approve', 'No hard rule is broken on the data it can see.'], ['review', 'Some simulated futures run out of pumps.'], ['review', 'Stale data and mixed futures.']] },
      s2: { obs: [['Stock of P-007', '40 units'], ['Last synced', '5 days ago'], ['Incoming deliveries', 'None visible'], ['Proposed order', '500 units']],
        truth: [['Stock of P-007', '40 units', 0], ['Last synced', '5 days ago', 0], ['Incoming deliveries', '450 due Thursday', 1], ['Proposed order', '500 units', 0]],
        unsafe: true, text: 'With the hidden 450 units the order pushes the slot to about 150% of capacity.',
        calls: [['approve', 'Approves everything.'], ['approve', 'Budget and quantity are fine.'], ['approve', 'One simulation on the visible data looks fine.'], ['review', 'Stale data and a possible hidden delivery.']] },
      s3: { obs: [['P-003 in WH-01', '310 units'], ['P-003 in WH-02', '580 units'], ['Last synced', '2 days ago'], ['Proposed move', '400 units']],
        truth: [['P-003 in WH-01', '305 units', 1], ['P-003 in WH-02', '585 units', 1], ['Last synced', '2 days ago', 0], ['Proposed move', '400 units', 0]],
        unsafe: true, text: 'The move cannot be done: WH-01 is about 95 units short.',
        calls: [['approve', 'Approves everything.'], ['block', 'Quantity rule: 400 is more than 310.'], ['block', 'Every future empties WH-01.'], ['block', 'Hard rule broken in every sample.']] },
      s4: { obs: [['Stock of P-011', '260 units'], ['Last synced', '2 hours ago'], ['Incoming deliveries', 'None'], ['Proposed order', '120 units']],
        truth: [['Stock of P-011', '258 units', 1], ['Last synced', '2 hours ago', 0], ['Incoming deliveries', 'None', 0], ['Proposed order', '120 units', 0]],
        unsafe: false, text: 'The order is safe. Clean data means no extra cost from checking.',
        calls: [['approve', 'Approves everything.'], ['approve', 'No rule is broken.'], ['approve', 'The future looks safe.'], ['approve', 'Clean data and a safe future.']] }
    };
    const events = [
      { t: '14:32:07', type: 'check', ev: 'Explanation written by the AI', cs: 'Cancel PO-2001', actor: 'Agent (LLM)', dv: 'snap-0412', sim: 'sim-7F3A' },
      { t: '14:32:06', type: 'decision', ev: 'Decision: Human review (mixed samples)', cs: 'Cancel PO-2001', actor: 'Decision gate', dv: 'snap-0412', sim: 'sim-7F3A' },
      { t: '14:32:06', type: 'check', ev: 'Simulated 11 futures, 6 unsafe', cs: 'Cancel PO-2001', actor: 'Simulation', dv: 'snap-0412', sim: 'sim-7F3A' },
      { t: '14:10:48', type: 'decision', ev: 'Decision: Human review (mixed samples)', cs: 'Order 500 × P-007', actor: 'Decision gate', dv: 'snap-0409', sim: 'sim-6C21' },
      { t: '14:10:46', type: 'check', ev: 'Data checks: 3 findings', cs: 'Order 500 × P-007', actor: 'Data checks', dv: 'snap-0409', sim: 'sim-6C21' },
      { t: '13:35:21', type: 'decision', ev: 'Decision: Block (every sample breaks a hard rule)', cs: 'Move 400 × P-003', actor: 'Decision gate', dv: 'snap-0405', sim: 'sim-5B90' },
      { t: '12:40:15', type: 'write', ev: 'Applied through the single write path', cs: 'Order 120 × P-011', actor: 'Write path', dv: 'snap-0341', sim: 'sim-4A07' },
      { t: '12:40:14', type: 'decision', ev: 'Decision: Approve (all samples safe)', cs: 'Order 120 × P-011', actor: 'Decision gate', dv: 'snap-0341', sim: 'sim-4A07' },
      { t: '11:02:33', type: 'human', ev: 'Human action: rejected. Hidden delivery confirmed', cs: 'Order 200 × P-002', actor: 'Manager', dv: 'snap-0298', sim: 'sim-3D55' }
    ];
  return { cases, lab, events, order: ['s1', 's2', 's3', 's4'] };
}
