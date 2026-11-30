export function ProfileWishlistCardSkeleton() {
  return (
    <ul className="grid grid-cols-2 max-2xl:grid-cols-1 max-2xl:px-6 gap-x-6 h-full">
      {Array.from({ length: 7 }, (_, i) => (
        <li
          key={i}
          className="flex flex-col gap-5 min-h-75 max-2xl:min-h-52"
          aria-busy="true"
        >
          <p className="w-full h-12 rounded-lg bg-lightest-gray animate-pulse" />
          <p className="w-1/2 rounded-lg bg-lightest-gray h-8 animate-pulse" />
          <p className="w-1/3 rounded-lg bg-lightest-gray h-6 animate-pulse" />
        </li>
      ))}
    </ul>
  );
}

export default ProfileWishlistCardSkeleton;
