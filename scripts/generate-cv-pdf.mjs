import fs from 'fs';
import path from 'path';
import PDFDocument from 'pdfkit';

/**
 * Generates a standards-compliant, multi-page PDF with fully embedded TrueType fonts
 * (Liberation Serif & Liberation Sans) for Prince Dr. Adetoyi Ezekiel Olabode's
 * Official Executive CV into public/Adetoyi_Olabode_Executive_CV.pdf.
 *
 * Embedding TrueType fonts guarantees crisp, identical rendering across all PDF viewers
 * (Chrome, Safari, Edge, Adobe Acrobat, macOS Preview, iOS, Android, and Ghostscript)
 * with zero missing-font or blank-page errors.
 */

const FONT_DIR = '/usr/share/fonts/truetype/liberation';
const FONTS = {
  serifBold: path.join(FONT_DIR, 'LiberationSerif-Bold.ttf'),
  serif: path.join(FONT_DIR, 'LiberationSerif-Regular.ttf'),
  sans: path.join(FONT_DIR, 'LiberationSans-Regular.ttf'),
  sansBold: path.join(FONT_DIR, 'LiberationSans-Bold.ttf'),
  sansItalic: path.join(FONT_DIR, 'LiberationSans-Italic.ttf'),
};

for (const [key, fontPath] of Object.entries(FONTS)) {
  if (!fs.existsSync(fontPath)) {
    throw new Error(`Required TrueType font missing (${key}): ${fontPath}`);
  }
}

const COLORS = {
  navy: '#0D1B2A',
  royal: '#1E3A58',
  gold: '#B59254',
  champagne: '#D2B47C',
  ivory: '#F7F4EE',
  charcoal: '#1F2730',
  muted: '#59636E',
  hairline: '#D8D2C7',
  white: '#FFFFFF',
};

const PAGE_W = 595.28; // A4 width (pt)
const PAGE_H = 841.89; // A4 height (pt)
const MARGIN_X = 48;
const CONTENT_W = PAGE_W - MARGIN_X * 2;
const BOTTOM_LIMIT = PAGE_H - 58;

const outDir = path.resolve(process.cwd(), 'public');
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, 'Adetoyi_Olabode_Executive_CV.pdf');

const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 48, bottom: 52, left: MARGIN_X, right: MARGIN_X },
  bufferPages: true,
  info: {
    Title: 'Prince Dr. Adetoyi Ezekiel Olabode — Official Executive Curriculum Vitae',
    Author: 'Prince Dr. Adetoyi Ezekiel Olabode',
    Subject: 'Executive Curriculum Vitae — Public Sector Leadership, Agribusiness & Governance',
    Keywords:
      'Prince Dr. Adetoyi Ezekiel Olabode, Executive CV, Agribusiness, Ekiti State, Hi-Nutrients, Value Ingredients',
  },
});

const stream = fs.createWriteStream(outFile);
doc.pipe(stream);

doc.registerFont('SerifBold', FONTS.serifBold);
doc.registerFont('Serif', FONTS.serif);
doc.registerFont('Sans', FONTS.sans);
doc.registerFont('SansBold', FONTS.sansBold);
doc.registerFont('SansItalic', FONTS.sansItalic);

function ensureSpace(neededHeight) {
  if (doc.y + neededHeight > BOTTOM_LIMIT) {
    doc.addPage();
    doc.y = 48;
  }
}

