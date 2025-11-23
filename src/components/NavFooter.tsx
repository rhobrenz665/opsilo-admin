import { FiLogOut } from "react-icons/fi";

export interface User {
  name: string;
  email: string;
  imageUrl: string;
}

const NavFooter = ({ user }: { user: User }) => {
  const handleLogout = () => {
    console.log("Logout clicked");
  };

  return (
    <footer className="flex flex-col gap-3 pb-8">
      <div className="flex items-center gap-2.5">
        <img
          src={user.imageUrl}
          className="w-10 h-10 rounded-full"
          alt="user"
        />
        <article className="flex flex-col gap-[2px] max-w-[115px]">
          <h2 className="text-sm md:text-base font-semibold text-dark-200 truncate">
            {user.name}
          </h2>
          <p className="text-gray-300 text-xs md:text-sm font-normal truncate">
            {user.email}
          </p>
        </article>
      </div>

      <button
        onClick={handleLogout}
        className="flex items-center gap-2 px-2 py-1 rounded-md text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors w-full"
      >
        <FiLogOut className="text-lg" />
        <span className="text-sm font-medium">Logout</span>
      </button>
    </footer>
  );
};

export default NavFooter;