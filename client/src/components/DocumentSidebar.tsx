import { useState } from "react";
import { FileText, Plus, ChevronRight, ChevronDown, Search, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface DocumentNode {
  id: string;
  title: string;
  children?: DocumentNode[];
}

interface DocumentSidebarProps {
  documents: DocumentNode[];
  activeDocId?: string;
  onDocumentSelect?: (id: string) => void;
  onNewDocument?: () => void;
}

function DocumentTreeItem({
  doc,
  level = 0,
  isActive,
  onSelect,
}: {
  doc: DocumentNode;
  level?: number;
  isActive: boolean;
  onSelect: (id: string) => void;
}) {
  const [isExpanded, setIsExpanded] = useState(true);
  const hasChildren = doc.children && doc.children.length > 0;

  return (
    <div data-testid={`doc-tree-${doc.id}`}>
      <div
        className={`group flex items-center gap-1 px-3 py-1.5 rounded-md cursor-pointer transition-all hover-elevate ${
          isActive ? "bg-sidebar-accent text-sidebar-accent-foreground" : ""
        }`}
        style={{ paddingLeft: `${12 + level * 16}px` }}
        onClick={() => onSelect(doc.id)}
        data-testid={`button-doc-${doc.id}`}
      >
        {hasChildren && (
          <Button
            size="icon"
            variant="ghost"
            className="h-4 w-4 p-0 hover:bg-transparent"
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(!isExpanded);
            }}
            data-testid={`button-expand-${doc.id}`}
          >
            {isExpanded ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
          </Button>
        )}
        {!hasChildren && <div className="w-4" />}
        <FileText className="h-4 w-4 flex-shrink-0" />
        <span className="text-sm flex-1 truncate">{doc.title}</span>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              size="icon"
              variant="ghost"
              className="h-4 w-4 p-0 opacity-0 group-hover:opacity-100 hover-elevate"
              onClick={(e) => e.stopPropagation()}
              data-testid={`button-doc-menu-${doc.id}`}
            >
              <MoreHorizontal className="h-3 w-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Rename</DropdownMenuItem>
            <DropdownMenuItem>Duplicate</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      {hasChildren && isExpanded && (
        <div>
          {doc.children!.map((child) => (
            <DocumentTreeItem
              key={child.id}
              doc={child}
              level={level + 1}
              isActive={isActive}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function DocumentSidebar({ documents, activeDocId, onDocumentSelect, onNewDocument }: DocumentSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="w-[280px] bg-sidebar border-r border-sidebar-border flex flex-col h-screen" data-testid="sidebar-documents">
      <div className="p-4 space-y-3 border-b border-sidebar-border">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold">Documents</h2>
          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8 hover-elevate active-elevate-2"
            onClick={onNewDocument}
            data-testid="button-new-document"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search documents..."
            className="pl-9 h-10"
            data-testid="input-search-documents"
          />
        </div>
      </div>
      <ScrollArea className="flex-1 p-2">
        <div className="space-y-1">
          {documents.map((doc) => (
            <DocumentTreeItem
              key={doc.id}
              doc={doc}
              isActive={activeDocId === doc.id}
              onSelect={onDocumentSelect || (() => {})}
            />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
