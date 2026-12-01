// Builds Richard Priest's CV tailored to the Mylar Specialty Films Global IT Leader role
// (A4, British English; contact details are the recruiter's, not Richard's). Usage: node build-cv.js <output.docx>
// Needs the npm "docx" package on NODE_PATH.
const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, AlignmentType, LevelFormat, BorderStyle,
  TabStopType, ExternalHyperlink,
} = require('docx');

const NAVY = '13294B', TEAL = '0B6E69', GREY = '5A6577', FONT = 'Calibri';
const out = process.argv[2];

const r = (text, o = {}) => new TextRun({ text, font: FONT, size: o.size || 19, bold: o.bold, italics: o.italics, color: o.color });
const p = (runs, o = {}) => new Paragraph({ children: Array.isArray(runs) ? runs : [r(runs)], spacing: { before: o.before || 0, after: o.after ?? 80, line: 264 }, alignment: o.align, keepNext: o.keepNext });
const bullet = (text, boldLead) => new Paragraph({
  numbering: { reference: 'bul', level: 0 }, spacing: { after: 30, line: 252 },
  children: boldLead ? [r(boldLead, { bold: true }), r(text)] : [r(text)],
});
const h1 = text => new Paragraph({
  children: [new TextRun({ text: text.toUpperCase(), font: FONT, size: 22, bold: true, color: TEAL })],
  spacing: { before: 170, after: 70 }, keepNext: true,
  border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: 'C9D3DD', space: 2 } },
});
const role = (title, org, when, ctx) => [
  new Paragraph({ keepNext: true, spacing: { before: 110, after: 10 },
    tabStops: [{ type: TabStopType.RIGHT, position: 9866 }],
    children: [r(title, { bold: true, size: 21, color: NAVY }), r(' · ' + org, { bold: true, size: 21 }), r('\t' + when, { size: 19, color: GREY })] }),
  ...(ctx ? [new Paragraph({ keepNext: true, spacing: { after: 50 }, children: [r(ctx, { italics: true, size: 19, color: GREY })] })] : []),
];

