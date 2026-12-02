import { i as __toESM } from "../_runtime.mjs";
import { n as PROGRAMS, o as programName, t as LINES } from "./academy-iKtdRyBF.mjs";
import { J as require_react, S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as pct, d as signedMoney, i as SiteFrame, l as prettyDate, n as DATA_START, o as buildView, r as PRESETS, s as money, t as AS_OF, u as rangeFor } from "./ledger-CQVMuegA.mjs";
import { r as Route$1 } from "./router-KdhArBgG.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/revenue-BGb_IHfS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var chipIdle = "inline-flex h-11 items-center rounded-full border border-line bg-surface px-3 text-sm text-fg hover:bg-raised";
var chipOn = "inline-flex h-11 items-center rounded-full border border-brass bg-brass px-3 text-sm font-medium text-brass-ink";
function RevenueDesk({ program, onProgram }) {
	const initial = rangeFor("90d");
	const [preset, setPreset] = (0, import_react.useState)("90d");
	const [from, setFrom] = (0, import_react.useState)(initial.from);
	const [to, setTo] = (0, import_react.useState)(initial.to);
	const [hover, setHover] = (0, import_react.useState)(null);
	const [charts, setCharts] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let live = true;
		import("./charts-CTyP8j5z.mjs").then((mod) => {
			if (live) setCharts(() => mod.TrendCharts);
		});
		return () => {
			live = false;
		};
	}, []);
	const view = (0, import_react.useMemo)(() => buildView(from, to, program), [
		from,
		to,
		program
	]);
	const hovered = view.lines.find((line) => line.line.id === hover) ?? null;
	const flipped = from > to;
	const churnDelta = view.churn != null && view.prevChurn != null ? view.churn - view.prevChurn : null;
	function applyPreset(next) {
		const range = rangeFor(next);
		setPreset(next);
		setFrom(range.from);
		setTo(range.to);
	}
	const summary = `Revenue ${money(view.revenue)} from ${prettyDate(view.from)} to ${prettyDate(view.to)}.`;
	const Charts = charts;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-brass",
							children: "Revenue desk"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-2 text-4xl sm:text-5xl",
							children: "Books for each program"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-muted",
							children: "Pick a track and a window. The cards, both trends, and the breakdown follow. Sample ledger, so it still runs with the network off."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						"As of ",
						prettyDate(AS_OF),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/programs",
								className: "text-fg underline decoration-line underline-offset-4",
								children: "Back to the three tracks"
							})
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 flex flex-col gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						role: "group",
						"aria-label": "Program",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: program === "all" ? chipOn : chipIdle,
							"aria-pressed": program === "all",
							onClick: () => onProgram("all"),
							children: "All programs"
						}), PROGRAMS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: program === item.id ? chipOn : chipIdle,
							"aria-pressed": program === item.id,
							onClick: () => onProgram(item.id),
							children: item.name
						}, item.id))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-2",
								role: "group",
								"aria-label": "Date range",
								children: PRESETS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: preset === item.id ? chipOn : chipIdle,
									"aria-pressed": preset === item.id,
									onClick: () => applyPreset(item.id),
									children: item.label
								}, item.id))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex h-11 max-w-full items-center gap-2 rounded-full border border-line bg-surface px-3 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted",
									children: "From"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "date",
									value: from,
									min: DATA_START,
									max: AS_OF,
									onChange: (event) => {
										setPreset("custom");
										setFrom(event.target.value || "2025-01-06");
									},
									className: "max-w-full bg-transparent text-fg"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex h-11 max-w-full items-center gap-2 rounded-full border border-line bg-surface px-3 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted",
									children: "To"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "date",
									value: to,
									min: DATA_START,
									max: AS_OF,
									onChange: (event) => {
										setPreset("custom");
										setTo(event.target.value || "2026-12-02");
									},
									className: "max-w-full bg-transparent text-fg"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: [
							prettyDate(view.from),
							" – ",
							prettyDate(view.to),
							" · ",
							view.days,
							" days",
							flipped ? " · that range was backward, so it is shown flipped" : "",
							preset === "custom" ? " · custom" : ""
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6 grid gap-3 sm:grid-cols-3",
				"aria-label": "Key figures",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Revenue",
						value: money(view.revenue),
						note: `${signedMoney(view.revenue - view.prevRevenue)} versus the prior ${view.days} days`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Growth",
						value: pct(view.growth, true),
						tone: toneOf(view.growth, false),
						note: view.growth == null ? "No prior window to compare" : `Prior window ${money(view.prevRevenue)}`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Churn",
						value: pct(view.churn),
						tone: toneOf(churnDelta, true),
						note: `${churnDelta == null ? "" : `${churnDelta > 0 ? "+" : ""}${(churnDelta * 100).toFixed(1)} pts vs prior · `}${view.churned} left this window`
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3",
				children: Charts ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Charts, {
					points: view.points,
					program,
					summary
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 lg:grid-cols-5",
					"aria-hidden": "true",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-80 items-end rounded-card border border-line bg-surface p-5 text-sm text-muted lg:col-span-3",
						children: "Preparing the revenue trend"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 lg:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-40 rounded-card border border-line bg-surface" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-40 rounded-card border border-line bg-surface" })]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-3 overflow-hidden rounded-card border border-line bg-surface",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between gap-3 px-4 py-4 sm:px-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xl",
							children: "Breakdown"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted",
							children: [program === "all" ? "Every offering" : programName(program), " · hover a row"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full min-w-max border-t border-line text-left text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
								className: "text-muted",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3 font-medium sm:px-5",
										children: "Offering"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-3 py-3 font-medium",
										children: "Program"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-3 py-3 font-medium",
										children: "New"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-3 py-3 font-medium",
										children: "Active"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-3 py-3 font-medium",
										children: "Revenue"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-3 py-3 font-medium",
										children: "Share"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-3 py-3 font-medium",
										children: "Growth"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3 font-medium sm:px-5",
										children: "Churn"
									})
								] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: view.lines.map((row) => {
								const active = hover === row.line.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									tabIndex: 0,
									onMouseEnter: () => setHover(row.line.id),
									onMouseLeave: () => setHover((current) => current === row.line.id ? null : current),
									onFocus: () => setHover(row.line.id),
									onClick: () => setHover(row.line.id),
									className: "cursor-pointer border-t border-line outline-none " + (active ? "bg-raised" : "hover:bg-raised"),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3 sm:px-5",
											children: row.line.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-3 text-muted",
											children: programName(row.line.programId)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-3 tabular-nums",
											children: row.added
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-3 tabular-nums",
											children: row.activeEnd
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-3 tabular-nums",
											children: money(row.revenue)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "px-3 py-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "tabular-nums",
												children: pct(row.share)
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mt-1 block h-1 w-16 rounded-full bg-line",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block h-1 rounded-full bg-brass",
													style: { width: `${Math.max(2, Math.round(row.share * 100))}%` }
												})
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-3 tabular-nums " + toneOf(row.growth, false),
											children: pct(row.growth, true)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3 tabular-nums sm:px-5",
											children: pct(row.churn)
										})
									]
								}, row.line.id);
							}) })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "min-h-20 border-t border-line bg-bg px-4 py-3 text-sm sm:px-5",
						"aria-live": "polite",
						children: hovered ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RowTip, {
							row: hovered,
							days: view.days
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IdleTip, { program })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 max-w-3xl text-sm text-muted",
				children: "Illustrative price book, not a tuition schedule and not the beta count. The beta is fifty-plus learners. These volumes are a full house so the desk can be used offline. A year is listed at $4,800, which puts the ten lifetime locks — 75% off, price locked — at $1,200. New seats step up after Nov 1, 2026, when the school moves onto its own site."
			})
		]
	});
}
function Kpi({ label, value, note, tone = "text-fg" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "rounded-card border border-line bg-surface p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-sm font-sans font-medium tracking-normal text-muted",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 font-display text-4xl tabular-nums " + tone,
				children: value
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: note
			})
		]
	});
}
function toneOf(rate, invert) {
	if (rate == null || Math.abs(rate) < 5e-4) return "text-fg";
	return (invert ? rate < 0 : rate > 0) ? "text-sea" : "text-clay";
}
function RowTip({ row, days }) {
	const delta = row.revenue - row.prevRevenue;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-fg",
			children: row.line.name
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "text-muted",
			children: [
				" · ",
				row.line.blurb,
				" "
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "tabular-nums text-fg",
			children: [
				signedMoney(delta),
				" vs the prior ",
				days,
				" days (",
				money(row.prevRevenue),
				"). ",
				row.churned,
				" left the book, out of ",
				row.activeStart,
				" open plus ",
				row.added,
				" new."
			]
		})
	] });
}
function IdleTip({ program }) {
	const count = program === "all" ? LINES.length : LINES.filter((line) => line.programId === program).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "text-muted",
		children: [
			"Hover or focus a row for the prior window and what that line sells. ",
			count,
			" offerings in this view."
		]
	});
}
function RevenuePage() {
	const { program } = Route$1.useSearch();
	const navigate = Route$1.useNavigate();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFrame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevenueDesk, {
		program,
		onProgram: (next) => {
			navigate({ search: { program: next } });
		}
	}) });
}
//#endregion
export { RevenuePage as component };
