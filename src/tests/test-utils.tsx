import { StrictMode } from "react";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "@/AuthContext.tsx";

const queryClient = new QueryClient();

export const AllProviders = ({ children }: { children: React.ReactNode }) => {
	return (
		<StrictMode>
			<BrowserRouter>
				<QueryClientProvider client={queryClient}>
					<AuthProvider>{children}</AuthProvider>
				</QueryClientProvider>
			</BrowserRouter>
		</StrictMode>
	);
};
