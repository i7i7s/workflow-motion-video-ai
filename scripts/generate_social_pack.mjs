/**
 * Lightweight Social Publishing Pack Generator (Zero Dashboard Needed)
 * Generates ready-to-paste TikTok, Instagram Reels, and YouTube Shorts copy, titles,
 * descriptions, hooks, CTAs, hashtags, schedule, and comment replies in clean Markdown.
 *
 * STRICT ZERO-DASH RULE: Strips all em-dashes, en-dashes, and robotic hyphen clauses
 * so every caption reads like an authentic human creator.
 *
 * Usage:
 *   node scripts/generate_social_pack.mjs --slug ep01-sony-70-200-gm2 --topic "Bedah isi lensa Sony FE 70-200mm f/2.8 GM OSS II" --niche "Fotografi & Optik" --facts "17 elemen 14 grup, 1 XA, 2 Super ED, 4 XD Linear Motors, 11 bilah aperture, 1045 gram, 29 persen lebih ringan"
 */
import "dotenv/config";
import fs from "node:fs";
import path from "node:path";

/** Enforce strict zero-dash human copywriting rule */
export function stripDashes(text) {
  return String(text || "")
    .replace(/\s*[—–]\s*/g, ", ")
    .replace(/\s+-\s+/g, ", ")
    .replace(/--+/g, "")
    .replace(/,\s*,/g, ",")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function parseArgs(argv) {
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const k = a.slice(2);
      const next = argv[i + 1];
      if (!next || next.startsWith("--")) flags[k] = true;
      else {
        flags[k] = next;
        i++;
      }
    }
  }
  return flags;
}

