interface IProps {
  type?: "main" | "friends";
}
function Search({ type }: IProps) {
  if (type === "friends") {
    return (
      <div className="bg-(--card-bg) border border-(--border) flex-1 py-2.75 px-3.5 rounded-[19px] flex gap-2.5 max-w-full mx-4">
        <img src="/icons/search.svg" alt="" />

        <input
          className="text-white w-full outline-none"
          type="text"
          placeholder="Поиск друзей"
        />
      </div>
    );
  }
  return <div></div>;
}

export default Search;
