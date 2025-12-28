import { Star } from "lucide-react";

interface FilterTabsProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

const FilterTabs = ({ activeFilter, onFilterChange }: FilterTabsProps) => {
  const filters = [
    { id: "all", label: "Tous les romans" },
    { id: "1930s", label: "1930s" },
    { id: "1940s", label: "1940s" },
    { id: "1950s", label: "1950s" },
    { id: "1960s", label: "1960s" },
    { id: "favorites", label: "Favoris", icon: Star },
  ];

  return (
    <div className="flex flex-wrap gap-1 mb-10">
      {filters.map((filter) => {
        const isActive = activeFilter === filter.id;
        return (
          <button
            key={filter.id}
            onClick={() => onFilterChange(filter.id)}
            className={`filter-tab ${
              isActive ? "filter-tab-active" : "filter-tab-inactive"
            }`}
          >
            {filter.icon && <Star className="w-3 h-3 mr-2 inline-block" />}
            {filter.label}
          </button>
        );
      })}
    </div>
  );
};

export default FilterTabs;
