import { useState, useEffect } from "react";
import { DocumentSidebar } from "@/components/DocumentSidebar";
import { AppHeader } from "@/components/AppHeader";
import { EditorBlock, type BlockData } from "@/components/EditorBlock";
import { MetricsBar } from "@/components/MetricsBar";
import { AIChatDrawer } from "@/components/AIChatDrawer";
import { CommandPalette } from "@/components/CommandPalette";
import { TypographyPanel } from "@/components/TypographyPanel";
import { ThemeToggle } from "@/components/ThemeToggle";
import avatarImage from "@assets/generated_images/User_avatar_placeholder_male_9d7f78f0.png";

export default function EditorPage() {
  const [blocks, setBlocks] = useState<BlockData[]>([
    {
      id: "1",
      type: "h1",
      content: "The Evolution of Linguistic Precision in AI",
    },
    {
      id: "2",
      type: "paragraph",
      content: "In the rapidly evolving landscape of artificial intelligence, the ability to measure and optimize communicative intent has emerged as a critical differentiator. This document explores how modern AI systems can achieve unprecedented levels of linguistic precision.",
    },
    {
      id: "3",
      type: "h2",
      content: "The Intent-Similarity Paradigm",
    },
    {
      id: "4",
      type: "paragraph",
      content: "Traditional word processors focus on formatting and spell-checking, but they fundamentally miss the most important aspect of writing: ensuring that what you write actually conveys what you mean. Our approach measures semantic distance between author intent and final prose.",
    },
  ]);

  const [isAIChatOpen, setIsAIChatOpen] = useState(false);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isTypographyOpen, setIsTypographyOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeDocId, setActiveDocId] = useState("1-1");

  // Mock documents for sidebar (todo: remove mock functionality)
  const mockDocuments = [
    {
      id: "1",
      title: "Research & Writing",
      children: [
        { id: "1-1", title: "Linguistic Precision in AI" },
        { id: "1-2", title: "Typography Systems" },
      ],
    },
    {
      id: "2",
      title: "Personal Notes",
      children: [
        { id: "2-1", title: "Meeting Notes - Q4 2025" },
        { id: "2-2", title: "Book Ideas" },
      ],
    },
    { id: "3", title: "Untitled Document" },
  ];

  // Mock metrics (todo: remove mock functionality)
  const mockMetrics = {
    intentSimilarity: 97,
    lexicalDensity: 48,
    polysemyEntropy: 25,
    gradeLevel: 14,
    targetGradeLevel: 12,
    citationConfidence: 88,
    inclusiveLanguagePass: true,
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleUpdateBlock = (id: string, content: string) => {
    setBlocks((prev) =>
      prev.map((block) => (block.id === id ? { ...block, content } : block))
    );
  };

  const handleDeleteBlock = (id: string) => {
    setBlocks((prev) => prev.filter((block) => block.id !== id));
  };

  const handleTypeChange = (id: string, type: BlockData["type"]) => {
    setBlocks((prev) =>
      prev.map((block) => (block.id === id ? { ...block, type } : block))
    );
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <AppHeader
        userName="Alex Johnson"
        userAvatar={avatarImage}
        onAIToggle={() => setIsAIChatOpen(!isAIChatOpen)}
        onSidebarToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        onTypographyToggle={() => setIsTypographyOpen(!isTypographyOpen)}
      />

      <div className="flex flex-1 overflow-hidden">
        {isSidebarOpen && (
          <DocumentSidebar
            documents={mockDocuments}
            activeDocId={activeDocId}
            onDocumentSelect={setActiveDocId}
            onNewDocument={() => console.log("Create new document")}
          />
        )}

        <main className="flex-1 overflow-auto">
          <div className="max-w-3xl mx-auto px-12 py-16 pb-24">
            <div className="mb-8 flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                Last edited {new Date().toLocaleDateString()}
              </div>
              <ThemeToggle />
            </div>

            {blocks.map((block) => (
              <EditorBlock
                key={block.id}
                block={block}
                onUpdate={handleUpdateBlock}
                onDelete={handleDeleteBlock}
                onTypeChange={handleTypeChange}
              />
            ))}

            <div className="mt-8 text-sm text-muted-foreground">
              Press <kbd className="px-2 py-1 bg-muted rounded text-xs">⌘K</kbd> for commands
            </div>
          </div>
        </main>

        {isTypographyOpen && <TypographyPanel />}
        <AIChatDrawer isOpen={isAIChatOpen} onClose={() => setIsAIChatOpen(false)} />
      </div>

      <MetricsBar metrics={mockMetrics} />
      <CommandPalette isOpen={isCommandOpen} onClose={() => setIsCommandOpen(false)} />
    </div>
  );
}
