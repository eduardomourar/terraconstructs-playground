// Scratch playground convenience: shows the classic menu bar and opens a
// Web Shell automatically, so the person testing manually doesn't have to
// drive the command palette themselves.
const vscode = require('vscode');

async function activate() {
	// await vscode.workspace.getConfiguration().update('window.menuBarVisibility', 'classic', vscode.ConfigurationTarget.Global);
	await vscode.workspace.getConfiguration().update('window.menuBarVisibility', 'hidden', vscode.ConfigurationTarget.Global);
	await vscode.workspace.getConfiguration().update('workbench.startupEditor', 'none', vscode.ConfigurationTarget.Global);
	await vscode.workspace.getConfiguration().update('chat.disableAIFeatures', true, vscode.ConfigurationTarget.Global);
	await vscode.workspace.getConfiguration().update('chat.plugins.enabled', false, vscode.ConfigurationTarget.Global);
	await vscode.workspace.getConfiguration().update('workbench.enableExperiments', false, vscode.ConfigurationTarget.Global);

	// `vscode.commands.getCommands()` never lists a contributed command
	// before its owning extension has activated - there's no stub
	// registered ahead of time here. `executeCommand` doesn't have that
	// problem: it resolves the command against the extension manifest and
	// activates webshell lazily, so it succeeds even on the first call.
	// Retry anyway, in case webshell's own dependency (wasm-wasi-core)
	// hasn't finished registering yet.
	for (let i = 0; i < 10; i++) {
		try {
			await vscode.commands.executeCommand('ms-vscode.webshell.create');
			return;
		} catch {
			await new Promise((resolve) => setTimeout(resolve, 200));
		}
	}
	console.error('playground-bootstrap: ms-vscode.webshell.create never succeeded');
}

module.exports = { activate };
