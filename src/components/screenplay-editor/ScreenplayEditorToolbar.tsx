import React from "react";
import { Editor } from "@tiptap/react";
import { Toggle } from "@/components/ui/toggle";
import { Heading1, Type, User, MessageSquare, MessageSquareText, ArrowRightFromLine } from "lucide-react";

interface ScreenplayEditorToolbarProps {
  editor: Editor | null;
}

export function ScreenplayEditorToolbar({ editor }: ScreenplayEditorToolbarProps) {
  if (!editor) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-1 p-2 border-b bg-background rounded-t-md">
      <Toggle
        size="sm"
        pressed={editor.isActive("sceneHeading")}
        onPressedChange={() => editor.chain().focus().toggleNode("sceneHeading", "paragraph").run()}
        aria-label="Toggle Scene Heading"
      >
        <Heading1 className="h-4 w-4 mr-2" />
        Scene Heading
      </Toggle>
      <Toggle
        size="sm"
        pressed={editor.isActive("action")}
        onPressedChange={() => editor.chain().focus().toggleNode("action", "paragraph").run()}
        aria-label="Toggle Action"
      >
        <Type className="h-4 w-4 mr-2" />
        Action
      </Toggle>
      <Toggle
        size="sm"
        pressed={editor.isActive("character")}
        onPressedChange={() => editor.chain().focus().toggleNode("character", "paragraph").run()}
        aria-label="Toggle Character"
      >
        <User className="h-4 w-4 mr-2" />
        Character
      </Toggle>
      <Toggle
        size="sm"
        pressed={editor.isActive("dialogue")}
        onPressedChange={() => editor.chain().focus().toggleNode("dialogue", "paragraph").run()}
        aria-label="Toggle Dialogue"
      >
        <MessageSquare className="h-4 w-4 mr-2" />
        Dialogue
      </Toggle>
      <Toggle
        size="sm"
        pressed={editor.isActive("parenthetical")}
        onPressedChange={() => editor.chain().focus().toggleNode("parenthetical", "paragraph").run()}
        aria-label="Toggle Parenthetical"
      >
        <MessageSquareText className="h-4 w-4 mr-2" />
        Parenthetical
      </Toggle>
      <Toggle
        size="sm"
        pressed={editor.isActive("transition")}
        onPressedChange={() => editor.chain().focus().toggleNode("transition", "paragraph").run()}
        aria-label="Toggle Transition"
      >
        <ArrowRightFromLine className="h-4 w-4 mr-2" />
        Transition
      </Toggle>
    </div>
  );
}