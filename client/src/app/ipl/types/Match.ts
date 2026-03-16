export class Match {
  constructor(
    public matchId: number,
    public firstTeamId: number,
    public secondTeamId: number,
    public matchDate: Date,
    public venue: string,
    public result: string,
    public status: string,
    public winnerTeamId: number
  ) {}


  displayInfo(): void {
    console.log(`Match ID: ${this.matchId}`);
    const dateStr =
      this.matchDate instanceof Date
        ? this.matchDate.toISOString()
        : String(this.matchDate);
    console.log(`Date: ${dateStr}`);
    console.log(`Venue: ${this.venue}`);
  }
}