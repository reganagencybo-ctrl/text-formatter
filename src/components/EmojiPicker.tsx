import { useState, useMemo } from "react";
import { Search, Sparkles, Smile, MessageCircle, AlertCircle, ArrowRight } from "lucide-react";

interface EmojiPickerProps {
  onSelectEmoji: (emoji: string) => void;
}

interface EmojiItem {
  emoji: string;
  name: string;
  keywords: string[];
}

const EMOJI_CATEGORIES = [
  {
    id: "bullets",
    name: "Ganci & Bullets",
    icon: Sparkles,
    emojis: [
      { emoji: "🚀", name: "razzo rocket", keywords: ["razzo", "rocket", "lancio", "growth", "boost"] },
      { emoji: "✅", name: "check spunta verde", keywords: ["check", "yes", "spunta", "done", "ok", "si"] },
      { emoji: "📌", name: "pin puntina rotonda", keywords: ["pin", "puntina", "focus", "nota"] },
      { emoji: "💡", name: "lampadina idea", keywords: ["lampadina", "idea", "creatività", "insight", "tip"] },
      { emoji: "🔥", name: "fuoco fire", keywords: ["fuoco", "hot", "trend", "hype", "importante"] },
      { emoji: "💎", name: "diamante gem", keywords: ["diamante", "gem", "valore", "prezioso", "qualità"] },
      { emoji: "🎯", name: "bersaglio target", keywords: ["target", "obiettivo", "focalizzare", "goal"] },
      { emoji: "👇", name: "mano indice giu", keywords: ["giu", "down", "commento", "sotto", "clicca"] },
      { emoji: "⬇️", name: "freccia giu", keywords: ["freccia", "down", "sotto", "link"] },
      { emoji: "👉", name: "mano destra", keywords: ["destra", "right", "punto", "guarda"] },
      { emoji: "📊", name: "grafico chart", keywords: ["chart", "grafico", "stati", "metrica", "data", "dati"] },
      { emoji: "📢", name: "megafono", keywords: ["megafono", "annuncio", "lancio", "news", "attenzione"] },
      { emoji: "✨", name: "scintille sparkles", keywords: ["scintille", "sparkles", "magia", "nuovo", "premium"] },
      { emoji: "❌", name: "no croce rossa", keywords: ["no", "error", "sbagliato", "croce", "fail"] },
      { emoji: "⚠️", name: "attenzione warning", keywords: ["attenzione", "warning", "pericolo", "alert"] },
      { emoji: "⏰", name: "orologio alarm", keywords: ["orologio", "tempo", "scadenza", "deadline", "ore"] },
      { emoji: "🧠", name: "cervello brain", keywords: ["cervello", "brain", "pensiero", "mindset", "studio"] },
      { emoji: "💰", name: "soldi money", keywords: ["soldi", "money", "guadagno", "revenue", "finanza"] },
    ]
  },
  {
    id: "faces",
    name: "Espressioni",
    icon: Smile,
    emojis: [
      { emoji: "😊", name: "sorridente smile", keywords: ["felice", "smile", "gioia", "gentile"] },
      { emoji: "😎", name: "occhiali da sole cool", keywords: ["cool", "sole", "sicuro", "pro"] },
      { emoji: "🤔", name: "dubbio thinking", keywords: ["thinking", "dubbio", "domanda", "curiosità"] },
      { emoji: "🤩", name: "occhi a stella excited", keywords: ["excited", "star", "wow", "meraviglia"] },
      { emoji: "👏", name: "applauso", keywords: ["applauso", "bravo", "congratulazioni", "clap"] },
      { emoji: "🙌", name: "mani alzate", keywords: ["mani", "evviva", "grazie", "celebrate"] },
      { emoji: "💪", name: "bicipite forza", keywords: ["forza", "energia", "potere", "mindset", "work"] },
      { emoji: "🙏", name: "mani unite", keywords: ["preghiera", "grazie", "apprezzo", "please", "favore"] },
      { emoji: "😅", name: "sudore freddo laugh", keywords: ["laugh", "sudore", "ironia", "ops"] },
      { emoji: "😉", name: "occhiolino wink", keywords: ["occhiolino", "wink", "segreto", "complicità"] },
    ]
  },
  {
    id: "business",
    name: "Work & Tech",
    icon: MessageCircle,
    emojis: [
      { emoji: "💻", name: "computer laptop", keywords: ["pc", "laptop", "tech", "sviluppo", "codice"] },
      { emoji: "📱", name: "smartphone cellulare", keywords: ["cellulare", "mobile", "app", "instagram"] },
      { emoji: "📚", name: "libri books", keywords: ["libri", "studio", "lettura", "guida", "manuale"] },
      { emoji: "✍️", name: "scrittura scrivere", keywords: ["scrivere", "post", "blog", "copywriting"] },
      { emoji: "🤝", name: "stretta di mano shake", keywords: ["accordo", "partnership", "collaborazione", "team"] },
      { emoji: "📞", name: "telefono call", keywords: ["call", "telefono", "contatto", "consulenza"] },
      { emoji: "🔑", name: "chiave key", keywords: ["chiave", "segreto", "soluzione", "focus"] },
      { emoji: "📈", name: "grafico crescita", keywords: ["crescita", "trend", "positivo", "performance"] },
      { emoji: "🌟", name: "stella star", keywords: ["stella", "star", "preferito", "rating"] },
      { emoji: "💬", name: "fumetto chat", keywords: ["commento", "chat", "scrivimi", "domande"] },
    ]
  }
];

