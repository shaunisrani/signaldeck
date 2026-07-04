"""
export_metrics.py — bridge between the trading bot and SignalDeck.

Run this after a backtest to regenerate src/data/backtest.json from the
bot's real outputs. The app renders whatever this file contains, so the
mobile dashboard always reflects the latest walk-forward evaluation.

Usage:
    python scripts/export_metrics.py --results path/to/backtest_results.pkl

Adapt `load_results` to however your bot persists fold metrics
(pickle, CSV, or in-memory dict from JPROfinal.py / v4).
"""
import argparse
import json
import pickle
from datetime import datetime, timezone
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "src" / "data" / "backtest.json"


def load_results(path: str) -> dict:
    with open(path, "rb") as f:
        return pickle.load(f)


def build_payload(results: dict) -> dict:
    folds = [
        {
            "fold": i + 1,
            "sign_accuracy": round(f["sign_accuracy"], 3),
            "strategy_return": round(f["strategy_return"], 4),
            "spy_return": round(f["spy_return"], 4),
            "excess": round(f["strategy_return"] - f["spy_return"], 4),
            "trades": int(f["trades"]),
        }
        for i, f in enumerate(results["folds"])
    ]
    return {
        "meta": {
            "model": results.get("model_name", "XGBoost ensemble"),
            "window": results.get("window", ""),
            "bars": "15-minute",
            "folds": len(folds),
            "benchmark": "SPY buy-and-hold",
            "generated": datetime.now(timezone.utc).isoformat(),
        },
        "summary": {
            "sign_accuracy": round(
                sum(f["sign_accuracy"] for f in folds) / len(folds), 3
            ),
            "excess_return_vs_spy": round(
                sum(f["excess"] for f in folds), 4
            ),
            "trades_taken": sum(f["trades"] for f in folds),
            "trades_blocked_by_filters": int(results.get("blocked_trades", 0)),
            "max_drawdown": round(results.get("max_drawdown", 0.0), 4),
        },
        "folds": folds,
        "equity_curve": results["equity_curve"],  # {labels, strategy, spy}
        "signals": results.get("recent_signals", []),
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--results", required=True)
    args = ap.parse_args()

    payload = build_payload(load_results(args.results))
    OUT.write_text(json.dumps(payload, indent=2))
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    main()
