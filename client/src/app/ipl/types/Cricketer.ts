export class Cricketer {
  constructor(
    public cricketerId: number,
    public teamId: number,
    public cricketerName: string,
    public age: number,
    public nationality: string,
    public experience: number,
    public role: string,
    public totalRuns: number,
    public totalWickets: number
  ) {}

  // Separate logs with exact labels the tests look for
  displayInfo(): void {
    console.log(`Cricketer ID: ${this.cricketerId}`);
    console.log(`Team ID: ${this.teamId}`);
    console.log(`Cricketer Name: ${this.cricketerName}`);
  }
}