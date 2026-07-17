import Home from "@/pages/Home";
import { MemoryRouter } from "react-router-dom";

import { render } from "@testing-library/react";
import { describe, test, expect } from "vitest";

describe("Home page functionality", () => {
	test("Nothing renders", () => {
		const result = render(
			<MemoryRouter>
				<Home />
			</MemoryRouter>,
		);

		expect(result.container.firstChild).toBeEmptyDOMElement();
	});
});