export default function EmojiPicker({ onSelectEmoji }: EmojiPickerProps) {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("bullets");

  const handleEmojiClick = (emoji: string) => {
    onSelectEmoji(emoji);
  };

  const filteredEmojis = useMemo(() => {
    if (!search.trim()) return null;
    const cleanSearch = search.toLowerCase().trim();
    const result: EmojiItem[] = [];
    EMOJI_CATEGORIES.forEach((cat) => {
      cat.emojis.forEach((item) => {
        if (
          item.name.toLowerCase().includes(cleanSearch) ||
          item.keywords.some((k) => k.toLowerCase().includes(cleanSearch))
        ) {
          result.push(item);
        }
      });
    });
    return result;
  }, [search]);

  return (
    <div className="bg-white border border-gray-150 rounded-xl shadow-xs overflow-hidden">
      {/* Search Input */}
      <div className="p-3 border-b border-gray-100 bg-gray-50/50 flex items-center gap-2">
        <Search className="w-4 h-4 text-gray-400 shrink-0" />
        <input
          type="text"
          placeholder="Cerca emoji (es. razzo, check)..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full text-sm bg-transparent outline-none border-none placeholder-gray-400 text-gray-700"
        />
        {search && (
          <button
            onClick={() => setSearch("")}
            className="text-xs text-gray-400 hover:text-gray-600 font-medium px-1"
          >
            Cancella
          </button>
        )}
      </div>

      {/* Tabs - Only shown when NOT searching */}
      {!search && (
        <div className="flex border-b border-gray-100">
          {EMOJI_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex-1 py-2 px-1 text-xs font-medium border-b-2 flex items-center justify-center gap-1.5 transition-all ${
                  isActive
                    ? "border-gray-800 text-gray-800 bg-gray-50/20"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50/50"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{cat.name}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Emoji list container */}
      <div className="p-3 max-h-[180px] overflow-y-auto scrollbar-thin">
        {search ? (
          <div>
            <div className="text-[10px] uppercase tracking-wider text-gray-400 font-bold mb-2">
              Risultati di ricerca ({filteredEmojis?.length || 0})
            </div>
            {filteredEmojis && filteredEmojis.length > 0 ? (
              <div className="grid grid-cols-6 sm:grid-cols-9 gap-1.5">
                {filteredEmojis.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleEmojiClick(item.emoji)}
                    title={item.name}
                    className="aspect-square text-xl flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors cursor-pointer active:scale-90"
                  >
                    {item.emoji}
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-center py-6 text-xs text-gray-400 flex flex-col items-center gap-1">
                <AlertCircle className="w-4 h-4 text-gray-300" />
                Nessuna emoji trovata
              </div>
            )}
          </div>
        ) : (
          <div>
            {EMOJI_CATEGORIES.map((cat) => {
              if (cat.id !== activeTab) return null;
              return (
                <div key={cat.id} className="animate-fade-in">
                  <div className="grid grid-cols-6 sm:grid-cols-9 gap-1.5">
                    {cat.emojis.map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleEmojiClick(item.emoji)}
                        title={item.name}
                        className="aspect-square h-9 text-xl flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors cursor-pointer active:scale-90"
                      >
                        {item.emoji}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Suggested Fast Actions */}
      <div className="p-2 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500">
        <span className="flex items-center gap-1 text-gray-400">
          <ArrowRight className="w-3 h-3 text-emerald-500" />
          Clicca per inserire al cursore
        </span>
      </div>
    </div>
  );
}
