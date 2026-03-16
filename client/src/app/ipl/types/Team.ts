export class Team {
  constructor(
    public teamId: number,
    public teamName: string,
    public location: string,
    public ownerName: string,
    public establishmentYear: number
  ) {}


  displayInfo(): void {
    console.log(`Team ID: ${this.teamId}`);
    console.log(`Team Name: ${this.teamName}`);
    console.log(`Location: ${this.location}`);
  }
}