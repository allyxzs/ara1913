.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1913 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1913 demo
grafico:
	./bin/ara1913 grafico assets/grafico.svg
serve:
	./bin/ara1913 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1913 grafico /tmp/ara1913-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1913-grafico-check.svg
	./bin/ara1913 demo > /dev/null
	./bin/ara1913 blend exemplo/blend.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
