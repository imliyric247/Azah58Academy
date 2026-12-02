import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/program-card-Bk2o3Pyl.js
var import_jsx_runtime = require_jsx_runtime();
function ProgramCard({ program, sample }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "flex flex-col rounded-card border border-line bg-surface p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-brass",
				children: program.index
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-2 text-3xl",
				children: program.name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: program.kicker
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-fg",
				children: program.summary
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "mt-4 grid grid-cols-2 gap-3 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "text-muted",
					children: "Length"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: program.length })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "text-muted",
					children: "Practice"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: program.tools })] })]
			}),
			sample ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-sm text-muted",
				children: ["Sample, last 30 days ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "tabular-nums text-fg",
					children: sample
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/programs/$slug",
					params: { slug: program.id },
					className: "inline-flex h-11 items-center rounded-md bg-brass px-4 text-sm font-medium text-brass-ink",
					children: "Open track"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/revenue",
					search: { program: program.id },
					className: "inline-flex h-11 items-center rounded-md border border-line px-4 text-sm text-fg hover:bg-raised",
					children: "Linked revenue"
				})]
			})
		]
	});
}
//#endregion
export { ProgramCard as t };
