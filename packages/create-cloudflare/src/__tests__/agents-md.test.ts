import { mockPackageManager } from "helpers/__tests__/mocks";
import { describe, test, vi } from "vitest";
import { getAgentsMd } from "../agents-md";

vi.mock("which-pm-runs");

describe("getAgentsMd", () => {
	test.for([
		{ pm: "npm", version: "10.0.0", npx: "npx" },
		{ pm: "pnpm", version: "10.0.0", npx: "pnpm" },
		{ pm: "yarn", version: "4.0.0", npx: "yarn" },
		{ pm: "bun", version: "1.0.0", npx: "bunx" },
		{ pm: "nub", version: "1.0.0", npx: "nubx" },
	])("uses $npx commands with $pm", ({ pm, version, npx }, { expect }) => {
		mockPackageManager(pm, version);

		const content = getAgentsMd();

		for (const command of ["dev", "deploy", "types"]) {
			expect(content).toContain(`| \`${npx} wrangler ${command}\` |`);
		}
		expect(content).toContain(`Run \`${npx} wrangler types\` after`);
		expect(content).toContain(`When running \`${npx} wrangler dev\``);
		expect(content).toContain("## Node.js Compatibility");
	});

	test("does not reference npx when run with pnpm", ({ expect }) => {
		mockPackageManager("pnpm", "10.0.0");

		expect(getAgentsMd()).not.toContain("npx");
	});

	test("uses pywrangler commands for Python projects", ({ expect }) => {
		mockPackageManager("pnpm", "10.0.0");

		const content = getAgentsMd("python");

		for (const command of ["dev", "deploy", "types"]) {
			expect(content).toContain(`| \`uv run pywrangler ${command}\` |`);
		}
		expect(content).toContain("Run `uv run pywrangler types` after");
		expect(content).toContain("When running `uv run pywrangler dev`");
		expect(content).toContain("Generate Python types");
		expect(content).not.toContain("pnpm wrangler");
		expect(content).not.toContain("npx");
	});

	test("links to Python docs instead of Node.js compatibility for Python projects", ({
		expect,
	}) => {
		const content = getAgentsMd("python");

		expect(content).toContain(
			"https://developers.cloudflare.com/workers/languages/python/"
		);
		expect(content).not.toContain("## Node.js Compatibility");
	});
});
