import { jsPDF } from 'jspdf';
import { getAlbumById, MODEL_PROFILE } from '../data/portfolioData';

const PORTFOLIO_URL = 'https://teratran2908-cyber.github.io/portfolio/';
const HIGHLIGHT_ALBUM_IDS = ['hong-nhan-giua-thac-ngan', 'mong-co', 'huyen-anh'];

const CANVAS_W = 1654;
const CANVAS_H = 2339;
const PAD_X = 100;
const INNER_W = CANVAS_W - PAD_X * 2;

function getObjectPosPercent(objectPosition?: string): { px: number; py: number } {
  if (!objectPosition) return { px: 0.5, py: 0.22 };
  const parts = objectPosition.trim().split(/\s+/);
  const parse = (val: string | undefined, fallback: number) => {
    if (!val) return fallback;
    if (val.endsWith('%')) {
      const n = Number.parseFloat(val);
      return Number.isFinite(n) ? Math.min(1, Math.max(0, n / 100)) : fallback;
    }
    return fallback;
  };
  return { px: parse(parts[0], 0.5), py: parse(parts[1], 0.22) };
}

async function loadCorsImage(driveId: string, size = 1000): Promise<HTMLImageElement | null> {
  const urls = [
    `https://lh3.googleusercontent.com/d/${driveId}=w${size}`,
    `https://drive.google.com/thumbnail?id=${driveId}&sz=w${size}`,
  ];

  for (const url of urls) {
    try {
      const res = await fetch(url, { mode: 'cors', referrerPolicy: 'no-referrer' });
      if (!res.ok) continue;
      const blob = await res.blob();
      const objectUrl = URL.createObjectURL(blob);
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error('Image decode failed'));
        el.src = objectUrl;
      });
      URL.revokeObjectURL(objectUrl);
      return img;
    } catch {
      // Try next fallback URL
    }
  }
  return null;
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement | null,
  x: number,
  y: number,
  w: number,
  h: number,
  objectPosition?: string
) {
  ctx.save();
  ctx.fillStyle = '#E5DEC9';
  ctx.fillRect(x, y, w, h);

  if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
    const { px, py } = getObjectPosPercent(objectPosition);
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const boxRatio = w / h;

    let sx = 0;
    let sy = 0;
    let sw = img.naturalWidth;
    let sh = img.naturalHeight;

    if (imgRatio > boxRatio) {
      sw = img.naturalHeight * boxRatio;
      sx = (img.naturalWidth - sw) * px;
    } else {
      sh = img.naturalWidth / boxRatio;
      sy = (img.naturalHeight - sh) * py;
    }

    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  }

  ctx.strokeStyle = 'rgba(44, 37, 32, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x, y, w, h);
  ctx.restore();
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(/\s+/);
  let line = '';
  let currY = y;

  for (let i = 0; i < words.length; i += 1) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, currY);
      line = words[i];
      currY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, currY);
    currY += lineHeight;
  }
  return currY;
}

