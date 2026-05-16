const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  HeadingLevel, AlignmentType, BorderStyle, WidthType, ShadingType,
  VerticalAlign, Header, PageNumber, NumberFormat, UnderlineType
} = require('docx');
const fs = require('fs');

const BRAND = '#4F46E5';
const LIGHT = '#EEF2FF';

const h1 = (text) => new Paragraph({
  text,
  heading: HeadingLevel.HEADING_1,
  spacing: { before: 400, after: 160 },
  border: { bottom: { color: '4F46E5', size: 8, style: BorderStyle.SINGLE, space: 6 } }
});

const h2 = (text) => new Paragraph({
  text,
  heading: HeadingLevel.HEADING_2,
  spacing: { before: 280, after: 120 },
});

const h3 = (text) => new Paragraph({
  text,
  heading: HeadingLevel.HEADING_3,
  spacing: { before: 200, after: 80 },
});

const p = (text, opts = {}) => new Paragraph({
  children: [new TextRun({ text, size: 22, font: 'Calibri', ...opts })],
  spacing: { after: 120, line: 276 },
});

const bullet = (text, bold_prefix = '') => new Paragraph({
  children: [
    bold_prefix ? new TextRun({ text: bold_prefix, bold: true, size: 22, font: 'Calibri' }) : null,
    new TextRun({ text: bold_prefix ? text : text, size: 22, font: 'Calibri' }),
  ].filter(Boolean),
  bullet: { level: 0 },
  spacing: { after: 80 },
});

const tag = (text, color = '4F46E5', bg = 'EEF2FF') => new TextRun({
  text: `  ${text}  `,
  bold: true,
  size: 18,
  font: 'Calibri',
  color,
  shading: { type: ShadingType.SOLID, color: bg, fill: bg },
});

const divider = () => new Paragraph({
  border: { bottom: { color: 'E5E7EB', size: 4, style: BorderStyle.SINGLE, space: 4 } },
  spacing: { before: 160, after: 160 },
  text: '',
});

const featureTable = (rows) => new Table({
  width: { size: 100, type: WidthType.PERCENTAGE },
  rows: [
    new TableRow({
      tableHeader: true,
      children: ['#', 'Feature', 'What judge sees', 'UGF?', 'Day'].map(h =>
        new TableCell({
          children: [new Paragraph({ children: [new TextRun({ text: h, bold: true, size: 20, font: 'Calibri', color: 'FFFFFF' })], alignment: AlignmentType.CENTER })],
          shading: { type: ShadingType.SOLID, color: '4F46E5', fill: '4F46E5' },
          verticalAlign: VerticalAlign.CENTER,
          margins: { top: 80, bottom: 80, left: 100, right: 100 },
        })
      ),
    }),
    ...rows.map((r, i) =>
      new TableRow({
        children: r.map((cell, ci) =>
          new TableCell({
            children: [new Paragraph({ children: [new TextRun({ text: cell, size: 20, font: 'Calibri', bold: ci === 1 })], alignment: ci === 0 || ci === 3 || ci === 4 ? AlignmentType.CENTER : AlignmentType.LEFT })],
            shading: { type: ShadingType.SOLID, color: i % 2 === 0 ? 'F9FAFB' : 'FFFFFF', fill: i % 2 === 0 ? 'F9FAFB' : 'FFFFFF' },
            verticalAlign: VerticalAlign.CENTER,
            margins: { top: 60, bottom: 60, left: 100, right: 100 },
          })
        ),
      })
    ),
  ],
  borders: {
    top: { style: BorderStyle.SINGLE, size: 4, color: 'E5E7EB' },
    bottom: { style: BorderStyle.SINGLE, size: 4, color: 'E5E7EB' },
    left: { style: BorderStyle.SINGLE, size: 4, color: 'E5E7EB' },
    right: { style: BorderStyle.SINGLE, size: 4, color: 'E5E7EB' },
    insideH: { style: BorderStyle.SINGLE, size: 2, color: 'E5E7EB' },
    insideV: { style: BorderStyle.SINGLE, size: 2, color: 'E5E7EB' },
  },
});

