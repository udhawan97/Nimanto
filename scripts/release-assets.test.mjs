import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { after, test } from "node:test";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { verifyChecksumManifest } from "./verify-sbom-checksums.mjs";

const repository = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const fixture = await mkdtemp(path.join(tmpdir(), "nimanto-release-assets-"));
after(() => rm(fixture, { recursive: true, force: true }));

test("the current source inventories and checksums pass the release preflight", () => {
  const result = spawnSync("pnpm", ["release:check"], { cwd: repository, encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
});

test("the published release provenance bytes remain identical to their tags", async () => {
  const expected = new Map([
    ["nimanto-v0.9.0.cdx.json", "ee7e0e5bf9ef0e4d9a023ebe38682aa9f551ceffe72b107d52622facc9555cab"],
    [
      "nimanto-v0.9.0.spdx.json",
      "0c893d67ad585755cb4abbfebe010c266355ecd8b99dab975cb35ce82210daab",
    ],
    [
      "nimanto-v0.9.0-SHA256SUMS.txt",
      "7d66d617b35542d06235ed71c43a654f0b0e19de5ff7a8ed4c295a44338e8bf9",
    ],
    [
      "nimanto-v0.10.0.cdx.json",
      "30e61dd733a742085b4c1433c3ef7d7db33aeb7294da145502c2404296ddb74d",
    ],
    [
      "nimanto-v0.10.0.spdx.json",
      "44c1ef81d41263bbfbea1583d2619809cc477fa17572a109ca84c787317217d3",
    ],
    [
      "nimanto-v0.10.0-SHA256SUMS.txt",
      "e88fab10dce763c1751ad9bdaf7e576e42ae6548f281e7b7bdae76026798f23f",
    ],
    [
      "nimanto-v0.10.1-SHA256SUMS.txt",
      "0f07a6e2f16d910174b02bbbdb62f1fd56c3bfa0b6233e3da1cbba057c0e1b41",
    ],
    [
      "nimanto-v0.10.1.cdx.json",
      "c52ce1cb4904d9e7242157467683922c917114ce98d83f7632d99312b08b5cce",
    ],
    [
      "nimanto-v0.10.1.spdx.json",
      "ae681cb0ca2124770dca4bb2320c46725c9adb87c9cae5962ba6dc7ec379de55",
    ],
  ]);
  for (const [name, digest] of expected) {
    const bytes = await readFile(path.join(repository, "docs/releases", name));
    assert.equal(createHash("sha256").update(bytes).digest("hex"), digest, name);
  }
});

test("the inventory generator can select license headings", () => {
  const inventoryRequire = createRequire(import.meta.resolve("@cyclonedx/cdxgen"));
  const { load } = inventoryRequire("cheerio");
  const $ = load('<section id="LICENSE"><h2>MIT</h2></section>');
  assert.equal($("#LICENSE > h2").text(), "MIT");
});

test("the inventory generator extracts manifests and filters media", async () => {
  const { create } = createRequire(import.meta.resolve("@cyclonedx/cdxgen"))("tar");
  const { extractTar } = await import("@cyclonedx/cdxgen/managers/docker");
  const file = path.join(fixture, "sample.tar");
  const output = path.join(fixture, "extracted");
  await mkdir(output);
  await writeFile(path.join(fixture, "package.json"), "{}");
  await writeFile(path.join(fixture, "cover.jpg"), "synthetic");
  await create({ cwd: fixture, file }, ["package.json", "cover.jpg"]);
  assert.equal(await extractTar(file, output, {}), true);
  assert.equal(await readFile(path.join(output, "package.json"), "utf8"), "{}");
  await assert.rejects(readFile(path.join(output, "cover.jpg")), { code: "ENOENT" });
});

test("fresh SBOM commands build before collecting occurrence evidence", async () => {
  const manifest = JSON.parse(await readFile(path.join(repository, "package.json"), "utf8"));
  assert.match(manifest.scripts["sbom:check"], /^pnpm build && /u);
  assert.match(manifest.scripts["sbom:current"], /^pnpm build && /u);
  assert.equal(manifest.scripts["sbom:release"], "pnpm sbom:current");
});

test("the SBOM validator rejects missing and mismatched workspace identities", async () => {
  const source = path.join(repository, "docs/releases/nimanto-v0.9.0.cdx.json");
  const original = await readFile(source, "utf8");
  const target = path.join(fixture, "mutated.cdx.json");

  await writeFile(
    target,
    original
      .replaceAll("pkg:npm/%40nimanto/api@0.9.0", "pkg:npm/%40nimanto/api@0.0.0")
      .replaceAll("pkg:npm/@nimanto/api@0.9.0", "pkg:npm/@nimanto/api@0.0.0"),
  );
  let result = spawnSync(
    process.execPath,
    ["scripts/validate-sbom.mjs", "--version", "0.9.0", target],
    {
      cwd: repository,
      encoding: "utf8",
    },
  );
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /mismatched version|does not identify/u);

  await writeFile(
    target,
    original
      .replaceAll("pkg:npm/%40nimanto/api@0.9.0", "pkg:npm/removed-api@0.9.0")
      .replaceAll("pkg:npm/@nimanto/api@0.9.0", "pkg:npm/removed-api@0.9.0"),
  );
  result = spawnSync(
    process.execPath,
    ["scripts/validate-sbom.mjs", "--version", "0.9.0", target],
    {
      cwd: repository,
      encoding: "utf8",
    },
  );
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /does not identify @nimanto\/api/u);
});

