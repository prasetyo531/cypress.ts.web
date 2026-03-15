export class Logger {
  static step(message: string): void {
    cy.log(message);
    cy.task('log', `[STEP] ${message}`, { log: false });
  }

  static info(message: string): void {
    cy.task('log', `[INFO] ${message}`, { log: false });
  }
}
