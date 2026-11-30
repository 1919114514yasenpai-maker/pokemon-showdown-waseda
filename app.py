import subprocess
import os

# 1. Node.jsの依存パッケージインストールとビルド
subprocess.run(["npm", "install"], check=True)
subprocess.run(["node", "build"], check=True)

# 2. Pokémon Showdownサーバーをポート7860で起動（完了するまで待機）
env = os.environ.copy()
env["PORT"] = "7860"
subprocess.run(["npm", "start"], env=env, check=True)
