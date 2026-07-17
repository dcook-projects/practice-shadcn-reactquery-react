import * as api from "@/firebase/api";
import LeftSidebar from "@/components/shared/LeftSidebar";
import { MemoryRouter } from "react-router-dom";

import { render, screen } from "@testing-library/react";
import { describe, test, expect, vi } from "vitest";
import userEvent from "@testing-library/user-event";

describe("Left sidebar functionality", () => {
	test("Render left sidebar", () => {
		render(
			<MemoryRouter>
				<LeftSidebar />
			</MemoryRouter>,
		);

		expect(screen.getByText(/Home/)).toBeInTheDocument();
		expect(screen.getByText(/Create Post/)).toBeInTheDocument();
		expect(screen.getByText(/Saved/)).toBeInTheDocument();
		expect(screen.getByText(/Logout/)).toBeInTheDocument();
	});

	test("mock SignOut", async () => {
		render(
			<MemoryRouter>
				<LeftSidebar />
			</MemoryRouter>,
		);

		const mockSignOut = vi.spyOn(api, "useSignOut");
		mockSignOut.mockResolvedValue();

		await userEvent.click(screen.getByText(/logout/i));
		expect(mockSignOut).toHaveBeenCalled();
		expect(mockSignOut).not.toThrow();
	});
});
