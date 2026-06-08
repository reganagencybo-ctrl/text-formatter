// Exceptions maps for standard Unicode mathematical sets where some specific letters are defined in different blocks
const DOUBLE_STRUCK_EXCEPTIONS: Record<string, string> = {
  'C': 'ℂ', // U+2102
  'H': 'ℍ', // U+210D
  'N': 'ℕ', // U+2115
  'P': 'ℙ', // U+2119
  'Q': 'ℚ', // U+211A
  'R': 'ℝ', // U+211D
  'Z': 'ℤ', // U+2124
};

const GOTHIC_EXCEPTIONS: Record<string, string> = {
  'C': 'ℭ', // U+212D
  'H': 'ℌ', // U+210C
  'I': 'ℑ', // U+2111
  'R': 'ℜ', // U+211C
  'Z': 'ℨ', // U+2128
};

const SMALL_CAPS_MAP: Record<string, string> = {
  'a': 'ᴀ', 'b': 'ʙ', 'c': 'ᴄ', 'd': 'ᴅ', 'e': 'ᴇ', 'f': 'ғ', 'g': 'ɢ', 'h': 'ʜ', 'i': 'ɪ', 'j': 'ᴊ',
  'k': 'ᴋ', 'l': 'ʟ', 'm': 'ᴍ', 'n': 'ɴ', 'o': 'ᴏ', 'p': 'ᴘ', 'q': 'ǫ', 'r': 'ʀ', 's': 's', 't': 'ᴛ',
  'u': 'ᴜ', 'v': 'ᴠ', 'w': 'ᴡ', 'x': 'x', 'y': 'ʏ', 'z': 'ᴢ',
  'A': 'ᴀ', 'B': 'ʙ', 'C': 'ᴄ', 'D': 'ᴅ', 'E': 'ᴇ', 'F': 'ғ', 'G': 'ɢ', 'H': 'ʜ', 'I': 'ɪ', 'J': 'ᴊ',
  'K': 'ᴋ', 'L': 'ʟ', 'M': 'ᴍ', 'N': 'ɴ', 'O': 'ᴏ', 'P': 'ᴘ', 'Q': 'ǫ', 'R': 'ʀ', 'S': 's', 'T': 'ᴛ',
  'U': 'ᴜ', 'V': 'ᴠ', 'W': 'ᴡ', 'X': 'x', 'Y': 'ʏ', 'Z': 'ᴢ'
};

const CIRCLED_WHITE_MAP: Record<string, string> = {
  'A': 'Ⓐ', 'B': 'Ⓑ', 'C': 'Ⓒ', 'D': 'Ⓓ', 'E': 'Ⓔ', 'F': 'Ⓕ', 'G': 'Ⓖ', 'H': 'Ⓗ', 'I': 'Ⓘ', 'J': 'Ⓙ',
  'K': 'Ⓚ', 'L': 'Ⓛ', 'M': 'Ⓜ', 'N': 'Ⓝ', 'O': 'Ⓞ', 'P': 'Ⓟ', 'Q': 'Ⓠ', 'R': 'Ⓡ', 'S': 'Ⓢ', 'T': 'Ⓣ',
  'U': 'Ⓤ', 'V': 'Ⓥ', 'W': 'Ⓦ', 'X': 'Ⓧ', 'Y': 'Ⓨ', 'Z': 'Ⓩ',
  'a': 'ⓐ', 'b': 'ⓑ', 'c': 'ⓒ', 'd': 'ⓓ', 'e': 'ⓔ', 'f': 'ⓕ', 'g': 'ⓖ', 'h': 'ⓗ', 'i': 'ⓘ', 'j': 'ⓙ',
  'k': 'ⓚ', 'l': 'ⓛ', 'm': 'ⓜ', 'n': 'ⓝ', 'o': 'ⓞ', 'p': 'ⓟ', 'q': 'ⓠ', 'r': 'ⓡ', 's': 'ⓢ', 't': 'ⓣ',
  'u': 'ⓤ', 'v': 'Ⓥ', 'w': 'ⓦ', 'x': 'ⓧ', 'y': 'ⓨ', 'z': 'ⓩ',
  '0': '⓪', '1': '①', '2': '②', '3': '③', '4': '④', '5': '⑤', '6': '⑥', '7': '⑦', '8': '⑧', '9': '⑨'
};

