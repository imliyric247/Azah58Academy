import { createServerFn } from "@tanstack/react-start";
import type { Books } from "./types";

export const loadBooks = createServerFn({ method: "POST" }).handler(async (): Promise<Books> => {
  const { readBooks } = await import("./read.server");
  return readBooks();
});
