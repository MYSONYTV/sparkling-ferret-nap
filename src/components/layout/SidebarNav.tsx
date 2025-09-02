import { NavLink } from "react-router-dom";
import { Home, Users, MapPin, Folder, BookText, History } from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarNavProps extends React.HTMLAttributes<HTMLElement> {
  isMobile?: boolean;
  onLinkClick?: () => void;
}

export function SidebarNav({ className, isMobile = false, onLinkClick, ...props }: SidebarNavProps) {
  const navItems = [
    {
      title: "Screenplay Editor",
      href: "/",
      icon: <Home className="mr-2 h-4 w-4" />,
    },
    {
      title: "Project Navigator",
      href: "/project-navigator",
      icon: <Folder className="mr-2 h-4 w-4" />,
    },
    {
      title: "Characters",
      href: "/characters",
      icon: <Users className="mr-2 h-4 w-4" />,
    },
    {
      title: "Scenes",
      href: "/scenes",
      icon: <MapPin className="mr-2 h-4 w-4" />,
    },
    {
      title: "Locations",
      href: "/locations",
      icon: <MapPin className="mr-2 h-4 w-4" />,
    },
    {
      title: "Notes",
      href: "/notes",
      icon: <BookText className="mr-2 h-4 w-4" />,
    },
    {
      title: "Workflow History",
      href: "/workflow-history",
      icon: <History className="mr-2 h-4 w-4" />,
    },
  ];

  return (
    <nav
      className={cn(
        "flex flex-col space-y-1",
        isMobile ? "p-4" : "lg:space-x-0 lg:space-y-1",
        className
      )}
      {...props}
    >
      {navItems.map((item) => (
        <NavLink
          key={item.href}
          to={item.href}
          onClick={onLinkClick}
          className={({ isActive }) =>
            cn(
              "flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
              isActive
                ? "bg-muted text-primary"
                : "text-muted-foreground"
            )
          }
        >
          {item.icon}
          {item.title}
        </NavLink>
      ))}
    </nav>
  );
}