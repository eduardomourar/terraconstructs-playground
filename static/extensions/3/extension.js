// Scratch playground convenience: shows the classic menu bar and opens a
// Web Shell automatically, so the person testing manually doesn't have to
// drive the command palette themselves.
const vscode = require('vscode');

async function activate() {
	// await vscode.workspace.getConfiguration().update('window.menuBarVisibility', 'classic', vscode.ConfigurationTarget.Global);
	await vscode.workspace.getConfiguration().update('window.menuBarVisibility', 'hidden', vscode.ConfigurationTarget.Global);
	await vscode.workspace.getConfiguration().update('workbench.startupEditor', 'none', vscode.ConfigurationTarget.Global);

	// Unlike the two settings above, these two only take effect after a
	// reload in this build - but the value itself persists (this build's
	// settings survive a reload, same browser/origin), so this only
	// actually reloads once per browser profile, the very first time.
	const config = vscode.workspace.getConfiguration();
	const wantsActivityBarHidden = config.get('workbench.activityBar.location') !== 'hidden';
	const wantsStatusBarHidden = config.get('workbench.statusBar.visible') !== false;
	if (wantsActivityBarHidden || wantsStatusBarHidden) {
		if (wantsActivityBarHidden) {
			await config.update('workbench.activityBar.location', 'hidden', vscode.ConfigurationTarget.Global);
		}
		if (wantsStatusBarHidden) {
			await config.update('workbench.statusBar.visible', false, vscode.ConfigurationTarget.Global);
		}
		await vscode.commands.executeCommand('workbench.action.reloadWindow');
		return;
	}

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