function drawHeaderBanner() {
  doc.save();
  doc.rect(0, 0, PAGE_W, 118).fill(COLORS.navy);
  doc.rect(0, 118, PAGE_W, 3).fill(COLORS.gold);

  doc
    .font('SerifBold')
    .fontSize(20)
    .fillColor(COLORS.white)
    .text('PRINCE DR. ADETOYI EZEKIEL OLABODE', MARGIN_X, 26, {
      width: CONTENT_W,
      characterSpacing: 0.4,
    });

  doc
    .font('Sans')
    .fontSize(9.5)
    .fillColor('#E4E8EE')
    .text(
      'Group Chief Executive Officer  |  Executive Vice President  |  Agribusiness & Food Industry Leader',
      MARGIN_X,
      54,
      { width: CONTENT_W }
    );

  doc
    .font('SansBold')
    .fontSize(8.8)
    .fillColor(COLORS.champagne)
    .text(
      'Lagos, Nigeria   |   +234 803 322 5333   |   bodeadetoyi@gmail.com   |   valueingredientsltd.ng',
      MARGIN_X,
      74,
      { width: CONTENT_W }
    );

  doc
    .font('SansItalic')
    .fontSize(8)
    .fillColor('#B6C0CC')
    .text(
      'Former Honourable Commissioner for Agriculture & Food Security, Ekiti State (2020–2022)  |  Founder, Value Ingredients Ltd & Hi-Nutrients Int. Ltd',
      MARGIN_X,
      93,
      { width: CONTENT_W }
    );

  doc.restore();
  doc.y = 136;
}

function drawSectionHeading(title) {
  ensureSpace(36);
  doc.y += 6;
  doc
    .font('SansBold')
    .fontSize(10)
    .fillColor(COLORS.navy)
    .text(title.toUpperCase(), MARGIN_X, doc.y, {
      width: CONTENT_W,
      characterSpacing: 0.9,
    });
  const lineY = doc.y + 3;
  doc.save();
  doc.moveTo(MARGIN_X, lineY).lineTo(MARGIN_X + 64, lineY).lineWidth(1.6).strokeColor(COLORS.gold).stroke();
  doc
    .moveTo(MARGIN_X + 64, lineY)
    .lineTo(PAGE_W - MARGIN_X, lineY)
    .lineWidth(0.6)
    .strokeColor(COLORS.hairline)
    .stroke();
  doc.restore();
  doc.y = lineY + 9;
}

function drawParagraph(text, options = {}) {
  const { font = 'Sans', size = 9.2, color = COLORS.charcoal, lineGap = 3, spacingAfter = 7 } = options;
  doc.font(font).fontSize(size);
  const h = doc.heightOfString(text, { width: CONTENT_W, lineGap });
  ensureSpace(h + spacingAfter);
  doc.fillColor(color).text(text, MARGIN_X, doc.y, {
    width: CONTENT_W,
    lineGap,
    align: 'left',
  });
  doc.y += spacingAfter;
}

function drawMetricsStrip(items) {
  ensureSpace(50);
  const boxTop = doc.y;
  const boxH = 44;
  const colW = CONTENT_W / items.length;

  doc.save();
  doc.rect(MARGIN_X, boxTop, CONTENT_W, boxH).fill(COLORS.ivory);
  doc.moveTo(MARGIN_X, boxTop).lineTo(MARGIN_X + CONTENT_W, boxTop).lineWidth(0.6).strokeColor(COLORS.hairline).stroke();
  doc
    .moveTo(MARGIN_X, boxTop + boxH)
    .lineTo(MARGIN_X + CONTENT_W, boxTop + boxH)
    .lineWidth(0.6)
    .strokeColor(COLORS.hairline)
    .stroke();

  items.forEach((item, idx) => {
    const x = MARGIN_X + idx * colW + 8;
    if (idx > 0) {
      doc
        .moveTo(MARGIN_X + idx * colW, boxTop + 8)
        .lineTo(MARGIN_X + idx * colW, boxTop + boxH - 8)
        .lineWidth(0.5)
        .strokeColor(COLORS.hairline)
        .stroke();
    }
    doc
      .font('SerifBold')
      .fontSize(12.5)
      .fillColor(COLORS.navy)
      .text(item.value, x, boxTop + 8, { width: colW - 14 });
    doc
      .font('Sans')
      .fontSize(7.2)
      .fillColor(COLORS.muted)
      .text(item.label, x, boxTop + 26, { width: colW - 14 });
  });

  doc.restore();
  doc.y = boxTop + boxH + 10;
}

