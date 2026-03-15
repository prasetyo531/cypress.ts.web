export class Random {
  static timestamp(): string {
    return `${Date.now()}`;
  }

  static suffix(prefix: string): string {
    return `${prefix}-${Random.timestamp()}`;
  }
}
