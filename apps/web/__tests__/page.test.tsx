import Page from "@/app/page";

import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

test("renders page heading", () => {
  render(<Page />);

  expect(
    screen.getByRole("heading", {
      name: /project ready!/i,
    })
  ).toBeInTheDocument();
});
