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

  it("keeps external links in a new tab with UTM tracking", () => {
    render(<MarkdownContent content={"Read [Google's docs](https://developers.google.com/search)."} />);
    const link = screen.getByRole("link", { name: "Google's docs" });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noreferrer");
    expect(link.getAttribute("href")).toContain("utm_source=");
  });
});
