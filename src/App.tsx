import { useState, useEffect, useRef } from "react";
import { 
  Sparkles, Bold, Italic, Type, FileEdit, Trash2, Check, RefreshCw, 
  HelpCircle, AlignLeft, Clock, Copy, BookOpen, AlertCircle, 
  Layers, Smile, ArrowRight, CornerDownRight, CheckCircle2, ListFilter
} from "lucide-react";
import { convertText, stripUnicodeFormatting } from "./utils/unicodeConverter";
import { POST_TEMPLATES } from "./data/templates";
import EmojiPicker from "./components/EmojiPicker";
import StylePreviews from "./components/StylePreviews";
import { HistoryItem, PostTemplate } from "./types";

export default function App() {
  const [inputText, setInputText] = useState(() => {
    return localStorage.getItem("formatter_draft") || 
      "Benvenuto nel super Text Formatter! 🚀\n\nScrivi la tua bozza qui, seleziona una parola chiave e formattala direttamente in GRAFFETTO per dare più risalto al testo nel feed, oppure copiala singolarmente dall'elenco a destra.";
  });
  
  const [toast, setToast] = useState<{ message: string; type: "success" | "info" | "error" } | null>(null);
  const [activeTab, setActiveTab] = useState<"compose" | "templates" | "history">("compose");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [selectedTemplateCategory, setSelectedTemplateCategory] = useState<string>("all");
  
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    try {
      const stored = localStorage.getItem("formatter_history");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Save current writing draft to localStorage
  useEffect(() => {
    localStorage.setItem("formatter_draft", inputText);
  }, [inputText]);

  // Toast auto-dismissal
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Helper metrics
  const charCount = inputText.length;
  // Compute percentage for LinkedIn limit (推奨 max 3000 chars for optimal readability)
  const percentLimit = Math.min(100, (charCount / 3000) * 100);
  const wordCount = inputText.trim() ? inputText.trim().split(/\s+/).filter(Boolean).length : 0;
  const lineCount = inputText.trim() ? inputText.split("\n").length : 0;
  const readingTime = Math.max(1, Math.round(wordCount / 200));

  const showToastMsg = (message: string, type: "success" | "info" | "error" = "success") => {
    setToast({ message, type });
  };

  // Selective formatting handler
  const handleApplyFormatToSelection = (styleId: string, styleName: string) => {
    if (!textareaRef.current) return;
    const start = textareaRef.current.selectionStart;
    const end = textareaRef.current.selectionEnd;

    if (start === end) {
      showToastMsg("Seleziona una parola o una frase nel box di testo per formattarla!", "info");
      return;
    }

    const selectedText = inputText.substring(start, end);
    const converted = convertText(selectedText, styleId);
    const newText = inputText.substring(0, start) + converted + inputText.substring(end);
    
    setInputText(newText);
    showToastMsg(`Applicato stile '${styleName}' alla selezione!`, "success");

    // Re-focus and keep selection
    setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.focus();
        textareaRef.current.setSelectionRange(start, start + converted.length);
      }
    }, 50);
  };

  // Selection-based strip formatting
  const handleCleanSelection = () => {
    if (!textareaRef.current) return;
    const start = textareaRef.current.selectionStart;
    const end = textareaRef.current.selectionEnd;

    if (start === end) {
      // Clean everything
      const cleaned = stripUnicodeFormatting(inputText);
      setInputText(cleaned);
      showToastMsg("Tutti i caratteri speciali del post sono stati reimpostati al testo normale!", "info");
      return;
    }

    const selectedText = inputText.substring(start, end);
    const cleaned = stripUnicodeFormatting(selectedText);
    const newText = inputText.substring(0, start) + cleaned + inputText.substring(end);
    
    setInputText(newText);
    showToastMsg("Formattazione rimossa con successo dalla selezione!", "success");

    setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.focus();
        textareaRef.current.setSelectionRange(start, start + cleaned.length);
      }
    }, 50);
  };

  // Spacing optimizer helper
  const handleOptimizeSpacing = () => {
    if (!inputText.trim()) return;
    
    // Split lines, fix trailing/leading excess whitespace
    const lines = inputText.split("\n").map(l => l.trimRight());
    const result: string[] = [];
    
    for (let i = 0; i < lines.length; i++) {
      result.push(lines[i]);
      
      // If line ends with sentence punctuation (.!?), and the next line is not already empty,
      // and it's not the last line, insert a blank space for optimal reading rhythm!
      const currentTrimmed = lines[i].trim();
      const nextLineTrimmed = i < lines.length - 1 ? lines[i + 1].trim() : "";
      
      if (
        i < lines.length - 1 &&
        currentTrimmed !== "" &&
        nextLineTrimmed !== "" &&
        /[.!?•:;]/.test(currentTrimmed) &&
        !nextLineTrimmed.startsWith("-") && // avoid breaking list alignments
        !nextLineTrimmed.startsWith("*")
      ) {
        result.push(""); // Insert blank space line
      }
    }

    setInputText(result.join("\n"));
    showToastMsg("Paragrafi ottimizzati! Spazi bianchi inseriti per incrementare la leggibilità.", "success");
  };

  // Convert generic list indicators to engaging emoji bullets
  const handleConvertListToEmojis = (emoji: string) => {
    if (!inputText.trim()) return;
    
    const lines = inputText.split("\n");
    let changed = false;
    
    const updatedLines = lines.map(line => {
      // Regex detects starts like: "-", "*", "+", "•", "1.", "2)", "①", "❶" etc.
      const bulletRegex = /^\s*([-*+•]|\d+[\.)]|([①-⑨❶-❾]))\s*/;
      if (bulletRegex.test(line)) {
        changed = true;
        return line.replace(bulletRegex, `${emoji} `);
      }
      return line;
    });

    if (changed) {
      setInputText(updatedLines.join("\n"));
      showToastMsg(`Elenchi pronti! Sostituiti i punti elenco con: ${emoji}`, "success");
    } else {
      showToastMsg("Non ho trovato nessun elenco puntato standard (iniziante con -, * o numeri) da convertire.", "info");
    }
  };

  // Insert emoji at cursor position
  const handleInsertEmoji = (emoji: string) => {
    if (!textareaRef.current) return;
    const start = textareaRef.current.selectionStart;
    const end = textareaRef.current.selectionEnd;

    const newText = inputText.substring(0, start) + emoji + inputText.substring(end);
    setInputText(newText);
    
    setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.focus();
        textareaRef.current.setSelectionRange(start + emoji.length, start + emoji.length);
      }
    }, 50);
  };

  // Load copywriting template
  const handleLoadTemplate = (template: PostTemplate) => {
    if (inputText.trim() && inputText !== localStorage.getItem("formatter_draft_init")) {
      const confirmLoad = window.confirm("Hai del testo non salvato nell'editor. Caricare questo template sostituirà l'intero contenuto attuale. Continuare?");
      if (!confirmLoad) return;
    }
    
    setInputText(template.text);
    setActiveTab("compose");
    showToastMsg(`Template '${template.title}' caricato con successo!`, "success");
  };

  // Clear workspace
  const handleClearWorkspace = () => {
    const confirmClear = window.confirm("Sei sicuro di voler ripulire completamente l'intera area di testo?");
    if (!confirmClear) return;
    setInputText("");
    showToastMsg("Area di lavoro ripulita.", "info");
  };

  // Handle copied item from sidebar style lists
  const handleCopySuccess = (formattedText: string, styleName: string) => {
    showToastMsg(`Post '${styleName}' copiato negli appunti!`, "success");

    // Save item in copy history
    const newItem: HistoryItem = {
      id: Date.now().toString(),
      text: formattedText.length > 200 ? formattedText.substring(0, 197) + "..." : formattedText,
      timestamp: Date.now()
    };

    setHistory(prev => {
      const filtered = prev.filter(item => item.text.replace(/\s+/g, '') !== newItem.text.replace(/\s+/g, ''));
      const updated = [newItem, ...filtered].slice(0, 5);
      localStorage.setItem("formatter_history", JSON.stringify(updated));
      return updated;
    });
  };

  // Copy full post in workspace raw
  const handleCopyFullPost = async () => {
    if (!inputText.trim()) {
      showToastMsg("L'editor è vuoto! Scrivi qualcosa prima di copiare.", "error");
      return;
    }
    try {
      await navigator.clipboard.writeText(inputText);
      showToastMsg("Intero post copiato negli appunti pronto per i Social!", "success");
      
      // Save item in copy history
      const newItem: HistoryItem = {
        id: Date.now().toString(),
        text: inputText.length > 200 ? inputText.substring(0, 197) + "..." : inputText,
        timestamp: Date.now()
      };
      setHistory(prev => {
        const filtered = prev.filter(item => item.text.replace(/\s+/g, '') !== newItem.text.replace(/\s+/g, ''));
        const updated = [newItem, ...filtered].slice(0, 5);
        localStorage.setItem("formatter_history", JSON.stringify(updated));
        return updated;
      });
    } catch {
      showToastMsg("Errore durante la copia temporanea.", "error");
    }
  };

  // Templates filter
  const filteredTemplates = POST_TEMPLATES.filter(t => 
    selectedTemplateCategory === "all" || t.category === selectedTemplateCategory
  );

  return (
    <div className="min-h-screen bg-[#faf9f6] text-slate-800 font-sans flex flex-col antialiased selection:bg-gray-200">
      
      {/* Dynamic Toast Alerts System */}
      {toast && (
        <div className="fixed top-4 right-4 z-50 flex items-center gap-2.5 p-3.5 px-4 rounded-xl shadow-lg border animate-slide-in bg-white border-gray-100 max-w-sm">
          <div className={`p-1 rounded-full ${
            toast.type === "success" 
              ? "bg-emerald-50 text-emerald-500" 
              : toast.type === "error" 
                ? "bg-rose-50 text-rose-500" 
                : "bg-blue-50 text-blue-500"
          }`}>
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <p className="text-xs font-semibold text-slate-700">{toast.message}</p>
        </div>
      )}

      {/* Styled Brand Navigation Frame */}
      <header className="bg-white border-b border-gray-150 py-4 px-6 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          {/* Logo Brand Brand Details */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gray-950 flex items-center justify-center text-white font-bold select-none shadow-xs">
              <Type className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold font-display tracking-tight text-slate-900">
                  Text Formatter
                </h1>
                <span className="text-[10px] bg-emerald-50 text-emerald-700 font-medium border border-emerald-100 px-1.5 py-0.2 rounded-md">
                  Social Ready
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium">
                Crea post ad alto impatto con formattazioni compatibili per LinkedIn e Instagram
              </p>
            </div>
          </div>

          {/* Quick Action Navigation */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab("compose")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-xl transition-all ${
                activeTab === "compose"
                  ? "bg-slate-950 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              <FileEdit className="w-3.5 h-3.5" />
              Editor Bozza
            </button>
            <button
              onClick={() => setActiveTab("templates")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-xl transition-all ${
                activeTab === "templates"
                  ? "bg-slate-950 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Template Copywriting
            </button>
            <button
              onClick={() => setActiveTab("history")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-xl transition-all ${
                activeTab === "history"
                  ? "bg-slate-950 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Cronologia ({history.length})
            </button>
          </div>

        </div>
      </header>

      {/* Primary Workspace Space */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: Composition Panel / Templates Library / History */}
        <section className="lg:col-span-7 flex flex-col gap-5">
          
          {/* TAB 1: COMPOSE WORKSPACE */}
          {activeTab === "compose" && (
            <div className="bg-white border border-gray-150 rounded-2xl p-4 md:p-5 shadow-xs flex flex-col gap-4">
              
              {/* Workspace Header toolbar actions */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <AlignLeft className="w-4 h-4 text-slate-500" />
                  <h3 className="text-sm font-bold text-slate-800">Area di Scrittura</h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleOptimizeSpacing}
                    className="flex items-center gap-1.5 px-3 py-1 bg-sky-55/60 border border-sky-100 text-sky-700 hover:bg-sky-50 text-xs font-bold rounded-lg cursor-pointer transition-colors"
                    title="Inserisce righe vuote intelligenti dopo i punti"
                  >
                    🚀 Ottimizza Spazi (Interlinea)
                  </button>
                  <button
                    onClick={handleClearWorkspace}
                    className="p-1 px-2 hover:bg-rose-50 text-rose-500 hover:text-rose-700 text-xs rounded-lg flex items-center gap-1 cursor-pointer font-medium transition-colors border border-transparent hover:border-rose-100"
                    title="Cancella tutto il testo"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Svuota
                  </button>
                </div>
              </div>

              {/* LIVE FORMATTING HIGHLIGHT BUTTONS */}
              <div className="p-2.5 bg-gray-50 border border-gray-100 rounded-xl">
                <div className="text-[10px] uppercase font-bold text-slate-400 mb-2 flex items-center justify-between">
                  <span>FORMATTAZIONE AL VOLO DELLA SELEZIONE</span>
                  <span className="flex items-center gap-1 normal-case text-slate-400 font-medium">
                    <HelpCircle className="w-3 h-3 text-slate-300" />
                    Highlight e clicca uno stile
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => handleApplyFormatToSelection("sans_bold", "Grassetto Sans")}
                    className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-gray-150 text-xs font-semibold rounded-lg text-slate-800 cursor-pointer transition-all active:scale-95 shadow-[0_1px_1px_rgba(0,0,0,0.03)]"
                  >
                     𝗚 Sans Bold
                  </button>
                  <button
                    onClick={() => handleApplyFormatToSelection("serif_bold", "Grassetto Serif")}
                    className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-gray-150 text-xs font-semibold rounded-lg text-slate-800 cursor-pointer transition-all active:scale-95 shadow-[0_1px_1px_rgba(0,0,0,0.03)]"
                  >
                     𝐆 Serif Bold
                  </button>
                  <button
                    onClick={() => handleApplyFormatToSelection("serif_italic", "Corsivo")}
                    className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-gray-150 text-xs font-semibold rounded-lg text-slate-800 cursor-pointer transition-all active:scale-95 shadow-[0_1px_1px_rgba(0,0,0,0.03)]"
                  >
                     *𝐶* Corsivo
                  </button>
                  <button
                    onClick={() => handleApplyFormatToSelection("small_caps", "Maiuscoletto")}
                    className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-gray-150 text-xs font-semibold rounded-lg text-slate-800 cursor-pointer transition-all active:scale-95 shadow-[0_1px_1px_rgba(0,0,0,0.03)]"
                  >
                     ᴀʙᴄ Caps
                  </button>
                  <button
                    onClick={() => handleApplyFormatToSelection("circled_black", "Cerchio Nero")}
                    className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-gray-150 text-xs font-semibold rounded-lg text-slate-800 cursor-pointer transition-all active:scale-95 shadow-[0_1px_1px_rgba(0,0,0,0.03)]"
                  >
                     ❶ Cerchio
                  </button>
                  <button
                    onClick={() => handleApplyFormatToSelection("strikethrough", "Tagliato")}
                    className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-gray-150 text-xs font-semibold rounded-lg text-slate-800 cursor-pointer transition-all active:scale-95 shadow-[0_1px_1px_rgba(0,0,0,0.03)]"
                  >
                     <span className="line-through">S</span> Tagliato
                  </button>
                  <button
                    onClick={() => handleApplyFormatToSelection("underline", "Sottolineato")}
                    className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-gray-150 text-xs font-semibold rounded-lg text-slate-800 cursor-pointer transition-all active:scale-95 shadow-[0_1px_1px_rgba(0,0,0,0.03)]"
                  >
                     <u>U</u> Sotto
                  </button>
                  <div className="h-6 w-[1px] bg-gray-200 self-center mx-1" />
                  <button
                    onClick={handleCleanSelection}
                    className="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 border border-amber-200 text-xs font-bold rounded-lg text-amber-800 cursor-pointer transition-all active:scale-95 shadow-2xs"
                    title="Pulisce la formattazione speciale riportando a testo standard"
                  >
                    🧹 Pulisci Formato
                  </button>
                </div>
              </div>

              {/* Dynamic list emojis converters */}
              <div className="flex flex-wrap items-center gap-2 p-3 bg-emerald-50/50 border border-emerald-100 rounded-xl">
                <div className="text-[10px] uppercase font-bold text-emerald-800 flex items-center gap-1 w-full sm:w-auto">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  Converti Elenchi in:
                </div>
                <div className="flex flex-wrap gap-1 items-center">
                  {["🚀", "✅", "📌", "👉", "🔥", "💎", "🎯", "🌟"].map(emoji => (
                    <button
                      key={emoji}
                      onClick={() => handleConvertListToEmojis(emoji)}
                      className="w-7 h-7 bg-white border border-emerald-100 text-sm hover:border-emerald-300 hover:bg-emerald-50 rounded-lg flex items-center justify-center transition-all hover:scale-105"
                      title={`Trasforma liste standard in elenco puntato ${emoji}`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              {/* TEXTAREA WRAPPER & EDITOR FRAME */}
              <div className="relative">
                <textarea
                  ref={textareaRef}
                  value={inputText}
                  placeholder="Incolla il testo del tuo post, modificalo con la barra degli strumenti superiore, oppure clicca i pulsanti a destra per copiare un intero stile alternativo..."
                  onChange={(e) => setInputText(e.target.value)}
                  className="w-full min-h-[320px] focus:min-h-[440px] p-4 text-sm text-slate-800 font-sans leading-relaxed border border-gray-200 rounded-xl outline-none focus:border-slate-800 transition-all font-sans bg-[#fcfcfb] resize-y scrollbar-thin"
                />
                
                {/* Float Emoji Insert Trigger */}
                <div className="absolute bottom-3 right-3 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold rounded-lg border shadow-3xs cursor-pointer transition-all ${
                      showEmojiPicker 
                        ? "bg-gray-900 border-gray-900 text-white" 
                        : "bg-white hover:bg-gray-100 border-gray-200 text-gray-700"
                    }`}
                  >
                    <Smile className="w-3.5 h-3.5" />
                    {showEmojiPicker ? "Chiudi Emoji" : "Aggiungi Emoji"}
                  </button>
                </div>
              </div>

              {/* Collapsed Emoji Drawer */}
              {showEmojiPicker && (
                <div className="animate-fade-in border-t border-gray-100 pt-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-500">Emoji Picker</span>
                    <span className="text-[10px] text-slate-400">Clicca un'emoji per inserirla al cursore dell'editor</span>
                  </div>
                  <EmojiPicker onSelectEmoji={handleInsertEmoji} />
                </div>
              )}

              {/* METRIC ANALYSIS STATUS FOOTER */}
              <div className="mt-2 pt-3 border-t border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                
                {/* Stats indicators */}
                <div className="flex items-center gap-3.5 text-xs font-semibold text-slate-500">
                  <span className="flex items-center gap-1">
                    <AlignLeft className="w-3.5 h-3.5 text-slate-400" />
                    <strong>{charCount}</strong> / 3000 car.
                  </span>
                  <span className="h-4 w-[1px] bg-gray-200" />
                  <span><strong>{wordCount}</strong> parole</span>
                  <span className="h-4 w-[1px] bg-gray-200" />
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    lettura: ~{readingTime} min.
                  </span>
                </div>

                {/* Main Copy Button */}
                <button
                  onClick={handleCopyFullPost}
                  disabled={!inputText.trim()}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer active:scale-95 disabled:pointer-events-none"
                >
                  <Copy className="w-3.5 h-3.5" />
                  Copia Intero Post
                </button>
              </div>

              {/* Character Limit Warning bar for LinkedIn formatting (Limit is strict 3000 for standard posts) */}
              <div className="mt-1">
                <div className="flex items-center justify-between text-[10px] uppercase font-bold text-slate-450 tracking-wider mb-1">
                  <span>Limite per caratteri LinkedIn</span>
                  <span>{Math.round(percentLimit)}%</span>
                </div>
                <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-300 ${
                      percentLimit > 90 
                        ? "bg-rose-500" 
                        : percentLimit > 70 
                          ? "bg-amber-500" 
                          : "bg-emerald-500"
                    }`}
                    style={{ width: `${percentLimit}%` }}
                  />
                </div>
                {charCount > 3000 && (
                  <div className="flex items-center gap-1.5 text-[11px] text-rose-600 font-bold mt-1.5">
                    <AlertCircle className="w-3.5 h-3.5" />
                    Il testo supera i 3000 caratteri raccomandati per post LinkedIn standard. Alcuni canali potrebbero tagliarlo.
                  </div>
                )}
              </div>

            </div>
          )}

          {/* TAB 2: COPYWRITING TEMPLATES */}
          {activeTab === "templates" && (
            <div className="bg-white border border-gray-150 rounded-2xl p-5 shadow-xs flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-gray-100 pb-3">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Modelli di Copywriting Social</h3>
                  <p className="text-xs text-slate-400">Strutture di post ad alto rendimento ed engagement collaudate</p>
                </div>
                
                {/* Category filters */}
                <div className="flex gap-1.5 flex-wrap">
                  {[
                    { id: "all", name: "Tutti" },
                    { id: "storytelling", name: "Narrativo" },
                    { id: "value", name: "Valore" },
                    { id: "growth", name: "Crescita" },
                    { id: "launch", name: "Lancio" }
                  ].map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedTemplateCategory(cat.id)}
                      className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-colors ${
                        selectedTemplateCategory === cat.id
                          ? "bg-gray-900 text-white"
                          : "bg-gray-100 text-slate-600 hover:bg-gray-250"
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Template Items List */}
              <div className="grid grid-cols-1 gap-3.5">
                {filteredTemplates.map(tpl => (
                  <div 
                    key={tpl.id}
                    className="border border-gray-150 rounded-xl p-4 hover:border-gray-300 transition-colors bg-slate-50/50 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                        <span>{tpl.title}</span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">
                        {tpl.description}
                      </p>
                      
                      {/* Short preview truncate */}
                      <div className="mt-2.5 p-2 bg-white border border-gray-100 text-[11px] text-slate-500 font-mono rounded-lg max-h-24 overflow-hidden truncate whitespace-pre-wrap select-none">
                        {tpl.text.substring(0, 160)}...
                      </div>
                    </div>

                    <button
                      onClick={() => handleLoadTemplate(tpl)}
                      className="px-3.5 py-2 bg-white border border-gray-200 hover:bg-slate-900 hover:border-slate-900 hover:text-white font-bold text-slate-700 text-xs rounded-xl flex items-center justify-center gap-1 self-end transition-all cursor-pointer active:scale-95"
                    >
                      Carica nell'Editor
                      <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: HISTORY */}
          {activeTab === "history" && (
            <div className="bg-white border border-gray-150 rounded-2xl p-5 shadow-xs flex flex-col gap-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Cronologia Copie</h3>
                <p className="text-xs text-slate-400">
                  Gli ultimi 5 testi copiati per non perdere mai le tue modifiche precedenti
                </p>
              </div>

              <div className="space-y-3">
                {history.length > 0 ? (
                  history.map((item) => (
                    <div 
                      key={item.id}
                      className="p-3.5 bg-gray-50 border border-gray-150 rounded-xl flex flex-col gap-2 relative group hover:bg-gray-100/50 transition-colors"
                    >
                      <div className="flex items-center justify-between text-[11px] text-slate-400">
                        <span className="font-mono">
                          {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {new Date(item.timestamp).toLocaleDateString()}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => {
                              setInputText(item.text);
                              setActiveTab("compose");
                              showToastMsg("Testo ripristinato nell'editor primario!", "success");
                            }}
                            className="text-[10px] font-bold text-sky-600 hover:text-sky-850 cursor-pointer"
                          >
                            Ripristina nell'Editor
                          </button>
                          <span>•</span>
                          <button
                            onClick={async () => {
                              await navigator.clipboard.writeText(item.text);
                              showToastMsg("Copiato di nuovo!", "success");
                            }}
                            className="text-[10px] font-bold text-emerald-600 hover:text-emerald-850 flex items-center gap-0.5 cursor-pointer"
                          >
                            <Copy className="w-3 h-3" /> Ricopia
                          </button>
                        </div>
                      </div>

                      <div className="p-2.5 bg-white border border-gray-100 rounded-lg text-xs text-slate-600 whitespace-nowrap overflow-hidden text-ellipsis font-sans">
                        {item.text}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-10 text-xs text-slate-400">
                    Nessuna voce disponibile nella cronologia delle copie recenti.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* LEGIBILITY CARD TIPS */}
          <div className="bg-slate-950 text-slate-100 rounded-2xl p-4 flex gap-3 shadow-sm select-none">
            <Sparkles className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold tracking-wide uppercase text-amber-400">
                Consigli di Leggibilità Social
              </h4>
              <p className="text-xs leading-relaxed text-slate-300 mt-1">
                La formattazione su LinkedIn non influisce sul ranking dell'algoritmo, ma 
                <strong> incremente del +45% il tempo di sosta (dwell-time)</strong> degli utenti che scorrono sul feed se inserita nei punti giusti come gli hook! Utilizza il grassetto sans o serif per i titoli, ma evita di scrivere post completi in caratteri speciali poiché gli screen-reader per disabili potrebbero non riprodurli.
              </p>
            </div>
          </div>

        </section>

        {/* RIGHT COLUMN: Style Previews Live Grid list */}
        <section className="lg:col-span-5 h-[calc(100vh-140px)] sticky top-[92px] overflow-hidden hidden lg:block">
          <StylePreviews 
            inputText={inputText} 
            onCopySuccess={handleCopySuccess} 
          />
        </section>

        {/* Mobile Sidebar Fallback preview block details */}
        <section className="col-span-1 lg:hidden mt-4">
          <StylePreviews 
            inputText={inputText} 
            onCopySuccess={handleCopySuccess} 
          />
        </section>

      </main>

      {/* Humble craft platform footer */}
      <footer className="bg-white border-t border-gray-150 py-5 px-6 text-center text-xs text-slate-400 mt-12 select-none">
        <p className="font-semibold text-slate-705">
          Text Formatter App • Creato per massimizzare la leggibilità ed incrementare i dwell-time social
        </p>
        <p className="text-[10px] mt-1 text-slate-400">
          Usa i caratteri speciali Unicode per formattare post compatibili con LinkedIn, Twitter(X), Facebook e Instagram
        </p>
      </footer>

    </div>
  );
}
