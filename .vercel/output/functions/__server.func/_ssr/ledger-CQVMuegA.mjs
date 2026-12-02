import { t as LINES } from "./academy-iKtdRyBF.mjs";
import { S as require_jsx_runtime, b as Link, p as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ledger-CQVMuegA.js
var import_jsx_runtime = require_jsx_runtime();
var MONTHS = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec"
];
var MONTHS_LONG = [
	"January",
	"February",
	"March",
	"April",
	"May",
	"June",
	"July",
	"August",
	"September",
	"October",
	"November",
	"December"
];
function money(cents) {
	const neg = cents < 0;
	const body = Math.round(Math.abs(cents) / 100).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
	return `${neg ? "-" : ""}$${body}`;
}
function signedMoney(cents) {
	if (cents > 0) return `+${money(cents)}`;
	if (cents < 0) return money(cents);
	return money(0);
}
function pct(rate, withSign = false) {
	if (rate == null || !Number.isFinite(rate)) return "—";
	const value = rate * 100;
	return `${withSign && value > 0 ? "+" : ""}${value.toFixed(1)}%`;
}
function prettyDate(iso) {
	const [y, m, d] = iso.split("-").map(Number);
	return `${MONTHS[m - 1]} ${d}, ${y}`;
}
function monthName(iso, withYear) {
	const [y, m] = iso.split("-").map(Number);
	return withYear ? `${MONTHS[m - 1]} ${y}` : MONTHS[m - 1];
}
function longMonth(iso) {
	const [y, m] = iso.split("-").map(Number);
	return `${MONTHS_LONG[m - 1]} ${y}`;
}
function axisMoney(dollars) {
	const abs = Math.abs(dollars);
	const sign = dollars < 0 ? "-" : "";
	if (abs >= 1e3) {
		const scaled = abs / 1e3;
		return `${sign}$${scaled >= 10 ? Math.round(scaled).toString() : scaled.toFixed(1).replace(/\.0$/, "")}k`;
	}
	return `${sign}$${Math.round(abs)}`;
}
var NAV = [
	{
		to: "/",
		label: "Academy",
		match: "home"
	},
	{
		to: "/programs",
		label: "Programs",
		match: "programs"
	},
	{
		to: "/revenue",
		label: "Revenue",
		match: "revenue"
	}
];
function isCurrent(path, match) {
	if (match === "home") return path === "/";
	if (match === "programs") return path === "/programs" || path.startsWith("/programs/");
	return path === "/revenue";
}
function SiteFrame({ children }) {
	const path = useRouterState({ select: (state) => state.location.pathname });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-0.5 bg-brass" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-1 px-4 py-3 sm:px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						className: "flex items-center gap-2 rounded-md",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-9 place-items-center rounded-md bg-brass font-display text-sm text-brass-ink",
							children: "589"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-lg leading-none",
							children: "Academy"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "flex items-center gap-1",
						"aria-label": "Primary",
						children: NAV.map((item) => {
							const current = isCurrent(path, item.match);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: item.to,
								"aria-current": current ? "page" : void 0,
								className: "inline-flex h-11 items-center rounded-md px-2 text-sm sm:px-3 " + (current ? "bg-raised text-brass" : "text-fg hover:bg-raised"),
								children: item.label
							}, item.to);
						})
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				id: "content",
				className: "flex-1",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t border-line",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 pb-16 text-sm text-muted sm:flex-row sm:items-end sm:justify-between sm:px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-lg text-fg",
						children: "589 Academy"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 max-w-md",
						children: "Our own house. We never ask for a seed phrase. If a page does, it is not us."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-x-4 gap-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/",
								className: "hover:text-fg",
								children: "Academy"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/programs",
								className: "hover:text-fg",
								children: "Programs"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/revenue",
								search: { program: "all" },
								className: "hover:text-fg",
								children: "Revenue desk"
							})
						]
					})]
				})
			})
		]
	});
}
var AS_OF = "2026-12-02";
var DATA_START = "2025-01-06";
var PRESETS = [
	{
		id: "7d",
		label: "7D"
	},
	{
		id: "30d",
		label: "30D"
	},
	{
		id: "90d",
		label: "90D"
	},
	{
		id: "ytd",
		label: "YTD"
	},
	{
		id: "12m",
		label: "12M"
	},
	{
		id: "all",
		label: "All"
	}
];
var DAY_MS = 864e5;
function parseISO(iso) {
	const [y, m, d] = iso.split("-").map(Number);
	return Date.UTC(y, m - 1, d);
}
function formatISO(ms) {
	const date = new Date(ms);
	return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")}`;
}
function addDays(iso, n) {
	return formatISO(parseISO(iso) + n * DAY_MS);
}
function diffDays(a, b) {
	return Math.round((parseISO(b) - parseISO(a)) / DAY_MS);
}
function eachDay(from, to) {
	const out = [];
	const span = diffDays(from, to);
	for (let i = 0; i <= span; i++) out.push(addDays(from, i));
	return out;
}
function mulberry32(seed) {
	let a = seed >>> 0;
	return () => {
		a |= 0;
		a = a + 1831565813 | 0;
		let t = Math.imul(a ^ a >>> 15, 1 | a);
		t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
function poisson(rand, lambda) {
	if (lambda <= 0) return 0;
	const limit = Math.exp(-lambda);
	let k = 0;
	let p = 1;
	do {
		k += 1;
		p *= rand();
	} while (p > limit && k < 40);
	return k - 1;
}
function binomial(rand, n, p) {
	if (n <= 0 || p <= 0) return 0;
	if (p >= 1) return n;
	if (n > 60) {
		const mean = n * p;
		const sd = Math.sqrt(Math.max(n * p * (1 - p), 1e-9));
		const u1 = Math.max(rand(), 1e-9);
		const u2 = rand();
		const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
		return Math.max(0, Math.min(n, Math.round(mean + z * sd)));
	}
	let count = 0;
	for (let i = 0; i < n; i++) if (rand() < p) count += 1;
	return count;
}
function season(i) {
	const angle = (i + 6) / 365 * Math.PI * 2;
	return .84 + .2 * Math.cos(angle);
}
function weekendFactor(iso) {
	const dow = new Date(parseISO(iso)).getUTCDay();
	return dow === 0 || dow === 6 ? .42 : 1;
}
function stepCohort(buckets, added, dropout, span, rand) {
	let activeStart = 0;
	let churned = 0;
	const next = [];
	for (const bucket of buckets) {
		activeStart += bucket.remain;
		const drop = binomial(rand, bucket.remain, dropout);
		churned += drop;
		const remain = bucket.remain - drop;
		if (bucket.age + 1 < span && remain > 0) next.push({
			remain,
			age: bucket.age + 1
		});
	}
	if (added > 0) next.push({
		remain: added,
		age: 0
	});
	const activeEnd = next.reduce((sum, bucket) => sum + bucket.remain, 0);
	return {
		next,
		activeStart,
		activeEnd,
		churned
	};
}
var LOCK_DATES = /* @__PURE__ */ new Set([
	"2025-09-22",
	"2025-11-03",
	"2025-12-15",
	"2026-01-26",
	"2026-03-09",
	"2026-04-20",
	"2026-06-08",
	"2026-08-03",
	"2026-09-21",
	"2026-11-16"
]);
function buildLedger() {
	const days = eachDay(DATA_START, AS_OF);
	const rand = mulberry32(589421);
	const rows = [];
	let cohorts = [];
	let labs = [];
	let bench = 0;
	let drill = 0;
	let scouts = 0;
	let locks = 0;
	let contracts = [];
	const push = (date, lineId, revenue, added, churned, activeStart, activeEnd) => {
		rows.push({
			date,
			lineId,
			revenue,
			added,
			churned,
			activeStart,
			activeEnd
		});
	};
	for (let i = 0; i < days.length; i++) {
		const date = days[i];
		const wave = season(i);
		const week = weekendFactor(date);
		const lift = date >= "2026-11-01" ? 1.22 : 1;
		const cohortAdded = poisson(rand, (.22 + .62 * Math.min(1, i / 180)) * wave * week * lift);
		const cohortStep = stepCohort(cohorts, cohortAdded, .0022, 42, rand);
		cohorts = cohortStep.next;
		push(date, "foundations-cohort", cohortAdded * 24e3, cohortAdded, cohortStep.churned, cohortStep.activeStart, cohortStep.activeEnd);
		if (i >= 18) {
			const benchStart = bench;
			const benchChurn = binomial(rand, bench, .0015);
			const benchAdded = poisson(rand, (.18 + cohortAdded * .45) * week * lift);
			bench = benchStart - benchChurn + benchAdded;
			push(date, "foundations-bench", Math.round(bench * (2900 / 30)), benchAdded, benchChurn, benchStart, bench);
		}
		if (i >= 64) {
			const labAdded = poisson(rand, (.16 + .48 * Math.min(1, (i - 64) / 120)) * wave * week * lift);
			const labStep = stepCohort(labs, labAdded, .0018, 28, rand);
			labs = labStep.next;
			push(date, "games-lab", labAdded * 18e3, labAdded, labStep.churned, labStep.activeStart, labStep.activeEnd);
			const drillStart = drill;
			const drillChurn = binomial(rand, drill, .0016);
			const drillAdded = poisson(rand, (.08 + labAdded * .35) * week);
			drill = Math.max(0, drillStart - drillChurn + drillAdded);
			push(date, "games-drill", Math.round(drill * (1900 / 30)), drillAdded, drillChurn, drillStart, drill);
		}
		if (i >= 250) {
			const openStart = contracts.length;
			let renewed = 0;
			let churned = 0;
			const kept = [];
			for (const contract of contracts) if (contract.age + 1 >= 365) {
				if (rand() < .8) {
					renewed += 1;
					kept.push({ age: 0 });
				} else churned += 1;
			} else kept.push({ age: contract.age + 1 });
			const room = Math.max(0, 90 - kept.length);
			const tvaRamp = Math.min(1, (i - 250) / 90);
			const opened = Math.min(room, poisson(rand, .055 * tvaRamp * wave * week * (date >= "2026-11-01" ? 1.15 : 1)));
			for (let n = 0; n < opened; n++) kept.push({ age: 0 });
			contracts = kept;
			push(date, "tva-year", (opened + renewed) * 48e4, opened, churned, openStart, contracts.length);
			const lockAdded = locks < 10 && LOCK_DATES.has(date) ? 1 : 0;
			const lockStart = locks;
			locks += lockAdded;
			push(date, "tva-lock", lockAdded * 12e4, lockAdded, 0, lockStart, locks);
			const scoutStart = scouts;
			const scoutChurn = binomial(rand, scouts, .0012);
			const scoutRoom = Math.max(0, 8 - (scoutStart - scoutChurn));
			const scoutAdded = Math.min(scoutRoom, poisson(rand, .03 * week));
			scouts = scoutStart - scoutChurn + scoutAdded;
			push(date, "tva-scout", Math.round(scouts * 2e3), scoutAdded, scoutChurn, scoutStart, scouts);
		}
	}
	return rows;
}
var LEDGER = buildLedger();
var rowsByLine = {};
for (const row of LEDGER) (rowsByLine[row.lineId] ??= []).push(row);
function lowerBound(rows, date) {
	let lo = 0;
	let hi = rows.length;
	while (lo < hi) {
		const mid = lo + hi >> 1;
		if (rows[mid].date < date) lo = mid + 1;
		else hi = mid;
	}
	return lo;
}
function emptyStat() {
	return {
		revenue: 0,
		added: 0,
		churned: 0,
		activeStart: 0,
		activeEnd: 0,
		churn: 0
	};
}
function statFor(rows, from, to) {
	if (!rows || rows.length === 0) return emptyStat();
	const start = lowerBound(rows, from);
	const end = lowerBound(rows, addDays(to, 1));
	if (start >= end) return emptyStat();
	let revenue = 0;
	let added = 0;
	let churned = 0;
	const activeStart = rows[start].activeStart;
	let activeEnd = rows[start].activeEnd;
	for (let i = start; i < end; i++) {
		revenue += rows[i].revenue;
		added += rows[i].added;
		churned += rows[i].churned;
		activeEnd = rows[i].activeEnd;
	}
	const base = activeStart + added;
	const churn = base > 0 ? churned / base : 0;
	return {
		revenue,
		added,
		churned,
		activeStart,
		activeEnd,
		churn
	};
}
function growthOf(current, previous) {
	if (previous <= 0) return current === 0 ? 0 : null;
	return (current - previous) / previous;
}
function clampRange(from, to) {
	let start = from < "2025-01-06" ? DATA_START : from;
	let end = to > "2026-12-02" ? AS_OF : to;
	if (start > end) {
		const swap = start;
		start = end;
		end = swap;
	}
	return {
		from: start,
		to: end
	};
}
function rangeFor(preset) {
	if (preset === "all") return {
		from: DATA_START,
		to: AS_OF
	};
	if (preset === "ytd") return {
		from: "2026-01-01",
		to: AS_OF
	};
	return {
		from: addDays(AS_OF, -((preset === "7d" ? 7 : preset === "30d" ? 30 : preset === "90d" ? 90 : 365) - 1)),
		to: AS_OF
	};
}
function bucketOf(date, mode) {
	if (mode === "day") return date;
	if (mode === "month") return date.slice(0, 7);
	const dow = new Date(parseISO(date)).getUTCDay();
	return addDays(date, dow === 0 ? -6 : 1 - dow);
}
function programField(id) {
	if (id === "field-games") return "fieldGames";
	if (id === "tva") return "tva";
	return "foundations";
}
function buildView(fromInput, toInput, program) {
	const { from, to } = clampRange(fromInput, toInput);
	const days = diffDays(from, to) + 1;
	const prevTo = addDays(from, -1);
	const prevFrom = addDays(prevTo, -(days - 1));
	const lines = LINES.filter((line) => program === "all" || line.programId === program);
	const currentByLine = /* @__PURE__ */ new Map();
	const prevByLine = /* @__PURE__ */ new Map();
	let revenue = 0;
	let prevRevenue = 0;
	let added = 0;
	let churned = 0;
	let activeStart = 0;
	let activeEnd = 0;
	let prevChurned = 0;
	let prevActiveStart = 0;
	for (const line of lines) {
		const rows = rowsByLine[line.id];
		const current = statFor(rows, from, to);
		const prev = statFor(rows, prevFrom < "2025-01-06" ? DATA_START : prevFrom, prevTo);
		currentByLine.set(line.id, current);
		prevByLine.set(line.id, prev);
		revenue += current.revenue;
		prevRevenue += prev.revenue;
		added += current.added;
		churned += current.churned;
		activeStart += current.activeStart;
		activeEnd += current.activeEnd;
		prevChurned += prev.churned;
		prevActiveStart += prev.activeStart;
	}
	const openBook = activeStart + added;
	const prevOpen = prevActiveStart + lines.reduce((sum, line) => sum + (prevByLine.get(line.id)?.added ?? 0), 0);
	const churn = openBook > 0 ? churned / openBook : 0;
	const prevChurn = prevOpen > 0 ? prevChurned / prevOpen : 0;
	const breakdown = lines.map((line) => {
		const current = currentByLine.get(line.id) ?? emptyStat();
		const prev = prevByLine.get(line.id) ?? emptyStat();
		return {
			line,
			added: current.added,
			activeEnd: current.activeEnd,
			activeStart: current.activeStart,
			churned: current.churned,
			revenue: current.revenue,
			prevRevenue: prev.revenue,
			share: revenue > 0 ? current.revenue / revenue : 0,
			growth: growthOf(current.revenue, prev.revenue),
			churn: current.churn
		};
	});
	const mode = days <= 45 ? "day" : days <= 200 ? "week" : "month";
	const multiYear = from.slice(0, 4) !== to.slice(0, 4);
	const buckets = /* @__PURE__ */ new Map();
	for (const date of eachDay(from, to)) {
		const key = bucketOf(date, mode);
		if (!buckets.has(key)) buckets.set(key, {
			key,
			start: date,
			foundations: 0,
			fieldGames: 0,
			tva: 0,
			revenue: 0,
			churned: 0,
			added: 0,
			activeStart: 0,
			based: /* @__PURE__ */ new Set()
		});
	}
	for (const line of lines) {
		const rows = rowsByLine[line.id];
		if (!rows) continue;
		const field = programField(line.programId);
		const start = lowerBound(rows, from);
		const end = lowerBound(rows, addDays(to, 1));
		for (let i = start; i < end; i++) {
			const row = rows[i];
			const key = bucketOf(row.date, mode);
			const acc = buckets.get(key);
			if (!acc) continue;
			const dollars = row.revenue / 100;
			acc.revenue += dollars;
			acc[field] += dollars;
			acc.churned += row.churned;
			acc.added += row.added;
			if (!acc.based.has(line.id)) {
				acc.based.add(line.id);
				acc.activeStart += row.activeStart;
			}
		}
	}
	const ordered = [...buckets.values()];
	const points = ordered.map((acc, index) => {
		const previous = index > 0 ? ordered[index - 1].revenue : null;
		let label = prettyDate(acc.start);
		let title = prettyDate(acc.start);
		if (mode === "month") {
			label = monthName(`${acc.key}-01`, multiYear);
			title = longMonth(`${acc.key}-01`);
		} else if (mode === "week") {
			label = prettyDate(acc.key).replace(/, \d{4}$/, "");
			title = `Week of ${prettyDate(acc.key)}`;
		} else {
			label = prettyDate(acc.start).replace(/, \d{4}$/, "");
			title = prettyDate(acc.start);
		}
		const growth = previous == null ? null : growthOf(acc.revenue, previous);
		const bucketBase = acc.activeStart + acc.added;
		const churnRate = bucketBase > 0 ? acc.churned / bucketBase * 100 : 0;
		return {
			key: acc.key,
			label,
			title,
			foundations: Math.round(acc.foundations),
			fieldGames: Math.round(acc.fieldGames),
			tva: Math.round(acc.tva),
			revenue: Math.round(acc.revenue),
			growth: growth == null ? null : Math.round(growth * 1e3) / 10,
			churn: Math.round(churnRate * 10) / 10
		};
	});
	return {
		from,
		to,
		days,
		revenue,
		prevRevenue,
		growth: growthOf(revenue, prevRevenue),
		churn,
		prevChurn,
		added,
		activeEnd,
		churned,
		lines: breakdown,
		points
	};
}
//#endregion
export { axisMoney as a, pct as c, signedMoney as d, SiteFrame as i, prettyDate as l, DATA_START as n, buildView as o, PRESETS as r, money as s, AS_OF as t, rangeFor as u };
