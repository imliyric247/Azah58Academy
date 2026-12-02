//#region node_modules/.nitro/vite/services/ssr/assets/_tanstack-start-manifest_v-DrWXrHUU.js
var tsrStartManifest = () => ({ routes: {
	__root__: {
		filePath: "/workspace/src/routes/__root.tsx",
		children: [
			"/",
			"/programs",
			"/revenue"
		],
		preloads: [
			"/assets/index-C0izEVNd.js",
			"/assets/jsx-runtime-D3jfb0Ew.js",
			"/assets/preload-helper-XVXmGVCt.js",
			"/assets/academy-DR7SeSA4.js"
		],
		scripts: [{ attrs: {
			type: "module",
			async: !0,
			src: "/assets/index-C0izEVNd.js"
		} }]
	},
	"/": {
		filePath: "/workspace/src/routes/index.tsx",
		children: void 0,
		preloads: [
			"/assets/routes-BlxtTGMs.js",
			"/assets/ledger-B-kyUWMh.js",
			"/assets/program-card-BR8Zcnuz.js"
		]
	},
	"/programs": {
		filePath: "/workspace/src/routes/programs.tsx",
		children: ["/programs/$slug"],
		preloads: [
			"/assets/programs-QLJunAaH.js",
			"/assets/ledger-B-kyUWMh.js",
			"/assets/program-card-BR8Zcnuz.js"
		]
	},
	"/revenue": {
		filePath: "/workspace/src/routes/revenue.tsx",
		children: void 0,
		preloads: ["/assets/revenue-D220ic01.js", "/assets/ledger-B-kyUWMh.js"]
	},
	"/programs/$slug": {
		filePath: "/workspace/src/routes/programs.$slug.tsx",
		children: void 0,
		preloads: ["/assets/programs._slug-CJ1SVdRc.js"]
	}
} });
//#endregion
export { tsrStartManifest };
