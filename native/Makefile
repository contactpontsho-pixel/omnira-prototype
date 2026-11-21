CC = emcc
FLAGS = -O3 -s WASM=1 -s EXPORTED_FUNCTIONS='["_sum","_mean","_stdev","_convert"]' \
        -s EXPORTED_RUNTIME_METHODS='["cwrap"]' -s MODULARIZE=1 -s EXPORT_ES6=1 \
        -s ENVIRONMENT=web -o math_engine.js

all: math_engine.wasm

math_engine.wasm: math_engine.cpp
	$(CC) $(FLAGS) $< -o $@

clean:
	rm -f math_engine.wasm math_engine.js