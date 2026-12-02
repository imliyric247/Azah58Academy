import { a as priceLabel, i as linesFor, n as PROGRAMS, r as getProgram } from "./academy-iKtdRyBF.mjs";
import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as pct, i as SiteFrame, o as buildView, s as money, u as rangeFor } from "./ledger-CQVMuegA.mjs";
import { n as Route } from "./router-KdhArBgG.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/programs._slug-DY_bWc9p.js
var import_jsx_runtime = require_jsx_runtime();
function ProgramPage() {
	const { slug } = Route.useParams();
	const program = getProgram(slug);
	if (!program) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFrame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-16 sm:px-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-4xl",
			children: "That track is not on the board."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/programs",
			className: "mt-6 inline-flex h-11 items-center text-brass",
			children: "All programs"
		})]
	}) });
	const range = rangeFor("30d");
	const view = buildView(range.from, range.to, program.id);
	const lines = linesFor(program.id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFrame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "lg:col-span-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-brass",
					children: [
						"Track ",
						program.index,
						" · ",
						program.kicker
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 text-4xl sm:text-5xl",
					children: program.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-2xl text-lg text-muted",
					children: program.summary
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-6 grid gap-4 text-sm sm:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-muted",
							children: "Who"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: program.forWhom })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-muted",
							children: "Length"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: program.length })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-muted",
							children: "Practice on"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: program.tools })] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-8 flex flex-col gap-3",
					children: program.modules.map((module, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-card border border-line bg-surface p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-brass",
								children: ["0", index + 1]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-1 text-2xl",
								children: module.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-muted",
								children: module.body
							})
						]
					}, module.title))
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "h-fit rounded-card border border-line bg-surface p-5 lg:sticky lg:top-24",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Linked desk · sample 30 days"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 font-display text-4xl tabular-nums",
					children: money(view.revenue)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-muted",
					children: [
						"Growth ",
						pct(view.growth, true),
						" · Churn ",
						pct(view.churn)
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/revenue",
					search: { program: program.id },
					className: "mt-4 flex h-11 items-center justify-center rounded-md bg-brass text-sm font-medium text-brass-ink",
					children: [
						"Open ",
						program.name,
						" revenue"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-6 text-xl",
					children: "Illustrative list"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 flex flex-col gap-3 text-sm",
					children: lines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "border-t border-line pt-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-fg",
								children: line.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "tabular-nums text-brass",
								children: priceLabel(line)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted",
								children: line.blurb
							})
						]
					}, line.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm text-muted",
					children: "Dollars are a sample price book so the desk works offline. They are not a published tuition schedule. The slot count and the 75% lifetime lock are the offer."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 flex flex-col gap-2 text-sm",
					children: PROGRAMS.filter((item) => item.id !== program.id).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/programs/$slug",
						params: { slug: item.id },
						className: "text-fg hover:text-brass",
						children: [
							item.index,
							" ",
							item.name
						]
					}, item.id))
				})
			]
		})]
	}) });
}
//#endregion
export { ProgramPage as component };
