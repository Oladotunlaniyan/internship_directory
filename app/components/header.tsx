import React, { useState } from "react";
import { Briefcase, RefreshCw, Filter, Grid, List } from "lucide-react";
import SearchBar from "./searchBar";
import type {InternshipHeaderProps} from "~/lib/types"

const Header: React.FC<InternshipHeaderProps> = ({
  searchQuery,
  onSearch,
  onRefresh,
  totalInternships,
  viewMode = 'grid',
  onViewModeChange,
  showFilters = false,
  onToggleFilters
}) => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  
  const handleRefresh = async () => {
    setIsRefreshing(true);
    await onRefresh();
    setTimeout(() => setIsRefreshing(false), 1000);
  };
  
  return (
    <div className="w-full flex flex-col gap-6 animate-fade-in">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Briefcase className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-2xl font-semibold">Internship Opportunities</h1>
            <p className="text-sm text-muted-foreground">
              {totalInternships} {totalInternships === 1 ? 'opportunity' : 'opportunities'} available
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          <SearchBar 
            value={searchQuery} 
            onChange={onSearch}
          />
          {/* View Mode Toggle */}
          {onViewModeChange && (
            <div className="flex-shrink-0 border border-border rounded-lg p-1 bg-muted/20">
              <button
                onClick={() => onViewModeChange('grid')}
                className={`p-2 rounded ${viewMode === 'grid' 
                  ? 'bg-background shadow-sm' 
                  : 'hover:bg-muted/50'
                }`}
                title="Grid view"
              >
                <Grid className="h-4 w-4" />
              </button>
              <button
                onClick={() => onViewModeChange('list')}
                className={`p-2 rounded ${viewMode === 'list' 
                  ? 'bg-background shadow-sm' 
                  : 'hover:bg-muted/50'
                }`}
                title="List view"
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          )}
          
          {/* Filter Toggle */}
          {onToggleFilters && (
            <button 
              className={`flex-shrink-0 rounded-lg h-10 px-3 border border-border flex items-center gap-2 ${
                showFilters ? 'bg-primary text-primary-foreground' : 'hover:bg-muted/50'
              }`}
              onClick={onToggleFilters}
            >
              <Filter className="h-4 w-4" />
              <span className="hidden sm:inline text-sm">Filters</span>
            </button>
          )}
          
          {/* Refresh Button */}
          <button 
            className="flex-shrink-0 rounded-lg h-10 w-10 border border-border flex items-center justify-center hover:bg-muted/50"
            onClick={handleRefresh}
            disabled={isRefreshing}
            title="Refresh internships"
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
            <span className="sr-only">Refresh</span>
          </button>
        </div>
      </div>
      <div className="h-px w-full bg-gradient-to-r from-transparent via-muted to-transparent" />
    </div>
  );
};

export default Header;