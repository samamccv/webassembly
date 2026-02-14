let wasmReady = false;

Module.onRuntimeInitialized = () => {
    wasmReady = true;
};

function encodeMessage() {
    if (!wasmReady) {
        alert("WASM not loaded yet!");
        return;
    }

    const message = document.getElementById("message").value;
    const shift = parseInt(document.getElementById("shift").value) || 0;

    // Allocate memory
    const length = lengthBytesUTF8(message) + 1;
    const ptr = Module._malloc(length);

    // Copy string to WASM memory
    Module.stringToUTF8(message, ptr, length);

    // Call C function
    Module._encode(ptr, shift);

    // Get modified string
    const result = Module.UTF8ToString(ptr);

    // Free memory
    Module._free(ptr);

    document.getElementById("result").innerText = result;
}
