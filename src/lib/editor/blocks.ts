import { Node, mergeAttributes } from "@tiptap/core";

// Ready-made blocks for blog posts. The HTML they publish only carries the site's own class names
// (styled in src/app/blog/blog.css), so the design lives in one place and can change later
// without editing posts. Shared by the browser editor and the server renderer (no React here).

const text = (el: HTMLElement, selector: string) => el.querySelector(selector)?.textContent?.trim() ?? "";

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    ctaBanner: { insertCtaBanner: () => ReturnType };
    faq: { insertFaq: () => ReturnType; addFaqQuestion: () => ReturnType };
  }
}

/** "Not sure where to start?" banner with a button. Fields are edited in a small form in the editor. */
export const CtaBanner = Node.create({
  name: "ctaBanner",
  group: "block",
  atom: true,
  draggable: true,
  addAttributes() {
    return {
      title: { default: "Not sure where to start?" },
      text: { default: "Tell us about your current systems and we will map out a practical first step." },
      buttonLabel: { default: "Book a Free Consultation" },
      buttonUrl: { default: "/contact-us/" },
    };
  },
  parseHTML() {
    return [{
      tag: "aside[data-block=cta]",
      getAttrs: (el) => {
        const e = el as HTMLElement;
        return { title: text(e, ".pc-cta-title"), text: text(e, ".pc-cta-text"), buttonLabel: text(e, ".pc-cta-btn"), buttonUrl: e.querySelector("a")?.getAttribute("href") ?? "/contact-us/" };
      },
    }];
  },
  renderHTML({ node }) {
    const a = node.attrs as Record<string, string>;
    return ["aside", { class: "pc-cta", "data-block": "cta" },
      ["div", { class: "pc-cta-copy" }, ["p", { class: "pc-cta-title" }, a.title || ""], ["p", { class: "pc-cta-text" }, a.text || ""]],
      ["a", { class: "pc-cta-btn", href: a.buttonUrl || "/contact-us/" }, a.buttonLabel || "Learn more"],
    ];
  },
  addCommands() {
    return { insertCtaBanner: () => ({ commands }) => commands.insertContent({ type: this.name }) };
  },
});

/** FAQ: a list of question/answer pairs. Published as <details> so visitors can open each answer. */
export const FaqList = Node.create({
  name: "faqList",
  group: "block",
  content: "faqItem+",
  defining: true,
  parseHTML: () => [{ tag: "div[data-block=faq]" }],
  renderHTML: ({ HTMLAttributes }) => ["div", mergeAttributes(HTMLAttributes, { class: "pc-faq", "data-block": "faq" }), 0],
  addCommands() {
    const item = { type: "faqItem", content: [
      { type: "faqQuestion", content: [{ type: "text", text: "Question?" }] },
      { type: "faqAnswer", content: [{ type: "paragraph", content: [{ type: "text", text: "Answer." }] }] },
    ] };
    return {
      insertFaq: () => ({ commands }) => commands.insertContent({ type: "faqList", content: [item] }),
      addFaqQuestion: () => ({ state, commands }) => {
        const { $from } = state.selection;
        for (let d = $from.depth; d > 0; d--) {
          if ($from.node(d).type.name === "faqItem") return commands.insertContentAt($from.after(d), item);
        }
        return false;
      },
    };
  },
});

export const FaqItem = Node.create({
  name: "faqItem",
  content: "faqQuestion faqAnswer",
  defining: true,
  parseHTML: () => [{ tag: "details.pc-faq-item" }, { tag: "div.pc-faq-item" }],
  renderHTML: () => ["details", { class: "pc-faq-item" }, 0],
});

export const FaqQuestion = Node.create({
  name: "faqQuestion",
  content: "text*",
  defining: true,
  parseHTML: () => [{ tag: "summary.pc-faq-q" }, { tag: "div.pc-faq-q" }],
  renderHTML: () => ["summary", { class: "pc-faq-q" }, 0],
  // Enter in a question jumps to its answer instead of splitting the question.
  addKeyboardShortcuts() {
    return {
      Enter: ({ editor }) => {
        if (!editor.isActive("faqQuestion")) return false;
        const { $from } = editor.state.selection;
        return editor.commands.setTextSelection($from.after() + 2);
      },
    };
  },
});

export const FaqAnswer = Node.create({
  name: "faqAnswer",
  content: "block+",
  defining: true,
  parseHTML: () => [{ tag: "div.pc-faq-a" }],
  renderHTML: () => ["div", { class: "pc-faq-a" }, 0],
});

export const blockExtensions = [CtaBanner, FaqList, FaqItem, FaqQuestion, FaqAnswer];
