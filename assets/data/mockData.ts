import { TEmployee } from "@/types/employee";

export const generateData = (count: number): TEmployee[] =>
  Array.from({ length: count }).map((_, i) => ({
    id: crypto.randomUUID(),
    name: `Employee ${i + 1}`,
    age: 20 + (i % 30),
    position: ["Frontend", "Backend", "HR", "Finance", "Ops"][i % 5],
    salary: 5_000_000 + (i % 10) * 1_000_000,
  }));
