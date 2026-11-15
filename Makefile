.PHONY: help install dev build typecheck preview clean

PORT ?= 4173

help:
	@echo Available targets:
	@echo   make install     Install dependencies
	@echo   make dev         Run the development server
	@echo   make build       Build the static export into out/
	@echo   make typecheck   Run the TypeScript compiler
	@echo   make preview     Serve out/ at http://localhost:$(PORT)
	@echo   make clean       Remove build artifacts

install:
	npm install

dev:
	npm run dev

build:
	npm run build

typecheck:
	npm run typecheck

preview:
	python -m http.server $(PORT) --directory out

clean:
	node -e "for (const d of ['.next', 'out']) require('fs').rmSync(d, { recursive: true, force: true })"
