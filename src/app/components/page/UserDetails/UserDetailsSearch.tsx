"use client";

import { Input } from "@base-ui/react";
import { useState } from "react";
import { getClientUserDetails } from "@/app/api/actions";

export const UserDetailsSearch = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const handleSearch = async () => {
    const id = Number(searchQuery);
    if (!searchQuery.trim() || Number.isNaN(id)) return;

    const userDetails = await getClientUserDetails(id);
    console.log("Search query:", searchQuery);
    console.log("User details:", userDetails);
  };
  return (
    <div>
      <Input
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="border-2 border-black rounded-md"
        type="text"
      />
      <button type="button" onClick={handleSearch}>
        Search
      </button>
    </div>
  );
};
