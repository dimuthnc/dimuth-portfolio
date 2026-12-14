// @vitest-environment node
import { describe, it, expect } from "vitest";
import { NextRequest } from "next/server";
import { proxy, config } from "@/proxy";

describe("proxy (www → apex redirect)", () => {
  it("permanently redirects www to the apex domain, keeping path and query", () => {
    const res = proxy(new NextRequest("https://www.example.com/blog/post?ref=rss"));

    expect(res.status).toBe(308);
    expect(res.headers.get("location")).toBe("https://example.com/blog/post?ref=rss");
  });

  it("passes apex requests through untouched", () => {
    const res = proxy(new NextRequest("https://example.com/about"));

    expect(res.status).toBe(200);
    expect(res.headers.get("location")).toBeNull();
    expect(res.headers.get("x-middleware-next")).toBe("1");
  });

  it("does not redirect on localhost", () => {
    const res = proxy(new NextRequest("http://localhost:3000/"));

    expect(res.headers.get("location")).toBeNull();
    expect(res.headers.get("x-middleware-next")).toBe("1");
  });

  it("excludes Next.js internals and static SEO files from the matcher", () => {
    const pattern = new RegExp(`^${config.matcher[0]}$`);

    expect(pattern.test("/blog")).toBe(true);
    expect(pattern.test("/_next/static/chunk.js")).toBe(false);
    expect(pattern.test("/sitemap.xml")).toBe(false);
    expect(pattern.test("/robots.txt")).toBe(false);
  });
});
