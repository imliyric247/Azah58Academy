import { n as PROGRAMS } from "./academy-iKtdRyBF.mjs";
import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as SiteFrame, o as buildView, s as money, u as rangeFor } from "./ledger-CQVMuegA.mjs";
import { t as ProgramCard } from "./program-card-Bk2o3Pyl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/programs-DXtk9bG3.js
var import_jsx_runtime = require_jsx_runtime();
function ProgramsPage() {
	const range = rangeFor("30d");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFrame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-brass",
				children: "Programs"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 max-w-2xl text-4xl sm:text-5xl",
				children: "Pick a track. The desk is already linked."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 max-w-2xl text-muted",
				children: "Foundations is the first wallet. Field Games is the practice field. TVA is the watch under both, with one hundred institutional slots and ten lifetime locks."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid gap-4 lg:grid-cols-3",
				children: PROGRAMS.map((program) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgramCard, {
					program,
					sample: money(buildView(range.from, range.to, program.id).revenue)
				}, program.id))
			})
		]
	}) });
}
//#endregion
export { ProgramsPage as component };
