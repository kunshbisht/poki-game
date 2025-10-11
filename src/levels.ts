type Level = {
	platforms: { x: number; y: number; width: number; height: number }[];
	spikes: { x: number; y: number }[];
	goal: { x: number; y: number };
	pigeonStart?: { x: number; y: number };
};

export const levels: Level[] = [
	// Level 1 – basic ground
	{
		platforms: [{ x: -50, y: 200, width: 800, height: 50 }],
		spikes: [],
		goal: { x: 600, y: 100 },
		pigeonStart: { x: NaN, y: NaN },
	},

	// Level 2 – pigeon intro
	{
		platforms: [{ x: -50, y: 200, width: 800, height: 50 }],
		spikes: [],
		goal: { x: 600, y: 100 },
		pigeonStart: { x: 0, y: -200 },
	},

	// Level 3 – first spikes
	{
		platforms: [{ x: -50, y: 200, width: 800, height: 50 }],
		spikes: [
			{ x: 250, y: 150 },
			{ x: 300, y: 150 },
		],
		goal: { x: 600, y: 100 },
		pigeonStart: { x: 0, y: -200 },
	},

	// Level 4 - more spikes
	{
		platforms: [
			{ x: -50, y: 200, width: 1000, height: 50 }
		],
		spikes: [
			{ x: 0, y: 150 },
			{ x: 250, y: 150 },
			{ x: 300, y: 150 },
			{ x: 350, y: 150 },
			{ x: 400, y: 150 },
			{ x: 550, y: 150 },
			{ x: 600, y: 150 },
			{ x: 650, y: 150 },
			{ x: 700, y: 150 },
		],
		goal: { x: 900, y: 100 },
		pigeonStart: { x: 0, y: -20 },
	},

	// Level 5 – challenge
	{
		platforms: [
			{ x: -50, y: 200, width: 1000, height: 50 },
			{ x: 300, y: 50, width: 200, height: 20 },
			{ x: 100, y: -100, width: 200, height: 20 },
			{ x: 300, y: -250, width: 200, height: 20 },
			{ x: 500, y: -250, width: 20, height: 500 },
			{ x: 100, y: -250, width: 20, height: 200 },
		],
		spikes: [],
		goal: { x: 900, y: 100 },
		pigeonStart: { x: 0, y: -20 },
	},
];
