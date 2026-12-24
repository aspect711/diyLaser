# CoreXY · LaserTree LT-K40

**Этап 05 · компактный OneX.** Рама 700 × 600 × 320 мм. Рельсы MGN12H длиной 450 мм закреплены на внутренних гранях боковин 2040. [Два зеркальных башмака](hardware/mechanics/parts/bridge-mount/README.md) удерживают балку X на высоте средней рамки. На передней грани балки стоит один рельс 550 мм. Двигатели от Flying Bear Ghost 5 и [привод CoreXY](hardware/mechanics/parts/corexy-drive/README.md) помещаются внутри периметра рамы в CAD.

Проверены пять положений кареток для хода 480 × 380 мм. Реальное поле по соплу LT-K40, место для разъёмов и жёсткость ещё предстоит проверить. Контроллер, прошивка и управляющая программа пока не выбраны.

[Основная сборка и вид стыка](hardware/mechanics/assemblies/laser/README.md) · [STEP сборки](hardware/mechanics/assemblies/laser/CoreXY-Laser.step) · [SolidCraft](hardware/mechanics/assemblies/laser/CoreXY-Laser.sc) · [Детали по типоразмерам](hardware/mechanics/parts/README.md) · [Комплектующие](hardware/bom.csv) · [План работ](docs/roadmap.md)

![Основная сборка с приводом CoreXY](hardware/mechanics/assemblies/laser/CoreXY-Laser.png)

**Отдельный вариант [OneX Top Y](hardware/mechanics/assemblies/top-y/README.md).** Рельсы Y лежат сверху на боковых профилях 2040, балка 618 мм остаётся в уровне рамы. Переходники увеличивают ширину до 710 мм. Для этого варианта используй его инструкцию и столбец «Для Top Y» в ведомости.

Для сравнения сохранена [прежняя компоновка OneX](hardware/mechanics/assemblies/one-x/README.md). Размеры для новой рамы приведены в описании основной сборки.

## Работа в мастерской для основной версии

1. Сверить [комплектующие](hardware/README.md) и записать [фактические размеры](docs/measurements.md).
2. Напечатать и примерить [один уголок под М5×12](hardware/mechanics/parts/corner-m5/README.md). Проверить зацепление закладной и прямоугольность рамы.
3. С помощью [шаблона X40](hardware/mechanics/jigs/rail-alignment/README.md) выставить рельсы Y. Примерить оба башмака, измерить проём перед обрезкой балки до номинала 618 мм, установить балку и проверить ход вручную.
4. Сверить алюминиевые пластины, валы и ролики. До раскроя ремня проверить [обе трассы](hardware/mechanics/parts/corexy-drive/Belt-paths.svg) по месту. До механических испытаний отключить питание лазерной головки. Вопросы защиты и блокировок записаны в [разделе электроники](hardware/electronics/README.md).

## Разделы проекта

| Каталог | Содержимое |
|---|---|
| [docs](docs/README.md) | Этапы проекта, замеры и правила работы с файлами |
| [hardware](hardware/README.md) | Ведомость деталей, наличие и открытые вопросы |
| [hardware/mechanics](hardware/mechanics/README.md) | Сборки, CAD, файлы печати и монтажные шаблоны |
| [hardware/electronics](hardware/electronics/README.md) | План подключения, питание и защита |
| [firmware](firmware/README.md) | Будущие настройки и прошивка контроллера станка |
| [software](software/README.md) | Будущая управляющая программа и профили на компьютере |
| [archive](archive/README.md) | Этап 04, ранние варианты на валах и исходные ZIP-комплекты |

Вариант [с двумя рельсами X](hardware/mechanics/assemblies/dual-x/README.md) сохранён отдельно. Переднюю направляющую в нём устанавливают в другом пазу.
