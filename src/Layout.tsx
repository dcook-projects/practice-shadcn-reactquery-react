import { Outlet } from "react-router-dom";
import LeftSidebar from "./components/shared/LeftSidebar";
import TopSidebar from "./components/shared/TopSidebar";
import RightSidebar from "./components/shared/RightSidebar";
import BottomSidebar from "./components/shared/BottomSidebar";

function Layout() {
	return (
		<div>
			<TopSidebar />
			<LeftSidebar />
			<RightSidebar />
			<Outlet />
			<BottomSidebar />
		</div>
	);
}

export default Layout;