export async function downloadCompCardPdf(): Promise<void> {
  // Ensure web fonts with Vietnamese diacritics are loaded before drawing
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const highlights = HIGHLIGHT_ALBUM_IDS.map((id) => getAlbumById(id)).filter(
    (a): a is NonNullable<typeof a> => Boolean(a)
  );

  // Load real photos via CORS fetch so canvas is never tainted
  const [portraitImg, ...highlightImgs] = await Promise.all([
    loadCorsImage(MODEL_PROFILE.aboutPortrait.driveId, 1100),
    ...highlights.map((album) => loadCorsImage(album.cover.driveId, 900)),
  ]);

  const canvas = document.createElement('canvas');
  canvas.width = CANVAS_W;
  canvas.height = CANVAS_H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  // Warm ivory editorial paper base
  ctx.fillStyle = '#F6F2EA';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Subtle fine outer hairline border
  ctx.strokeStyle = 'rgba(44, 37, 32, 0.14)';
  ctx.lineWidth = 2;
  ctx.strokeRect(46, 46, CANVAS_W - 92, CANVAS_H - 92);

  // Header
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#72222A';
  ctx.font = '500 20px "Be Vietnam Pro", sans-serif';
  ctx.fillText('HỒ SƠ NGƯỜI MẪU  ·  COMP CARD', PAD_X, 98);

  ctx.fillStyle = '#1D1916';
  ctx.font = '300 96px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(MODEL_PROFILE.stageName, PAD_X, 134);

  ctx.fillStyle = '#4C443C';
  ctx.font = 'italic 36px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(`${MODEL_PROFILE.fullName} — ${MODEL_PROFILE.profession}`, PAD_X, 238);

  // Right-aligned contact details
  ctx.textAlign = 'right';
  ctx.fillStyle = '#1D1916';
  ctx.font = '500 22px "Be Vietnam Pro", sans-serif';
  ctx.fillText(MODEL_PROFILE.location, CANVAS_W - PAD_X, 148);
  ctx.fillStyle = '#4C443C';
  ctx.font = '400 21px "Be Vietnam Pro", sans-serif';
  ctx.fillText(MODEL_PROFILE.contact.email, CANVAS_W - PAD_X, 184);
  ctx.fillText(MODEL_PROFILE.contact.facebookLabel, CANVAS_W - PAD_X, 218);
  ctx.textAlign = 'left';

  // Header divider
  ctx.strokeStyle = 'rgba(44, 37, 32, 0.25)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(PAD_X, 304);
  ctx.lineTo(CANVAS_W - PAD_X, 304);
  ctx.stroke();

  // Main Split: Left Portrait
  const mainY = 352;
  const portraitW = 600;
  const portraitH = 800;
  drawCoverImage(
    ctx,
    portraitImg,
    PAD_X,
    mainY,
    portraitW,
    portraitH,
    MODEL_PROFILE.aboutPortrait.objectPosition
  );

  ctx.fillStyle = '#665C52';
  ctx.font = '400 17px "Be Vietnam Pro", sans-serif';
  ctx.fillText(MODEL_PROFILE.aboutPortrait.caption.toUpperCase(), PAD_X, mainY + portraitH + 18);

  // Right Column: Measurements + Bio
  const rx = PAD_X + portraitW + 64;
  const rw = CANVAS_W - PAD_X - rx;

  // Measurements box
  const statsBoxH = 158;
  ctx.fillStyle = '#EFE9DD';
  ctx.fillRect(rx, mainY, rw, statsBoxH);
  ctx.strokeStyle = 'rgba(44, 37, 32, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(rx, mainY, rw, statsBoxH);

  const colW = rw / MODEL_PROFILE.stats.length;
  MODEL_PROFILE.stats.forEach((stat, i) => {
    const cx = rx + i * colW + 26;
    ctx.fillStyle = '#665C52';
    ctx.font = '500 16px "Be Vietnam Pro", sans-serif';
    ctx.fillText(stat.label, cx, mainY + 30);

    ctx.fillStyle = '#1D1916';
    ctx.font = '400 62px "Antonio", "Be Vietnam Pro", sans-serif';
    ctx.fillText(stat.value, cx, mainY + 60);
    const valW = ctx.measureText(stat.value).width;

    ctx.fillStyle = '#72222A';
    ctx.font = '400 22px "Antonio", "Be Vietnam Pro", sans-serif';
    ctx.fillText(stat.unit, cx + valW + 6, mainY + 90);
  });

  // Quick Info 2x2 Grid
  const infoY = mainY + statsBoxH + 46;
  const infoCol2X = rx + rw * 0.52;
  const drawInfoCell = (label: string, value: string, cx: number, cy: number, valueColor = '#1D1916') => {
    ctx.fillStyle = '#665C52';
    ctx.font = '500 16px "Be Vietnam Pro", sans-serif';
    ctx.fillText(label, cx, cy);
    ctx.fillStyle = valueColor;
    ctx.font = '500 24px "Be Vietnam Pro", sans-serif';
    ctx.fillText(value, cx, cy + 28);
  };

  drawInfoCell('NĂM SINH', MODEL_PROFILE.birthYear, rx, infoY);
  drawInfoCell('CÂN NẶNG', '57 kg', infoCol2X, infoY);
  drawInfoCell('TRẠNG THÁI', MODEL_PROFILE.availability, rx, infoY + 86, '#72222A');
  drawInfoCell('KHU VỰC', MODEL_PROFILE.location, infoCol2X, infoY + 86);

  // Subtle divider
  const bioRuleY = infoY + 174;
  ctx.strokeStyle = 'rgba(44, 37, 32, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(rx, bioRuleY);
  ctx.lineTo(rx + rw, bioRuleY);
  ctx.stroke();

  // Bio
  let cursorY = bioRuleY + 34;
  ctx.fillStyle = '#72222A';
  ctx.font = '500 17px "Be Vietnam Pro", sans-serif';
  ctx.fillText('GIỚI THIỆU', rx, cursorY);
  cursorY += 34;

  ctx.fillStyle = '#3E362F';
  ctx.font = '400 23px "Be Vietnam Pro", sans-serif';
  cursorY = drawWrappedText(ctx, MODEL_PROFILE.about.paragraphs[0], rx, cursorY, rw, 36);

  // Fields
  cursorY += 34;
  ctx.fillStyle = '#72222A';
  ctx.font = '500 17px "Be Vietnam Pro", sans-serif';
  ctx.fillText('LĨNH VỰC HỢP TÁC', rx, cursorY);
  cursorY += 34;

  ctx.fillStyle = '#2C2520';
  ctx.font = '400 22px "Be Vietnam Pro", sans-serif';
  drawWrappedText(ctx, MODEL_PROFILE.about.fields.join(' · '), rx, cursorY, rw, 35);

  // Highlights Section
  const stripRuleY = 1272;
  ctx.strokeStyle = 'rgba(44, 37, 32, 0.22)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(PAD_X, stripRuleY);
  ctx.lineTo(CANVAS_W - PAD_X, stripRuleY);
  ctx.stroke();

  ctx.fillStyle = '#72222A';
  ctx.font = '500 18px "Be Vietnam Pro", sans-serif';
  ctx.fillText(
    'BỘ ẢNH TIÊU BIỂU  (12 BỘ ẢNH  ·  60 KHUNG HÌNH TRÊN PORTFOLIO)',
    PAD_X,
    stripRuleY + 34
  );

  const gap = 44;
  const cardW = (INNER_W - gap * 2) / 3;
  const cardH = Math.round(cardW * (4 / 3));
  const cardY = stripRuleY + 84;

  highlights.forEach((album, idx) => {
    const cx = PAD_X + idx * (cardW + gap);
    drawCoverImage(
      ctx,
      highlightImgs[idx] || null,
      cx,
      cardY,
      cardW,
      cardH,
      album.cover.objectPosition
    );

    ctx.fillStyle = '#1D1916';
    ctx.font = '500 32px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(album.title, cx, cardY + cardH + 22);

    ctx.fillStyle = '#665C52';
    ctx.font = '400 16px "Be Vietnam Pro", sans-serif';
    ctx.fillText(
      `${album.category.toUpperCase()}  ·  ${album.media.length} ẢNH`,
      cx,
      cardY + cardH + 64
    );
  });

  // Footer strictly inside single A4 page
  const footerRuleY = 2160;
  ctx.strokeStyle = 'rgba(44, 37, 32, 0.2)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(PAD_X, footerRuleY);
  ctx.lineTo(CANVAS_W - PAD_X, footerRuleY);
  ctx.stroke();

  ctx.fillStyle = '#5C5349';
  ctx.font = '400 19px "Be Vietnam Pro", sans-serif';
  ctx.fillText(`Portfolio trực tuyến: ${PORTFOLIO_URL}`, PAD_X, footerRuleY + 30);

  ctx.textAlign = 'right';
  ctx.fillText(`${MODEL_PROFILE.stageName}  ·  EST. ${MODEL_PROFILE.birthYear}`, CANVAS_W - PAD_X, footerRuleY + 30);
  ctx.textAlign = 'left';

  // Export clean single-page A4 PDF
  const dataUrl = canvas.toDataURL('image/jpeg', 0.93);
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });
  pdf.addImage(dataUrl, 'JPEG', 0, 0, 210, 297);
  pdf.save('TERA-TRAN-Comp-Card.pdf');
}
