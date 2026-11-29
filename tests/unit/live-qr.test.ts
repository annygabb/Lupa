import { afterEach, describe, expect, it, vi } from "vitest";
import { generateQrSvg, generateQrDataUri, getCanonicalLiveUrl } from "@/lib/live/qr";

describe("LUPA Live: Geração de QR Code", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("usa o domínio público atual quando não há origem ou configuração", () => {
    vi.stubEnv("LUPA_APP_BASE_URL", "");
    expect(getCanonicalLiveUrl("cafe2026beef")).toBe("https://lupa-rosy.vercel.app/live/CAFE2026BEEF");
  });

  it("respeita a origem informada e a configuração do ambiente", () => {
    vi.stubEnv("LUPA_APP_BASE_URL", "");
    expect(getCanonicalLiveUrl("cafe2026beef", "https://preview.example/"))
      .toBe("https://preview.example/live/CAFE2026BEEF");
    vi.stubEnv("LUPA_APP_BASE_URL", "https://evento.example/");
    expect(getCanonicalLiveUrl("cafe2026beef", "https://preview.example"))
      .toBe("https://evento.example/live/CAFE2026BEEF");
  });

  it("constrói URL canônica válida para qualquer código", () => {
    const url = getCanonicalLiveUrl("CAFE2026BEEF", "https://lupa-rosy.vercel.app");
    expect(url).toBe("https://lupa-rosy.vercel.app/live/CAFE2026BEEF");
  });

  it("gera SVG scannável de alto contraste com paleta Prussian blue", async () => {
    const svg = await generateQrSvg("https://lupa-rosy.vercel.app/live/CAFE2026BEEF");
    expect(svg).toContain("<svg");
    expect(svg).toContain("</svg>");
    expect(svg).toContain("#071a33");
  });

  it("gera Data URI PNG para exibição e downloads", async () => {
    const dataUri = await generateQrDataUri("https://lupa-rosy.vercel.app/live/CAFE2026BEEF");
    expect(dataUri).toMatch(/^data:image\/png;base64,/);
  });
});