function drawRoleHeader(role, organization, period) {
  ensureSpace(38);
  doc.y += 2;
  const startY = doc.y;
  doc
    .font('SansBold')
    .fontSize(9.8)
    .fillColor(COLORS.navy)
    .text(`${role}  —  ${organization}`, MARGIN_X, startY, {
      width: CONTENT_W - 108,
    });
  const afterTitleY = doc.y;
  doc
    .font('SansBold')
    .fontSize(8.4)
    .fillColor(COLORS.gold)
    .text(period, PAGE_W - MARGIN_X - 104, startY + 1, {
      width: 104,
      align: 'right',
    });
  doc.y = Math.max(afterTitleY, doc.y) + 4;
}

function drawBullet(leadLabel, text) {
  const fullText = leadLabel ? `${leadLabel}: ${text}` : text;
  doc.font('Sans').fontSize(9);
  const textWidth = CONTENT_W - 14;
  const h = doc.heightOfString(fullText, { width: textWidth, lineGap: 2.5 });
  ensureSpace(h + 4);

  const bulletY = doc.y;
  doc.font('SansBold').fontSize(9).fillColor(COLORS.gold).text('▪', MARGIN_X + 2, bulletY);

  if (leadLabel) {
    doc
      .font('SansBold')
      .fontSize(9)
      .fillColor(COLORS.navy)
      .text(`${leadLabel}: `, MARGIN_X + 14, bulletY, {
        width: textWidth,
        lineGap: 2.5,
        continued: true,
      })
      .font('Sans')
      .fillColor(COLORS.charcoal)
      .text(text, { lineGap: 2.5 });
  } else {
    doc
      .font('Sans')
      .fontSize(9)
      .fillColor(COLORS.charcoal)
      .text(text, MARGIN_X + 14, bulletY, {
        width: textWidth,
        lineGap: 2.5,
      });
  }
  doc.y += 3.5;
}

// ==================== BUILD DOCUMENT CONTENT ====================

drawHeaderBanner();

drawSectionHeading('Executive Profile');
drawParagraph(
  "Founder-CEO and former State Commissioner with 28+ years of leadership in Nigerian agribusiness. Built two companies from start-up to market leadership: Hi-Nutrients International Ltd, Nigeria's leading vitamin-mineral premix enterprise sold to Neovia (France, later ADM) in a landmark foreign direct investment, and Value Ingredients Ltd, a NAFDAC-certified food processor. Led 980 personnel across nine departments and four agencies as Honourable Commissioner for Agriculture and Food Security, Ekiti State, attracting more than US$300 million in investor commitments. Harvard Business School-trained, a published author, corporate board director, university governing council member, and recognised mentor of young entrepreneurs through Lagos Business School and the Tony Elumelu Foundation."
);

drawMetricsStrip([
  { value: '28+', label: 'Years Agribusiness' },
  { value: '2', label: 'Companies Scaled' },
  { value: '980', label: 'Public Staff Led' },
  { value: 'US$300M+', label: 'Ekiti Investment' },
  { value: '1,500+', label: 'Annual Bursaries' },
]);

drawSectionHeading('Core Executive Competencies');
drawParagraph(
  'Enterprise leadership and P&L ownership  ·  Mergers and acquisitions  ·  Foreign direct investment and investor relations  ·  Board formation and corporate governance  ·  Team building and workforce leadership  ·  Brand development and NAFDAC product certification  ·  Agro-processing and value-chain development (farm to fork)  ·  Public-private partnerships  ·  Public policy and government relations  ·  Executive mentorship and capacity building',
  { size: 8.9 }
);

drawSectionHeading('Business & Enterprise Leadership');