const stackTable = (rows) => new Table({
  width: { size: 100, type: WidthType.PERCENTAGE },
  rows: [
    new TableRow({
      tableHeader: true,
      children: ['Layer', 'Technology', 'Cost', 'Why this choice'].map(h =>
        new TableCell({
          children: [new Paragraph({ children: [new TextRun({ text: h, bold: true, size: 20, font: 'Calibri', color: 'FFFFFF' })], alignment: AlignmentType.LEFT })],
          shading: { type: ShadingType.SOLID, color: '4F46E5', fill: '4F46E5' },
          margins: { top: 80, bottom: 80, left: 120, right: 80 },
        })
      ),
    }),
    ...rows.map((r, i) =>
      new TableRow({
        children: r.map((cell, ci) =>
          new TableCell({
            children: [new Paragraph({ children: [new TextRun({ text: cell, size: 20, font: 'Calibri', color: ci === 2 ? '059669' : '111827', bold: ci === 2 })], alignment: AlignmentType.LEFT })],
            shading: { type: ShadingType.SOLID, color: i % 2 === 0 ? 'F9FAFB' : 'FFFFFF', fill: i % 2 === 0 ? 'F9FAFB' : 'FFFFFF' },
            margins: { top: 60, bottom: 60, left: 120, right: 80 },
          })
        ),
      })
    ),
  ],
  borders: {
    top: { style: BorderStyle.SINGLE, size: 4, color: 'E5E7EB' },
    bottom: { style: BorderStyle.SINGLE, size: 4, color: 'E5E7EB' },
    left: { style: BorderStyle.SINGLE, size: 4, color: 'E5E7EB' },
    right: { style: BorderStyle.SINGLE, size: 4, color: 'E5E7EB' },
    insideH: { style: BorderStyle.SINGLE, size: 2, color: 'E5E7EB' },
    insideV: { style: BorderStyle.SINGLE, size: 2, color: 'E5E7EB' },
  },
});

const journeyStep = (num, actor, action, detail, onchain = false) => [
  new Paragraph({
    children: [
      new TextRun({ text: `Step ${num}  `, bold: true, size: 22, font: 'Calibri', color: '4F46E5' }),
      new TextRun({ text: `[${actor}]  `, bold: true, size: 22, font: 'Calibri', color: '6B7280' }),
      new TextRun({ text: action, bold: true, size: 22, font: 'Calibri' }),
      onchain ? new TextRun({ text: '  ⬡ on-chain', size: 18, font: 'Calibri', color: '059669', bold: true }) : null,
    ].filter(Boolean),
    spacing: { before: 160, after: 60 },
  }),
  new Paragraph({
    children: [new TextRun({ text: detail, size: 21, font: 'Calibri', color: '374151' })],
    spacing: { after: 120 },
    indent: { left: 360 },
  }),
];

