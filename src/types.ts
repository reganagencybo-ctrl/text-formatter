export interface FormattingStyle {
  id: string;
  name: string;
  category: "bold" | "italic" | "decorative" | "script" | "custom";
  description: string;
  example: string;
}

export interface PostTemplate {
  id: string;
  title: string;
  category: "all" | "storytelling" | "growth" | "launch" | "value";
  icon: string;
  text: string;
  description: string;
}

export interface HistoryItem {
  id: string;
  text: string;
  timestamp: number;
}
