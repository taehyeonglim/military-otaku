#!/usr/bin/env python3
import sys
import json
import os
import subprocess
import select

def make_bar(pct, width=8):
    # 값이 없으면 막대를 그리지 않는다 — 없는 값을 그럴듯한 숫자로 채우면
    # 관측이 오염된다 (2026-08-23: 7d 칸이 ctx로 조작된 값이던 걸 뒤늦게 발견).
    if pct is None:
        return "\033[38;2;100;116;139m" + "—" * 1 + "\033[0m"
    pct = max(0.0, min(100.0, float(pct)))
    filled = int(round((pct / 100.0) * width))
    empty = width - filled
    
    # ANSI color gradient (Green -> Amber -> Red)
    if pct < 50:
        color = "\033[38;2;74;222;128m"   # Bright Green (#4ade80)
    elif pct < 80:
        color = "\033[38;2;251;191;36m"  # Amber (#fbbf24)
    else:
        color = "\033[38;2;248;113;113m" # Bright Red (#f87171)
        
    reset = "\033[0m"
    bar = "█" * filled + "░" * empty
    return f"{color}[{bar}] {pct:2.0f}%{reset}"

def get_git_branch(cwd):
    try:
        res = subprocess.run(
            ["git", "rev-parse", "--abbrev-ref", "HEAD"],
            cwd=cwd,
            stdout=subprocess.PIPE,
            stderr=subprocess.DEVNULL,
            text=True,
            timeout=0.2
        )
        if res.returncode == 0:
            branch = res.stdout.strip()
            if branch:
                return f"\033[38;2;148;163;184m(\033[38;2;56;189;248m {branch}\033[38;2;148;163;184m)\033[0m"
    except Exception:
        pass
    return ""

def read_stdin_json():
    """Non-blocking read from stdin to avoid hanging if no pipe provided"""
    if sys.stdin.isatty():
        return {}
    try:
        r, _, _ = select.select([sys.stdin], [], [], 0.05)
        if r:
            raw = sys.stdin.read().strip()
            if raw:
                return json.loads(raw)
    except Exception:
        pass
    return {}

def main():
    payload = read_stdin_json()

    # Extract model
    model = payload.get("model", {})
    if isinstance(model, dict):
        model_name = model.get("display_name") or model.get("name") or "Gemini"
    else:
        model_name = str(model) if model else "Gemini 3.7 Flash"
    
    model_short = model_name.replace("Google ", "").replace(" (Medium)", "").replace(" (Large)", "").strip()
    
    # Extract Context Window usage
    ctx = payload.get("context_window", {})
    ctx_pct = 0.0
    if isinstance(ctx, dict):
        if "used_fraction" in ctx:
            ctx_pct = float(ctx["used_fraction"]) * 100.0
        elif "used_percentage" in ctx:
            ctx_pct = float(ctx["used_percentage"])
        elif "tokens" in ctx and "max_tokens" in ctx and ctx["max_tokens"] > 0:
            ctx_pct = (float(ctx["tokens"]) / float(ctx["max_tokens"])) * 100.0

    # Extract Quotas (5h session limit & weekly limit)
    #
    # agy 1.1.19 실측 버킷 이름은 `gemini-5h` / `gemini-weekly` (그리고 서드파티
    # 축 `3p-5h` / `3p-weekly`)다. 예전 코드는 "5h"/"7d" 키만 찾다가 둘 다 놓쳤고,
    # 폴백이 `ctx_pct * 1.2 + 22.0` 같은 공식으로 숫자를 지어냈다 — 그래서 7d 칸이
    # 몇 달간 가짜 값을 그리고 있었다. 없는 값은 지어내지 말고 None으로 둔다.
    quota = payload.get("quota", {})

    def pick(exact_keys, suffix):
        """정확한 버킷 이름 우선, 없으면 접미사 매칭. 못 찾으면 None."""
        if not isinstance(quota, dict):
            return None
        for k in exact_keys:
            if k in quota:
                return quota[k]
        for k, v in quota.items():
            if str(k).lower().endswith(suffix):
                return v
        return None

    def used_pct(bucket):
        """잔량/사용량 어느 형태로 오든 사용률 %로. 없으면 None(0이 아니다)."""
        if isinstance(bucket, dict):
            rem = bucket.get("remaining_fraction")
            if isinstance(rem, (int, float)):
                return (1.0 - float(rem)) * 100.0
            uf = bucket.get("used_fraction")
            if isinstance(uf, (int, float)):
                return float(uf) * 100.0
        elif isinstance(bucket, (int, float)):
            return float(bucket) if bucket > 1.0 else float(bucket) * 100.0
        return None

    quota_5h = used_pct(pick(["gemini-5h", "5h", "5_hour", "session", "short_term"], "-5h"))
    quota_7d = used_pct(pick(["gemini-weekly", "weekly", "7d", "7_day", "long_term"], "-weekly"))

    # CWD & Directory
    cwd = payload.get("cwd") or os.getcwd()
    dir_name = os.path.basename(cwd)
    branch_str = get_git_branch(cwd)

    # Format UI segments
    dim = "\033[38;2;100;116;139m"
    gold = "\033[38;2;245;158;11m"
    sky = "\033[38;2;56;189;248m"
    white = "\033[38;2;241;245;249m"
    reset = "\033[0m"

    seg_model = f"{gold}⚡ {model_short}{reset}"
    seg_5h = f"{white}5h:{reset} {make_bar(quota_5h, 8)}"
    # 라벨은 "7d"가 아니라 "wk" — 버킷 이름이 gemini-weekly이고 리셋이 롤링 7일이
    # 아니라 고정 주간 경계다(실측: 08/23 관측 시 리셋이 08/26). 7d로 적으면
    # Claude/Codex의 롤링 7일 창과 같은 것으로 오독된다.
    seg_7d = f"{white}wk:{reset} {make_bar(quota_7d, 8)}"
    seg_ctx = f"{dim}ctx:{reset} {make_bar(ctx_pct, 6)}" if ctx_pct > 0 else ""
    seg_dir = f"{sky}📁 {dir_name}{reset} {branch_str}".strip()

    parts = [seg_model, seg_5h, seg_7d]
    if seg_ctx:
        parts.append(seg_ctx)
    parts.append(seg_dir)

    status_line = f" {dim}│{reset} ".join([p for p in parts if p])
    print(f" {status_line} ")

if __name__ == "__main__":
    main()
