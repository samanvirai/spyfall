import QRCode from "qrcode";
import { connection } from "next/server";

export async function GET(request: Request) {
  await connection();
  const data = new URL(request.url).searchParams.get("data") ?? "";
  if (!data || data.length > 300 || !/^https?:\/\/[^\s]+$/.test(data)) {
    return Response.json({ error: "Bad QR data" }, { status: 400 });
  }
  const svg = await QRCode.toString(data, {
    type: "svg",
    margin: 0,
    errorCorrectionLevel: "M",
    color: { dark: "#1C1612", light: "#00000000" },
  });
  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
