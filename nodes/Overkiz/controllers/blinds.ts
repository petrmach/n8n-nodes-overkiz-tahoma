import type { IExecuteFunctions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';
import type { Command } from 'overkiz-api';

function parsePercentage(raw: string, field: string, ctx: IExecuteFunctions): number | null {
	if (raw === '') return null;
	const value = Number(raw);
	if (!Number.isInteger(value) || value < 0 || value > 100) {
		throw new NodeOperationError(ctx.getNode(), `${field} must be an integer between 0 and 100, got: ${raw}`);
	}
	return value;
}

export const downAndCloseBlinds = {
	value: 'downAndCloseBlinds',
	name: 'Down & Close',
	commands: (executionCtx: IExecuteFunctions): Command[] => [
		{
			name: 'down',
			parameters: [],
		},
		{
			name: 'close',
			parameters: [],
		},
	],
};

export const upAndOpenBlinds = {
	value: 'upAndOpenBlinds',
	name: 'Up & Open',
	commands: (executionCtx: IExecuteFunctions): Command[] => [
		{
			name: 'up',
			parameters: [],
		},
		{
			name: 'open',
			parameters: [],
		},
	],
};

export const downBlinds = {
	value: 'downBlinds',
	name: 'Down',
	commands: (executionCtx: IExecuteFunctions): Command[] => [
		{
			name: 'down',
			parameters: [],
		},
	],
};

export const upBlinds = {
	value: 'upBlinds',
	name: 'Up',
	commands: (executionCtx: IExecuteFunctions): Command[] => [
		{
			name: 'up',
			parameters: [],
		},
	],
};

export const openBlinds = {
	value: 'openBlinds',
	name: 'Open',
	commands: (executionCtx: IExecuteFunctions): Command[] => [
		{
			name: 'open',
			parameters: [],
		},
	],
};

export const closeBlinds = {
	value: 'closeBlinds',
	name: 'Close',
	commands: (executionCtx: IExecuteFunctions): Command[] => [
		{
			name: 'close',
			parameters: [],
		},
	],
};

export const setClosureAndOrientationBlinds = {
	value: 'setClosureAndOrientationBlinds',
	name: 'Set Closure & Orientation',
	commands: (executionCtx: IExecuteFunctions): Command[] => {
		const closure = parsePercentage(executionCtx.getNodeParameter('closure', 0) as string, 'Closure', executionCtx);
		const orientation = parsePercentage(executionCtx.getNodeParameter('orientation', 0) as string, 'Orientation', executionCtx);

		if (closure !== null && orientation !== null) {
			return [{ name: 'setClosureAndOrientation', parameters: [closure, orientation] }];
		}
		if (closure !== null) {
			return [{ name: 'setClosure', parameters: [closure] }];
		}
		if (orientation !== null) {
			return [{ name: 'setOrientation', parameters: [orientation] }];
		}
		return [];
	},
};

export const blindsCommands = {
	PositionableExteriorVenetianBlind: {
		commands: [upBlinds, downBlinds, openBlinds, closeBlinds, upAndOpenBlinds, downAndCloseBlinds, setClosureAndOrientationBlinds],
	},
};