const children = [
  new Paragraph({ spacing: { after: 20 }, children: [new TextRun({ text: 'RICHARD PRIEST', font: FONT, size: 44, bold: true, color: NAVY })] }),
  new Paragraph({ spacing: { after: 60 }, children: [r('Global IT Leader  |  IT Director  |  Manufacturing & Enterprise Systems', { size: 22, bold: true, color: TEAL })] }),
  new Paragraph({ spacing: { after: 40 }, children: [
    r('Contact: ', { size: 19, color: GREY }),
    r('Ethan Thoburn, Head of Digital & Tech, Wolviston', { size: 19, bold: true, color: NAVY }),
    r('   |   DDI +44 (0)1642 702 676   |   ', { size: 19, color: GREY }),
    new ExternalHyperlink({ link: 'mailto:ethoburn@wolviston.com', children: [r('ethoburn@wolviston.com', { size: 19, color: NAVY })] }),
    r('   |   ', { size: 19, color: GREY }),
    new ExternalHyperlink({ link: 'https://wolviston.com/', children: [r('wolviston.com', { size: 19, color: NAVY })] }),
  ] }),
  new Paragraph({ spacing: { after: 40 }, children: [r('UK-based  ·  Open to relocation and international travel', { size: 19, color: GREY })] }),

  h1('Profile'),
  p('An IT Director with over twenty years at director and CIO level, whose career began on the factory floor implementing SAP and manufacturing execution systems across European plants. I have since led technology for international product and manufacturing businesses, including a 78-person team across the UK, EMEA and Asia Pacific with an £18 million budget, and I have repeatedly worked inside large parent groups, meeting their standards, security and change requirements while delivering what the local business needs.'),
  p('I start with the business problem, not the technology. I am equally at home setting a global strategy with a senior leadership team, negotiating with a vendor, or standing in a plant working out why a system is slowing a line. I leave behind governed, resilient IT functions that run well without me.', { after: 40 }),

  h1('What I bring to this role'),
  bullet(' Led a 78-person technology team across the UK, EMEA and Asia Pacific at HID Global, with one ISO 27001 governance framework across every regional site.', 'Global leadership through regional teams.'),
  bullet(' Ran IT inside ASSA ABLOY, EDF Group and NYSE-listed IGT (Sarbanes-Oxley), and sat on EDF’s joint UK and France senior leadership team. Kept regional IT aligned with US teams in Texas, California and Nevada.', 'Working within a parent company.'),
  bullet(' SAP R/2 and R/3 and manufacturing execution systems at Philips; ERP, warehouse, order management, CRM and product lifecycle systems at ghd, Missguided and Nova Pangaea; finance and CRM consolidated into Microsoft Dynamics 365 at Armstrong Watson.', 'Enterprise systems.'),
  bullet(' ISO 27001 Lead Implementer; Cyber Essentials Plus at EDF and Armstrong Watson; IT and operational technology brought together across wind farm and battery sites; uptime raised from 98.5% to 99.8% at Great Places.', 'Reliability, cybersecurity and continuity.'),
  bullet(' Budgets of £18 million (HID Global) and £8 million (IGT Europe); IT spend cut by 12% with better resilience at Armstrong Watson.', 'Vendors and budgets.'),
  bullet(' Two IT functions built from nothing; technology investment cases presented directly to a private equity board.', 'Building teams and making the case.'),

  h1('Career history'),
  ...role('Principal Technology Consultant (Contract)', 'Confidential NGO client', 'Jul 2026 – Present', null),
  bullet('Building the IT function from scratch: reviewing the architecture, assessing the managed service provider and cybersecurity posture, writing policy where none existed, and advising the board on the shape and resourcing of technology.'),

  ...role('Fractional IT Director', 'Various organisations', 'Jul 2025 – Jul 2026', null),
  bullet('Part-time executive technology leadership, advising on strategy, governance and operational improvement.'),

  ...role('Head of Technology', 'Armstrong Watson LLP', 'Oct 2024 – May 2025', '800+ colleagues, 19 offices. Joined one month after a data breach with a mandate to rebuild trust in technology.'),
  bullet('Rebuilt the cybersecurity framework, closing 70% of identified policy gaps and maintaining Cyber Essentials Plus.'),
  bullet('Consolidated the vendor estate and reduced IT spend by 12% while improving service resilience.'),
  bullet('Moved the Sage accounting suite and HubSpot CRM into Microsoft Dynamics 365, and led Microsoft Fabric and Azure data platform work.'),
  bullet('Designed and deployed AI agents that cut a two-week client data retrieval process to about twelve seconds, with a GenAI governance policy for firm-wide adoption.'),

  ...role('IT Director', 'Nova Pangaea Technologies (UK) Ltd', 'Sep 2023 – Sep 2024', 'Process manufacturing scale-up at Redcar, Teesside: sustainable aviation fuel with British Airways and LanzaJet.'),
  bullet('Joined as the sole IT hire and commissioned a full IT function, covering infrastructure, governance, security and support, in under six months, growing the team to eight.'),
  bullet('Led ERP, CPQ, laboratory information management (LIMS) and operational technology strategy with the CFO, CCO and CHRO, giving the production site the systems foundation to demonstrate operational readiness.'),
  bullet('Delivered Cyber Essentials from a standing start, satisfying due diligence from British Airways, IAG, the Department for Transport and investors, and supporting a £23 million funding round.'),

  ...role('Head of IT & Digital Strategy (Interim)', 'EDF Renewables UK & Ireland', 'Mar 2023 – Aug 2023', 'EDF Group subsidiary; wind, solar and battery storage assets; NIS Operator of Essential Services.'),
  bullet('Reset how UK technology worked with its Paris parent: a more autonomous UK operating model with clearer decision-making, ownership and governance, and simpler procurement.'),
  bullet('Led 32 people directly, with indirect accountability for the 74-strong Paris technology team, on the joint UK and France senior leadership team.'),
  bullet('Delivered Cyber Essentials Plus with Ernst & Young validating controls, maintained NIS compliance, and directed migration to Microsoft Azure and M365 alongside IT/OT convergence across operational sites.'),

  ...role('IT Director (Interim)', 'VetPartners Group Limited', 'Mar 2022 – Sep 2022', '350+ sites; around 80 acquisitions a year.'),
  bullet('Standardised newly acquired sites onto one technology and support model at around two a week, cutting onboarding time by 30%; wrote 30+ policies governing the estate; led IT due diligence for the Goddard Veterinary Group acquisition.'),

  ...role('Director of Information Technology', 'Bidwells LLP', 'Jan 2020 – Mar 2022', null),
  bullet('Moved 500+ staff to remote working in days with zero downtime, then led a multi-year cloud-first transformation.'),

  ...role('IT Director', 'Great Places Housing Association', 'Mar 2017 – Dec 2019', null),
  bullet('£2.8 million budget and a 34-person function; uptime improved from 98.5% to 99.8%; Group-wide GDPR programme.'),

  ...role('IT Director', 'Claims Advisory Group Limited', 'Jun 2015 – Jan 2017', null),
  bullet('Built CRM, telephony, PCI-DSS and governance from scratch with a 16-person team; incident response 40% faster.'),

  ...role('Director of IT Services (Contract)', 'Missguided Ltd', 'Mar 2014 – May 2015', null),
  bullet('Led a 32-person team running ERP, warehouse, order management and e-commerce through international expansion.'),

  h1('International manufacturing and product businesses'),
  ...role('IT Director, UK, EMEA & Asia', 'HID Global / ASSA ABLOY Group', 'Mar 2011 – Feb 2014', 'World-leading manufacturer of secure identity products; £18 million regional IT budget.'),
  bullet('Directed a 78-person regional technology team across the UK, EMEA and Asia Pacific, within ASSA ABLOY group standards.'),
  bullet('Kept the region aligned with HID’s US teams in Austin, Texas, and Irvine, California, agreeing shared systems, standards and priorities across time zones.'),
  bullet('Established ISO 27001 governance frameworks across all regional sites.'),
  bullet('Led IT integration for the LaserCard and EasyLobby acquisitions.'),
  bullet('Ran Lotus Notes and Domino 8.5, the group’s email and collaboration platform, through the acquisition and integration work.'),

  ...role('IT Director', 'ghd / The Jemella Group Ltd', 'Jan 2008 – Jan 2011', 'Private equity-owned consumer products brand; 50,000+ salon partners worldwide.'),
  bullet('Directed IT across Leeds, London, Paris and Frankfurt, delivering ERP, e-commerce, CRM and product lifecycle management alongside PCI-DSS compliance.'),
  bullet('Presented technology investment cases directly to the private equity board.'),

  ...role('Head of IT Business Systems, Europe', 'International Game Technology (IGT)', 'Aug 2004 – Nov 2007', 'NYSE-listed gaming machine and systems maker; £8 million regional IT budget.'),
  bullet('Led European enterprise systems in line with IGT’s US teams in Reno and Las Vegas; upgraded Oracle E-Business Suite to R12 and the database from 10g to 11g for Barcrest Games (UK).'),
  bullet('Maintained Sarbanes-Oxley compliance and integrated systems after the WagerWorks acquisition.'),

  ...role('IT Programme Director, Bowman Conversion', 'General Dynamics UK / MOD DE&S', 'May 2002 – Aug 2004', null),
  bullet('Built the programme’s IT from the ground up on a major UK defence communications programme, delivering ahead of operational deadlines.'),

  ...role('Programmer / Application Specialist', 'BAE Systems / AlliedSignal Honeywell', 'Feb 1997 – Apr 2002', null),
  bullet('Wrote and supported enterprise applications in aerospace and defence manufacturing, including Lotus Notes at Garrett (AlliedSignal / Honeywell).'),

  ...role('IT Systems Analyst', 'Philips Semiconductors', 'Jan 1989 – Jan 1997', null),
  bullet('Implemented SAP R/2 and R/3 and manufacturing execution systems across European manufacturing sites.'),

  h1('Education and qualifications'),
  p('BSc Computer Science, University of Manchester  ·  ISO 27001 Lead Implementer  ·  SAP Certified & Trained Trainer  ·  PRINCE2 Practitioner  ·  Six Sigma  ·  ITIL Foundation  ·  Cyber Essentials Plus  ·  NIS Regulations and NCSC Cyber Assessment Framework  ·  PCI-DSS 4.0  ·  Member of BCS and ISACA  ·  techUK Associate  ·  Full UK driving licence'),
];

const doc = new Document({
  creator: 'Richard Priest', title: 'Richard Priest – Global IT Leader CV',
  styles: { default: { document: { run: { font: FONT, size: 19 } } } },
  numbering: { config: [{ reference: 'bul', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT,
    style: { paragraph: { indent: { left: 300, hanging: 220 } }, run: { color: TEAL } } }] }] },
  sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 720, bottom: 720, left: 1020, right: 1020 } } }, children }],
});
Packer.toBuffer(doc).then(b => { fs.writeFileSync(out, b); console.log('wrote', out, b.length); });
