import "./globals.css";
import { Route, Routes } from "react-router-dom";
import Layout from "./Layout";
import Home from "./pages/Home";
import CreatePost from "./pages/CreatePost";
import Saved from "./pages/Saved";
import Signup from "./forms/Signup";
import Signin from "./forms/Signin";
import { Toaster } from "./components/ui/sonner";
import AuthLayout from "./AuthLayout";

function App() {
	return (
		<main>
			<Routes>
				{/* public routes */}
				<Route element={<AuthLayout />}>
					<Route path="/signin" element={<Signin />} />
					<Route path="/signup" element={<Signup />} />
				</Route>

				{/* private routes */}
				<Route element={<Layout />}>
					<Route index element={<Home />} />
					<Route path="/create-post" element={<CreatePost />} />
					<Route path="/saved" element={<Saved />} />
				</Route>
			</Routes>
			<Toaster />
		</main>
	);
}

export default App;