const doc = new Document({
  numbering: {
    config: [{
      reference: 'bullet-list',
      levels: [{ level: 0, format: 'bullet', text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 360, hanging: 260 } } } }]
    }]
  },
  styles: {
    paragraphStyles: [
      { id: 'Heading1', name: 'Heading 1', run: { size: 36, bold: true, color: '111827', font: 'Calibri' }, paragraph: { spacing: { before: 400, after: 160 } } },
      { id: 'Heading2', name: 'Heading 2', run: { size: 28, bold: true, color: '1E1B4B', font: 'Calibri' }, paragraph: { spacing: { before: 280, after: 120 } } },
      { id: 'Heading3', name: 'Heading 3', run: { size: 24, bold: true, color: '4F46E5', font: 'Calibri' }, paragraph: { spacing: { before: 200, after: 80 } } },
    ]
  },
  sections: [{
    properties: { page: { margin: { top: 1000, bottom: 1000, left: 1100, right: 1100 } } },
    headers: {
      default: new Header({
        children: [new Paragraph({
          children: [
            new TextRun({ text: 'GigChain', bold: true, size: 18, font: 'Calibri', color: '4F46E5' }),
            new TextRun({ text: '  —  Product Requirements Document  —  Hackathon Edition', size: 18, font: 'Calibri', color: '9CA3AF' }),
          ],
          border: { bottom: { color: 'E5E7EB', size: 4, style: BorderStyle.SINGLE, space: 4 } },
          spacing: { after: 0 },
        })]
      })
    },
    children: [

      // ── COVER ──
      new Paragraph({ text: '', spacing: { after: 400 } }),
      new Paragraph({
        children: [new TextRun({ text: 'GigChain', bold: true, size: 72, font: 'Calibri', color: '4F46E5' })],
        alignment: AlignmentType.CENTER,
        spacing: { after: 120 },
      }),
      new Paragraph({
        children: [new TextRun({ text: 'Gasless Freelance Micro-Payment Platform', size: 32, font: 'Calibri', color: '6B7280' })],
        alignment: AlignmentType.CENTER,
        spacing: { after: 80 },
      }),
      new Paragraph({
        children: [new TextRun({ text: 'Built on Base Sepolia  ·  Powered by UGF  ·  Hackathon PRD v1.0', size: 22, font: 'Calibri', color: '9CA3AF' })],
        alignment: AlignmentType.CENTER,
        spacing: { after: 600 },
      }),

      // pitch box
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [new TableRow({ children: [new TableCell({
          children: [
            new Paragraph({ children: [new TextRun({ text: '"GigChain is Fiverr — but every payment is on-chain and gas is completely invisible to the user."', italics: true, size: 24, font: 'Calibri', color: '1E1B4B' })], alignment: AlignmentType.CENTER, spacing: { after: 80 } }),
            new Paragraph({ children: [new TextRun({ text: 'Freelancers post gigs. Clients pay. Payments lock in escrow. Work gets done. Payment releases. All gasless. All on-chain.', size: 22, font: 'Calibri', color: '374151' })], alignment: AlignmentType.CENTER }),
          ],
          shading: { type: ShadingType.SOLID, color: 'EEF2FF', fill: 'EEF2FF' },
          margins: { top: 200, bottom: 200, left: 300, right: 300 },
        })]})],
        borders: { top: { style: BorderStyle.SINGLE, size: 8, color: '4F46E5' }, bottom: { style: BorderStyle.SINGLE, size: 8, color: '4F46E5' }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE }, insideH: { style: BorderStyle.NONE }, insideV: { style: BorderStyle.NONE } },
      }),

      divider(),

      // ── SECTION 1 ──
      h1('1. Problem Statement'),
      p('Freelancers and clients on the internet face two unsolved problems simultaneously:'),
      bullet('Payment platforms like Fiverr take 20% commission and hold funds for weeks.'),
      bullet('Web3 alternatives exist but require both parties to hold ETH for gas — immediately killing adoption.'),
      bullet('There is no platform where a freelancer can post a gig, receive a payment locked in trustless escrow, and get paid instantly on job completion — without either party ever needing to think about gas fees.'),
      new Paragraph({ text: '', spacing: { after: 80 } }),
      p('GigChain solves all three: trustless escrow, instant settlement, and zero gas friction via UGF.'),

      divider(),

      // ── SECTION 2 ──
      h1('2. Hackathon PS Alignment'),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          ['PS Requirement', 'GigChain Implementation'],
          ['Build on Base Sepolia', 'All contracts deployed on Base Sepolia testnet'],
          ['Use UGF for gasless transactions', 'Post gig, lock escrow, release payment — all 3 use UGF'],
          ['Real and useful on-chain action', 'Freelance payment escrow — real economic utility'],
          ['No ETH required for users', 'Users pay with Mock USD via UGF — zero ETH needed'],
          ['Beginner-friendly dApp', 'No blockchain jargon in UI. Works like any web app.'],
          ['Track: Payments + Minting', 'Escrow = payments. Receipt NFT on completion = minting.'],
        ].map((r, i) => new TableRow({
          tableHeader: i === 0,
          children: r.map(cell => new TableCell({
            children: [new Paragraph({ children: [new TextRun({ text: cell, size: 20, font: 'Calibri', bold: i === 0, color: i === 0 ? 'FFFFFF' : '111827' })], alignment: AlignmentType.LEFT })],
            shading: { type: ShadingType.SOLID, color: i === 0 ? '4F46E5' : (i % 2 === 0 ? 'F9FAFB' : 'FFFFFF'), fill: i === 0 ? '4F46E5' : (i % 2 === 0 ? 'F9FAFB' : 'FFFFFF') },
            margins: { top: 80, bottom: 80, left: 120, right: 80 },
          })),
        })),
        borders: { top: { style: BorderStyle.SINGLE, size: 4, color: 'E5E7EB' }, bottom: { style: BorderStyle.SINGLE, size: 4, color: 'E5E7EB' }, left: { style: BorderStyle.SINGLE, size: 4, color: 'E5E7EB' }, right: { style: BorderStyle.SINGLE, size: 4, color: 'E5E7EB' }, insideH: { style: BorderStyle.SINGLE, size: 2, color: 'E5E7EB' }, insideV: { style: BorderStyle.SINGLE, size: 2, color: 'E5E7EB' } },
      }),

      divider(),

      // ── SECTION 3 ──
      h1('3. Core Features'),
      featureTable([
        ['F1', 'Gig Marketplace', 'Browse live gigs — category filter, search, price', '—', '1'],
        ['F2', 'Post a Gig', 'Freelancer posts gig — minted on-chain via UGF', '✓', '1'],
        ['F3', 'AI Description Writer', 'Type 5 words → Gemini writes full gig description', '—', '1'],
        ['F4', 'Lock Payment in Escrow', 'Client pays — Mock USD locked in smart contract via UGF', '✓', '1'],
        ['F5', 'Release Payment', 'Client releases — funds transfer to freelancer via UGF', '✓', '2'],
        ['F6', 'Receipt NFT', 'Completion mints a receipt NFT to both parties', '✓', '2'],
        ['F7', 'Freelancer Profile', 'Public profile — gigs completed, earned, on-chain history', '—', '2'],
        ['F8', 'Live Activity Feed', 'Real-time feed of all on-chain events on the platform', '—', '2'],
      ]),

      divider(),

      // ── SECTION 4 ──
      h1('4. User Journey — As a Freelancer'),
      h3('Sarah is a designer who wants to offer a logo design gig.'),
      ...journeyStep(1, 'FREELANCER', 'Opens GigChain and connects wallet', 'Sarah visits gigchain.app. She sees the marketplace with existing gigs. She clicks "Connect Wallet" — MetaMask popup appears, she approves. Her wallet address appears in the top-right. Done. No chain switching, no ETH needed.'),
      ...journeyStep(2, 'FREELANCER', 'Clicks "Post a Gig"', 'She clicks the Post Gig button on the dashboard. A clean form appears: title, category, description, price in Mock USD, and delivery time.'),
      ...journeyStep(3, 'FREELANCER', 'Uses AI to write her description', 'She types "logo design modern minimal startup" in the description box and clicks the AI button. Gemini generates a full professional description in 3 seconds. She reads it, likes it, clicks "Use this." Done.'),
      ...journeyStep(4, 'FREELANCER', 'Posts the gig — gaslessly on-chain', 'She sets price at $50 Mock USD and clicks Post Gig. A small "Confirming on-chain..." spinner runs for 2 seconds. Her gig appears on the marketplace. No MetaMask popup. No ETH deducted. UGF handled everything invisibly.', true),

      h1('5. User Journey — As a Client'),
      h3('Raj is a startup founder who needs a logo. He finds Sarah\'s gig.'),
      ...journeyStep(1, 'CLIENT', 'Browses the marketplace', 'Raj visits GigChain. He sees a grid of gigs — he filters by "Design" and finds Sarah\'s logo gig at $50. He reads the description, checks her profile (2 completed gigs, 5-star rating), and clicks "Hire".'),
      ...journeyStep(2, 'CLIENT', 'Locks payment in escrow — gaslessly', 'A confirmation screen shows: "Lock $50 in escrow for Sarah\'s logo design." Raj clicks Confirm. UGF executes the transaction — $50 Mock USD moves into the smart contract escrow. Sarah gets a notification: "Payment secured — start working!" No ETH touched by either party.', true),
      ...journeyStep(3, 'CLIENT', 'Receives the work and releases payment', 'Sarah delivers the logo. Raj reviews it. He clicks "Release Payment." UGF transfers the $50 from escrow to Sarah\'s wallet. Both parties receive a Receipt NFT minted to their wallets as permanent proof the job was completed.', true),
      ...journeyStep(4, 'CLIENT', 'Views the on-chain proof', 'Raj can visit his profile and see the receipt: gig title, amount, date, transaction hash on Base Sepolia. It\'s permanent, immutable, and verifiable by anyone.'),

      divider(),

      // ── SECTION 6 ──
      h1('6. Smart Contract Design'),
      h3('GigChain.sol — minimal, auditable, does one thing'),
      new Paragraph({
        children: [new TextRun({ text: [
          'struct Gig { address freelancer; uint256 price; string metadataURI; bool active; }',
          '',
          'struct Order { address client; address freelancer; uint256 amount;',
          '               uint8 status; }  // 0=active 1=completed 2=disputed',
          '',
          'function postGig(string memory metadataURI, uint256 price) → gigId',
          'function lockPayment(uint256 gigId) payable → orderId   // escrow',
          'function releasePayment(uint256 orderId)                 // client releases',
          'function raiseDispute(uint256 orderId)                   // flag issue',
        ].join('\n'), size: 18, font: 'Courier New', color: '1E1B4B' })],
        shading: { type: ShadingType.SOLID, color: 'F3F4F6', fill: 'F3F4F6' },
        spacing: { before: 120, after: 160 },
        indent: { left: 200 },
        border: { left: { color: '4F46E5', size: 12, style: BorderStyle.SINGLE, space: 8 } },
      }),
      p('Keep the contract under 100 lines. No AI logic on-chain. No complex reputation math. Just gig storage, escrow, and payment release. Deploy via Remix in 10 minutes.'),

      divider(),

      // ── SECTION 7 ──
      h1('7. Tech Stack — 100% Free Tier'),
      stackTable([
        ['Frontend', 'Next.js 14 + TypeScript', 'Free', 'Fast, team likely knows it'],
        ['Styling', 'TailwindCSS + shadcn/ui', 'Free', 'Dark mode, polished in hours'],
        ['Wallet', 'RainbowKit + wagmi + viem', 'Free', 'Industry standard, 30-min setup'],
        ['AI', 'Gemini 1.5 Flash API', 'Free tier', '60 req/min free, fastest response'],
        ['Blockchain', 'Base Sepolia testnet', 'Free', 'Required by PS'],
        ['Gas layer', 'UGF Testnet SDK / React-UGF', 'Provided', 'Core PS requirement'],
        ['Smart contract', 'Solidity via Remix IDE', 'Free', 'Deploy in 10 min, no Hardhat needed'],
        ['Database', 'SQLite via Prisma', 'Free', 'Zero config, works on Vercel'],
        ['Hosting', 'Vercel hobby tier', 'Free', 'Instant Next.js deploys'],
        ['Real-time feed', 'Polling /api/feed every 3s', 'Free', 'Simpler than WebSockets, works'],
      ]),

      divider(),

      // ── SECTION 8 ──
      h1('8. Database Schema'),
      new Paragraph({
        children: [new TextRun({ text: [
          'model Gig {',
          '  id            Int      @id @default(autoincrement())',
          '  contractId    Int      @unique    // ID from smart contract',
          '  freelancer    String              // wallet address',
          '  title         String',
          '  description   String',
          '  category      String',
          '  price         Float              // in Mock USD',
          '  active        Boolean  @default(true)',
          '  createdAt     DateTime @default(now())',
          '  orders        Order[]',
          '}',
          '',
          'model Order {',
          '  id            Int      @id @default(autoincrement())',
          '  contractId    Int      @unique',
          '  gigId         Int',
          '  gig           Gig      @relation(fields: [gigId], references: [id])',
          '  client        String',
          '  freelancer    String',
          '  amount        Float',
          '  status        String   @default("active")  // active|completed|disputed',
          '  lockTxHash    String',
          '  releaseTxHash String?',
          '  receiptNftId  Int?',
          '  createdAt     DateTime @default(now())',
          '}',
        ].join('\n'), size: 17, font: 'Courier New', color: '1E1B4B' })],
        shading: { type: ShadingType.SOLID, color: 'F3F4F6', fill: 'F3F4F6' },
        spacing: { before: 120, after: 160 },
        indent: { left: 200 },
        border: { left: { color: '4F46E5', size: 12, style: BorderStyle.SINGLE, space: 8 } },
      }),

      divider(),

      // ── SECTION 9 ──
      h1('9. API Routes'),
      new Paragraph({
        children: [new TextRun({ text: [
          'POST  /api/gigs/create        → create gig record after UGF mint',
          'GET   /api/gigs               → list all active gigs (with filters)',
          'GET   /api/gigs/[id]          → single gig detail',
          'POST  /api/ai/describe        → Gemini: 5 words → full description',
          'POST  /api/orders/lock        → record escrow lock after UGF tx',
          'POST  /api/orders/release     → record release after UGF tx',
          'GET   /api/profile/[wallet]   → freelancer profile + history',
          'GET   /api/feed               → latest 20 on-chain events',
        ].join('\n'), size: 19, font: 'Courier New', color: '1E1B4B' })],
        shading: { type: ShadingType.SOLID, color: 'F3F4F6', fill: 'F3F4F6' },
        spacing: { before: 120, after: 160 },
        indent: { left: 200 },
        border: { left: { color: '4F46E5', size: 12, style: BorderStyle.SINGLE, space: 8 } },
      }),

      divider(),

      // ── SECTION 10 ──
      h1('10. 2-Day Build Schedule'),
      h2('Day 1 — Core must work'),
      bullet('0–2 hr: ', 'Next.js scaffold + TailwindCSS + shadcn + RainbowKit wallet connection'),
      bullet('2–4 hr: ', 'Deploy smart contract on Base Sepolia via Remix. Wire UGF SDK.'),
      bullet('4–6 hr: ', 'POST /api/ai/describe — Gemini integration. Test with 10 real inputs.'),
      bullet('6–9 hr: ', 'Post Gig flow — form + AI button + UGF mint call + DB save'),
      bullet('9–12 hr: ', 'Marketplace page — gig grid, category filter, search'),
      bullet('12–14 hr: ', 'Lock payment escrow flow — client hires, UGF escrow call'),
      bullet('14–16 hr: ', 'Basic freelancer profile page'),
      h2('Day 2 — Make it win'),
      bullet('0–3 hr: ', 'Release payment flow + Receipt NFT mint'),
      bullet('3–5 hr: ', 'Live activity feed — polling, event cards, animation'),
      bullet('5–9 hr: ', 'UI polish — dark mode, loading states, skeleton loaders, toasts'),
      bullet('9–12 hr: ', 'Deploy to Vercel. Practice demo 5 times. Record backup video.'),

      divider(),

      // ── SECTION 11 ──
      h1('11. Demo Script (90 seconds)'),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          ['Time', 'Action', 'What judges hear'],
          ['0:00', 'Show marketplace', '"This is GigChain — Fiverr, but every payment is on-chain and gas is invisible."'],
          ['0:15', 'Post a gig + AI writer', '"I type 5 words. AI writes the full description. I hit Post. On-chain. No ETH."'],
          ['0:35', 'Client locks escrow', '"Client clicks Hire. $50 locks in smart contract escrow. UGF handles gas."'],
          ['0:55', 'Release payment', '"Work done. Client releases. Freelancer paid instantly. Receipt NFT minted to both."'],
          ['1:10', 'Show profile', '"Every completed job builds verifiable on-chain reputation. Nobody can fake this."'],
          ['1:20', 'Show live feed', '"This is live — every transaction happening on Base Sepolia right now."'],
          ['1:30', 'Done', '"GigChain. Gasless freelancing, on-chain trust."'],
        ].map((r, i) => new TableRow({
          tableHeader: i === 0,
          children: r.map((cell, ci) => new TableCell({
            children: [new Paragraph({ children: [new TextRun({ text: cell, size: 19, font: 'Calibri', bold: i === 0, italics: ci === 2 && i > 0, color: i === 0 ? 'FFFFFF' : (ci === 0 ? '4F46E5' : '111827') })], alignment: AlignmentType.LEFT })],
            shading: { type: ShadingType.SOLID, color: i === 0 ? '4F46E5' : (i % 2 === 0 ? 'F9FAFB' : 'FFFFFF'), fill: i === 0 ? '4F46E5' : (i % 2 === 0 ? 'F9FAFB' : 'FFFFFF') },
            margins: { top: 80, bottom: 80, left: 120, right: 80 },
          })),
        })),
        borders: { top: { style: BorderStyle.SINGLE, size: 4, color: 'E5E7EB' }, bottom: { style: BorderStyle.SINGLE, size: 4, color: 'E5E7EB' }, left: { style: BorderStyle.SINGLE, size: 4, color: 'E5E7EB' }, right: { style: BorderStyle.SINGLE, size: 4, color: 'E5E7EB' }, insideH: { style: BorderStyle.SINGLE, size: 2, color: 'E5E7EB' }, insideV: { style: BorderStyle.SINGLE, size: 2, color: 'E5E7EB' } },
      }),

      divider(),

      // ── SECTION 12 ──
      h1('12. Risk Register'),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          ['Risk', 'Mitigation'],
          ['UGF SDK hard to integrate', 'Mock the tx hash if blocked >1.5 hrs. Ship UI first, wire real UGF after.'],
          ['Smart contract bug', 'Test on Remix before deploy. Keep contract under 80 lines.'],
          ['Gemini returns bad output', 'Wrap in try/catch. Retry once. Hardcode a fallback description for demo.'],
          ['UI looks unfinished', 'Use shadcn components only. No custom CSS for components. Dark mode on day 1.'],
          ['Demo breaks on stage', 'Pre-seed 3 gigs and 1 completed order in DB. Record a 2-min backup video.'],
          ['Vercel deploy fails', 'Deploy end of Day 1, not Day 2. Fix overnight if needed.'],
        ].map((r, i) => new TableRow({
          tableHeader: i === 0,
          children: r.map(cell => new TableCell({
            children: [new Paragraph({ children: [new TextRun({ text: cell, size: 20, font: 'Calibri', bold: i === 0, color: i === 0 ? 'FFFFFF' : '111827' })], alignment: AlignmentType.LEFT })],
            shading: { type: ShadingType.SOLID, color: i === 0 ? '4F46E5' : (i % 2 === 0 ? 'F9FAFB' : 'FFFFFF'), fill: i === 0 ? '4F46E5' : (i % 2 === 0 ? 'F9FAFB' : 'FFFFFF') },
            margins: { top: 80, bottom: 80, left: 120, right: 80 },
          })),
        })),
        borders: { top: { style: BorderStyle.SINGLE, size: 4, color: 'E5E7EB' }, bottom: { style: BorderStyle.SINGLE, size: 4, color: 'E5E7EB' }, left: { style: BorderStyle.SINGLE, size: 4, color: 'E5E7EB' }, right: { style: BorderStyle.SINGLE, size: 4, color: 'E5E7EB' }, insideH: { style: BorderStyle.SINGLE, size: 2, color: 'E5E7EB' }, insideV: { style: BorderStyle.SINGLE, size: 2, color: 'E5E7EB' } },
      }),

      divider(),

      // ── SECTION 13 ──
      h1('13. What We Are NOT Building'),
      bullet('No token economy or GIG coin'),
      bullet('No social feed or messaging system'),
      bullet('No dispute resolution DAO'),
      bullet('No mobile app'),
      bullet('No multi-chain support'),
      bullet('No ratings/review system (Day 1 — add only if Day 2 has spare time)'),
      new Paragraph({ text: '', spacing: { after: 80 } }),
      p('If it is not in the 90-second demo script, it does not get built until everything else works perfectly.'),

      divider(),

      new Paragraph({
        children: [new TextRun({ text: 'GigChain  ·  Hackathon PRD v1.0  ·  Confidential', size: 18, font: 'Calibri', color: '9CA3AF', italics: true })],
        alignment: AlignmentType.CENTER,
        spacing: { before: 200 },
      }),
    ]
  }]
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync('/mnt/user-data/outputs/GigChain_PRD.docx', buf);
  console.log('done');
});