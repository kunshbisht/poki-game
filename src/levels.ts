type Level = {
	platforms: { x: number; y: number; width: number; height: number }[];
	spikes: { x: number; y: number }[];
	goal: { x: number; y: number };
	pigeonStart?: { x: number; y: number };
};

export const levels: Level[] = [
	{
		platforms: [
			{ x: -50, y: 200, width: 800, height: 50 }
		],
		spikes: [],
		goal: { x: 600, y: 100 },
		pigeonStart: { x: NaN, y: NaN },
	},
	{
		platforms: [
			{ x: -50, y: 200, width: 800, height: 50 }
		],
		spikes: [],
		goal: { x: 600, y: 100 },
		pigeonStart: { x: 0, y: -200 },
	},
	{
		platforms: [
			{ x: -50, y: 200, width: 800, height: 50 }
		],
		spikes: [
			{ x: 300, y: 150 },
			{ x: 250, y: 150 }
		],
		goal: { x: 600, y: 100 },
		pigeonStart: { x: 0, y: -200 },
	},
];
