import { NextResponse } from "next/server";
import { Client } from "@gradio/client";

export const maxDuration = 120;

interface TryOnBody {
  mode?: "free-ai" | "gemini";
  modelImageBase64: string;
  garmentImageBase64: string;
  poseSnapshotBase64?: string;
  garmentCategory?: "Dress" | "Upper-body" | "Lower-body";
  anglePromptHint: string;
  angleLabel: string;
  garmentName: string;
  userApiKey?: string;
}

function stripDataUrl(dataUrl: string): { mimeType: string; data: string } {
  const m = dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
  if (m) return { mimeType: m[1], data: m[2] };
  return { mimeType: "image/jpeg", data: dataUrl };
}

function dataUrlToBlob(dataUrl: string): Blob {
  const { mimeType, data } = stripDataUrl(dataUrl);
  const buf = Buffer.from(data, "base64");
  return new Blob([buf], { type: mimeType });
}

async function runFreeOOTDiffusion(body: TryOnBody) {
  const modelBlob = dataUrlToBlob(body.modelImageBase64);
  const garmentBlob = dataUrlToBlob(body.garmentImageBase64);
  const category = body.garmentCategory || "Dress";

  const hfToken = process.env.HF_TOKEN as `hf_${string}` | undefined;
  const client = await Client.connect("levihsu/OOTDiffusion", hfToken ? { token: hfToken } : undefined);
  const result = await client.predict("/process_dc", {
    vton_img: modelBlob,
    garm_img: garmentBlob,
    category,
    n_samples: 1,
    n_steps: 20,
    image_scale: 2,
    seed: -1,
  });

  // Gradio Gallery returns an array of [{ image: { url } }]
  const rawData = result?.data as unknown[];
  const gallery = Array.isArray(rawData?.[0]) ? rawData[0] : [];
  const first = gallery[0] as { image?: { url?: string }; url?: string } | undefined;
  const imgUrl = first?.image?.url || first?.url;

  if (!imgUrl) {
    throw new Error("OOTDiffusion không trả về ảnh trong lượt này. Vui lòng bấm thử lại.");
  }

  const imgRes = await fetch(imgUrl);
  if (!imgRes.ok) throw new Error(`Không thể tải ảnh kết quả từ AI (HTTP ${imgRes.status}).`);
  const outBuf = Buffer.from(await imgRes.arrayBuffer());
  const mime = imgRes.headers.get("content-type") || "image/png";
  return `data:${mime};base64,${outBuf.toString("base64")}`;
}

const GEMINI_IMAGE_MODELS = [
  "gemini-2.5-flash-image",
  "gemini-2.0-flash-exp-image-generation",
];

async function runGeminiTryOn(body: TryOnBody) {
  const apiKey = (body.userApiKey || "").trim() || process.env.GEMINI_API_KEY || "";
  if (!apiKey) {
    throw new Error("NO_API_KEY");
  }

  const modelPart = stripDataUrl(body.modelImageBase64);
  const garmentPart = stripDataUrl(body.garmentImageBase64);

  const parts: Array<Record<string, unknown>> = [
    {
      text: `You are a luxury fashion virtual try-on AI photographer for DU JOUR DESIGN (Hanoi).
Dress the exact person from Image 1 (keeping their EXACT face, hair, identity, and the luxury boutique fitting room background) in the exact garment from Image 2 ("${body.garmentName}").
Match the exact 3D orientation and camera framing from Image 3: ${body.anglePromptHint}.
Output a photorealistic, high-resolution photograph inside the luxury boutique fitting room with zero text or watermarks.`,
    },
    { inlineData: { mimeType: modelPart.mimeType, data: modelPart.data } },
    { inlineData: { mimeType: garmentPart.mimeType, data: garmentPart.data } },
  ];

  if (body.poseSnapshotBase64) {
    const posePart = stripDataUrl(body.poseSnapshotBase64);
    parts.push({ inlineData: { mimeType: posePart.mimeType, data: posePart.data } });
  }

  let lastErr = "Gemini API không trả về ảnh.";
  for (const model of GEMINI_IMAGE_MODELS) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
      apiKey
    )}`;
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts }],
        generationConfig: { responseModalities: ["IMAGE", "TEXT"] },
      }),
    });

    if (res.status === 429) {
      throw new Error("QUOTA_EXCEEDED");
    }

    const json = await res.json();
    if (!res.ok) {
      lastErr = json?.error?.message || `HTTP ${res.status}`;
      continue;
    }

    for (const c of json?.candidates || []) {
      for (const p of c?.content?.parts || []) {
        if (p?.inlineData?.data) {
          const mime = p.inlineData.mimeType || "image/png";
          return { imageDataUrl: `data:${mime};base64,${p.inlineData.data}`, modelUsed: model };
        }
      }
    }
  }
  throw new Error(lastErr);
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as TryOnBody;
    const mode = body.mode || "free-ai";

    if (mode === "free-ai") {
      const imageDataUrl = await runFreeOOTDiffusion(body);
      return NextResponse.json({
        ok: true,
        engine: "OOTDiffusion AI (Miễn phí · 0 cần Key)",
        imageDataUrl,
        angleLabel: body.angleLabel,
      });
    }

    const { imageDataUrl, modelUsed } = await runGeminiTryOn(body);
    return NextResponse.json({
      ok: true,
      engine: `Gemini AI (${modelUsed})`,
      imageDataUrl,
      angleLabel: body.angleLabel,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Lỗi xử lý AI thử đồ";
    if (msg === "NO_API_KEY") {
      return NextResponse.json(
        {
          error: "NO_API_KEY",
          message: "Chưa có Gemini API Key. Hãy chọn chế độ 'AI Thử Đồ Miễn Phí (OOTDiffusion · 0 Cần Key)' để chạy AI thật ngay!",
        },
        { status: 400 }
      );
    }
    if (msg === "QUOTA_EXCEEDED") {
      return NextResponse.json(
        {
          error: "QUOTA_EXCEEDED",
          message: "API Key miễn phí đã chạm hạn mức trong ngày và tự dừng an toàn (0đ phát sinh).",
        },
        { status: 429 }
      );
    }
    return NextResponse.json(
      {
        error: "AI_TRYON_ERROR",
        message: `AI thử đồ đang bận hoặc quá tải (${msg}). Bạn vui lòng bấm thử lại sau vài giây.`,
      },
      { status: 502 }
    );
  }
}
