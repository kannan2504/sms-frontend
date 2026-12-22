import { useState } from "react";
import { SearchContext } from "./searchContextInstance";

export function SearchProvider({ children }) {
  const [searchQuery, setSearchQuery] = useState("");
  return (
    <SearchContext.Provider value={{ searchQuery, setSearchQuery }}>
      {children}
    </SearchContext.Provider>
  );
}
