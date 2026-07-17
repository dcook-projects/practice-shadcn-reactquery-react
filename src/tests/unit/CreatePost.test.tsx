import CreatePost from "@/pages/CreatePost";
// import * as api from "@/firebase/api";
import { MemoryRouter } from "react-router-dom";

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, test, expect } from "vitest";

describe("Create post functionality", () => {
	test("Render", () => {
		render(
			<MemoryRouter>
				<CreatePost />
			</MemoryRouter>,
		);

		expect(screen.getByText(/Create a new/)).toBeInTheDocument();
		expect(screen.getByText(/Posts/)).toBeInTheDocument();
		expect(screen.getAllByText(/Post/).length).toBeGreaterThan(1);
		expect(screen.getByText(/Tags/)).toBeInTheDocument();
		expect(screen.getByText(/Submit/)).toBeInTheDocument();
	});

	test("Textboes contain proper values", async () => {
		render(
			<MemoryRouter>
				<CreatePost />
			</MemoryRouter>,
		);

		const textboxes = screen.getAllByRole("textbox");
		const postValue = "I am announcing words";
		const tagsValue = "me,myself,I";

		expect(textboxes.length).toBe(2);

		await userEvent.type(textboxes[0], postValue);
		expect(textboxes[0]).toHaveValue(postValue);
		await userEvent.type(textboxes[1], tagsValue);
		expect(textboxes[1]).toHaveValue(tagsValue);
	});

	test("mock useCreatePost()", async () => {
		render(
			<MemoryRouter>
				<CreatePost />
			</MemoryRouter>,
		);

		// const mockCreatePost = vi.spyOn(api, 'useCreatePost');
		// mockCreatePost.mockResolvedValue([]);    // useCreatePost doesn't return anything, so I can't test this
	});
});
