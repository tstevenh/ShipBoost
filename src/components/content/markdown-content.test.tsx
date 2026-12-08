import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { MarkdownContent } from "./markdown-content";

describe("MarkdownContent links", () => {
  it("renders relative and shipboost.io links as same-tab internal links", () => {
    render(
      <MarkdownContent content={"See [Klaviyo alternatives](/alternatives/klaviyo) and [pricing](https://shipboost.io/pricing)."} />,
    );
    for (const name of ["Klaviyo alternatives", "pricing"]) {
      const link = screen.getByRole("link", { name });
      expect(link).not.toHaveAttribute("target");
      expect(link).not.toHaveAttribute("rel");
      expect(link.getAttribute("href")).not.toContain("utm_");
    }
  });

  it("treats protocol-relative and look-alike hosts as external", () => {
    render(
      <MarkdownContent content={"[a](//evil.example/x) [c](https://shipboost.io.evil.example/)"} />,
    );
    for (const name of ["a", "c"]) {
      expect(screen.getByRole("link", { name })).toHaveAttribute("target", "_blank");
    }
  });

  it("percent-encodes a backslash path so it stays on shipboost.io", () => {
    render(<MarkdownContent content={"[b](/\\evil.example/x)"} />);
    // Browsers read "/\evil" as "//evil"; the markdown parser emits %5C, a plain path.
    expect(screen.getByRole("link", { name: "b" })).toHaveAttribute("href", "/%5Cevil.example/x");
  });

  it("keeps external links in a new tab with UTM tracking", () => {
    render(<MarkdownContent content={"Read [Google's docs](https://developers.google.com/search)."} />);
    const link = screen.getByRole("link", { name: "Google's docs" });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noreferrer");
    expect(link.getAttribute("href")).toContain("utm_source=");
  });
});
