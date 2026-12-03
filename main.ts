import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "kitten.jpg");
const target = "/output/entry.png";

mkdirSync(dirname(target), { recursive: true });
// The shipped picture is a 1024x1024 JPEG, inside the 1 MiB gate.
copyFileSync(source, target);
