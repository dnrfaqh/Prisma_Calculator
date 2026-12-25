export type Channel = { id: number; name: string; margin: string; customers: string };

export const REGULAR_IDS = [3, 4, 7];

/** "12,5" -> 1250 (basis poin). null jika tidak valid. */
export function parseMargin(text: string): number | null {
  const t = text.trim().replace(",", ".");
  if (!/^\d+(\.\d{1,2})?$/.test(t)) return null;
  const bp = Math.round(Number(t) * 100);
  return bp < 10000 ? bp : null;
}

/** Teks format Indonesia ("100.000,5") menjadi teks rapi, maksimal 2 desimal. */
export function formatPrice(text: string): string {
  const [whole, ...rest] = text.replace(/[^\d,]/g, "").split(",");
  const int = whole.slice(0, 11).replace(/^0+(?=\d)/, "");
  const head = int ? Number(int).toLocaleString("id-ID") : rest.length ? "0" : "";
  return rest.length ? `${head},${rest.join("").slice(0, 2)}` : head;
}

export function toSen(text: string): number {
  const [int, dec = ""] = text.replace(/\./g, "").split(",");
  return Number(int || 0) * 100 + Number(dec.padEnd(2, "0"));
}

/** ceil500(exPpn / (1 - margin) * 1,11), dihitung dengan bilangan bulat. */
export function finalPrice(sen: number, margin: string): number | null {
  const bp = parseMargin(margin);
  if (bp === null || sen <= 0) return null;
  // BigInt: tetap tepat untuk harga besar. sen = rupiah x 100.
  const num = BigInt(sen) * 111n;
  const den = BigInt(10000 - bp) * 500n;
  return Number((num + den - 1n) / den) * 500;
}

const rows: [string, string][] = [
  ["15", "PIMA Maxxis"],
  ["25", "PIMA Trivium, PIMA TT Techno"],
  ["35", "PIMA Sakura, PIMA Puri, PIMA Graha KIIC, PIMA Treepark, PIMA Senayan, PIMA Verde"],
  ["35", "PIMA Delonix"],
  ["15", ""],
  ["15", ""],
  ["35", "PIMA Verde 2"],
  ["20", "PIMA Mattel"],
];
export const DEFAULTS: Channel[] = rows.map(([margin, customers], i) => ({ id: i + 1, name: `Channel ${i + 1}`, margin, customers }));
