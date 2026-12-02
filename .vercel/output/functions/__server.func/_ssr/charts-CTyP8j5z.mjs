import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as axisMoney, s as money } from "./ledger-CQVMuegA.mjs";
import { a as Area, c as ResponsiveContainer, i as XAxis, l as Tooltip, n as LineChart, o as Line, r as YAxis, s as CartesianGrid, t as AreaChart } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/charts-CTyP8j5z.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function asNumber(value) {
	if (typeof value === "number" && Number.isFinite(value)) return value;
	return null;
}
function RevenueTip({ active, payload, label }) {
	if (!active || !payload?.length) return null;
	const title = payload[0].payload?.title ?? label;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-md border border-line bg-surface px-3 py-2 text-sm shadow-none",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-muted",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-1 space-y-1",
			children: payload.map((row) => {
				const value = asNumber(row.value);
				if (value == null) return null;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center justify-between gap-4 tabular-nums",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-muted",
						children: row.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: money(Math.round(value * 100)) })]
				}, String(row.dataKey));
			})
		})]
	});
}
function RateTip({ active, payload, suffix }) {
	if (!active || !payload?.length) return null;
	const point = payload[0]?.payload;
	const value = asNumber(payload[0]?.value);
	if (!point || value == null) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-md border border-line bg-surface px-3 py-2 text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-muted",
			children: point.title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-1 tabular-nums",
			children: [
				value.toFixed(1),
				"% ",
				suffix
			]
		})]
	});
}
var axisTick = {
	fill: "var(--color-muted)",
	fontSize: 12
};
function TrendCharts({ points, program, summary }) {
	const [reduce] = (0, import_react.useState)(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
	const animate = !reduce;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-3 lg:grid-cols-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "min-w-0 rounded-card border border-line bg-surface p-4 sm:p-5 lg:col-span-3",
			"aria-label": summary,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-baseline justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xl",
						children: "Revenue trend"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: program === "all" ? "Stacked by program" : "This program"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 h-72 w-full",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
						width: "100%",
						height: "100%",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AreaChart, {
							data: points,
							margin: {
								top: 8,
								right: 8,
								left: 0,
								bottom: 0
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
									stroke: "var(--color-line)",
									vertical: false
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
									dataKey: "label",
									tick: axisTick,
									axisLine: false,
									tickLine: false,
									minTickGap: 28
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
									tick: axisTick,
									axisLine: false,
									tickLine: false,
									width: 52,
									tickFormatter: axisMoney
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
									content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevenueTip, {}),
									cursor: { stroke: "var(--color-line)" }
								}),
								program === "all" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
										type: "monotone",
										dataKey: "foundations",
										name: "Foundations",
										stackId: "rev",
										stroke: "var(--color-brass)",
										fill: "var(--color-brass)",
										fillOpacity: .38,
										isAnimationActive: animate
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
										type: "monotone",
										dataKey: "fieldGames",
										name: "Field Games",
										stackId: "rev",
										stroke: "var(--color-sea)",
										fill: "var(--color-sea)",
										fillOpacity: .35,
										isAnimationActive: animate
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
										type: "monotone",
										dataKey: "tva",
										name: "TVA",
										stackId: "rev",
										stroke: "var(--color-fog)",
										fill: "var(--color-fog)",
										fillOpacity: .28,
										isAnimationActive: animate
									})
								] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
									type: "monotone",
									dataKey: "revenue",
									name: "Revenue",
									stroke: "var(--color-brass)",
									fill: "var(--color-brass)",
									fillOpacity: .32,
									isAnimationActive: animate
								})
							]
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-brass" }), " Foundations"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-sea" }), " Field Games"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-fog" }), " TVA"]
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid min-w-0 gap-3 lg:col-span-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RateChart, {
				points,
				dataKey: "growth",
				title: "Growth",
				suffix: "vs prior bucket",
				stroke: "var(--color-sea)",
				animate
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RateChart, {
				points,
				dataKey: "churn",
				title: "Churn",
				suffix: "of the open book",
				stroke: "var(--color-clay)",
				animate
			})]
		})]
	});
}
function RateChart({ points, dataKey, title, suffix, stroke, animate }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-card border border-line bg-surface p-4 sm:p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-xl",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: suffix
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2 h-36 w-full",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
					width: "100%",
					height: "100%",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
						data: points,
						margin: {
							top: 8,
							right: 8,
							left: 0,
							bottom: 0
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
								stroke: "var(--color-line)",
								vertical: false
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
								dataKey: "label",
								tick: axisTick,
								axisLine: false,
								tickLine: false,
								minTickGap: 24
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
								tick: axisTick,
								axisLine: false,
								tickLine: false,
								width: 40,
								tickFormatter: (value) => `${Math.round(value)}%`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
								content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RateTip, { suffix }),
								cursor: { stroke: "var(--color-line)" }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
								type: "monotone",
								dataKey,
								name: title,
								stroke,
								strokeWidth: 2,
								dot: false,
								connectNulls: false,
								isAnimationActive: animate
							})
						]
					})
				})
			})
		]
	});
}
//#endregion
export { TrendCharts };
