import TopSidebar from "@/components/shared/TopSidebar";
import { MemoryRouter } from "react-router-dom";

import { render, screen } from "@testing-library/react";
import { describe, test, expect } from "vitest";

describe("Top bar functionality", () => {
	test("Render top bar", () => {
		render(
			<MemoryRouter>
				<TopSidebar />
			</MemoryRouter>,
		);

		expect(screen.getByText("BLANK")).toBeInTheDocument();
		expect(screen.getByText(/Logout/)).toBeInTheDocument();
	});
});
