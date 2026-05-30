// Gherkin: canvas-dnd.feature -> "un item ... en el catálogo" / "arrastro ..."
import { describe, it, expect, vi } from "vitest";
import { render, fireEvent } from "@testing-library/react";
import { Sidebar } from "./Sidebar";
import { CATALOG } from "../data/catalog";
import { DRAG_MIME } from "../lib/dnd";

describe("Sidebar", () => {
  it("muestra todas las categorías del catálogo", () => {
    const { getByText } = render(<Sidebar />);
    for (const category of CATALOG) {
      expect(getByText(category.label)).toBeInTheDocument();
    }
  });

  it("muestra un elemento arrastrable por cada item", () => {
    const { getByText } = render(<Sidebar />);
    expect(getByText("Servidor")).toBeInTheDocument();
    expect(getByText("Proceso")).toBeInTheDocument();
    expect(getByText("EC2 / Cómputo")).toBeInTheDocument();
  });

  it("al iniciar el arrastre escribe el item en dataTransfer", () => {
    const { getByText } = render(<Sidebar />);
    const setData = vi.fn();
    const dataTransfer = { setData, effectAllowed: "none" };
    fireEvent.dragStart(getByText("Servidor"), { dataTransfer });
    expect(setData).toHaveBeenCalledWith(
      DRAG_MIME,
      expect.stringContaining("Servidor"),
    );
  });
});
