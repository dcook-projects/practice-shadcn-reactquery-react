import { useUserContext } from "@/AuthContext";
import { useSignOut } from "@/firebase/api";

function TopSidebar() {
	const { user, isLoading } = useUserContext();

	return (
		<div className="md:hidden fixed top-0 left-0 w-full h-16 bg-neutral-900 text-[#ddd] flex items-center px-4 z-20">
			<section className="flex justify-between w-full px-3">
				<div>
					{isLoading
						? "Loading..."
						: user.username === ""
							? "BLANK"
							: user.username}
				</div>
				<div onClick={() => useSignOut()}>Logout</div>
			</section>
		</div>
	);
}

export default TopSidebar;
