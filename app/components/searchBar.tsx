
import React, { useState } from "react";
import { Search, X } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (query: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => {
  const [isFocused, setIsFocused] = useState(false);
  
  const handleClear = () => {
    onChange("");
  };
  
  return (
    <div className={`
      relative transition-all duration-300 ease-out-expo 
      ${isFocused ? "w-full md:w-80" : "w-full md:w-64"}
    `}>
      <div className="relative flex items-center">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search companies, internships, roles"
          className="pl-9 pr-8 py-5 h-10 rounded-full w-full transition-all border-muted"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
        {value && (
          <button
            onClick={handleClear}
            className=" absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 p-0 rounded-full"
          >
            <X className="h-3.5 w-3.5" />
            <span className="sr-only">Clear search</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchBar;