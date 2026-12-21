#!/usr/bin/env python3
"""
Start one or more servers without shell=True, wait for them to be ready, run a command, then clean up.

Usage:
    # Single server
    python scripts/with_server.py --server "npm.cmd run dev" --port 5173 -- python automation.py

    # Multiple servers with explicit working directories
    python scripts/with_server.py ^
      --server "python server.py" --cwd backend --port 3000 ^
      --server "npm.cmd run dev" --cwd frontend --port 5173 ^
      -- python test.py
"""

from __future__ import annotations

import argparse
import os
import shlex
import shutil
import socket
import subprocess
import sys
import time


def _parse_argv(cmd: str) -> list[str]:
    argv = shlex.split(cmd, posix=(os.name != 'nt'))
    if not argv:
        raise ValueError('Empty server command')
    if os.name == 'nt':
        argv = [a[1:-1] if len(a) >= 2 and a[0] == a[-1] and a[0] in ('"', "'") else a for a in argv]
        resolved = shutil.which(argv[0])
        if resolved:
            argv[0] = resolved
    return argv


def _resolve_command(argv: list[str]) -> list[str]:
    if os.name == 'nt' and argv:
        resolved = shutil.which(argv[0])
        if resolved:
            return [resolved, *argv[1:]]
    return argv


def is_port_open(port: int) -> bool:
    for host in ('127.0.0.1', '::1', 'localhost'):
        try:
            with socket.create_connection((host, port), timeout=0.5):
                return True
        except OSError:
            continue
    return False


def wait_for_server(process: subprocess.Popen, port: int, timeout: int = 30) -> bool:
    """Wait until port accepts connections or fail early if the server exits."""
    deadline = time.time() + timeout
    while time.time() < deadline:
        if process.poll() is not None:
            raise RuntimeError(f'Server exited early with code {process.returncode} before port {port} was ready')
        if is_port_open(port):
            return True
        time.sleep(0.25)
    return False


def stop_process(process: subprocess.Popen) -> None:
    if process.poll() is not None:
        return
    if os.name == 'nt':
        subprocess.run(['taskkill', '/F', '/T', '/PID', str(process.pid)],
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=False)
        try:
            process.wait(timeout=5)
            return
        except subprocess.TimeoutExpired:
            pass
    try:
        process.terminate()
        process.wait(timeout=5)
    except subprocess.TimeoutExpired:
        process.kill()
        process.wait()


def main() -> None:
    parser = argparse.ArgumentParser(description='Run command with one or more servers')
    parser.add_argument('--server', action='append', dest='servers', required=True, help='Server command (can be repeated)')
    parser.add_argument('--port', action='append', dest='ports', type=int, required=True, help='Port for each server (must match --server count)')
    parser.add_argument('--cwd', action='append', dest='cwds', default=[], help='Optional working directory per --server')
    parser.add_argument('--timeout', type=int, default=30, help='Timeout in seconds per server (default: 30)')
    parser.add_argument('command', nargs=argparse.REMAINDER, help='Command to run after server(s) ready')

    args = parser.parse_args()

    if args.command and args.command[0] == '--':
        args.command = args.command[1:]
    if not args.command:
        print('Error: No command specified to run')
        sys.exit(1)
    if len(args.servers) != len(args.ports):
        print('Error: Number of --server and --port arguments must match')
        sys.exit(1)
    if args.cwds and len(args.cwds) != len(args.servers):
        print('Error: When provided, --cwd count must match --server count')
        sys.exit(1)

    cwds = args.cwds or [None] * len(args.servers)
    server_processes: list[subprocess.Popen] = []

    try:
        for i, (cmd, port, cwd) in enumerate(zip(args.servers, args.ports, cwds), 1):
            argv = _parse_argv(cmd)
            print(f'Starting server {i}/{len(args.servers)}: {argv}')
            process = subprocess.Popen(
                argv,
                cwd=cwd,
                shell=False,
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
            )
            server_processes.append(process)

            print(f'Waiting for server on port {port}...')
            if not wait_for_server(process, port, timeout=args.timeout):
                raise RuntimeError(f'Server failed to start on port {port} within {args.timeout}s')
            print(f'Server ready on port {port}')

        print(f'\nAll {len(args.servers)} server(s) ready')
        run_argv = _resolve_command(args.command)
        print(f"Running: {' '.join(run_argv)}\n")
        result = subprocess.run(run_argv, shell=False)
        sys.exit(result.returncode)
    finally:
        print(f'\nStopping {len(server_processes)} server(s)...')
        for i, process in enumerate(server_processes, 1):
            stop_process(process)
            print(f'Server {i} stopped')
        print('All servers stopped')


if __name__ == '__main__':
    main()
