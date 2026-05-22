import { render, screen } from "@testing-library/react";
import App from "./App";

test("affiche le tableau de bord FacturaFlow", () => {
  render(<App />);
  const title = screen.getAllByText(/FacturaFlow/i);
  expect(title.length).toBeGreaterThan(0);
});
