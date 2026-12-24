# Детали каркаса и портала

[Механика](../README.md) · [Общая сборка](../assemblies/laser/README.md) · [Ведомость](../../bom.csv)

Профили сохранены отдельно по длинам, крепления собраны по узлам. Для каркаса и портала используются одинаковые сечения профиля 2040.

| Каталог | Детали | Файлы |
|---|---|---|
| [Профиль 2020](profiles/2020/README.md) | Стойки, верхняя и нижняя рамки | [320 мм](profiles/2020/2020-320.step) · [560 мм](profiles/2020/2020-560.step) · [660 мм](profiles/2020/2020-660.step) |
| [Профиль 2040](profiles/2040/README.md) | Средняя рамка и балка X | [560 мм](profiles/2040/2040-560.step) · [618 мм](profiles/2040/2040-618.step) · [660 мм](profiles/2040/2040-660.step) |
| [Привод CoreXY](corexy-drive/README.md) | [Передние пластины](corexy-drive/Corner-Idlers.step), [резьбовые планки](corexy-drive/Tap-Strips.step), основание и 4 прижима | [STEP](corexy-drive/Drive-Mounts.step) · [3MF](corexy-drive/Drive-Mounts.3mf) |
| [Переходники Top Y](top-y/README.md) | Две одинаковые детали только для верхнего монтажа Y | [SolidCraft](top-y/TopY.sc) · [STEP](top-y/TopY.step) · [STL](top-y/TopY.stl) · [9 деталей портала](top-y/TopY-Kit.3mf) |
| [Крепление балки X](bridge-mount/README.md) | Левый и правый башмаки | [SolidCraft](bridge-mount/Bridge-Mount.sc) · [STEP](bridge-mount/Bridge-Mount.step) · [Левый](bridge-mount/Shoe-L.stl) · [Правый](bridge-mount/Shoe-R.stl) · [3MF](bridge-mount/Bridge-Mount.3mf) |
| [Печатный уголок](corner-m5/README.md) | 24 одинаковые детали | [SolidCraft](corner-m5/Corner-2040-M5x12.sc) · [STEP](corner-m5/Corner-2040-M5x12.step) · [STL](corner-m5/Corner-2040-M5x12.stl) · [3MF](corner-m5/Corner-2040-M5x12.3mf) |

Профили экспортированы из [исходной сборки](../assemblies/laser/CoreXY-Laser.sc) в её координатах. Сечение упрощено для компоновки. При изменении размеров в сборке обновляй соответствующие STEP. Монтажные шаблоны находятся в [оснастке](../jigs/rail-alignment/README.md).
