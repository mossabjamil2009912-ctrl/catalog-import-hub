import { describe, expect, it } from "vitest";
import { updatedCatalogAssets } from "../lib/catalog-updates";

describe("official Deye replacements", () => {
  it("replaces exactly the five verified English catalogs, retaining the P model", () => {
    const deye = Object.keys(updatedCatalogAssets).filter((id) => !updatedCatalogAssets[id]!.file.includes("/s6-"));
    expect(deye.sort()).toEqual([
      "78857193-e96a-4f60-998d-bc54fded3746",
      "9b16140d-355c-46be-b648-761d89affa5c",
      "7ad01c3a-c7a2-4128-8520-68bc1e89940f",
      "7c638d62-4b67-4356-9eb9-4d6f4523b7c6",
      "9f8b204a-989c-46f0-913e-06a9e7c9dde3",
    ].sort());
    expect(updatedCatalogAssets["7ad01c3a-c7a2-4128-8520-68bc1e89940f"]?.file).toContain("sg02lp1-p-2026.pdf");
  });
  it("leaves all Arabic variants and the already-current English catalogs unchanged", () => {
    for (const id of [
      "723d3bc6-c72c-496e-8d4f-a34edac9d718", "018aaeb8-6416-43eb-8e79-29685b5c487c",
      "edec51d8-3ea8-4507-ae98-d37a6bc344bb", "5a154633-9459-4f68-8ecf-52eee9f3bb2a",
      "01909196-a1e6-464b-82d0-91b45f2d75c9", "6cbe8762-b0f9-4588-9a57-8dc9d79188fe",
      "5cb95848-9bb4-4b31-a5da-483e72bdcc39",
    ]) expect(updatedCatalogAssets[id]).toBeUndefined();
  });
});
describe("official Solis replacements", () => {
  it("replaces all seven Solis catalogs, including both garbled Arabic flyers", () => {
    const solis = Object.values(updatedCatalogAssets).filter((a) => a.file.includes("/s6-"));
    expect(solis).toHaveLength(7);
    expect(updatedCatalogAssets["cccfc6d5-2f1e-482c-85f2-5461aecb4c5f"]?.file).toContain("lb-ar");
    expect(updatedCatalogAssets["84d82139-0ec8-4ef1-beeb-48889b0f5588"]?.file).toContain("lb-ar");
  });
});
