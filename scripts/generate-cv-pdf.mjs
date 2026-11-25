import fs from 'fs';
import path from 'path';

/**
 * Generates a clean, standards-compliant multi-page PDF (PDF 1.4)
 * for Prince Dr. Adetoyi Ezekiel Olabode's official Executive CV
 * directly into public/Prince-Dr-Adetoyi-Ezekiel-Olabode-Executive-CV.pdf.
 */

const PAGE_W = 595.28; // A4 width in pt
const PAGE_H = 841.89; // A4 height in pt
const MARGIN_X = 50;
const MARGIN_TOP = 54;
const MARGIN_BOTTOM = 52;
const CONTENT_W = PAGE_W - MARGIN_X * 2;

const NAVY = '0.078 0.169 0.271';
const ROYAL = '0.141 0.357 0.514';
const GOLD = '0.698 0.541 0.271';
const CHARCOAL = '0.153 0.204 0.267';
const MUTED = '0.353 0.408 0.467';
const LINE = '0.84 0.87 0.90';

function escapePdfText(str) {
  return str
    .replace(/\u2013|\u2014/g, '-')
    .replace(/\u2018|\u2019/g, "'")
    .replace(/\u201C|\u201D/g, '"')
    .replace(/\u2022/g, '-')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function estimateCharWidth(font, size) {
  if (font === 'F2') return size * 0.53; // Helvetica-Bold
  if (font === 'F3') return size * 0.52; // Times-Bold
  return size * 0.49; // Helvetica
}

function wrapText(text, maxWidth, font, size) {
  const words = text.split(/\s+/);
  const avgW = estimateCharWidth(font, size);
  const maxChars = Math.max(20, Math.floor(maxWidth / avgW));
  const lines = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length > maxChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines;
}

class PdfBuilder {
  constructor() {
    this.pages = [];
    this.currentOps = [];
    this.y = PAGE_H - MARGIN_TOP;
    this.newPage();
  }

  newPage() {
    if (this.currentOps.length > 0) {
      this.pages.push(this.currentOps);
    }
    this.currentOps = [];
    this.y = PAGE_H - MARGIN_TOP;
  }

  ensureSpace(needed) {
    if (this.y - needed < MARGIN_BOTTOM) {
      this.newPage();
    }
  }

  drawRect(x, y, w, h, rgb) {
    this.currentOps.push(`${rgb} rg ${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re f`);
  }

  drawLine(x1, y1, x2, y2, rgb, width = 0.7) {
    this.currentOps.push(
      `${rgb} RG ${width.toFixed(2)} w ${x1.toFixed(2)} ${y1.toFixed(2)} m ${x2.toFixed(2)} ${y2.toFixed(2)} l S`
    );
  }

  drawText(x, y, text, font = 'F1', size = 10, rgb = CHARCOAL) {
    const safe = escapePdfText(text);
    this.currentOps.push(
      `BT /${font} ${size.toFixed(1)} Tf ${rgb} rg 1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm (${safe}) Tj ET`
    );
  }

  addHeader() {
    this.drawRect(0, PAGE_H - 116, PAGE_W, 116, NAVY);
    this.drawRect(0, PAGE_H - 119, PAGE_W, 3, GOLD);
    this.drawText(MARGIN_X, PAGE_H - 46, 'PRINCE DR. ADETOYI EZEKIEL OLABODE', 'F3', 19, '1 1 1');
    this.drawText(
      MARGIN_X,
      PAGE_H - 66,
      'Group Chief Executive Officer  |  Executive Vice President  |  Agribusiness & Food Industry Leader',
      'F1',
      9.5,
      '0.87 0.90 0.94'
    );
    this.drawText(
      MARGIN_X,
      PAGE_H - 86,
      'Lagos, Nigeria   |   +234 803 322 5333   |   bodeadetoyi@gmail.com   |   valueingredientsltd.ng',
      'F1',
      9,
      '0.79 0.67 0.43'
    );
    this.y = PAGE_H - 142;
  }

  addSectionTitle(title) {
    this.ensureSpace(34);
    this.y -= 6;
    this.drawText(MARGIN_X, this.y, title.toUpperCase(), 'F2', 10.5, NAVY);
    this.y -= 5;
    this.drawLine(MARGIN_X, this.y, MARGIN_X + 64, this.y, GOLD, 1.5);
    this.drawLine(MARGIN_X + 64, this.y, PAGE_W - MARGIN_X, this.y, LINE, 0.6);
    this.y -= 14;
  }

  addParagraph(text, { font = 'F1', size = 9.5, color = CHARCOAL, leading = 13.5, indent = 0 } = {}) {
    const lines = wrapText(text, CONTENT_W - indent, font, size);
    this.ensureSpace(lines.length * leading + 4);
    for (const line of lines) {
      this.drawText(MARGIN_X + indent, this.y, line, font, size, color);
      this.y -= leading;
    }
    this.y -= 4;
  }

  addBullet(text, { boldPrefix = '' } = {}) {
    const full = boldPrefix ? `${boldPrefix} ${text}` : text;
    const lines = wrapText(full, CONTENT_W - 14, 'F1', 9.2);
    const leading = 13;
    this.ensureSpace(lines.length * leading + 2);
    this.drawText(MARGIN_X + 3, this.y, '-', 'F2', 9.2, GOLD);
    for (let i = 0; i < lines.length; i++) {
      this.drawText(MARGIN_X + 14, this.y, lines[i], 'F1', 9.2, CHARCOAL);
      this.y -= leading;
    }
    this.y -= 2;
  }

  addRoleHeader(role, org, period) {
    this.ensureSpace(32);
    this.y -= 3;
    this.drawText(MARGIN_X, this.y, `${role}  |  ${org}`, 'F2', 10, NAVY);
    this.y -= 13;
    this.drawText(MARGIN_X, this.y, period, 'F2', 8.5, ROYAL);
    this.y -= 13;
  }

  addMetricsStrip(items) {
    this.ensureSpace(46);
    const colW = CONTENT_W / items.length;
    this.drawRect(MARGIN_X, this.y - 34, CONTENT_W, 40, '0.957 0.965 0.973');
    this.drawLine(MARGIN_X, this.y + 6, PAGE_W - MARGIN_X, this.y + 6, LINE, 0.5);
    this.drawLine(MARGIN_X, this.y - 34, PAGE_W - MARGIN_X, this.y - 34, LINE, 0.5);
    items.forEach((item, idx) => {
      const x = MARGIN_X + idx * colW + 8;
      this.drawText(x, this.y - 10, item.value, 'F3', 12.5, NAVY);
      this.drawText(x, this.y - 24, item.label, 'F1', 7.3, MUTED);
    });
    this.y -= 48;
  }

  finalize() {
    if (this.currentOps.length > 0) {
      this.pages.push(this.currentOps);
    }

    // Add page footers to every page
    const total = this.pages.length;
    this.pages.forEach((ops, idx) => {
      ops.push(`${LINE} RG 0.5 w ${MARGIN_X} 36 m ${(PAGE_W - MARGIN_X).toFixed(2)} 36 l S`);
      ops.push(
        `BT /F1 8 Tf ${MUTED} rg 1 0 0 1 ${MARGIN_X} 24 Tm (Prince Dr. Adetoyi Ezekiel Olabode  -  Executive Curriculum Vitae) Tj ET`
      );
      ops.push(
        `BT /F1 8 Tf ${MUTED} rg 1 0 0 1 ${(PAGE_W - MARGIN_X - 46).toFixed(2)} 24 Tm (Page ${idx + 1} of ${total}) Tj ET`
      );
    });

    const objects = [];
    const addObj = (body) => {
      objects.push(body);
      return objects.length;
    };

    const catalogId = addObj(''); // placeholder 1
    const pagesId = addObj(''); // placeholder 2
    const f1Id = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
    const f2Id = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');
    const f3Id = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Times-Bold >>');

    const pageIds = [];
    for (const ops of this.pages) {
      const stream = ops.join('\n');
      const contentId = addObj(`<< /Length ${Buffer.byteLength(stream, 'utf8')} >>\nstream\n${stream}\nendstream`);
      const pageId = addObj(
        `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${PAGE_W.toFixed(2)} ${PAGE_H.toFixed(
          2
        )}] /Resources << /Font << /F1 ${f1Id} 0 R /F2 ${f2Id} 0 R /F3 ${f3Id} 0 R >> >> /Contents ${contentId} 0 R >>`
      );
      pageIds.push(pageId);
    }

    objects[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
    objects[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${
      pageIds.length
    } >>`;

    let pdf = '%PDF-1.4\n';
    const offsets = [0];
    for (let i = 0; i < objects.length; i++) {
      offsets.push(Buffer.byteLength(pdf, 'utf8'));
      pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
    }

    const xrefStart = Buffer.byteLength(pdf, 'utf8');
    pdf += `xref\n0 ${objects.length + 1}\n`;
    pdf += '0000000000 65535 f \n';
    for (let i = 1; i <= objects.length; i++) {
      pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
    }

    pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;
    return pdf;
  }
}

const pdf = new PdfBuilder();
pdf.addHeader();

pdf.addSectionTitle('Executive Profile');
pdf.addParagraph(
  'Founder-CEO and former State Commissioner with 28+ years of leadership in Nigerian agribusiness. Built two companies from start-up to market leadership: Hi-Nutrients, Nigeria\'s premix market leader, sold to Neovia (later ADM) in a landmark foreign direct investment, and Value Ingredients Ltd, a NAFDAC-certified food processor. Led 980 staff across nine departments and four agencies as Commissioner for Agriculture and Food Security, Ekiti State, attracting more than US$300 million of investor commitments. Harvard Business School-trained, a published author, and a recognised mentor of young entrepreneurs through Lagos Business School and the Tony Elumelu Foundation.'
);

pdf.addMetricsStrip([
  { value: '28+', label: 'Years Agribusiness' },
  { value: '2', label: 'Companies Scaled' },
  { value: '980', label: 'Public Staff Led' },
  { value: 'US$300M+', label: 'Ekiti Investment' },
  { value: '200+', label: 'Staff Recruited' },
]);

pdf.addSectionTitle('Core Executive Competencies');
pdf.addParagraph(
  'Enterprise leadership and P&L ownership  |  Mergers and acquisitions  |  Foreign direct investment and investor relations  |  Board formation and governance  |  Team building and workforce leadership  |  Brand development and product certification  |  Agro-processing and value-chain development (farm to fork)  |  Public-private partnerships  |  Public policy and government relations  |  Mentorship and capacity building'
);

pdf.addSectionTitle('Executive Experience');

pdf.addRoleHeader('Founder, CEO / Managing Director', 'Value Ingredients Ltd, Lagos & Ekiti (RC 1114747)', 'Oct 2022 - Present');
pdf.addBullet('Lead a food-processing company producing NAFDAC-certified staples under the Value brand: Poundo Yam (1kg), Unripe Plantain Flour (1kg), Garri (1kg), Odourless Fufu Flour (1kg), and Ogi yellow corn pap (500g), plus plantain chips and yam flour.');
pdf.addBullet('Developed premium retail-ready packaging and brand identity across the range (500g and 1kg pouches) carrying the "Premium Quality Guaranteed" mark for supermarket and consumer distribution.');
pdf.addBullet('Applying farm-to-fork value-chain experience to add value to Nigerian crops and serve domestic and diaspora demand.');

pdf.addRoleHeader('Honourable Commissioner, Agriculture and Food Security', 'Ekiti State Government', 'Aug 2020 - Oct 2022');
pdf.addBullet('Scale of leadership: Managed 980 staff across nine departments and four MDAs, with a focus on agribusiness development.');
pdf.addBullet('Investment: Attracted 20+ investors to Ekiti State with the Governor\'s support, representing more than US$300 million; supported cocoa investment by Caledonian Farms, Agbeyewa Farms and Ellah Lakes.');
pdf.addBullet('Land and infrastructure: Supervised clearing of 20,000 hectares and allocation to investors; set up the Special Agricultural Processing Zone and led strategy for the Ekiti Agro-Cargo Airport.');
pdf.addBullet('Production: Established clonal gardens for improved cocoa, oil palm and cashew, and distributed 200,000+ improved cocoa seedlings free to farmers, alongside free agrochemicals for cocoa farmers.');
pdf.addBullet('Programmes: Relaunched Ekiti rice through the Rice Pyramid; commissioned the largest private snail farm in Nigeria; co-managed Ikun Dairy Farms; trained 300+ youths with YEASA, IITA, IFAD, AFRICARISE and ABUAD; worked with women in agriculture and reactivated farm estates.');
pdf.addBullet('Policy: Authored Ekiti State\'s new agricultural policy; supported Ease of Doing Business reforms; contributed to the Ekiti State Development Plan 2022-2050; worked with USAID and LAPDO on a five-year agricultural development policy.');

pdf.addRoleHeader('Founder, Chief Executive Officer', 'Hi-Nutrients Int. Ltd (now Hi-Nutrients by ADM USA)', '2004 - 2020');
pdf.addBullet('Built a market leader: Grew the company into Nigeria\'s leading vitamin-mineral premix business, serving the poultry, livestock and fish industries.');
pdf.addBullet('Brand and certification: Created and patented the HI-MIX brand, NAFDAC-registered, with 12+ products and a household name among Nigerian farmers.');
pdf.addBullet('Merger and acquisition: Led the sale of a majority stake to Neovia (France) on 18 June 2018 - the first foreign direct investment of its kind brought into Nigeria\'s livestock sector by an individual entrepreneur. Neovia later became part of ADM.');
pdf.addBullet('People and governance: Established the board and management team and recruited 200+ employees, including five registered animal scientists.');
pdf.addBullet('Industry and talent leadership: Served as National Vice President (South-West), Poultry Association of Nigeria; instituted annual cash awards for outstanding animal science graduates at the Universities of Ibadan and Ilorin.');

pdf.addSectionTitle('Board, Government and Governance Roles');
pdf.addBullet('Director, Fountain Holdings Ltd (investment arm of Ekiti State Government); Director, Fountain Duck Nig. Ltd; Member, Fountain Agrar Board (Fountain Holdings subsidiary / NNPC Biofuel).');
pdf.addBullet('Member, Governing Council, Venite University, Iloro-Ekiti.');
pdf.addBullet('Chairman: Youths in Commercial Agriculture Development (YCAD), Ekiti State; Special Agricultural Processing Zone; Ekiti State Agro-Cargo Airport Committee.');
pdf.addBullet('Member: Ekiti State Economic Development Council; Ease of Doing Business Steering Committee; Ekiti State Transition Committee; COVID-19 Resource Mobilisation Committee; Development Plan 2022-2050 Drafting Committee; Ekiti State Boundary Commission; Ekiti NYSC Board.');
pdf.addBullet('Collaborated with the Cross River State Cocoa Board, Ikom, on the management of cocoa estates.');

pdf.addSectionTitle('Education and Executive Programmes');
pdf.addBullet('Harvard Business School: Agribusiness Seminar, January 2019.');
pdf.addBullet('Lagos Business School (Pan-Atlantic University): Senior Management Programme, 2003; Enterprise Development Centre, Entrepreneurship, 2015.');
pdf.addBullet('University of Stellenbosch Business School (South Africa) and Texas A&M University: Executive programmes.');
pdf.addBullet('University of Ibadan: M.Sc. Animal Science, 1998.  |  University of Ilorin: B.Agric. (Hons), 1994.');
pdf.addBullet('PhD studies, Federal University Oye-Ekiti (FUOYE).');
pdf.addBullet('Honorary Doctorate in Business Management and Entrepreneurship, European-American University, 2019.');

pdf.addSectionTitle('Selected Awards and Recognition (50+ Local & International Awards)');
pdf.addBullet('Nigeria 50: Top 50 Fastest Growing Companies in Nigeria, Tony Elumelu Foundation and All World Network (Harvard Business School network, led by Prof. Michael Porter), March 2013.');
pdf.addBullet('Ekiti Builder Leadership Award, Ekiti @ 30 (1996-2026).');
pdf.addBullet('Top 100 CEOs in Nigeria, National Agribusiness Stakeholders and Investors Summit and Nigeria Farmers and Agribusiness Awards, Abuja, 2021 (Ekiti State also named best-performing state in agriculture and agribusiness in the South-West).');
pdf.addBullet('Honorary Doctorate in Business Management and Entrepreneurship, European-American University, 2019.');
pdf.addBullet('Fellow, Institute of Agribusiness Management of Nigeria (Nov 2018); Fellow, Institute of Brand Management of Nigeria (Mar 2015); Fellow, Fisheries Society of Nigeria (2015, 2016).');
pdf.addBullet('Trail Blazer Award, Association of Deans of Agriculture in Nigeria (July 2017); Best Personality in Humanitarian Services, National Youth Council of Nigeria, Abuja (2018); African Quality Achievement Award (2014).');

pdf.addSectionTitle('Publications');
pdf.addBullet('Merger & Acquisitions Made Easy: My Personal Experience (2026), available on Amazon.');
pdf.addBullet('The Entrepreneur (2019), voted No. 9 best book in Nigeria by Channels TV viewers.');

pdf.addSectionTitle('Professional Memberships & Leadership Positions');
pdf.addBullet('Registered Animal Scientist, Nigerian Institute of Animal Science (NIAS).');
pdf.addBullet('Poultry Association of Nigeria (PAN): National Vice President, South-West (2017 to date); Chairman, South-West; Chairman, Lagos State Chapter (2015-2017).');
pdf.addBullet('Fisheries Society of Nigeria: 3rd Vice President and Fellow.');
pdf.addBullet('Memberships: Lagos Chamber of Commerce, Manufacturers Association of Nigeria, NACCIMA, All Farmers Association of Nigeria, Catfish Farmers Association of Nigeria (CAFAN), Pig Farmers Association of Nigeria, Nigeria 50.');
pdf.addBullet('Mentorship: Resource person and motivational speaker, Lagos Business School (Pan-Atlantic University); Mentor, Tony Elumelu Foundation Entrepreneurship Programme (TEEP).');

pdf.addSectionTitle('Community Leadership and International Exposure');
pdf.addBullet('Philanthropist: Funded annual tertiary bursaries for indigenes of Ekiti North Federal Constituency reaching more than 1,500 tertiary students a year since 2014.');
pdf.addBullet('International Exposure (25+ countries): USA, UK, France, Germany, UAE, South Africa, Malaysia, Morocco, Ethiopia, Ghana, Benin, Brazil, South Korea, Qatar, Australia, Canada, Kenya, Netherlands and Belgium.');
pdf.addBullet('Languages: English, Yoruba.  |  References: Available on request.');

const outDir = path.resolve(process.cwd(), 'public');
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, 'Prince-Dr-Adetoyi-Ezekiel-Olabode-Executive-CV.pdf');
fs.writeFileSync(outFile, pdf.finalize(), 'binary');
console.log('Generated PDF:', outFile);
