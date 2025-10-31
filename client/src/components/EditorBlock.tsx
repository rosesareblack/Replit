import { useState, useRef, useEffect } from "react";
import { GripVertical, MoreHorizontal, Trash2, Type, Heading1, Heading2, Heading3, List, ListOrdered, Quote, Code } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export type BlockType = "paragraph" | "h1" | "h2" | "h3" | "bullet" | "number" | "quote" | "code";

export interface BlockData {
  id: string;
  type: BlockType;
  content: string;
}

interface EditorBlockProps {
  block: BlockData;
  onUpdate: (id: string, content: string) => void;
  onDelete: (id: string) => void;
  onTypeChange: (id: string, type: BlockType) => void;
  showMenu?: boolean;
}

const blockStyles: Record<BlockType, string> = {
  paragraph: "text-base leading-prose",
  h1: "text-2xl font-semibold leading-8",
  h2: "text-xl font-semibold leading-7",
  h3: "text-lg font-semibold leading-6",
  bullet: "text-base leading-prose pl-6 list-disc list-inside",
  number: "text-base leading-prose pl-6 list-decimal list-inside",
  quote: "text-base leading-prose border-l-4 border-primary pl-4 italic text-muted-foreground",
  code: "text-sm font-mono bg-muted px-3 py-2 rounded-md",
};

const blockIcons: Record<BlockType, any> = {
  paragraph: Type,
  h1: Heading1,
  h2: Heading2,
  h3: Heading3,
  bullet: List,
  number: ListOrdered,
  quote: Quote,
  code: Code,
};

export function EditorBlock({ block, onUpdate, onDelete, onTypeChange, showMenu = true }: EditorBlockProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [content, setContent] = useState(block.content);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setContent(block.content);
  }, [block.content]);

  const handleInput = () => {
    const newContent = contentRef.current?.textContent || "";
    setContent(newContent);
    onUpdate(block.id, newContent);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      // TODO: Create new block below
      console.log("Create new block");
    }
  };

  return (
    <div
      className="group relative mb-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-testid={`block-${block.id}`}
    >
      {showMenu && (
        <div className={`absolute -left-12 top-0 flex items-center gap-1 transition-opacity ${isHovered ? "opacity-100" : "opacity-0"}`}>
          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8 cursor-grab hover-elevate active-elevate-2"
            data-testid="button-drag-block"
          >
            <GripVertical className="h-4 w-4" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8 hover-elevate active-elevate-2"
                data-testid="button-block-menu"
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              {Object.entries(blockIcons).map(([type, Icon]) => (
                <DropdownMenuItem
                  key={type}
                  onClick={() => onTypeChange(block.id, type as BlockType)}
                  data-testid={`menu-item-${type}`}
                >
                  <Icon className="mr-2 h-4 w-4" />
                  <span className="capitalize">{type}</span>
                </DropdownMenuItem>
              ))}
              <DropdownMenuItem
                onClick={() => onDelete(block.id)}
                className="text-destructive"
                data-testid="menu-item-delete"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                <span>Delete</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}
      <div
        ref={contentRef}
        contentEditable
        suppressContentEditableWarning
        onInput={handleInput}
        onKeyDown={handleKeyDown}
        className={`outline-none focus:ring-2 focus:ring-primary/20 rounded-md px-2 py-1 transition-all ${blockStyles[block.type]}`}
        data-placeholder={content === "" ? "Type / for commands..." : undefined}
        data-testid="input-block-content"
      >
        {content}
      </div>
    </div>
  );
}
