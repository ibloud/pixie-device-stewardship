"""Require the accepted source and every Field Note in the verified live release."""
import argparse
import importlib.util
import json
import time
from pathlib import Path


def load_verifier(path):
    spec = importlib.util.spec_from_file_location("atmosphere_publication", path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def verify_release(verifier, source_root, source_commit):
    routes = {"/" + str(p.relative_to(source_root)).removesuffix("index.html")
              for p in (source_root / "field-notes").rglob("index.html")}
    if "/field-notes/" not in routes or len(routes) < 2:
        raise ValueError("Source archive or articles missing")
    manifest = json.loads(verifier.fetch("/publication-manifest.json"))
    if manifest.get("source_commit") != source_commit:
        raise ValueError("Production is not serving the accepted source commit")
    live_routes = {p for p in manifest["files"] if p.startswith("/field-notes/")}
    if live_routes != routes:
        raise ValueError(f"Source/live Field Notes route mismatch: {sorted(routes ^ live_routes)}")
    version = json.loads(verifier.fetch("/source-version.json"))
    if version.get("source_commit") != source_commit:
        raise ValueError("Production source-version record is stale")
    # Reuse the destination's HTTP 200, manifest equality and file digest checks.
    verifier.live(expected=manifest)
    return len(routes) - 1


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--verifier", type=Path, required=True)
    parser.add_argument("--source-root", type=Path, required=True)
    parser.add_argument("--source", required=True)
    parser.add_argument("--attempts", type=int, default=60)
    parser.add_argument("--interval", type=int, default=60)
    args = parser.parse_args()
    if args.attempts < 1 or args.interval < 0:
        parser.error("Invalid retry settings")
    verifier = load_verifier(args.verifier)
    for attempt in range(1, args.attempts + 1):
        try:
            count = verify_release(verifier, args.source_root, args.source)
            print(f"Production verified: {args.source}; {count} articles and release assets", flush=True)
            return
        except Exception as exc:
            print(f"Publication not verified (attempt {attempt}/{args.attempts}): {exc}", flush=True)
            if attempt == args.attempts:
                raise SystemExit("Publication gate failed: source release not verified") from exc
            time.sleep(args.interval)


if __name__ == "__main__":
    main()
