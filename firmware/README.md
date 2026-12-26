# Стенд FluidNC на MKS DLC32 V2.2

[К проекту](../README.md) · [Электроника](../hardware/electronics/README.md) · [Проверка с компьютера](../software/README.md) · [Журнал](../docs/measurements.md)

[Профиль](config.yaml) предназначен для двух закреплённых моторов со свободными валами вне станка. Лазер физически отключён. X и Y независимы (Cartesian), без концевиков, поиска нуля и управления излучателем. Для установленного портала OneX предстоит настроить CoreXY, направления, защиты и измерить ход. Не применяй этот профиль на собранном станке.

За основу взята [распиновка FluidNC для DLC32 V2.1](https://github.com/bdring/fluidnc-wiki-content/blob/main/hardware/3rd-party/MKS_DLC32.md). На V2.2 подтверждено вращение обоих моторов в [стендовой проверке](../docs/measurements.md#fluidnc-на-стенде-mks-dlc32-v22--24122026). I2S использует GPIO16/17/21 (BCK/WS/DATA). Общий сигнал отключения драйверов идёт через I2SO.0, STEP/DIR для X через I2SO.1/2, для Y через I2SO.5/6. TMC2209 работают через STEP/DIR, ток задаётся аппаратно. 100 импульсов на условный мм оставлены для сравнения с прошивкой MKS. Это не калибровка станка.

## Подготовка образов

Для ESP32-D0WD с 8 МБ flash использована [FluidNC v4.1.1](https://github.com/bdring/FluidNC/releases/tag/v4.1.1) без радио. Нужны файлы релиза `esp32-noradio-firmware.elf` и `fluidnc-v4.1.1-posix.zip`. Сохрани их в `firmware/.local/` под именами `noradio.elf` и `fluid.zip`. Из каталога firmware выполни

```sh
python3 -m venv .local/venv
.local/venv/bin/python -m pip install esptool==5.7.0 littlefs-python==0.19.2 pyserial==3.5
.local/venv/bin/python prepare_bench.py
```

[Скрипт](prepare_bench.py) сверяет SHA-256 файлов релиза, собирает приложение и помещает профиль в LittleFS с проверкой чтения. На этом шаге запись на плату не происходит.

## Установка и возврат к MKS

Нужны стабильное питание, отключённый лазер и свободный последовательный порт. Следующие команды выполняются из `firmware/.local`. Подставь актуальный порт. Перед первой установкой сохрани полную исходную flash под уникальным именем и сверь её с платой. Существующий файл `mks-original.bin` не перезаписывай. В образе могут быть сетевые настройки, храни его локально.

```sh
PORT=/dev/cu.usbserial-110
esp() { venv/bin/esptool --chip esp32 --port "$PORT" -b 115200 "$@"; }
D=fluidnc-v4.1.1-posix
esp flash-id
esp dump-mem 0x3ff5a018 4 security.bin
cmp -s security.bin "$D/common/SecurityFusesOK.bin" || cmp security.bin "$D/common/SecurityFusesOK0.bin"
```

Если проверка защиты не прошла, размер памяти отличается или копия не подтверждена, остановись. Команда установки заменяет приложение, разметку, NVS и файловую систему. Загрузчик и разметка взяты из каталога wifi архива ESP32, само приложение собрано из noradio.

```sh
esp write-flash -z --flash-mode dio --flash-freq 80m --flash-size detect \
  0x1000 "$D/wifi/bootloader.bin" 0x8000 "$D/wifi/partitions.bin" \
  0x9000 blank-nvs.bin 0xe000 "$D/common/boot_app0.bin" \
  0x10000 noradio.bin 0x3d0000 bench.bin
```

Для отката только на исходной плате после проверки идентичности устройства и исходной копии выполни в той же оболочке

```sh
shasum -a 256 -c original.sha256 && esp write-flash 0x0 mks-original.bin
```

Проверь ответ `$I` и исходные настройки `$$` по журналу. Откат на стенде не испытывался.
