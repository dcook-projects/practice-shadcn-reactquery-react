import { describe, expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import Signin from "@/forms/Signin";
// import * as api from '@/firebase/api';
import { MemoryRouter } from "react-router-dom";

describe("Sign in functionality", () => {
	test("Render", () => {
		render(
			<MemoryRouter>
				<Signin />
			</MemoryRouter>,
		);

		expect(screen.getByText(/Sign in to your account/)).toBeInTheDocument();
		expect(screen.getByText(/Need an account\?/)).toBeInTheDocument();
		expect(screen.getByText(/Password/)).toBeInTheDocument();
	});

	test("textboxes contain proper values", async () => {
		render(
			<MemoryRouter>
				<Signin />
			</MemoryRouter>,
		);

		const textboxes = screen.getAllByRole("textbox");
		const emailValue = "Signed in as";
		const passwordValue = "Dingleberry";

		expect(textboxes.length).toBe(2);

		await userEvent.type(textboxes[0], emailValue);
		expect(textboxes[0]).toHaveValue(emailValue);

		await userEvent.type(textboxes[1], passwordValue);
		expect(textboxes[1]).toHaveValue(passwordValue);
	});

	test("Mock useSignup()", async () => {
		render(
			<MemoryRouter>
				<Signin />
			</MemoryRouter>,
		);

		// const mockSignin = vi.spyOn(api, 'useSignup');

		//CAN'T TEST THIS BECAUSE I PUT THE SIGN IN FUNCTION IN THE Signin COMPONENT INSTEAD OF API.TS
	});
});
