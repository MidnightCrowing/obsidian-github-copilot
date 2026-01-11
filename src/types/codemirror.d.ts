// Minimal ambient declarations for CodeMirror packages used in the project
// This file provides a small, safe surface area to satisfy TypeScript
// when full @codemirror types aren't available in the environment.

declare module "@codemirror/view" {
	export type Decoration = any;
	export type DecorationSet = any;
	export type ViewPlugin = any;
	export type ViewUpdate = any;
	export type WidgetType = any;
	export type EditorView = any;
	export const Decoration: any;
	export const ViewPlugin: any;
	export const keymap: any;

	export class WidgetTypeClass {
		constructor();
		toDOM(): HTMLElement;
		eq?(other: any): boolean;
		destroy?(dom: HTMLElement): void;
	}

	// Provide a class-like export name used in the project
	export { WidgetTypeClass as WidgetType };
}

declare module "@codemirror/state" {
	export type EditorState = any;
	export type EditorSelection = any;
	export type SelectionRange = any;
	export type StateField<T = any> = any;
	export type StateEffect<T = any> = any;
	export type Transaction = any;
	export type TransactionSpec = any;
	export type Text = any;
	export const Prec: any;

	// Runtime helpers used as values in the code
	export const StateEffect: {
		define: <T = any>() => any;
	};

	export const StateField: {
		define: <T = any>(opts: any) => any;
	};

	export const EditorSelection: {
		cursor: (pos: number) => any;
	};
}
