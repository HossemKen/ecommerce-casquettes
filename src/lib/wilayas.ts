// The 58 Algerian wilayas with home-delivery prices (in DZD).
// Prices are sensible defaults — edit them to match your real courier rates.

export interface Wilaya {
  code: string;
  ar: string;
  fr: string;
  price: number; // home delivery price in DZD
}

export const WILAYAS: Wilaya[] = [
  { code: "01", ar: "أدرار", fr: "Adrar", price: 1000 },
  { code: "02", ar: "الشلف", fr: "Chlef", price: 700 },
  { code: "03", ar: "الأغواط", fr: "Laghouat", price: 800 },
  { code: "04", ar: "أم البواقي", fr: "Oum El Bouaghi", price: 700 },
  { code: "05", ar: "باتنة", fr: "Batna", price: 700 },
  { code: "06", ar: "بجاية", fr: "Béjaïa", price: 700 },
  { code: "07", ar: "بسكرة", fr: "Biskra", price: 800 },
  { code: "08", ar: "بشار", fr: "Béchar", price: 1000 },
  { code: "09", ar: "البليدة", fr: "Blida", price: 500 },
  { code: "10", ar: "البويرة", fr: "Bouira", price: 600 },
  { code: "11", ar: "تمنراست", fr: "Tamanrasset", price: 1400 },
  { code: "12", ar: "تبسة", fr: "Tébessa", price: 800 },
  { code: "13", ar: "تلمسان", fr: "Tlemcen", price: 800 },
  { code: "14", ar: "تيارت", fr: "Tiaret", price: 700 },
  { code: "15", ar: "تيزي وزو", fr: "Tizi Ouzou", price: 600 },
  { code: "16", ar: "الجزائر", fr: "Alger", price: 400 },
  { code: "17", ar: "الجلفة", fr: "Djelfa", price: 800 },
  { code: "18", ar: "جيجل", fr: "Jijel", price: 700 },
  { code: "19", ar: "سطيف", fr: "Sétif", price: 700 },
  { code: "20", ar: "سعيدة", fr: "Saïda", price: 800 },
  { code: "21", ar: "سكيكدة", fr: "Skikda", price: 700 },
  { code: "22", ar: "سيدي بلعباس", fr: "Sidi Bel Abbès", price: 800 },
  { code: "23", ar: "عنابة", fr: "Annaba", price: 700 },
  { code: "24", ar: "قالمة", fr: "Guelma", price: 700 },
  { code: "25", ar: "قسنطينة", fr: "Constantine", price: 700 },
  { code: "26", ar: "المدية", fr: "Médéa", price: 600 },
  { code: "27", ar: "مستغانم", fr: "Mostaganem", price: 700 },
  { code: "28", ar: "المسيلة", fr: "M'Sila", price: 700 },
  { code: "29", ar: "معسكر", fr: "Mascara", price: 700 },
  { code: "30", ar: "ورقلة", fr: "Ouargla", price: 1000 },
  { code: "31", ar: "وهران", fr: "Oran", price: 700 },
  { code: "32", ar: "البيض", fr: "El Bayadh", price: 1000 },
  { code: "33", ar: "إليزي", fr: "Illizi", price: 1400 },
  { code: "34", ar: "برج بوعريريج", fr: "Bordj Bou Arréridj", price: 700 },
  { code: "35", ar: "بومرداس", fr: "Boumerdès", price: 500 },
  { code: "36", ar: "الطارف", fr: "El Tarf", price: 800 },
  { code: "37", ar: "تندوف", fr: "Tindouf", price: 1400 },
  { code: "38", ar: "تيسمسيلت", fr: "Tissemsilt", price: 700 },
  { code: "39", ar: "الوادي", fr: "El Oued", price: 900 },
  { code: "40", ar: "خنشلة", fr: "Khenchela", price: 800 },
  { code: "41", ar: "سوق أهراس", fr: "Souk Ahras", price: 800 },
  { code: "42", ar: "تيبازة", fr: "Tipaza", price: 500 },
  { code: "43", ar: "ميلة", fr: "Mila", price: 700 },
  { code: "44", ar: "عين الدفلى", fr: "Aïn Defla", price: 600 },
  { code: "45", ar: "النعامة", fr: "Naâma", price: 1000 },
  { code: "46", ar: "عين تموشنت", fr: "Aïn Témouchent", price: 800 },
  { code: "47", ar: "غرداية", fr: "Ghardaïa", price: 900 },
  { code: "48", ar: "غليزان", fr: "Relizane", price: 700 },
  { code: "49", ar: "المغير", fr: "El M'Ghair", price: 1000 },
  { code: "50", ar: "المنيعة", fr: "El Meniaa", price: 1100 },
  { code: "51", ar: "أولاد جلال", fr: "Ouled Djellal", price: 900 },
  { code: "52", ar: "برج باجي مختار", fr: "Bordj Badji Mokhtar", price: 1600 },
  { code: "53", ar: "بني عباس", fr: "Béni Abbès", price: 1200 },
  { code: "54", ar: "تيميمون", fr: "Timimoun", price: 1200 },
  { code: "55", ar: "تقرت", fr: "Touggourt", price: 1000 },
  { code: "56", ar: "جانت", fr: "Djanet", price: 1600 },
  { code: "57", ar: "عين صالح", fr: "In Salah", price: 1400 },
  { code: "58", ar: "عين قزام", fr: "In Guezzam", price: 1600 },
];

const BY_CODE = new Map(WILAYAS.map((w) => [w.code, w]));

export function getWilaya(code: string): Wilaya | undefined {
  return BY_CODE.get(code);
}

export function wilayaName(code: string, locale: "ar" | "fr" | "en"): string {
  const w = BY_CODE.get(code);
  if (!w) return code;
  return locale === "ar" ? w.ar : w.fr;
}

export function shippingFor(code: string): number {
  return BY_CODE.get(code)?.price ?? 0;
}
