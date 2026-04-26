import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the word guessing game controls", () => {
  render(<App />);

  expect(screen.getByText(/shuffle hint/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/guess/i)).toBeInTheDocument();
  expect(screen.getByText(/submit guess/i)).toBeInTheDocument();
});
