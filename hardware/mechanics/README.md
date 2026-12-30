# Механика

[К проекту](../../README.md) · [Каталог деталей](parts/README.md) · [Ведомость](../bom.csv) · [Замеры](../../docs/measurements.md)

[Порядок сборки и проверки механики OneX Top Y 640](assemblies/top-y-640/Assembly.md)

[Обзорная схема](assemblies/top-y-640/Assembly.png) · [Сборка по шагам с графикой · PDF](assemblies/top-y-640/Assembly.pdf)

**Основные опоры балки Bridge B2.** [Опоры с увеличенными крышками](parts/top-y-640/Bridges.3mf) охватывают торцы 2040. Оси М5×55 стягивают узел через Т-гайки верхнего паза. [Левая пара для примерки](parts/top-y-640/Bridge-B2-L.3mf). [Установка и печать](parts/top-y-640/README.md#балка-и-каретки) · [Зазоры и крепёж B2](../../docs/measurements.md#опоры-bridge-b2). Схемы Assembly и общий вид портала ещё с плоскими опорами.

Перед печатью OneX Top Y 640 начни с [трёх образцов](parts/top-y-640/README.md#пробная-печать). [Проверка редакции 20](../../docs/measurements.md#перед-печатью--редакция-20) охватывает сетки, доступ к винтам, зазоры и границы хода.

| Узел | Назначение | Файлы |
|---|---|---|
| [Боковые крышки S1](parts/side-cover/README.md) | Группы 38–42. По четыре панели с каждой стороны на М5×20. Ширина по крепежу 736,5 мм | [Вид](parts/side-cover/View.png) · [STEP](parts/side-cover/Sides-S1.step) · [Проба](parts/side-cover/Trial.3mf) |
| [Задняя крышка R10](parts/rear-cover/README.md) | Группы 29–37. Шесть серых панелей со стенкой 1,6 мм и [верхним притоком](parts/rear-cover/README.md#верхний-приток). Лента 9 × 2 мм на каркасе. [Прямые швы 0,8 мм](parts/rear-cover/Joint.png). 24 М5 на окантовках и 8 М5 в торцах опор. Ширина 700 мм | [Уплотнение](parts/rear-cover/Paths.png) · [Снятая секция](parts/rear-cover/Open.png) · [Проба](parts/rear-cover/Trial.3mf) · [STEP](parts/rear-cover/Rear-R10.step) |
| [Задняя стенка R1](parts/rear-wall/README.md) | Отдельная примерка на OneX Top Y 640, ред. 20. Шесть панелей и четыре съёмные планки | [SolidCraft](parts/rear-wall/Rear.sc) · [STEP](parts/rear-wall/Rear.step) · [На станке в CAD](parts/rear-wall/Mounted.png) |
| [Воздухозаборники LT-K40](parts/k40-air/README.md) | Макет R1 для неподвижной примерки. В переднем углу есть пересечение | [SolidCraft](parts/k40-air/K40-Air.sc) · [Схема](parts/k40-air/Flow.svg) |
| [OneX Top Y 640](assemblies/top-y-640/README.md) | Основная сборка, этап 06, ред. 20. [Одна горизонтальная цепь XY и компактный отсек](assemblies/top-y-640/README.md#кабельные-цепи), [печать креплений](parts/top-y-640/Wiring.3mf). Два [концевика](parts/top-y-640/README.md#концевики-x-и-y) с регулировкой точки касания. X на каретке, Y внутри рамы. Каретка 64 мм вместе с площадкой, с пазом 2 мм, рёбрами и ручными салазками LT-K40 на М4×14, два зажима ремней на М3×30 с четырьмя вклеиваемыми вставками GT2, проверенные положения на 480 × 330 мм. Балка 640 на высоте кареток Y, опоры с крышками под М3×20 и одну шайбу, [крышка B2 с задней стойкой](parts/top-y-640/Bridge.png), пакет роликов 28,60 мм, расчётный шаг ремней 13,925 мм | [SolidCraft](assemblies/top-y-640/CoreXY-TopY-640.sc) · [STEP](assemblies/top-y-640/CoreXY-TopY-640.step) · [Концевики](parts/top-y-640/Stops.3mf) · [Каретка](parts/top-y-640/X-Carriage.3mf) · [Оба зажима](parts/top-y-640/Jaws.3mf) · [Гайки и рёбра](parts/top-y-640/README.md#каретка-x-и-зажимы) · [Ремни](assemblies/top-y-640/Belt-paths.svg) · [Печать](parts/top-y-640/README.md) · [Опоры с крышками](parts/top-y-640/Bridges.3mf) · [Крышки балки](parts/top-y-640/BridgeCaps.3mf) · [Передние крышки](parts/top-y-640/FrontCaps.3mf) · [Моторные пластины](parts/top-y-640/MotorPlates.3mf) |
| [Уголок под М5×12](parts/corner-m5/README.md) | Примерка на профиле 2040 | [STL](parts/corner-m5/Corner-2040-M5x12.stl) · [3MF](parts/corner-m5/Corner-2040-M5x12.3mf) |
| [Кондуктор рамы 2040](jigs/frame-2040/README.md) | Два паза под 2040, затем установка стоек | [Упор](jigs/frame-2040/Stop-2020.3mf) · [3MF](jigs/frame-2040/Frame-2040.3mf) · [STL](jigs/frame-2040/Frame-2040.stl) |
| [Кондукторы рельсов](jigs/rail-alignment/README.md) | Установка рельсов на грани 20 и 40 мм | [Y20](jigs/rail-alignment/MGN12-Y20.stl) · [X40](jigs/rail-alignment/MGN12-X40.stl) |

Профили и крепления собраны в [каталоге деталей](parts/README.md). [Предыдущие сборки и их файлы печати](../../archive/README.md) хранятся по версиям.