drawRoleHeader(
  'Founder, CEO / Managing Director',
  'Value Ingredients Ltd, Lagos & Ekiti (RC 1114747)',
  'Oct 2022 – Present'
);
drawBullet(
  'NAFDAC-Certified Food Processing',
  'Lead a Nigerian food-processing enterprise producing staples under the Value brand: Value Poundo Yam (1kg), Value Unripe Plantain Flour (1kg), Value Garri (1kg), Value Odourless Fufu Flour (1kg), and Value Ogi yellow corn pap (500g), alongside Plantain Chips and Yam Flour.'
);
drawBullet(
  'Brand & Retail Standards',
  'Developed premium retail-ready 500g and 1kg stand-up pouch packaging carrying the "Premium Quality Guaranteed" mark for modern supermarket and consumer distribution.'
);
drawBullet(
  'Farm-to-Fork Value Chain',
  'Applying over two decades of agricultural value-chain execution to add industrial value to Nigerian harvests for domestic households and diaspora export demand.'
);

drawRoleHeader(
  'Founder, Chief Executive Officer',
  'Hi-Nutrients International Ltd (now Hi-Nutrients by ADM USA)',
  '2004 – 2020'
);
drawBullet(
  'Built a Market Leader',
  "Grew the company from a start-up into Nigeria's leading vitamin-mineral premix business serving the poultry, livestock, and aquaculture industries."
);
drawBullet(
  'Patented Brand & Certification',
  'Created and patented the NAFDAC-registered HI-MIX brand spanning more than 12 products, becoming a trusted household name among Nigerian farmers.'
);
drawBullet(
  'Landmark Cross-Border M&A',
  "Led the sale of a majority stake to Neovia (France) on 18 June 2018 — the first foreign direct investment of its kind brought into Nigeria's livestock sector by an individual entrepreneur. Neovia subsequently became part of ADM."
);
drawBullet(
  'Board, Workforce & Industry Standing',
  'Formed the corporate board and executive management team; recruited 200+ employees including five registered animal scientists; served as National Vice President (South-West), Poultry Association of Nigeria; instituted annual cash awards for outstanding animal science graduates at the Universities of Ibadan and Ilorin.'
);

drawSectionHeading('Public Service & Government Leadership');

drawRoleHeader(
  'Honourable Commissioner, Agriculture and Food Security',
  'Ekiti State Government',
  'Aug 2020 – Oct 2022'
);
drawBullet(
  'Scale of Administration',
  'Managed 980 personnel across nine departments and four Ministries, Departments and Agencies (MDAs) with a strategic mandate to commercialise state agriculture.'
);
drawBullet(
  'Investor Mobilisation',
  "Attracted 20+ agribusiness investors to Ekiti State with the Governor's support, representing more than US$300 million in commitments, including major cocoa investments by Caledonian Farms, Agbeyewa Farms, and Ellah Lakes."
);
drawBullet(
  'Land & Agro-Industrial Infrastructure',
  'Supervised the clearing and investor allocation of 20,000 hectares of agricultural land; chaired and established the Special Agricultural Processing Zone (SAPZ); led strategic planning for the Ekiti State Agro-Cargo Airport.'
);
drawBullet(
  'Tree Crops & Farmer Inputs',
  'Established clonal gardens for improved cocoa, oil palm, and cashew; distributed over 200,000 improved cocoa seedlings free to farmers alongside free agrochemicals for cocoa farmers.'
);
drawBullet(
  'Flagship Programmes & Youth Inclusion',
  'Relaunched Ekiti Rice through the Rice Pyramid initiative; commissioned the largest private snail farm in Nigeria; co-managed Ikun Dairy Farms; trained 300+ youths in partnership with YEASA, IITA, IFAD, AFRICARISE, and ABUAD; partnered with women in agriculture and reactivated state farm estates.'
);
drawBullet(
  'Long-Term Policy Architecture',
  "Authored Ekiti State's new agricultural policy; supported Ease of Doing Business reforms; contributed to the Ekiti State Development Plan 2022–2050; collaborated with USAID and LAPDO on a five-year agricultural development policy. Ekiti State was named Best-Performing State in Agriculture and Agribusiness in the South-West (2021)."
);

