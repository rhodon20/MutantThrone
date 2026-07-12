class DifficultyDirector {
  constructor() {
    this.playerPerformance = 0.5;
    this.adjustmentRate = 0.01;
  }

  update(playerHpPercent, enemiesKilled, damageTaken) {
    if (playerHpPercent > 0.7) {
      this.playerPerformance = Math.min(1, this.playerPerformance + this.adjustmentRate);
    } else if (playerHpPercent < 0.3) {
      this.playerPerformance = Math.max(0, this.playerPerformance - this.adjustmentRate);
    }
  }

  getLootMultiplier() {
    if (this.playerPerformance < 0.3) return 1.3;
    if (this.playerPerformance > 0.7) return 0.8;
    return 1.0;
  }

  getEnemyAggression() {
    if (this.playerPerformance > 0.7) return 1.2;
    if (this.playerPerformance < 0.3) return 0.8;
    return 1.0;
  }

  getSpawnRate() {
    if (this.playerPerformance > 0.7) return 0.9;
    if (this.playerPerformance < 0.3) return 1.1;
    return 1.0;
  }
}