function buildSmartLocalPack({ brand, topic, niche, facts, hook, cta }) {
  const cleanTopic = stripDashes(topic);
  const cleanFacts = stripDashes(facts);
  const cleanHook = stripDashes(hook || `Pernah penasaran apa isi di dalam ${cleanTopic}?`);
  const cleanCta = stripDashes(cta || "Tulis di kolom komentar gear atau topik apa lagi yang mau kita bedah selanjutnya.");

  const isCamera = /lensa|kamera|sony|canon|nikon|fujifilm|aperture|sensor|optik/i.test(`${topic} ${niche}`);
  const hashtagsTikTok = isCamera
    ? "#bukaan #fotografiindonesia #videografi #lensakamera #sonygm2 #edukasikamera"
    : `#${brand.toLowerCase()} #edukasisingkat #teknologi #motiongraphics #belajarbareng`;
  const hashtagsReels = isCamera
    ? "#bukaan #bedahlensa #sonyalphaid #sony70200gm2 #fotografiindonesia #videograferindonesia #kameraid #optikkamera #gearheadid #kontenedukasi"
    : `#${brand.toLowerCase()} #kontenedukasi #explainervideo #animasi3d #kreatifindonesia #belajarteknologi`;
  const hashtagsShorts = isCamera
    ? "#shorts #fotografi #sony70200gm2 #bukaan #edukasikamera"
    : `#shorts #${brand.toLowerCase()} #edukasi #teknologi`;

  return `# Social Publishing Pack: ${cleanTopic}

**Brand:** ${brand}
**Niche:** ${niche}
**Format Video:** Vertikal 9:16 (1080 x 1920, 60 FPS, Safe Area Ready)

## 1. Pilihan Hook Pembuka (0 sampai 2 Detik)

1. ${cleanHook}
2. Kelihatannya cuma tabung putih biasa, tapi begitu dibuka isinya bikin geleng kepala.
3. Bobotnya turun hampir sepertiga, tapi autofokusnya justru empat kali lebih ngebut. Kok bisa?

## 2. TikTok (Judul & Caption Siap Tempel)

**Judul / Cover Text:**
Isi Dalam ${cleanTopic}

**Caption:**
${cleanHook}

Di balik bodinya ada ${cleanFacts}. Semuanya bekerja presisi dalam hitungan milidetik supaya fokus tetap terkunci tajam.

Menurut kamu worth it atau masih kemahalan? ${cleanCta}

${hashtagsTikTok}

## 3. Instagram Reels (Caption Siap Tempel)

${cleanHook}

Banyak yang cuma lihat tampilan luarnya, padahal rekayasa di dalamnya gila banget.

Yang baru saja kita bongkar di video ini:
1. ${cleanFacts}
2. Jalur cahaya melaju presisi melewati tiap lapisan optik menuju sensor full frame.
3. Desain ringkas yang bikin tangan nggak cepat pegal saat dipakai kerja seharian.

Save dulu postingan ini biar gampang dicari lagi nanti. ${cleanCta}

${hashtagsReels}

## 4. YouTube Shorts (Judul & Deskripsi SEO)

**Judul (Maksimal 65 Karakter):**
Bongkar Isi ${cleanTopic.slice(0, 48)}

**Deskripsi:**
${cleanHook}

Di video singkat ini kita membongkar struktur internal ${cleanTopic} secara visual dari depan sampai belakang. Data teknis utama yang dibahas meliputi ${cleanFacts}.

Kalau kamu suka konten bedah mekanisme visual seperti ini, klik Subscribe supaya nggak ketinggalan episode terbaru dari ${brand}.

${cleanCta}

${hashtagsShorts}

**Tags YouTube (Salin ke Kolom Tag):**
${isCamera ? "sony 70 200 gm ii, bedah lensa kamera, cara kerja lensa kamera, fotografi indonesia, edukasi kamera, bukaan, sony alpha indonesia, animasi 3d lensa" : `${brand.toLowerCase()}, edukasi visual, explainer indonesia, animasi 3d, cara kerja teknologi`}

## 5. Jadwal Posting & Interaksi Komentar

**Rekomendasi Jam Tayang (WIB):**
1. TikTok: Selasa atau Kamis pukul 19.00 WIB
2. Instagram Reels: Rabu atau Jumat pukul 18.30 WIB
3. YouTube Shorts: Jumat atau Minggu pukul 17.00 WIB

**Komentar Pin Pertama (Pancing Diskusi):**
Jujur nih, kalau kamu lagi pegang budgetnya, pilih lensa ini atau beli dua lensa prime sekaligus? Tulis alasanmu di bawah ya!

**Template Balas DM Cepat:**
Halo! Makasih banget sudah mampir ke ${brand}. Video bedah 3D seperti ini kita render lokal biar detail tiap komponennya kelihatan jelas. Boleh banget kirim request objek atau gear yang mau dibedah berikutnya ya!
`;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const slug = args.slug || "episode-01";
  const brand = args.brand || "BUKAAN";
  const topic = args.topic || "Sony FE 70 200mm f/2.8 GM OSS II";
  const niche = args.niche || "Fotografi & Optik";
  const facts = args.facts || "17 elemen kaca dalam 14 grup termasuk elemen XA dan Super ED, 11 bilah aperture melingkar, 4 motor linear XD, dan bobot 1.045 gram yang 29 persen lebih ringan dari generasi pertama";
  const hook = args.hook || "";
  const cta = args.cta || "";

  let content = buildSmartLocalPack({ brand, topic, niche, facts, hook, cta });
  // Final hard guard ensuring zero stray em/en dashes anywhere in output copy
  content = stripDashes(content) + "\n";

  const outPath = args.out || path.join("outputs", "social", `${slug}-social-pack.md`);
  fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
  fs.writeFileSync(outPath, content, "utf8");
  console.log(`[OK] Social Publishing Pack written (zero-dash verified) -> ${outPath}`);

  if (args.mirror) {
    fs.mkdirSync(path.dirname(path.resolve(args.mirror)), { recursive: true });
    fs.writeFileSync(args.mirror, content, "utf8");
    console.log(`[OK] Mirrored Social Pack -> ${args.mirror}`);
  }
}

main().catch((err) => {
  console.error("[ERR]", err);
  process.exit(1);
});