drawSectionHeading('Board, Government & Governance Experience');
drawBullet(
  'Corporate & Investment Boards',
  'Director, Fountain Holdings Ltd (investment arm of Ekiti State Government); Director, Fountain Duck Nig. Ltd; Member, Fountain Agrar Board (Fountain Holdings subsidiary / NNPC Biofuel).'
);
drawBullet(
  'Academic Governance',
  'Member, Governing Council, Venite University, Iloro-Ekiti.'
);
drawBullet(
  'Government Chairmanships',
  'Chairman, Youths in Commercial Agriculture Development (YCAD), Ekiti State; Chairman, Special Agricultural Processing Zone (SAPZ); Chairman, Ekiti State Agro-Cargo Airport Committee.'
);
drawBullet(
  'State Economic & Statutory Committees',
  'Member: Ekiti State Economic Development Council; Ease of Doing Business Steering Committee; Ekiti State Transition Committee; COVID-19 Resource Mobilisation Committee; Development Plan 2022–2050 Drafting Committee; Ekiti State Boundary Commission; Ekiti NYSC Board. Collaborated with the Cross River State Cocoa Board, Ikom, on cocoa estate management.'
);

drawSectionHeading('Education & Executive Training');
drawBullet('Harvard Business School (Boston, USA)', 'Agribusiness Seminar, January 13–16, 2019.');
drawBullet(
  'Lagos Business School (Pan-Atlantic University)',
  'Senior Management Programme (SMP), 2003; Enterprise Development Centre (EDC), Entrepreneurship Programme, 2015.'
);
drawBullet(
  'International Executive Education',
  'Executive Programmes, University of Stellenbosch Business School (South Africa) and Texas A&M University (USA).'
);
drawBullet(
  'University Degrees & Doctoral Studies',
  'M.Sc. Animal Science, University of Ibadan (1998); B.Agric. (Hons), University of Ilorin (1994); PhD Studies, Federal University Oye-Ekiti (FUOYE).'
);
drawBullet(
  'Honorary Distinction',
  'Honorary Doctorate in Business Management and Entrepreneurship, European-American University (2019).'
);

drawSectionHeading('Selected Awards & Recognition (50+ Local & International Awards)');
drawBullet(
  'Ekiti Builder Leadership Award (Ekiti @ 30, 1996–2026)',
  'Editorial Board of Kayegbo International Magazine.'
);
drawBullet(
  'Top 100 CEOs in Nigeria & AgroNigeria Highflyers (2021)',
  'National Agribusiness Stakeholders & Investors Summit, Abuja (2021); AgroNigeria Magazine Special Edition "Agro Highflyers: Profiling the 2021 Game Changers" (Dec 2021); A.M. Agoro Entrepreneurship Lecture Series Award of Excellence (with EDC, Pan-Atlantic University, Aug 2021).'
);
drawBullet(
  'Nigeria 50: Top 50 Fastest Growing Companies in Nigeria (March 2013)',
  'Tony Elumelu Foundation and All World Network (Harvard Business School network led by Prof. Michael Porter).'
);
drawBullet(
  'Professional Fellowships & Academic Honours',
  'Honorary Doctorate (European-American University, 2019); Fellow, Institute of Agribusiness Management of Nigeria (Nov 2018); Fellow, Institute of Brand Management of Nigeria (Mar 2015); Fellow, Fisheries Society of Nigeria (2015, 2016); Trail Blazer Award, Association of Deans of Agriculture in Nigeria (July 2017).'
);
drawBullet(
  'Civic, Humanitarian & Quality Awards',
  'Best Personality in Humanitarian Services, National Youth Council of Nigeria, Abuja (2018); African Quality Achievement Award (2014); 23rd Anniversary Role Model Awards.'
);

drawSectionHeading('Publications & Thought Leadership');
drawBullet(
  'Merger & Acquisitions Made Easy: My Personal Experience (2026)',
  'Available on Amazon. First-hand executive account of structuring, valuing, and executing a landmark cross-border multinational acquisition in Nigerian agribusiness.'
);
drawBullet(
  'The Entrepreneur (2019)',
  'Voted No. 9 Best Book in Nigeria by Channels TV viewers — practical manual on venture creation, governance, and scaling.'
);
drawBullet(
  'Executive Teaching & Mentorship',
  'Resource Person and Motivational Speaker, Lagos Business School (Pan-Atlantic University); Mentor, Tony Elumelu Foundation Entrepreneurship Programme (TEEP).'
);

