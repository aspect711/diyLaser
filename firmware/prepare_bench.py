"""Собрать локальные образы USB-стенда из проверенного релиза FluidNC, без доступа к плате."""

from hashlib import sha256
from pathlib import Path
import subprocess
import sys
from zipfile import ZipFile

from littlefs import LittleFS

root = Path(__file__).resolve().parent
work = root / ".local"
release = "fluidnc-v4.1.1-posix"
for name, digest in {
    "fluid.zip": "9012318d5c9f46319a92648b68ad7c2da4d11645280e9d5c4b290740111a31b0",
    "noradio.elf": "435ec85111001ae5a245cf672f119ba01c24cf1da096803cd076b81685d058e6",
}.items():
    if sha256((work / name).read_bytes()).hexdigest() != digest:
        sys.exit(f"Не совпадает SHA-256 файла {name}")

with ZipFile(work / "fluid.zip") as archive:
    for member in ("wifi/bootloader.bin", "wifi/partitions.bin", "common/boot_app0.bin",
                   "common/SecurityFusesOK.bin", "common/SecurityFusesOK0.bin"):
        archive.extract(f"{release}/{member}", work)
    template = archive.read(f"{release}/wifi/littlefs.bin")

subprocess.run([
    sys.executable, "-m", "esptool", "--chip", "esp32", "elf2image",
    "--flash-mode", "dio", "--flash-freq", "80m", "--flash-size", "4MB",
    "--elf-sha256-offset", "0xb0", "-o", "noradio.bin", "noradio.elf",
], cwd=work, check=True)

config = (root / "config.yaml").read_bytes()
fs = LittleFS(block_size=4096, block_count=48, mount=False)
fs.context.buffer[:] = template
fs.mount()
with fs.open("config.yaml", "wb") as output:
    output.write(config)
fs.unmount()
fs.mount()
with fs.open("config.yaml", "rb") as saved:
    if saved.read() != config:
        sys.exit("Ошибка проверки config.yaml в LittleFS")
fs.unmount()
(work / "bench.bin").write_bytes(fs.context.buffer)
(work / "blank-nvs.bin").write_bytes(b"\xff" * 0x5000)
