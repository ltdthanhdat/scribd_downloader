# Simple Makefile to run backend/frontend via uv

.PHONY: install backend frontend

UV ?= uv
BACKEND_HOST ?= 0.0.0.0
BACKEND_PORT ?= 5000
FRONTEND_PORT ?= 8000

install:
	$(UV) sync

backend:
	$(UV) run flask --app backend.server run --host $(BACKEND_HOST) --port $(BACKEND_PORT)

frontend:
	$(UV) run python -m http.server $(FRONTEND_PORT) --directory src/frontend

