import RightSidebar from "@/components/shared/RightSidebar";
import { MemoryRouter } from "react-router-dom";

import { render, screen } from "@testing-library/react";
import { describe, test, expect } from "vitest";

describe("Right sidebar functionality", () => {
	test("Render right sidebar", () => {
		render(
			<MemoryRouter>
				<RightSidebar />
			</MemoryRouter>,
		);

		expect(screen.getByText("BLANK")).toBeInTheDocument();
	});
});
