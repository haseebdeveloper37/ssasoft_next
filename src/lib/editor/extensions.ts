import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";

// One extension list for both the browser editor and the server-side HTML renderer,
// so what authors see while editing is exactly what the site publishes.
// H1 is reserved for the post title, so the editor offers H2–H4 (as WordPress themes do).
export const editorExtensions = [
  StarterKit.configure({ heading: { levels: [2, 3, 4] } }),
  Underline,
  Link.configure({
    openOnClick: false,
    autolink: true,
    defaultProtocol: "https",
    protocols: ["http", "https", "mailto", "tel"],
    HTMLAttributes: { target: null, rel: null },
  }),
  Image.configure({ inline: false, allowBase64: false }),
];
