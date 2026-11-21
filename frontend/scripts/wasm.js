export async function loadMathEngine() {
  const res = await fetch("/native/math_engine.wasm");
  const { instance } = await WebAssembly.instantiateStreaming(res, {});
  return instance.exports;
}
