import React from "react";
import { useEditor, EditorContent, Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { ScreenplayEditorToolbar } from "./ScreenplayEditorToolbar";
import { Node } from "@tiptap/core";

// Custom TipTap Nodes for screenplay elements
const SceneHeading = Node.create({
  name: "sceneHeading",
  group: "block",
  content: "inline*",
  parseHTML() {
    return [{ tag: "p", class: "scene-heading" }];
  },
  renderHTML({ HTMLAttributes }) {
    return ["p", { ...HTMLAttributes, class: "scene-heading" }, 0];
  },
  addCommands() {
    return {
      toggleNode:
        (name, type) =>
        ({ commands }) => {
          return commands.toggleNode(name, type);
        },
    };
  },
});

const Action = Node.create({
  name: "action",
  group: "block",
  content: "inline*",
  parseHTML() {
    return [{ tag: "p", class: "action" }];
  },
  renderHTML({ HTMLAttributes }) {
    return ["p", { ...HTMLAttributes, class: "action" }, 0];
  },
  addCommands() {
    return {
      toggleNode:
        (name, type) =>
        ({ commands }) => {
          return commands.toggleNode(name, type);
        },
    };
  },
});

const Character = Node.create({
  name: "character",
  group: "block",
  content: "inline*",
  parseHTML() {
    return [{ tag: "p", class: "character" }];
  },
  renderHTML({ HTMLAttributes }) {
    return ["p", { ...HTMLAttributes, class: "character" }, 0];
  },
  addCommands() {
    return {
      toggleNode:
        (name, type) =>
        ({ commands }) => {
          return commands.toggleNode(name, type);
        },
    };
  },
});

const Dialogue = Node.create({
  name: "dialogue",
  group: "block",
  content: "inline*",
  parseHTML() {
    return [{ tag: "p", class: "dialogue" }];
  },
  renderHTML({ HTMLAttributes }) {
    return ["p", { ...HTMLAttributes, class: "dialogue" }, 0];
  },
  addCommands() {
    return {
      toggleNode:
        (name, type) =>
        ({ commands }) => {
          return commands.toggleNode(name, type);
        },
    };
  },
});

const Parenthetical = Node.create({
  name: "parenthetical",
  group: "block",
  content: "inline*",
  parseHTML() {
    return [{ tag: "p", class: "parenthetical" }];
  },
  renderHTML({ HTMLAttributes }) {
    return ["p", { ...HTMLAttributes, class: "parenthetical" }, 0];
  },
  addCommands() {
    return {
      toggleNode:
        (name, type) =>
        ({ commands }) => {
          return commands.toggleNode(name, type);
        },
    };
  },
});

const Transition = Node.create({
  name: "transition",
  group: "block",
  content: "inline*",
  parseHTML() {
    return [{ tag: "p", class: "transition" }];
  },
  renderHTML({ HTMLAttributes }) {
    return ["p", { ...HTMLAttributes, class: "transition" }, 0];
  },
  addCommands() {
    return {
      toggleNode:
        (name, type) =>
        ({ commands }) => {
          return commands.toggleNode(name, type);
        },
    };
  },
});

interface ScreenplayRichTextEditorProps {
  content: string;
  onUpdate: (content: string) => void;
}

export function ScreenplayRichTextEditor({ content, onUpdate }: ScreenplayRichTextEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      SceneHeading,
      Action,
      Character,
      Dialogue,
      Parenthetical,
      Transition,
    ],
    content: content,
    onUpdate: ({ editor }) => {
      onUpdate(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: "prose dark:prose-invert max-w-none focus:outline-none p-4 h-full overflow-y-auto",
      },
    },
  });

  return (
    <div className="flex flex-col h-full border rounded-md bg-background text-foreground">
      <ScreenplayEditorToolbar editor={editor} />
      <EditorContent editor={editor} className="flex-1" />
    </div>
  );
}