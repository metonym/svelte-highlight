import {
  preprocessStyles,
  stripComments,
} from "../scripts/utils/preprocess-styles";

describe("preprocessStyles", () => {
  it("should minify basic CSS", () => {
    const input = `
      .test {
        color: red;
        background: blue;
      }
    `;
    const output = preprocessStyles(input);
    expect(output).toBe(".test{color:red;background:blue}");
  });

  it("should remove duplicate rules", () => {
    const input = `
      .test {
        color: red;
      }
      .test {
        color: red;
      }
    `;
    const output = preprocessStyles(input);
    expect(output).toBe(".test{color:red}");
  });

  it("should merge rules with same selectors", () => {
    const input = `
      .test {
        color: red;
      }
      .test {
        background: blue;
      }
    `;
    const output = preprocessStyles(input);
    expect(output).toBe(".test{color:red;background:blue}");
  });

  describe("comments handling", () => {
    const cssWithComments = `
      /* Regular comment */
      .test {
        color: red;
      }
      /* @license
         My License text
      */
      .other {
        color: blue;
      }
      /* @Author: John Doe */
      .another {
        color: green;
      }
    `;

    it("should preserve only license comments", () => {
      const output = preprocessStyles(cssWithComments);
      expect(output).toContain("@license");
      expect(output).toContain("@Author");
      expect(output).not.toContain("Regular comment");
    });

    it("should remove all comments with stripComments", () => {
      const output = stripComments(cssWithComments);
      expect(output).not.toContain("@license");
      expect(output).not.toContain("@Author");
      expect(output).not.toContain("Regular comment");
    });
  });
});
