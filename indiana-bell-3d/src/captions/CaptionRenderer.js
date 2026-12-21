/**
 * Style Bible Sec 5.3 burned-in 1-2 word pop-in caption overlay (`1080x1920` logical canvas).
 * Anchor strip: x = 50% (540px), y ≈ 70.4% (1352px). Solid #FFFFFF with #000000 outer stroke.
 */

export class CaptionRenderer {
  constructor(canvas, captions = []) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.captions = captions;
    this.width = 1080;
    this.height = 1920;
    this.anchorY = Math.round(this.height * 0.704); // 1352px inside 68.5%-72.5% band
    this.fontSpec = '900 72px "Montserrat", "Arial Black", "Segoe UI", sans-serif';
  }

  setCaptions(captions) {
    this.captions = captions || [];
  }

  findActiveCaption(t) {
    for (let i = 0; i < this.captions.length; i++) {
      const cap = this.captions[i];
      if (t >= cap.start - 0.004 && t <= cap.end) {
        return cap;
      }
    }
    return null;
  }

  computeScale(t, cap) {
    const dur = cap.end - cap.start;
    if (dur < 0.14) {
      // Mode B hard snap for ultra-fast bursts
      return 1.0;
    }
    // Mode A 3-frame elastic bounce at 30 fps (~100 ms): 0.85 -> 1.05 -> 1.00
    const age = Math.max(0, t - cap.start);
    const frameDur = 1.0 / 30.0;
    if (age < frameDur) {
      const u = age / frameDur;
      return 0.85 + 0.12 * u;
    }
    if (age < frameDur * 2.0) {
      const u = (age - frameDur) / frameDur;
      return 0.97 + 0.08 * u; // peaks at 1.05
    }
    if (age < frameDur * 3.0) {
      const u = (age - frameDur * 2.0) / frameDur;
      return 1.05 - 0.05 * u;
    }
    return 1.0;
  }

  render(t) {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    const cap = this.findActiveCaption(t);
    if (!cap || !cap.text) return;

    const scale = this.computeScale(t, cap);
    ctx.save();
    ctx.translate(this.width * 0.5, this.anchorY);
    ctx.scale(scale, scale);

    ctx.font = this.fontSpec;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.miterLimit = 2;

    // Pass 1: drop shadow + thick rounded outer black stroke (~6.5 px outer perimeter)
    ctx.shadowColor = "rgba(0, 0, 0, 0.85)";
    ctx.shadowOffsetX = 4;
    ctx.shadowOffsetY = 5;
    ctx.shadowBlur = 4;
    ctx.strokeStyle = "#000000";
    ctx.lineWidth = 13;
    ctx.strokeText(cap.text, 0, 0);

    // Pass 2: clean shadowless crisp solid #FFFFFF interior fill
    ctx.shadowColor = "transparent";
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#FFFFFF";
    ctx.fillText(cap.text, 0, 0);

    ctx.restore();
  }
}
