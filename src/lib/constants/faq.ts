export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How does the pilot work?",
    answer:
      "Request access below and our team will personally onboard you, typically within a few days. We work closely with each pilot partner as you review your first real contracts.",
  },
  {
    question: "Is BeforeSign a replacement for a lawyer?",
    answer:
      "No. BeforeSign is a research and comprehension tool that helps you understand a contract before you sign it, and flags where professional legal advice may be worth seeking. For high-stakes agreements, we still recommend involving qualified counsel.",
  },
  {
    question: "Do you use my documents to train your AI models?",
    answer:
      "Never. Your documents are used only to generate your own analysis. They are not used to train, fine-tune, or improve our underlying models.",
  },
  {
    question: "What happens to my documents after analysis?",
    answer:
      "By default, documents are purged from active storage at the end of your session. You can optionally save documents for future reference during the pilot.",
  },
  {
    question: "Is the pilot free?",
    answer:
      "Yes. Pilot access is free while we work with early partners to shape the product. We'll always be upfront well before that changes.",
  },
];
