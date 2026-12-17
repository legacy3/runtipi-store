import { describe, expect, test } from "bun:test";
import { appInfoSchema, parseComposeJson, dynamicComposeSchemaYaml } from "@runtipi/common/schemas";
import { parse } from "yaml";
import fs from "node:fs";
import path from "node:path";

const apps = path.join(process.cwd(), "apps");
for (const entry of fs.readdirSync(apps, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const dir = path.join(apps, entry.name);
  const read = (file: string) => fs.readFileSync(path.join(dir, file), "utf8");

  describe(entry.name, () => {
    for (const file of ["metadata/logo.jpg", "metadata/description.md"]) {
      test(file, () => {
        expect(fs.statSync(path.join(dir, file)).size).toBeGreaterThan(0);
      });
    }

    test("config.json", () => {
      const config = appInfoSchema.omit("urn").assert(JSON.parse(read("config.json")));
      expect(config.id).toBe(entry.name);
    });

    test("native YAML or legacy JSON compose", () => {
      if (fs.existsSync(path.join(dir, "docker-compose.yml"))) {
        const source = parse(read("docker-compose.yml"));
        const compose = dynamicComposeSchemaYaml.assert(source);
        expect(source["x-runtipi"].schema_version).toBe(2);
        const main = Object.values(compose.services).filter(service => service["x-runtipi"]?.is_main);
        expect(main).toHaveLength(1);
      } else {
        parseComposeJson(JSON.parse(read("docker-compose.json")));
      }
    });
  });
}
