const Collision = {
  rectCircle(rect, circle) {
    const dx = Math.abs(circle.x - (rect.x + rect.w / 2));
    const dy = Math.abs(circle.y - (rect.y + rect.h / 2));
    if (dx > (rect.w / 2 + circle.r) || dy > (rect.h / 2 + circle.r)) return false;
    if (dx <= (rect.w / 2) || dy <= (rect.h / 2)) return true;
    const cornerDist = Math.pow(dx - rect.w / 2, 2) + Math.pow(dy - rect.h / 2, 2);
    return cornerDist <= Math.pow(circle.r, 2);
  },

  circleCircle(x1, y1, r1, x2, y2, r2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dist = dx * dx + dy * dy;
    const sumR = r1 + r2;
    return dist <= sumR * sumR;
  },

  pointInRect(px, py, rx, ry, rw, rh) {
    return px >= rx && px <= rx + rw && py >= ry && py <= ry + rh;
  },

  pointInCircle(px, py, cx, cy, r) {
    const dx = px - cx;
    const dy = py - cy;
    return dx * dx + dy * dy <= r * r;
  },

  resolveCircleRect(rect, circle) {
    const cx = rect.x + rect.w / 2;
    const cy = rect.y + rect.h / 2;
    const dx = circle.x - cx;
    const dy = circle.y - cy;
    const halfW = rect.w / 2;
    const halfH = rect.h / 2;

    const closestX = MathUtils.clamp(circle.x, rect.x, rect.x + rect.w);
    const closestY = MathUtils.clamp(circle.y, rect.y, rect.y + rect.h);

    const distX = circle.x - closestX;
    const distY = circle.y - closestY;
    const dist = Math.sqrt(distX * distX + distY * distY);

    if (dist < circle.r && dist > 0) {
      const overlap = circle.r - dist;
      const nx = distX / dist;
      const ny = distY / dist;
      return { x: circle.x + nx * overlap, y: circle.y + ny * overlap, nx, ny, overlap };
    }

    if (dist === 0) {
      const overlapX = halfW + circle.r - Math.abs(dx);
      const overlapY = halfH + circle.r - Math.abs(dy);
      if (overlapX < overlapY) {
        return { x: circle.x + (dx > 0 ? overlapX : -overlapX), y: circle.y, nx: dx > 0 ? 1 : -1, ny: 0, overlap: overlapX };
      } else {
        return { x: circle.x, y: circle.y + (dy > 0 ? overlapY : -overlapY), nx: 0, ny: dy > 0 ? 1 : -1, overlap: overlapY };
      }
    }

    return null;
  },

  lineCircle(x1, y1, x2, y2, cx, cy, r) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const fx = x1 - cx;
    const fy = y1 - cy;

    const a = dx * dx + dy * dy;
    const b = 2 * (fx * dx + fy * dy);
    const c = fx * fx + fy * fy - r * r;

    let discriminant = b * b - 4 * a * c;
    if (discriminant < 0) return false;

    discriminant = Math.sqrt(discriminant);
    const t1 = (-b - discriminant) / (2 * a);
    const t2 = (-b + discriminant) / (2 * a);

    if (t1 >= 0 && t1 <= 1) return true;
    if (t2 >= 0 && t2 <= 1) return true;
    return false;
  }
};
