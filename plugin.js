(function() {
    if (!window.TronIDE || !TronIDE.pluginManager) {
        console.error("TronIDE not found or pluginManager missing!");
        return;
    }

    const menu = {
        name: "Run & Deploy",
        icon: "⚡",
        onClick: function() {
            const code = TronIDE.editor.getValue();
            const contractName = prompt("Enter contract name:");

            if (!contractName || !code) {
                alert("Contract name or code missing!");
                return;
            }

            try {
                TronIDE.compile(code, contractName, function(result) {
                    if (result.success) {
                        alert("Compilation successful! Deploying...");
                        TronIDE.deploy(result.bytecode, result.abi, function(tx) {
                            alert("Contract deployed! TxID: " + tx.txID);
                        });
                    } else {
                        alert("Compilation failed:\n" + result.errors.join("\n"));
                    }
                });
            } catch (e) {
                console.error(e);
                alert("Error: " + e.message);
            }
        }
    };

    TronIDE.pluginManager.register(menu);
})();
