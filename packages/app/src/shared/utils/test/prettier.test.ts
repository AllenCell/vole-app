// Tests the prettier import order rules.
import { describe, expect, it } from "vitest";

// @ts-ignore
import prettierConfig from "../../../../../../.prettierrc?raw";

const prettierJson = JSON.parse(prettierConfig);

function getSortOrder(key: string): number {
  const order = prettierJson.importOrder;
  return order.findIndex((pattern: string) => new RegExp(pattern).test(key));
}

describe("prettier import sorting order", () => {
  it("sorts regular imports into first group", () => {
    expect(getSortOrder("./something.js")).toBe(0);
    expect(getSortOrder("./my/cool/module.js")).toBe(0);
    expect(getSortOrder("./my/extraCool/moduleWithCharacters.js")).toBe(0);
    expect(getSortOrder("./my/extraCool/moduleWithCharacters/index.js")).toBe(0);
    expect(getSortOrder("../../my/cool/module.js")).toBe(0);
  });

  it("sorts non-index imports for capitalized React folders into first group", () => {
    expect(getSortOrder("./my/Component/types.js")).toBe(0);
    expect(getSortOrder("./my/Component/utils.js")).toBe(0);
    expect(getSortOrder("./my/Component/utils.js")).toBe(0);

    expect(getSortOrder("../my/Component/utils/index.js")).toBe(0);
  });

  it("separates React components imports", () => {
    expect(getSortOrder("./Component.js")).toBe(1);
    expect(getSortOrder("./Component/index.js")).toBe(1);

    expect(getSortOrder("./something/something/Component.js")).toBe(1);
    expect(getSortOrder("./something/something/Component/index.js")).toBe(1);

    expect(getSortOrder("../something/Component.js")).toBe(1);
    expect(getSortOrder("../../something/Component.js")).toBe(1);
    expect(getSortOrder("../../something/Component/index.js")).toBe(1);
  });

  it("separates non-JS imports", () => {
    const files = [
      "styles.css",
      "styles.module.css",
      "file.json",
      "file.json?raw",
      "icon.svg",
      "icon.svg?svg",
      "image.png",
    ];
    const folders = [
      "./",
      "../",
      "../../",
      "../../folder/",
      "../../my_folder/",
      "../../my-folder/",
      "../../MyFolder/",
      "../../MyFolder/folder/",
    ];

    for (const folder of folders) {
      for (const file of files) {
        expect(getSortOrder(`${folder}${file}`)).toBe(2);
      }
    }
  });
});