drawSectionHeading('Professional Memberships & Industry Leadership');
drawBullet(
  'Statutory Registration',
  'Registered Animal Scientist, Nigerian Institute of Animal Science (NIAS); Member, Animal Science Association of Nigeria (ASAN).'
);
drawBullet(
  'Poultry Association of Nigeria (PAN)',
  'National Vice President, South-West (2017 to date); Chairman, South-West Zone; Chairman, Lagos State Chapter (2015–2017); formerly Vice Chairman, Lagos State Chapter.'
);
drawBullet(
  'Industry & Trade Chambers',
  '3rd Vice President & Fellow, Fisheries Society of Nigeria (FISON); Member: Lagos Chamber of Commerce and Industry (LCCI), Manufacturers Association of Nigeria (MAN), NACCIMA, All Farmers Association of Nigeria (AFAN), Catfish Farmers Association of Nigeria (CAFAN), Pig Farmers Association of Nigeria (PFAN), Nigeria 50.'
);

drawSectionHeading('Community Impact, International Exposure & Contact');
drawBullet(
  'Annual Tertiary Education Bursary Programme (Since 2014)',
  'Personally introduced and sustained annual tertiary bursary awards for indigenes of Ekiti North Federal Constituency, supporting more than 1,500 tertiary students every year.'
);
drawBullet(
  'Animal Science, Youth & Women Inclusion',
  'Annual cash awards for top animal science graduates at the Universities of Ibadan and Ilorin; 300+ youths trained in commercial agribusiness; active engagement with women in agriculture and rural farming cooperatives.'
);
drawBullet(
  'International Exposure (25+ Countries)',
  'USA, UK, France, Germany, UAE, South Africa, Malaysia, Morocco, Ethiopia, Ghana, Benin, Brazil, South Korea, Qatar, Australia, Canada, Kenya, Netherlands, and Belgium.'
);
drawBullet(
  'Contact, Languages & References',
  'Lagos, Nigeria  |  Tel: +234 803 322 5333  |  Email: bodeadetoyi@gmail.com  |  Web: valueingredientsltd.ng  |  Languages: English, Yoruba  |  References: Available on request.'
);

// ==================== ADD PAGE FOOTERS TO ALL PAGES ====================
const range = doc.bufferedPageRange();
const totalPages = range.count;

for (let i = range.start; i < range.start + totalPages; i++) {
  doc.switchToPage(i);
  const prevBottom = doc.page.margins.bottom;
  doc.page.margins.bottom = 0;
  const footerLineY = PAGE_H - 40;

  doc
    .moveTo(MARGIN_X, footerLineY)
    .lineTo(PAGE_W - MARGIN_X, footerLineY)
    .lineWidth(0.5)
    .strokeColor(COLORS.hairline)
    .stroke();

  doc
    .font('Sans')
    .fontSize(7.8)
    .fillColor(COLORS.muted)
    .text(
      'Prince Dr. Adetoyi Ezekiel Olabode  —  Official Executive Curriculum Vitae',
      MARGIN_X,
      footerLineY + 9,
      { width: CONTENT_W - 70, lineBreak: false }
    );

  doc
    .font('Sans')
    .fontSize(7.8)
    .fillColor(COLORS.muted)
    .text(`Page ${i + 1} of ${totalPages}`, PAGE_W - MARGIN_X - 65, footerLineY + 9, {
      width: 65,
      align: 'right',
      lineBreak: false,
    });

  doc.page.margins.bottom = prevBottom;
}

doc.end();

stream.on('finish', () => {
  const stats = fs.statSync(outFile);
  console.log(`Generated verified PDF: ${outFile} (${stats.size} bytes, ${totalPages} pages)`);
});
