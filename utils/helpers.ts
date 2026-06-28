export function generateEmail(): string {

  return "user" + Date.now() + "@test.com";

}

export function getRandomNumber(min: number, max: number): number {

  return Math.floor(Math.random() * (max - min)) + min;

}

export function getCurrentDate(): string {

  return new Date().toISOString();

}

export function parsePrice(priceText : string) : number {
  return parseInt(priceText.trim().replace("Rs. ", ""));
}