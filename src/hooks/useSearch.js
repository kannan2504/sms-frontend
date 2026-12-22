import { useContext } from "react";
import { SearchContext } from "../context/searchContextInstance";

export function useSearch() {
  return useContext(SearchContext);
}