test("the checksum verifier rejects stale bytes and an incomplete manifest", async () => {
  const first = path.join(fixture, "first.json");
  const second = path.join(fixture, "second.json");
  const manifest = path.join(fixture, "SHA256SUMS.txt");
  await writeFile(first, "first\n");
  await writeFile(second, "second\n");
  await writeFile(
    manifest,
    "92a230b5e6690315d15852cbe99b25f3e7fdd74f3d294ad3812b6889b00f2b82  first.json\n",
  );
  const failures = await verifyChecksumManifest(manifest, [first, second]);
  assert.ok(failures.some((failure) => failure.includes("expected exactly")));
  assert.ok(failures.some((failure) => failure.includes("checksum mismatch")));
});

test("historical inventories require real versioned critical package identities", async () => {
  for (const format of ["cdx", "spdx"]) {
    const original = JSON.parse(
      await readFile(path.join(repository, `docs/releases/nimanto-v0.9.0.${format}.json`), "utf8"),
    );
    for (const name of ["next", "react-dom", "serve", "%40fastify/cookie"]) {
      for (const replacement of ["pkg:npm/removed@1.0.0", `pkg:npm/${name}@latest`]) {
        const document = structuredClone(original);
        const entries = format === "cdx" ? document.components : document["@graph"];
        const field = format === "cdx" ? "purl" : "software_packageUrl";
        let changed = false;
        for (const entry of entries) {
          if (entry[field]?.startsWith(`pkg:npm/${name}@`)) {
            entry[field] = replacement;
            changed = true;
          }
        }
        assert.ok(changed, `${format} contains ${name}`);
        const target = path.join(fixture, `critical-${format}.json`);
        await writeFile(target, JSON.stringify(document));
        const result = spawnSync(
          process.execPath,
          ["scripts/validate-sbom.mjs", "--version", "0.9.0", target],
          { cwd: repository, encoding: "utf8" },
        );
        assert.notEqual(result.status, 0);
        assert.match(result.stderr, /missing required versioned component/u);
      }
    }
  }
});

test("current inventories still require installed dependency versions", async () => {
  const workspaceRequire = createRequire(path.join(repository, "apps/web/package.json"));
  const installedNext = workspaceRequire("next/package.json").version;
  const manifest = JSON.parse(await readFile(path.join(repository, "package.json"), "utf8"));
  const original = await readFile(
    path.join(repository, "docs/releases/nimanto-v0.9.0.cdx.json"),
    "utf8",
  );
  const target = path.join(fixture, "old-dependencies.cdx.json");
  await writeFile(target, original.replaceAll("nimanto@0.9.0", `nimanto@${manifest.version}`));
  for (const versionArgs of [[], ["--version", manifest.version]]) {
    const result = spawnSync(
      process.execPath,
      ["scripts/validate-sbom.mjs", ...versionArgs, target],
      { cwd: repository, encoding: "utf8" },
    );
    assert.notEqual(result.status, 0);
    assert.ok(result.stderr.includes(`missing required component pkg:npm/next@${installedNext}`));
  }
});

test("historical inventories reject an incorrect root release identity", async () => {
  const original = await readFile(
    path.join(repository, "docs/releases/nimanto-v0.9.0.cdx.json"),
    "utf8",
  );
  const target = path.join(fixture, "wrong-root.cdx.json");
  await writeFile(target, original.replaceAll("pkg:npm/nimanto@0.9.0", "pkg:npm/nimanto@0.0.0"));
  const result = spawnSync(
    process.execPath,
    ["scripts/validate-sbom.mjs", "--version", "0.9.0", target],
    { cwd: repository, encoding: "utf8" },
  );
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /does not identify the root release/u);
});
