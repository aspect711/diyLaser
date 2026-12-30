# Детали каркаса и портала

[Механика](../README.md) · [Общая сборка](../assemblies/top-y-640/README.md) · [Ведомость](../../bom.csv)

Профили сохранены отдельно по длинам, крепления собраны по узлам. Для каркаса и портала используются одинаковые сечения профиля 2040.

| Каталог | Детали | Файлы |
|---|---|---|
| [Боковые крышки S1](side-cover/README.md) | Оба бока, восемь панелей, восемь окантовок, четыре опорные планки | [Печать](side-cover/README.md#печать) · [Лента](side-cover/Tape.svg) · [Разрез](side-cover/Section.png) |
| [Задняя крышка R10](rear-cover/README.md) | В основной сборке. Три разные [верхние панели с притоком](rear-cover/README.md#верхний-приток), три разные нижние, четыре [опоры швов на винтах](rear-cover/README.md#крепление-rearseam) и [раскрой ленты 9 × 2 мм](rear-cover/README.md#уплотнение) | [STEP](rear-cover/Rear-R10.step) · [Проба](rear-cover/Trial.3mf) · [Печать](rear-cover/README.md#печать-и-первая-примерка) |
| [Задняя стенка](rear-wall/README.md) | Примерка R1 с открытым профилем и уплотнителем | [SolidCraft](rear-wall/Rear.sc) · [STEP](rear-wall/Rear.step) · [Файлы печати](rear-wall/README.md#вид-снаружи) |
| [Воздухозаборники LT-K40](k40-air/README.md) | Примерка R1 вне основной сборки | [STEP](k40-air/K40-Air.step) · [STL одной детали](k40-air/K40-Air.stl) |
| [Портал Top Y 640](top-y-640/README.md) | Ред. 20. [Два кронштейна цепи XY](top-y-640/Wiring.3mf). [Упор X и кронштейн Y](top-y-640/Stops.3mf). Каретка шириной 64 мм с площадкой концевика X, с пазом 2 мм под LT-K40 с рёбрами и гайками М4, [опоры Bridge B2](top-y-640/Bridge-B2.3mf) с верхом 11 мм и задней стенкой 8 мм, оси М5×55 в Т-гайках и крышки B2 с полкой 11 мм и задней стойкой с основанием 5 мм под М3×20, передние опоры с крышками заподлицо, моторные пластины и [два зажима на М3×30 с четырьмя вставками GT2](top-y-640/Jaws.3mf) | [SolidCraft](../assemblies/top-y-640/CoreXY-TopY-640.sc) · [STEP](top-y-640/TopY-640-Mounts.step) · [Каретка](top-y-640/X-Carriage.3mf) · [Крепёж](top-y-640/README.md#каретка-x-и-зажимы) · [Base](top-y-640/Base.3mf) · [Drive](top-y-640/Drive.3mf) · [Опоры и крышки](top-y-640/Bridges.3mf) · [Крышки балки](top-y-640/BridgeCaps.3mf) · [Передние крышки](top-y-640/FrontCaps.3mf) · [Моторные пластины](top-y-640/MotorPlates.3mf) |
| [Профиль 2020](profiles/2020/README.md) | Стойки, верхняя и нижняя рамки | [320 мм](profiles/2020/2020-320.step) · [560 мм](profiles/2020/2020-560.step) · [660 мм](profiles/2020/2020-660.step) |
| [Профиль 2040](profiles/2040/README.md) | Средняя рамка и балка X | [560 мм](profiles/2040/2040-560.step) · [640 мм](profiles/2040/2040-640.step) · [660 мм](profiles/2040/2040-660.step) |
| [Печатный уголок](corner-m5/README.md) | 24 одинаковые детали | [SolidCraft](corner-m5/Corner-2040-M5x12.sc) · [STEP](corner-m5/Corner-2040-M5x12.step) · [STL](corner-m5/Corner-2040-M5x12.stl) · [3MF](corner-m5/Corner-2040-M5x12.3mf) |

Балка 640 экспортирована из Top Y 640. Остальные профили экспортированы из [сборки OneX этапа 05](../../../archive/OneX-stage05.zip) в её координатах. Сечение упрощено для компоновки. При изменении размеров в сборке обновляй соответствующие STEP. Монтажные шаблоны находятся в [оснастке](../jigs/rail-alignment/README.md).
