import { Book, Heart, Search } from "lucide-react";

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const Sidebar = ({ activeSection, onSectionChange }: SidebarProps) => {
  const navItems = [
    { id: "books", label: "Romans", icon: Book },
    { id: "favorites", label: "Favoris", icon: Heart },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-16 lg:w-20 bg-sidebar border-r border-sidebar-border flex flex-col items-center py-8 z-50">
      {/* Logo / Title */}
      <div className="mb-12">
        <span className="sidebar-vertical-text font-display text-lg tracking-widest text-primary font-medium">
          maigret.net
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col items-center gap-8 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={`group flex flex-col items-center gap-2 transition-colors duration-200 ${
                isActive ? "text-primary" : "text-sidebar-foreground hover:text-primary"
              }`}
              title={item.label}
            >
              <Icon className="w-5 h-5" strokeWidth={1.5} />
              <span className="sidebar-vertical-text text-xs tracking-wider uppercase">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Search at bottom */}
      <button 
        className="text-sidebar-foreground hover:text-primary transition-colors duration-200 mt-auto"
        title="Rechercher"
      >
        <Search className="w-5 h-5" strokeWidth={1.5} />
      </button>
    </aside>
  );
};

export default Sidebar;