const CIRCLED_BLACK_MAP: Record<string, string> = {
  'A': '🅐', 'B': '🅑', 'C': '🅒', 'D': '🅓', 'E': '🅔', 'F': '🅕', 'G': '🅖', 'H': '🅗', 'I': '🅘', 'J': '🅙',
  'K': '🅚', 'L': '🅛', 'M': '🅜', 'N': '🅝', 'O': '🅞', 'P': '🅟', 'Q': '🅠', 'R': '🅡', 'S': '🅢', 'T': '🅣',
  'U': '🅤', 'V': '🅥', 'W': '🅦', 'X': '🅧', 'Y': '🅨', 'Z': '🅩',
  'a': '🅐', 'b': '🅑', 'c': '🅒', 'd': '🅓', 'e': '🅔', 'f': '🅕', 'g': '🅖', 'h': '🅗', 'i': '🅘', 'j': '🅙',
  'k': '🅚', 'l': '🅛', 'm': '🅜', 'n': '🅝', 'o': '🅞', 'p': '🅟', 'q': '🅠', 'r': '🅡', 's': '🅢', 't': '🅣',
  'u': '🅤', 'v': '🅥', 'w': '🅦', 'x': '🅧', 'y': '🅨', 'z': '🅩',
  '0': '🄀', '1': '❶', '2': '❷', '3': '❸', '4': '❹', '5': '❺', '6': '❻', '7': '❼', '8': '❽', '9': '❾'
};

const SQUARED_WHITE_MAP: Record<string, string> = {
  'A': '🄰', 'B': '🄱', 'C': '🄲', 'D': '🄳', 'E': '🄴', 'F': '🄵', 'G': '🄶', 'H': '🄷', 'I': '🄸', 'J': '🄹',
  'K': '🄺', 'L': '🄻', 'M': '🄼', 'N': '🄽', 'O': '🄾', 'P': '🄿', 'Q': '🅀', 'R': '🅁', 'S': '🅂', 'T': '🅃',
  'U': '🅄', 'V': '🅅', 'W': '🅆', 'X': '🅇', 'Y': '🅈', 'Z': '🅉',
  'a': '🄰', 'b': '🄱', 'c': '🄲', 'd': '🄳', 'e': '🄴', 'f': '🄵', 'g': '🄶', 'h': '🄷', 'i': '🄸', 'j': '🄹',
  'k': '🄺', 'l': '🄻', 'm': '🄼', 'n': '🄽', 'o': '🄾', 'p': '🄿', 'q': '🅀', 'r': '🅁', 's': '🅂', 't': '🅃',
  'u': '🅄', 'v': '🅅', 'w': '🅆', 'x': '🅇', 'y': '🅈', 'z': '🅉'
};

const SQUARED_BLACK_MAP: Record<string, string> = {
  'A': '🅰', 'B': '🅱', 'C': '🅲', 'D': '🅳', 'E': '🅴', 'F': '🅵', 'G': '🅶', 'H': '🄷', 'I': '🄸', 'J': '🄹',
  'K': '🄺', 'L': '🄻', 'M': '🄼', 'N': '🅽', 'O': '🅾', 'P': '🅟', 'Q': '🅠', 'R': '🆁', 'S': '🆂', 'T': '🆃',
  'U': '🆄', 'V': '🆅', 'W': '🆆', 'X': '🆇', 'Y': '🆈', 'Z': '🆋',
  'a': '🅰', 'b': '🅱', 'c': '🅲', 'd': '🅳', 'e': '🅴', 'f': '🅵', 'g': '🅶', 'h': '🄷', 'i': '🄸', 'j': '🄹',
  'k': '🄺', 'l': '🄻', 'm': '🄼', 'n': '🅽', 'o': '🅾', 'p': '🅟', 'q': '🅠', 'r': '🆁', 's': '🆂', 't': '🆃',
  'u': '🆄', 'v': '🆅', 'w': '🆆', 'x': '🆇', 'y': '🆈', 'z': '🆋'
};

