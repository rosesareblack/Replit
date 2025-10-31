import { AppHeader } from "../AppHeader";
import avatarImage from "@assets/generated_images/User_avatar_placeholder_female_ddf54f99.png";

export default function AppHeaderExample() {
  return (
    <AppHeader
      userName="Jane Doe"
      userAvatar={avatarImage}
      onAIToggle={() => console.log("Toggle AI")}
      onSidebarToggle={() => console.log("Toggle sidebar")}
      onTypographyToggle={() => console.log("Toggle typography")}
    />
  );
}
