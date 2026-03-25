import { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";
import { useDebounce } from "../hooks/useDebounce";
import { UserCard } from "../components/UserCard/UserCard";

export const UsersPage = () => {
  const { users, loading, error } = useContext(UserContext);
  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search, 500);

  const filteredUsers = users.filter(user => {
    const fullName = (user.firstName + " " + user.lastName).toLowerCase();
    return fullName.includes(debouncedSearch.toLowerCase());
  });

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>Error: {error}</h2>;

  return (
  <div style={{ maxWidth: "600px", margin: "0 auto" }}>
    <input
      type="text"
      placeholder="Search..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />

    {filteredUsers.length === 0 ? (
      <h3>No users found</h3>
    ) : (
      filteredUsers.map(user => (
        <UserCard key={user.id} user={user} />
      ))
    )}
  </div>
);
};