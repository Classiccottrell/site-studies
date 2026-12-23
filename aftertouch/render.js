const turn = Math.PI * 2;
const ink = '49, 36, 96';
const accent = '#8a2f3d';

function sample(points, width, height) {
  let length = 0;
  const path = points.map(({ x, y }, index) => {
    const prior = points[index - 1];
    if (prior) length += Math.hypot((x - prior.x) * width, (y - prior.y) * height);
    return { x: x * width, y: y * height, length };
  });
  if (!length) return path.slice(0, 1);

  const count = Math.min(252, Math.max(4, Math.ceil(length / (Math.min(width, height) * .006))));
  let right = 1;
  return Array.from({ length: count }, (_, index) => {
    if (index === 0) return path[0];
    const distance = index / (count - 1) * length;
    while (right < path.length - 1 && path[right].length < distance) right++;
    const a = path[right - 1];
    const b = path[right];
    const fraction = (distance - a.length) / (b.length - a.length);
    return { x: a.x + fraction * (b.x - a.x), y: a.y + fraction * (b.y - a.y) };
  });
}

function sectionPoint(section, angle) {
  const x = Math.cos(angle) * section.major;
  const y = Math.sin(angle) * section.minor;
  return {
    x: section.x + x * Math.cos(section.angle) - y * Math.sin(section.angle),
    y: section.y + x * Math.sin(section.angle) + y * Math.cos(section.angle),
  };
}

function halfLoop(ctx, section, start) {
  const { x, y } = sectionPoint(section, start);
  ctx.moveTo(x, y);
  ctx.ellipse(section.x, section.y, section.major, section.minor, section.angle, start, start + Math.PI);
}

function dot(ctx, point, radius) {
  ctx.beginPath();
  ctx.arc(point.x, point.y, radius, 0, turn);
  ctx.fill();
}

export function drawScore(ctx, points, progress = null) {
  const { a, d } = ctx.getTransform();
  const width = ctx.canvas.width / a;
  const height = ctx.canvas.height / d;
  const scale = Math.min(width, height);

  ctx.save();
  const paper = ctx.createLinearGradient(width, 0, 0, height);
  paper.addColorStop(0, '#ebf2b3');
  paper.addColorStop(.55, '#e3eea1');
  paper.addColorStop(1, '#dce994');
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, width, height);

  const path = sample(points, width, height);
  if (path.length < 2) {
    if (path.length) {
      ctx.fillStyle = accent;
      dot(ctx, path[0], Math.max(2, scale * .006));
    }
    ctx.restore();
    return;
  }

  // Each contour projects a cross-section as the ribbon rolls around the stroke.
  const sections = path.map((point, index) => {
    const t = index / (path.length - 1);
    const before = path[Math.max(0, index - 3)];
    const after = path[Math.min(path.length - 1, index + 3)];
    const roll = turn * (2.15 * t + .09 * Math.sin(turn * t));
    const swell = .56 + .44 * Math.cos(turn * (1.7 * t - .24)) ** 2;
    const major = scale * (.015 + .18 * swell * Math.sin(Math.PI * t) ** .56);
    const minor = major * (.085 + .63 * Math.abs(Math.cos(roll)));
    const tangent = Math.atan2(after.y - before.y, after.x - before.x);
    return {
      x: (point.x * 2 + before.x + after.x) / 4,
      y: (point.y * 2 + before.y + after.y) / 4,
      angle: tangent + Math.PI / 2 + .54 * Math.sin(roll),
      major,
      minor,
      roll,
    };
  });
  const fine = Math.max(.64, scale * .00155);
  ctx.lineWidth = fine;
  ctx.strokeStyle = `rgba(${ink}, .25)`;
  ctx.beginPath();
  sections.forEach(section => halfLoop(ctx, section, Math.PI));
  ctx.stroke();

  // A few longitudinal threads make the change in depth legible at each turn.
  ctx.lineWidth = fine * .76;
  ctx.strokeStyle = `rgba(${ink}, .32)`;
  ctx.beginPath();
  for (let thread = 0; thread < 6; thread++) {
    sections.forEach((section, index) => {
      const { x, y } = sectionPoint(section, thread * turn / 6 - section.roll * .29);
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
  }
  ctx.stroke();

  ctx.lineWidth = fine;
  ctx.strokeStyle = `rgba(${ink}, .63)`;
  ctx.beginPath();
  sections.forEach((section, index) => {
    if (index % 5 !== 0) halfLoop(ctx, section, 0);
  });
  ctx.stroke();

  ctx.lineWidth = fine * 1.16;
  ctx.strokeStyle = '#241b51';
  ctx.beginPath();
  sections.forEach((section, index) => {
    if (index % 5 === 0) halfLoop(ctx, section, 0);
  });
  ctx.stroke();

  ctx.fillStyle = accent;
  const bead = Math.max(2, scale * .005);
  dot(ctx, path[0], bead);
  dot(ctx, path.at(-1), bead);
  for (const t of [.34, .66]) {
    const section = sections[Math.round(t * (sections.length - 1))];
    dot(ctx, sectionPoint(section, .4), bead * .64);
  }
  if (progress !== null) {
    const point = path[Math.round(Math.max(0, Math.min(1, progress)) * (path.length - 1))];
    ctx.fillStyle = '#f4f5ca';
    dot(ctx, point, bead * 2.5);
    ctx.fillStyle = accent;
    dot(ctx, point, bead * 1.6);
  }
  ctx.restore();
}
