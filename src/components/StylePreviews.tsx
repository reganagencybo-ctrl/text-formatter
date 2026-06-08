import { useState, useMemo } from "react";
import { FORMATTING_STYLES, convertText } from "../utils/unicodeConverter";
import { Copy, Check, Search, Filter, Sparkles, Bold, Italic, Star } from "lucide-react";

interface StylePreviewsProps {
  inputText: string;
  onCopySuccess: (text: string, styleName: string) => void;
}

export default function StylePreviews({ inputText, onCopySuccess }: StylePreviewsProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const fallbackText = "Scrivi qualcosa a sinistra per testare questo stile...";
  const textToShow = inputText.trim() ? inputText : fallbackText;

  // Filter styles based on search & category tabs
  const filteredStyles = useMemo(() => {
    return FORMATTING_STYLES.filter((style) => {
      const matchesSearch =
        style.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        style.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "all" || style.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const handleCopy = async (styleId: string, styleName: string) => {
    const formatted = convertText(textToShow, styleId);
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedId(styleId);
      onCopySuccess(formatted, styleName);
      setTimeout(() => {
        setCopiedId(null);
      }, 1500);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 border border-gray-150 rounded-2xl overflow-hidden shadow-xs">
      {/* Header Panel */}
      <div className="p-4 bg-white border-b border-gray-150">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="p-1 px-1.5 text-xs bg-gray-900 text-white rounded-lg font-bold font-mono">LIVE</span>
            <h3 className="text-sm font-semibold text-gray-800 font-sans tracking-tight">
              Anteprima degli Stili
            </h3>
          </div>
          <span className="text-xs text-gray-400">
            {filteredStyles.length} stili disponibili
          </span>
        </div>

        {/* Search Bar */}
        <div className="relative mb-3">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Cerca stile (es. grassetto, cerchio)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-gray-800 transition-colors"
          />
        </div>

        {/* Categories Tab Pill */}
        <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-3 py-1 text-xs font-medium rounded-full transition-colors shrink-0 ${
              selectedCategory === "all"
                ? "bg-gray-800 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Tutti
          </button>
          <button
            onClick={() => setSelectedCategory("bold")}
            className={`px-2.5 py-1 text-xs font-medium rounded-full transition-colors flex items-center gap-1 shrink-0 ${
              selectedCategory === "bold"
                ? "bg-gray-800 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            <Bold className="w-3 h-3" /> Grassetto
          </button>
          <button
            onClick={() => setSelectedCategory("italic")}
            className={`px-2.5 py-1 text-xs font-medium rounded-full transition-colors flex items-center gap-1 shrink-0 ${
              selectedCategory === "italic"
                ? "bg-gray-800 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            <Italic className="w-3 h-3" /> Corsivo
          </button>
          <button
            onClick={() => setSelectedCategory("decorative")}
            className={`px-2.5 py-1 text-xs font-medium rounded-full transition-colors flex items-center gap-1 shrink-0 ${
              selectedCategory === "decorative"
                ? "bg-gray-800 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            <Sparkles className="w-3 h-3" /> Decorati
          </button>
          <button
            onClick={() => setSelectedCategory("custom")}
            className={`px-2.5 py-1 text-xs font-medium rounded-full transition-colors flex items-center gap-1 shrink-0 ${
              selectedCategory === "custom"
                ? "bg-gray-800 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            <Star className="w-3 h-3" /> Altri
          </button>
        </div>
      </div>

      {/* Styles Grid Cards */}
      <div className="p-4 overflow-y-auto flex-1 space-y-3.5 scrollbar-thin bg-slate-50/50">
        {filteredStyles.length > 0 ? (
          filteredStyles.map((style) => {
            const isCopied = copiedId === style.id;
            const convertedVal = convertText(textToShow, style.id);

            return (
              <div
                key={style.id}
                className="bg-white border border-gray-150 rounded-xl hover:shadow-xs transition-shadow duration-200 p-3.5 flex flex-col justify-between gap-3 relative group"
              >
                {/* Header Information */}
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-gray-800">
                      {style.name}
                    </h4>
                    <p className="text-[10px] text-gray-400 mt-0.5">
                      {style.description}
                    </p>
                  </div>
                  {/* Category Pill Tag */}
                  <span className="text-[9px] uppercase tracking-wider font-semibold font-mono text-gray-400 bg-gray-50 border border-gray-100 px-1.5 py-0.5 rounded-md">
                    {style.category}
                  </span>
                </div>

                {/* Styled Output Container */}
                <div className="bg-gray-50 border border-gray-100 rounded-lg p-2.5 min-h-[3.5rem] flex items-center justify-between gap-4 mt-1">
                  <div className="text-sm text-gray-700 font-normal whitespace-pre-wrap break-all pr-1 select-all select-none">
                    {convertedVal}
                  </div>

                  {/* Copy Button icon trigger */}
                  <button
                    onClick={() => handleCopy(style.id, style.name)}
                    className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                      isCopied
                        ? "bg-emerald-500 text-white"
                        : "bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-800"
                    }`}
                    title="Copia negli appunti"
                  >
                    {isCopied ? <Check className="w-4 h-4 animate-bounce" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Copy Hover Overaly for fast desktop workflow */}
                <div
                  onClick={() => handleCopy(style.id, style.name)}
                  className="absolute inset-0 bg-transparent rounded-xl cursor-copy opacity-0 group-hover:opacity-10 pointer-events-none sm:pointer-events-auto"
                  style={{ pointerEvents: 'none' }} // Ensure click reaches the inner button mainly, or acts on direct interaction 
                />
              </div>
            );
          })
        ) : (
          <div className="text-center py-12 text-sm text-gray-400">
            Nessuno stile corrisponde alla ricerca.
          </div>
        )}
      </div>
    </div>
  );
}
