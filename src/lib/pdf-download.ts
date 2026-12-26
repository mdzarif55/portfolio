import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export async function downloadCVAsPDF(
  elementId: string = "cv-document",
  fileName: string = "Resume_Md_Muhtasim_Zarif.pdf"
) {
  let offscreenHost: HTMLDivElement | null = null;

  try {
    let sourceElement = document.getElementById(elementId);
    if (!sourceElement) {
      sourceElement =
        document.getElementById("cv-document") ||
        document.querySelector(".cv-outer-box");
    }

    if (!sourceElement) {
      const link = document.createElement("a");
      link.href = "/Resume_Md_Muhtasim_Zarif.pdf";
      link.download = fileName;
      link.click();
      return;
    }

    // Create a dedicated offscreen 740px A4 stage so Mobile and Desktop
    // render the exact same layout, typography, and proportions.
    offscreenHost = document.createElement("div");
    offscreenHost.style.position = "fixed";
    offscreenHost.style.left = "-9999px";
    offscreenHost.style.top = "0";
    offscreenHost.style.width = "740px";
    offscreenHost.style.minWidth = "740px";
    offscreenHost.style.maxWidth = "740px";
    offscreenHost.style.background = "#ffffff";
    offscreenHost.style.color = "#111827";
    offscreenHost.style.zIndex = "-1";
    offscreenHost.style.pointerEvents = "none";

    const clone = sourceElement.cloneNode(true) as HTMLElement;
    clone.style.width = "740px";
    clone.style.minWidth = "740px";
    clone.style.maxWidth = "740px";
    clone.style.margin = "0";
    clone.style.border = "none";
    clone.style.boxShadow = "none";
    clone.style.outline = "none";
    clone.style.borderRadius = "0px";
    clone.style.background = "#ffffff";
    clone.style.color = "#111827";
    clone.style.fontFamily = "Arial, Helvetica, sans-serif";
    clone.style.fontStyle = "normal";
    clone.style.letterSpacing = "normal";
    clone.style.fontFeatureSettings = "normal";

    offscreenHost.appendChild(clone);
    document.body.appendChild(offscreenHost);

    // Wait two frames for accurate 740px layout calculation on mobile & desktop
    await new Promise<void>((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
    );

    // Capture bounding rect and clickable links from the exact 740px stage
    const containerRect = clone.getBoundingClientRect();
    const anchorElements = Array.from(clone.querySelectorAll("a[href]"));

    const linksData = anchorElements
      .map((a) => {
        const anchor = a as HTMLAnchorElement;
        const rect = anchor.getBoundingClientRect();
        const href = anchor.href;
        if (!href) return null;

        return {
          href,
          relLeft: rect.left - containerRect.left,
          relTop: rect.top - containerRect.top,
          relWidth: rect.width,
          relHeight: rect.height,
        };
      })
      .filter(Boolean) as {
        href: string;
        relLeft: number;
        relTop: number;
        relWidth: number;
        relHeight: number;
      }[];

    // Scale 2.2 gives ~1628px wide crisp PNG while staying well within mobile Safari/Chrome canvas limits
    const canvas = await html2canvas(clone, {
      scale: 2.2,
      useCORS: true,
      backgroundColor: "#ffffff",
      logging: false,
      width: 740,
      windowWidth: 1024,
    });

    const imgData = canvas.toDataURL("image/png");

    // Standard A4 dimensions in mm: 210 x 297
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
      compress: true,
    });

    const pageWidth = 210;
    const pageHeight = 297;
    const marginX = 8;
    const marginY = 8;
    const maxPrintWidth = pageWidth - marginX * 2; // 194mm
    const maxPrintHeight = pageHeight - marginY * 2; // 281mm

    const canvasAspect = canvas.width / canvas.height;
    let renderWidth = maxPrintWidth;
    let renderHeight = renderWidth / canvasAspect;

    if (renderHeight > maxPrintHeight) {
      renderHeight = maxPrintHeight;
      renderWidth = renderHeight * canvasAspect;
    }

    const offsetX = marginX + (maxPrintWidth - renderWidth) / 2;
    const offsetY = marginY;

    pdf.addImage(
      imgData,
      "PNG",
      offsetX,
      offsetY,
      renderWidth,
      renderHeight,
      undefined,
      "FAST"
    );

    const scaleX = renderWidth / containerRect.width;
    const scaleY = renderHeight / containerRect.height;

    for (const link of linksData) {
      const x = offsetX + link.relLeft * scaleX;
      const y = offsetY + link.relTop * scaleY;
      const w = Math.max(link.relWidth * scaleX, 5);
      const h = Math.max(link.relHeight * scaleY, 4);

      pdf.link(x, y, w, h, { url: link.href });
    }

    // Mobile-safe save (handles iOS/Android browsers reliably)
    const blob = pdf.output("blob");
    const blobUrl = URL.createObjectURL(blob);
    const downloadLink = document.createElement("a");
    downloadLink.href = blobUrl;
    downloadLink.download = fileName;
    downloadLink.rel = "noopener";
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
    setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
  } catch (error) {
    console.error("Auto PDF download error:", error);
  } finally {
    if (offscreenHost && offscreenHost.parentNode) {
      offscreenHost.parentNode.removeChild(offscreenHost);
    }
  }
}
