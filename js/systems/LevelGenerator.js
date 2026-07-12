class LevelGenerator {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }

  generate(wave) {
    const props = [];
    const numProps = 6 + Math.floor(wave * 0.5);

    for (let i = 0; i < numProps; i++) {
      let x, y, w, h, valid = false;
      let attempts = 0;
      while (!valid && attempts < 20) {
        x = 50 + Math.random() * (this.width - 100);
        y = 50 + Math.random() * (this.height - 100);
        w = 30 + Math.random() * 50;
        h = 30 + Math.random() * 50;
        const distToCenter = Math.hypot(x - this.width / 2, y - this.height / 2);
        if (distToCenter > 100) valid = true;
        attempts++;
      }
      if (valid) {
        props.push(new Prop(x, y, w, h, Math.random() > 0.5 ? 'wall' : 'cactus'));
      }
    }

    return props;
  }
}