const UPSIDE_DOWN_MAP: Record<string, string> = {
  'a': 'ɐ', 'b': 'q', 'c': 'ɔ', 'd': 'p', 'e': 'ǝ', 'f': 'ɟ', 'g': 'ƃ', 'h': 'ɥ', 'i': 'ı', 'j': 'ɾ',
  'k': 'ʞ', 'l': 'l', 'm': 'ɯ', 'n': 'u', 'o': 'o', 'p': 'd', 'q': 'b', 'r': 'ɹ', 's': 's', 't': 'ʇ',
  'u': 'n', 'v': 'ʌ', 'w': 'ʍ', 'x': 'x', 'y': 'ʎ', 'z': 'z',
  'A': '∀', 'B': '𐐒', 'C': 'Ɔ', 'D': '◖', 'E': 'Ǝ', 'F': 'Ⅎ', 'G': '⅁', 'H': 'H', 'I': 'I', 'J': 'ſ',
  'K': 'ʞ', 'L': '˥', 'M': 'W', 'N': 'N', 'O': 'O', 'P': 'Ԁ', 'Q': 'Ό', 'R': 'ᴚ', 'S': 'S', 'T': '⊥',
  'U': '∩', 'V': 'Λ', 'W': 'M', 'X': 'X', 'Y': '⅄', 'Z': 'Z',
  '1': 'Ɩ', '2': 'ᄅ', '3': 'Ɛ', '4': 'ㄣ', '5': 'ϛ', '6': '9', '7': 'ㄥ', '8': '8', '9': '6', '0': '0',
  '.': '˙', ',': '`', '\'': ',', '"': '„', '?': '¿', '!': '¡', '(': ')', ')': '(', '[': ']', ']': '[',
  '{': '}', '}': '{', '<': '>', '>': '<', '_': '‾', '&': '⅋', ';': '⁏'
};

// Returns whether card is emoji to keep it safe from combining characters
function isEmoji(char: string): boolean {
  const code = char.codePointAt(0);
  if (!code) return false;
  return (
    (code >= 0x1F300 && code <= 0x1F9FF) || // Miscellaneous Symbols and Pictographs to Supplemental Symbols and Pictographs
    (code >= 0x2600 && code <= 0x26FF) ||   // Miscellaneous Symbols
    (code >= 0x2700 && code <= 0x27BF) ||   // Dingbats
    (code >= 0x1F600 && code <= 0x1F64F) || // Emoticons
    (code >= 0x1F680 && code <= 0x1F6FF) || // Transport and Map Symbols
    (code >= 0x2B50 && code <= 0x2B55)      // Stars / Shapes
  );
}

export function convertText(text: string, styleId: string): string {
  if (!text) return "";

  // Special direction: Upside Down is often completely reversed word/string wise
  if (styleId === "upside_down") {
    const chars = Array.from(text);
    const converted = chars.map(char => UPSIDE_DOWN_MAP[char] || char);
    return converted.reverse().join("");
  }

  return Array.from(text).map((char) => {
    if (isEmoji(char)) return char; // Skip emojis to prevent corrupting them
    const code = char.charCodeAt(0);

    switch (styleId) {
      case "serif_bold":
        if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D400 + (code - 65));
        if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D41A + (code - 97));
        if (code >= 48 && code <= 57) return String.fromCodePoint(0x1D7CE + (code - 48));
        return char;

      case "sans_bold":
        if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D5E4 + (code - 65));
        if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D5FE + (code - 97));
        if (code >= 48 && code <= 57) return String.fromCodePoint(0x1D7EC + (code - 48));
        return char;

      case "serif_italic":
        if (char === 'h') return 'ℎ'; // Special exception for letter h in Math Italic
        if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D434 + (code - 65));
        if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D44E + (code - 97));
        return char;

      case "sans_italic":
        if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D608 + (code - 65));
        if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D622 + (code - 97));
        return char;

      case "serif_bold_italic":
        if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D468 + (code - 65));
        if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D482 + (code - 97));
        return char;

      case "sans_bold_italic":
        if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D63C + (code - 65));
        if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D656 + (code - 97));
        return char;

      case "bold_script":
        if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D4D0 + (code - 65));
        if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D4EA + (code - 97));
        return char;

      case "double_struck":
        if (DOUBLE_STRUCK_EXCEPTIONS[char]) return DOUBLE_STRUCK_EXCEPTIONS[char];
        if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D538 + (code - 65));
        if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D552 + (code - 97));
        if (code >= 48 && code <= 57) return String.fromCodePoint(0x1D7D8 + (code - 48));
        return char;

      case "gothic":
        if (GOTHIC_EXCEPTIONS[char]) return GOTHIC_EXCEPTIONS[char];
        if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D504 + (code - 65));
        if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D51E + (code - 97));
        return char;

      case "monospace":
        if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D670 + (code - 65));
        if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D68A + (code - 97));
        if (code >= 48 && code <= 57) return String.fromCodePoint(0x1D7F6 + (code - 48));
        return char;

      case "small_caps":
        return SMALL_CAPS_MAP[char] || char;

      case "circled_white":
        return CIRCLED_WHITE_MAP[char] || char;

      case "circled_black":
        return CIRCLED_BLACK_MAP[char] || char;

      case "squared_white":
        return SQUARED_WHITE_MAP[char] || SQUARED_WHITE_MAP[char.toUpperCase()] || char;

      case "squared_black":
        return SQUARED_BLACK_MAP[char] || SQUARED_BLACK_MAP[char.toUpperCase()] || char;

      case "strikethrough":
        // Append combing long stroke overlay (U+0336)
        return (code >= 65 && code <= 90) || (code >= 97 && code <= 122) || (code >= 48 && code <= 57)
          ? char + "\u0336"
          : char;

      case "underline":
        // Append combining low line (U+0332)
        return (code >= 65 && code <= 90) || (code >= 97 && code <= 122) || (code >= 48 && code <= 57)
          ? char + "\u0332"
          : char;

      case "double_underline":
        // Append combining double low line (U+0333)
        return (code >= 65 && code <= 90) || (code >= 97 && code <= 122) || (code >= 48 && code <= 57)
          ? char + "\u0333"
          : char;

      case "slash_overlay":
        // Append combining long solidus overlay (U+0338)
        return (code >= 65 && code <= 90) || (code >= 97 && code <= 122) || (code >= 48 && code <= 57)
          ? char + "\u0338"
          : char;

      default:
        return char;
    }
  }).join("");
}

