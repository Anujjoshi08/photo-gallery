export default function SearchBar({ search, onSearch }) {

  return (
    <input
      type="text"
      placeholder="Search by author..."
      value={search}
      onChange={(e) => onSearch(e.target.value)}
      className="border p-2 w-full mb-6 rounded"
    />
  );

}