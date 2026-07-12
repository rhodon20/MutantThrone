const CanvasUtils = {
  shadeColor(hex, factor = 1) {
    if (!hex || hex[0] !== '#') return hex || '#ffffff';
    const n = parseInt(hex.slice(1), 16);
    let r = Math.min(255, Math.max(0, Math.round(((n >> 16) & 255) * factor)));
    let g = Math.min(255, Math.max(0, Math.round(((n >> 8) & 255) * factor)));
    let b = Math.min(255, Math.max(0, Math.round((n & 255) * factor)));
    return `rgb(${r},${g},${b})`;
  },

  hexToRgb(hex) {
    if (!hex || hex[0] !== '#') return { r: 255, g: 255, b: 255 };
    const n = parseInt(hex.slice(1), 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  },

  rgbToHex(r, g, b) {
    return '#' + [r, g, b].map(c => {
      const hex = Math.min(255, Math.max(0, Math.round(c))).toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    }).join('');
  },

  lerpColor(c1, c2, t) {
    const rgb1 = this.hexToRgb(c1);
    const rgb2 = this.hexToRgb(c2);
    return this.rgbToHex(
      MathUtils.lerp(rgb1.r, rgb2.r, t),
      MathUtils.lerp(rgb1.g, rgb2.g, t),
      MathUtils.lerp(rgb1.b, rgb2.b, t)
    );
  },

  drawShadow(ctx, x, y, rx, ry) {
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  },

  drawGlow(ctx, x, y, r, color, intensity = 1) {
    ctx.save();
    ctx.shadowBlur = r * 2;
    ctx.shadowColor = color;
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.3 * intensity;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  },

  drawTextWithOutline(ctx, text, x, y, color, outlineColor = '#000', outlineWidth = 3) {
    ctx.font = 'bold 22px "VT323"';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.strokeStyle = outlineColor;
    ctx.lineWidth = outlineWidth;
    ctx.strokeText(text, x, y);
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
  },

  drawHexagon(ctx, x, y, r, rotation = 0) {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2 + rotation;
      const px = x + Math.cos(angle) * r;
      const py = y + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
  },

  drawStar(ctx, x, y, outerR, innerR, points = 5) {
    ctx.beginPath();
    for (let i = 0; i < points * 2; i++) {
      const angle = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
      const r = i % 2 === 0 ? outerR : innerR;
      const px = x + Math.cos(angle) * r;
      const py = y + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
  },

  drawDiamond(ctx, x, y, w, h) {
    ctx.beginPath();
    ctx.moveTo(x, y - h / 2);
    ctx.lineTo(x + w / 2, y);
    ctx.lineTo(x, y + h / 2);
    ctx.lineTo(x - w / 2, y);
    ctx.closePath();
  }
};
