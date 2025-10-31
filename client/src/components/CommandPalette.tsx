import { useEffect, useState } from "react";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Type, Heading1, Heading2, Sparkles, Zap, Languages, FileDown } from "lucide-react";

interface CommandItem {
  id: string;
  label: string;
  icon: any;
  category: "Blocks" | "AI" | "Actions";
  onSelect: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [search, setSearch] = useState("");

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        // Toggle handled by parent
      }
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [onClose]);

  const commands: CommandItem[] = [
    {
      id: "paragraph",
      label: "Paragraph",
      icon: Type,
      category: "Blocks",
      onSelect: () => console.log("Create paragraph"),
    },
    {
      id: "h1",
      label: "Heading 1",
      icon: Heading1,
      category: "Blocks",
      onSelect: () => console.log("Create H1"),
    },
    {
      id: "h2",
      label: "Heading 2",
      icon: Heading2,
      category: "Blocks",
      onSelect: () => console.log("Create H2"),
    },
    {
      id: "make-precise",
      label: "Make Precise",
      icon: Sparkles,
      category: "AI",
      onSelect: () => console.log("Run precision pipeline"),
    },
    {
      id: "tone-scholarly",
      label: "Tone: Scholarly",
      icon: Zap,
      category: "AI",
      onSelect: () => console.log("Set scholarly tone"),
    },
    {
      id: "de-fluff",
      label: "De-fluff",
      icon: Zap,
      category: "AI",
      onSelect: () => console.log("Remove fluff"),
    },
    {
      id: "translate",
      label: "Translate",
      icon: Languages,
      category: "AI",
      onSelect: () => console.log("Translate block"),
    },
    {
      id: "export",
      label: "Export Document",
      icon: FileDown,
      category: "Actions",
      onSelect: () => console.log("Export document"),
    },
  ];

  const filteredCommands = commands.filter((cmd) =>
    cmd.label.toLowerCase().includes(search.toLowerCase())
  );

  const groupedCommands = filteredCommands.reduce((acc, cmd) => {
    if (!acc[cmd.category]) acc[cmd.category] = [];
    acc[cmd.category].push(cmd);
    return acc;
  }, {} as Record<string, CommandItem[]>);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="p-0 max-w-2xl" data-testid="dialog-command-palette">
        <Command>
          <CommandInput
            placeholder="Type a command or search..."
            value={search}
            onValueChange={setSearch}
            data-testid="input-command-search"
          />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            {Object.entries(groupedCommands).map(([category, items]) => (
              <CommandGroup key={category} heading={category}>
                {items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <CommandItem
                      key={item.id}
                      onSelect={() => {
                        item.onSelect();
                        onClose();
                      }}
                      data-testid={`command-item-${item.id}`}
                    >
                      <Icon className="mr-2 h-4 w-4" />
                      <span>{item.label}</span>
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