export const FORMATTING_STYLES = [
  { id: "serif_bold", name: "Grassetto con grazie (Serif)", category: "bold", description: "Testo in stile serif marcato", example: "𝐀𝐁𝐂 𝐚𝐛𝐜 𝟏𝟐𝟑" },
  { id: "sans_bold", name: "Grassetto lineare (Sans)", category: "bold", description: "Testo moderno e pulito ideale per hook", example: "𝗔𝗕𝗖 𝗮𝗯𝗰 𝟭𝟮𝟯" },
  { id: "serif_italic", name: "Corsivo classico (Serif)", category: "italic", description: "Per citazioni ed enfasi eleganti", example: "𝐴𝐵𝐶 𝑎𝑏𝑐" },
  { id: "sans_italic", name: "Corsivo obliquo (Sans)", category: "italic", description: "Stile moderno inclinato", example: "𝘈𝘉𝘊 𝘢𝘣𝘤" },
  { id: "serif_bold_italic", name: "Grassetto Corsivo (Serif)", category: "bold", description: "Incredibile visibilità", example: "𝑨𝑩𝑪 𝒂𝒃𝒄" },
  { id: "sans_bold_italic", name: "Grassetto Corsivo (Sans)", category: "bold", description: "Marcato e inclinato tecnologico", example: "𝘼𝘽𝘾 𝙖𝙗𝙘" },
  { id: "bold_script", name: "Calligrafico (Cursive)", category: "script", description: "Stile elegante scritto a mano", example: "𝓐𝓑𝓒 𝓪𝓫𝓬" },
  { id: "double_struck", name: "Bordato (Outline)", category: "decorative", description: "Lettere vuote a doppio tratto", example: "𝔸𝔹ℂ 𝕒𝕓𝕔 𝟙𝟚𝟛" },
  { id: "gothic", name: "Gotico (Fraktur)", category: "decorative", description: "Stile classico medievale e letterario", example: "𝔄𝔅𝔖 𝔞𝔟𝔠" },
  { id: "monospace", name: "Monospazio (Teletype)", category: "custom", description: "Spaziatura fissa tipo codice", example: "𝙰𝙱𝙲 𝚊𝚋𝚌 𝟷𝟸𝟹" },
  { id: "small_caps", name: "Maiuscoletto (Small Caps)", category: "custom", description: "Caratteri minuscoli resi come piccole maiuscole", example: "ᴀʙᴄ" },
  { id: "circled_white", name: "Cerchiato Bianco", category: "decorative", description: "Lettere cerchiate a sfondo chiaro", example: "ⒶⒷⒸ ⓐⓑⓒ" },
  { id: "circled_black", name: "Cerchiato Nero", category: "decorative", description: "Lettere cerchiate a sfondo scuro", example: "🅐🅑🅒 🅐🅑🅒" },
  { id: "squared_white", name: "Squadrato Bianco", category: "decorative", description: "Lettere in box bianchi", example: "🄰🄱🄲 🄰🄱🄲" },
  { id: "squared_black", name: "Squadrato Nero", category: "decorative", description: "Lettere in box neri", example: "🅰🅱🅲 🅰🅱🅲" },
  { id: "strikethrough", name: "Tagliato (Strikethrough)", category: "decorative", description: "Testo barrato orizzontalmente", example: "A̶B̶C̶ a̶b̶c̶" },
  { id: "underline", name: "Sottolineato", category: "decorative", description: "Sottolineatura singola", example: "A̲B̲C̲ a̲b̲c̲" },
  { id: "double_underline", name: "Doppia Sottolineatura", category: "decorative", description: "Sotto-linee doppie d'effetto", example: "A̲̲B̲̲C̲̲ a̲̲b̲̲c̲̲" },
  { id: "slash_overlay", name: "Barrato Slanted", category: "decorative", description: "Sbarre diagonali sui caratteri", example: "A̸B̸C̸ a̸b̸c̸" },
  { id: "upside_down", name: "Sotto Sopra (Upside Down)", category: "custom", description: "Testo invertito sottosopra", example: "Ɔ𐐒∀ ɔqɐ" }
];

