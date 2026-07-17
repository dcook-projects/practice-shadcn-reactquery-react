import { useSignOut } from "@/firebase/api";
import { sidebarLinks } from "@/linksIndex";
import { Link } from "react-router-dom";
import { toast } from "sonner";
// import { useNavigate } from "react-router-dom";

function LeftSidebar() {
	// const navigate = useNavigate();

	async function handleSignOut() {
		try {
			await useSignOut();
			toast.success("Logout successful");
		} catch (error) {
			toast.error("There was an error logging out");
			throw error;
		}
	}

	return (
		<div className="hidden md:block fixed top-0 bottom-0 left-0 w-48 bg-neutral-900 text-[#ddd] p-4 z-10">
			<section className="flex flex-col h-full justify-between py-3 pl-3">
				<div className="flex flex-col gap-10">
					{sidebarLinks.map((link) => {
						return (
							<Link key={link.label} to={link.route}>
								{link.label}
							</Link>
						);
					})}
				</div>

				<div className="cursor-pointer" onClick={handleSignOut}>
					<p>Logout</p>
				</div>
			</section>
		</div>
	);
}

export default LeftSidebar;
