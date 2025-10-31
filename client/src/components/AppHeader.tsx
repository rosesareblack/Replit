import { Sparkles, Menu, Download, Settings, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import logoImage from "@assets/generated_images/TypographicAI_app_logo_icon_d899303e.png";

interface AppHeaderProps {
  onAIToggle?: () => void;
  onSidebarToggle?: () => void;
  onTypographyToggle?: () => void;
  userName?: string;
  userAvatar?: string;
}

export function AppHeader({
  onAIToggle,
  onSidebarToggle,
  onTypographyToggle,
  userName = "User",
  userAvatar,
}: AppHeaderProps) {
  return (
    <header className="h-12 border-b border-border bg-background flex items-center justify-between px-4 gap-3" data-testid="header-app">
      <div className="flex items-center gap-3">
        <Button
          size="icon"
          variant="ghost"
          className="h-8 w-8 md:hidden hover-elevate active-elevate-2"
          onClick={onSidebarToggle}
          data-testid="button-toggle-sidebar"
        >
          <Menu className="h-4 w-4" />
        </Button>
        <div className="flex items-center gap-2">
          <img src={logoImage} alt="TypographicAI" className="h-7 w-7" />
          <span className="font-semibold text-base hidden sm:inline">TypographicAI</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          className="gap-2 hover-elevate active-elevate-2"
          onClick={onAIToggle}
          data-testid="button-toggle-ai"
        >
          <Sparkles className="h-4 w-4" />
          <span className="hidden sm:inline">AI Assistant</span>
        </Button>

        <Button
          variant="ghost"
          size="sm"
          className="gap-2 hover-elevate active-elevate-2 hidden md:flex"
          onClick={onTypographyToggle}
          data-testid="button-toggle-typography"
        >
          <Settings className="h-4 w-4" />
          <span>Typography</span>
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 hover-elevate active-elevate-2"
          data-testid="button-export"
        >
          <Download className="h-4 w-4" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover-elevate active-elevate-2" data-testid="button-user-menu">
              <Avatar className="h-7 w-7">
                <AvatarImage src={userAvatar} alt={userName} />
                <AvatarFallback>
                  <User className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem data-testid="menu-item-profile">Profile</DropdownMenuItem>
            <DropdownMenuItem data-testid="menu-item-settings">Settings</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem data-testid="menu-item-logout">Log out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
