function first(value) {
  return Array.isArray(value) ? value[0] : value;
}

function extractDriveId(value) {
  const input = String(value || "").trim();
  if (!input) return "";

  if (/^[a-zA-Z0-9_-]{20,}$/.test(input)) return input;

  try {
    const url = new URL(input);
    if (!url.hostname.endsWith("drive.google.com")) return "";

    const fileMatch = url.pathname.match(/\/file\/d\/([^/]+)/);
    if (fileMatch) return fileMatch[1];

    return url.searchParams.get("id") || "";
  } catch {
    return "";
  }
}

module.exports = async function handler(req, res) {
  const driveId = extractDriveId(first(req.query.url) || first(req.query.id));

  if (!driveId) {
    res.status(400).json({ error: "Missing or invalid Google Drive link." });
    return;
  }

  const urls = [
    `https://drive.google.com/thumbnail?id=${encodeURIComponent(driveId)}&sz=w1600`,
    `https://drive.google.com/uc?export=download&id=${encodeURIComponent(driveId)}`,
  ];

  for (const url of urls) {
    try {
      const response = await fetch(url, {
        redirect: "follow",
        headers: {
          "User-Agent": "Mozilla/5.0",
        },
      });

      if (!response.ok) continue;

      const contentType = response.headers.get("content-type") || "";
      const buffer = Buffer.from(await response.arrayBuffer());

      if (!buffer.length || contentType.includes("text/html")) continue;

      res.setHeader("Content-Type", contentType || "image/jpeg");
      res.setHeader("Cache-Control", "public, max-age=3600, s-maxage=86400");
      res.status(200).send(buffer);
      return;
    } catch {
      // Try the next Drive image URL form.
    }
  }

  res.status(502).json({
    error:
      "Could not load this Google Drive image. Check that sharing is set to anyone with the link.",
  });
};