export function stripUnicodeFormatting(text: string): string {
  if (!text) return "";

  // Reverse mapping for hard maps
  const reverseCircledWhite: Record<string, string> = {};
  const reverseCircledBlack: Record<string, string> = {};
  const reverseSquaredWhite: Record<string, string> = {};
  const reverseSquaredBlack: Record<string, string> = {};
  const reverseSmallCaps: Record<string, string> = {};
  const reverseUpsideDown: Record<string, string> = {};

  Object.entries(CIRCLED_WHITE_MAP).forEach(([k, v]) => { reverseCircledWhite[v] = k; });
  Object.entries(CIRCLED_BLACK_MAP).forEach(([k, v]) => { reverseCircledBlack[v] = k; });
  Object.entries(SQUARED_WHITE_MAP).forEach(([k, v]) => { reverseSquaredWhite[v] = k; });
  Object.entries(SQUARED_BLACK_MAP).forEach(([k, v]) => { reverseSquaredBlack[v] = k; });
  Object.entries(SMALL_CAPS_MAP).forEach(([k, v]) => {
    // Keep lowercases if possible, but map back
    if (!reverseSmallCaps[v]) reverseSmallCaps[v] = k.toLowerCase();
  });
  Object.entries(UPSIDE_DOWN_MAP).forEach(([k, v]) => { reverseUpsideDown[v] = k; });

  // Remove combining characters (strikethroughs, underlines, slash overlays)
  let cleanText = text.replace(/[\u0332\u0333\u0335\u0336\u0337\u0338]/g, "");

  const result: string[] = [];
  const chars = Array.from(cleanText);

  for (let i = 0; i < chars.length; i++) {
    const char = chars[i];
    
    // Check if it's in our reverse static dictionaries
    if (reverseCircledWhite[char]) { result.push(reverseCircledWhite[char]); continue; }
    if (reverseCircledBlack[char]) { result.push(reverseCircledBlack[char]); continue; }
    if (reverseSquaredWhite[char]) { result.push(reverseSquaredWhite[char]); continue; }
    if (reverseSquaredBlack[char]) { result.push(reverseSquaredBlack[char]); continue; }
    if (reverseSmallCaps[char]) { result.push(reverseSmallCaps[char]); continue; }
    if (reverseUpsideDown[char]) { result.push(reverseUpsideDown[char]); continue; }

    const code = char.codePointAt(0);
    if (!code) {
      result.push(char);
      continue;
    }

    // Serif Bold (0x1D400 A-Z, 0x1D41A a-z, 0x1D7CE 0-9)
    if (code >= 0x1D400 && code <= 0x1D419) { result.push(String.fromCharCode(65 + (code - 0x1D400))); continue; }
    if (code >= 0x1D41A && code <= 0x1D433) { result.push(String.fromCharCode(97 + (code - 0x1D41A))); continue; }
    if (code >= 0x1D7CE && code <= 0x1D7D7) { result.push(String.fromCharCode(48 + (code - 0x1D7CE))); continue; }

    // Sans Bold (0x1D5E4 A-Z, 0x1D5FE a-z, 0x1D7EC 0-9)
    if (code >= 0x1D5E4 && code <= 0x1D5FD) { result.push(String.fromCharCode(65 + (code - 0x1D5E4))); continue; }
    if (code >= 0x1D5FE && code <= 0x1D617) { result.push(String.fromCharCode(97 + (code - 0x1D5FE))); continue; }
    if (code >= 0x1D7EC && code <= 0x1D7F5) { result.push(String.fromCharCode(48 + (code - 0x1D7EC))); continue; }

    // Serif Italic (0x1D434 A-Z, 0x1D44E a-z)
    if (char === 'ℎ') { result.push('h'); continue; }
    if (code >= 0x1D434 && code <= 0x1D44D) { result.push(String.fromCharCode(65 + (code - 0x1D434))); continue; }
    if (code >= 0x1D44E && code <= 0x1D467) { result.push(String.fromCharCode(97 + (code - 0x1D44E))); continue; }

    // Sans Italic (0x1D608 A-Z, 0x1D622 a-z)
    if (code >= 0x1D608 && code <= 0x1D621) { result.push(String.fromCharCode(65 + (code - 0x1D608))); continue; }
    if (code >= 0x1D622 && code <= 0x1D63B) { result.push(String.fromCharCode(97 + (code - 0x1D622))); continue; }

    // Serif Bold Italic (0x1D468 A-Z, 0x1D482 a-z)
    if (code >= 0x1D468 && code <= 0x1D481) { result.push(String.fromCharCode(65 + (code - 0x1D468))); continue; }
    if (code >= 0x1D482 && code <= 0x1D49B) { result.push(String.fromCharCode(97 + (code - 0x1D482))); continue; }

    // Sans Bold Italic (0x1D63C A-Z, 0x1D656 a-z)
    if (code >= 0x1D63C && code <= 0x1D655) { result.push(String.fromCharCode(65 + (code - 0x1D63C))); continue; }
    if (code >= 0x1D656 && code <= 0x1D66F) { result.push(String.fromCharCode(97 + (code - 0x1D656))); continue; }

    // Script Bold (0x1D4D0 A-Z, 0x1D4EA a-z)
    if (code >= 0x1D4D0 && code <= 0x1D4E9) { result.push(String.fromCharCode(65 + (code - 0x1D4D0))); continue; }
    if (code >= 0x1D4EA && code <= 0x1D503) { result.push(String.fromCharCode(97 + (code - 0x1D4EA))); continue; }

    // Double Struck / Blackboard (0x1D538 A-Z, 0x1D552 a-z, 0x1D7D8 0-9)
    if (code >= 0x1D538 && code <= 0x1D551) { result.push(String.fromCharCode(65 + (code - 0x1D538))); continue; }
    if (code >= 0x1D552 && code <= 0x1D56B) { result.push(String.fromCharCode(97 + (code - 0x1D552))); continue; }
    if (code >= 0x1D7D8 && code <= 0x1D7E1) { result.push(String.fromCharCode(48 + (code - 0x1D7D8))); continue; }

    // Gothic (0x1D504 A-Z, 0x1D51E a-z)
    if (code >= 0x1D504 && code <= 0x1D51D) { result.push(String.fromCharCode(65 + (code - 0x1D504))); continue; }
    if (code >= 0x1D51E && code <= 0x1D537) { result.push(String.fromCharCode(97 + (code - 0x1D51E))); continue; }

    // Monospace (0x1D670 A-Z, 0x1D68A a-z, 0x1D7F6 0-9)
    if (code >= 0x1D670 && code <= 0x1D689) { result.push(String.fromCharCode(65 + (code - 0x1D670))); continue; }
    if (code >= 0x1D68A && code <= 0x1D6A3) { result.push(String.fromCharCode(97 + (code - 0x1D68A))); continue; }
    if (code >= 0x1D7F6 && code <= 0x1D7FF) { result.push(String.fromCharCode(48 + (code - 0x1D7F6))); continue; }

    result.push(char);
  }

  return result.join("");
}

