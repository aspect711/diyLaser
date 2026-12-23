# CoreXY · LaserTree LT-K40

Проект лазерного станка на профилях 2040 и 2020. Для OneX запланированы две направляющие MGN12H по 450 мм на Y и одна 550 мм на X. Целевое поле 480 × 380 мм под два листа А4 требует проверки на новой раме.

**Этап 01. Рама 700 × 600 × 320 мм.** К четырём цельным стойкам 2020 крепятся три рамки. Верх средней рамки 2040 расположен на высоте 150 мм. Высота указана без крышки. Предстоит проверить прижим крепежа и жёсткость рамы. Контроллер, прошивка и управляющая программа пока не выбраны.

[Основная сборка и вид стыка](hardware/mechanics/assemblies/laser/README.md) · [STEP рамы](hardware/mechanics/assemblies/laser/CoreXY-Laser.step) · [SolidCraft](hardware/mechanics/assemblies/laser/CoreXY-Laser.sc) · [Детали по типоразмерам](hardware/mechanics/parts/README.md) · [Комплектующие](hardware/bom.csv) · [План работ](docs/roadmap.md)

![Каркас с тремя ярусами на цельных стойках](hardware/mechanics/assemblies/laser/CoreXY-Laser.png)

Для сравнения сохранена [прежняя компоновка OneX](hardware/mechanics/assemblies/one-x/README.md). Положение рельсов и размеры переходных пластин из неё нужно пересмотреть.

## Работа в мастерской

1. Сверить [комплектующие](hardware/README.md) и записать [фактические размеры](docs/measurements.md).
2. Напечатать и примерить [один уголок под М5×12](hardware/mechanics/parts/corner-m5/README.md). Проверить зацепление закладной и прямоугольность рамы.
3. С помощью [шаблонов X40 и Y20](hardware/mechanics/jigs/rail-alignment/README.md) выставить рельсы и проверить ход вручную.
4. До раскроя ремня проверить оба контура по месту. До механических испытаний отключить питание лазерной головки. Вопросы защиты и блокировок записаны в [разделе электроники](hardware/electronics/README.md).

## Разделы проекта

| Каталог | Содержимое |
|---|---|
| [docs](docs/README.md) | Этапы проекта, замеры и правила работы с файлами |
| [hardware](hardware/README.md) | Ведомость деталей, наличие и открытые вопросы |
| [hardware/mechanics](hardware/mechanics/README.md) | Сборки, CAD, файлы печати и монтажные шаблоны |
| [hardware/electronics](hardware/electronics/README.md) | План подключения, питание и защита |
| [firmware](firmware/README.md) | Будущие настройки и прошивка контроллера станка |
| [software](software/README.md) | Будущая управляющая программа и профили на компьютере |
| [archive](archive/README.md) | Ранние варианты на валах и исходные ZIP-комплекты |

Вариант [с двумя рельсами X](hardware/mechanics/assemblies/dual-x/README.md) сохранён отдельно. Переднюю направляющую в нём устанавливают в другом пазу.
