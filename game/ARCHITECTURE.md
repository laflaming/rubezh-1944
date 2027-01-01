# Архитектура текущей реализации

## Технологии и зависимости

TypeScript в строгом режиме, Three.js `^0.180.0`, Vite `^7.3.8`; точные установленные версии — в [package-lock.json](package-lock.json). Единственная runtime-зависимость package.json — `three`. Рендерер создаётся через `T.WebGLRenderer` в [view.ts](src/view.ts). Предпочтения WebGPU/glTF/Rapier из SPEC не являются доказательством их реализации.

[main.ts](src/main.ts) связывает интерфейс, ввод, симуляцию и отрисовку. [combat.ts](src/combat.ts) содержит Battle с шагом по умолчанию 0,05 с; правила боя не требуют загрузки сцены Three.js. Модели создаются программно в [models.ts](src/models.ts). Их наличие не закрывает художественную приёмку.

## Карта модулей — читать строку по текущей задаче

| Область | Основные модули | Адресные проверки |
|---|---|---|
| Бой, видимость, контакт на маршруте | combat, marchContact, engagement, decisionContacts | `tests/marchContact*`, `tests/decisionContacts*` |
| Пехота, укрытия, пулемёты | units, posture, cohesion, support, coverPlan, garrison | `tests/posture*`, `tests/garrison*`, `tests/coverPlan*` |
| Машины, маршрут, разъезд, смешанная группа | armor, mobility, vehicleSteering, traffic, localTraffic, mixedMove | `tests/vehicleSteering*`, `tests/traffic*`, `tests/mixedMove*` |
| ИИ и восстановление | strategy, armorCover, coverRecovery, resourceGuard | `tests/service.test.ts`, `tests/coverRecovery*`, `tests/repairSupply.test.ts` |
| Миномётные расчёты | mortar, combat, armor/resolve, supply, main/sight, models | `tests/mortar.test.ts`, `tests/mortar.mjs`, `tests/mortarScene.ts` |
| ПТ-пушки и перекатка | atGun, units/march, armor/resolve, strategy, supply, sector/support | `tests/atGun.test.ts`, `tests/atGun.mjs`, `tests/atGunScene.ts` |
| Производственная база и очереди | base, basePanel, supply, terrain/scenery, main | `tests/base.test.ts`, `tests/base.mjs`, `tests/baseBattles.ts`, `tests/baseStatic.mjs` |
| Инженеры, полевые работы и помощь ремонту | engineer, combat, supply, main, terrain/scenery, models | `tests/engineer.test.ts`, `tests/engineer.mjs`, `tests/engineerScene.ts` |
| Армии, вооружение, режимы, карты | armies, weapons, modes, worlds, maps | `tests/armyData*`, `tests/worldModes*`, `tests/strategicMaps*` |
| Экономика, захват, транспорт | supply, transport, command | `tests/supply*`, `tests/transport*`, `tests/repairFrontline.mjs` |
| Геометрия, туман, эффекты | view, models, terrain, terrainTiles, scenery, fog, fx | `tests/worldRender.mjs`, `tests/worlds*`, `tests/fog*` |
| Ввод, карточки, меню, обучение | input, main, cardRail, combatHud.ts/css, guide, *Course | `tests/browser.mjs`, `tests/repairControl.mjs`, `tests/vehicleDamage.mjs`, `tests/hqNavigation.mjs`, `tests/hqNavigationStatic.mjs`, `tests/combatHud.mjs` |
| Состояние и автономная загрузка | save, checkpoint, preferences; scripts/offline, service-worker | `tests/save*`, `tests/preferences*`, `tests/offline*`, `tests/recovery.mjs` |

Имена в таблице относятся к `src/*.ts`, если путь не указан явно. Перед открытием множества файлов уточняй совпадения через `rg --files src tests`.

## Инварианты и границы

- `team` — сторона 0/1; `army` — вооружение 0/1/2. ID отряда используется как индекс `Battle.squads`; см. [DECISIONS.md](DECISIONS.md).
- Координаты поля — XZ. Карта связывается с World через worlds/bindWorld; создание и восстановление должны сохранять worldId.
- Боевая видимость вычисляется отдельно от визуальной маски тумана. Battle.revision связывает разрушения с обновлением отображения.
- `supply.check/request` задают стоимость и доступность заявок игрока и ИИ. Состояние ремонта относится к Vehicle.
- save сохраняет Battle без функции random и отдельный ViewState; restore восстанавливает seed и привязку карты. IndexedDB `pereprava`, схемы снимка 1 и 2. Слоты — manual и auto.
- Необязательное Squad.mortar хранит установку, перезарядку и точку обстрела; отсутствие поля означает прежний тип пехоты. Это не vehicle и не mg. В resolve вид снаряда mortar использует навесной осколочный урон; прямое бронепробитие техники к нему не применяется. Баланс и дальности — mortarRules/costs/ordnance, без новой зависимости.
- Squad.atGun — отдельное необязательное состояние установки/перезарядки. axis задаёт фиксированный сектор; автоматический огонь выбирает текущую видимую технику внутри сектора. atGunSpecs владеет профилями трёх армий, ordnance — осколочным эффектом, costs — производством. Перекатка идёт пехотным планировщиком с радиусом лафета для ведущего бойца и проверкой коридора, без продавливания препятствий. Старые снимки без поля сохраняют прежнее поведение.
- Squad.engineer хранит необязательную задачу строительства или помощи ремонту. engineering выполняется после огня и до logistics: гибель/попадание завершают работу до определения исхода боя. Готовые мешки добавляются в конец blocks как wall с fieldwork=team; индексы прежних объектов не меняются. Незавершённая площадка — визуализация задачи, не коллизия. Цена стройки хранится в задаче и возвращается при отмене; помощь использует обычный paid repair и не заменяет снабжение. Старые снимки без полей не требуют миграции схемы.
- Графический пресет выбирает пользователь. Класс Adaptive сохранился в quality.ts, но наличие класса не означает его использование в main.
- `npm run build` выполняет `tsc`, Vite и генерацию автономного кэша. `dist/` и `reports/` исключены из Git исходников.


Карты frontier/district (0.20.86): определения512/640м и optional maxZoom в worlds, генератор в maps и фон в terrain. Новые поля сохраняют девять секторов; strategy нормализует только расстояние при extent>144. Регрессия — tests/largeMaps.test.ts, браузер — largeMaps.mjs/Render.mjs/Static.mjs. Старые5 layout SHA сохранены в LARGE_MAPS.json.

- Optional Battle.base хранит facilities с id=index, block=index, progress/builder/paid/queue. Squad.engineer.building ссылается на площадку отдельно от прежней job мешков/ремонта. construction выполняется до logistics; maintainBase возвращает оплаченные заказы уничтоженных зданий и очищает назначение. factory — непригодная для гарнизона коллизия; unfinished/progress переключают каркас/готовую модель. Удалять записи после начала игры нельзя. newMatch использует explicit options.baseBuilding, UI включает его для новых матчей. logistics поддерживает и прежний bank.queue, и новые очереди зданий; produce оставляет готовый заказ в очереди при занятых выходах. База не проигрывает только от потери последнего отряда, пока есть живое здание; tickets сохраняют условие исхода.

- fieldEngineering владеет полевыми work, устройствами, дымом, оборудованием и полевыми способностями. engineerPanel создаёт доступную прокручиваемую панель, main назначает цель/площадку. engineering сначала выполняет fieldWorkStep/engineerCombat, затем прежние мешки и инженерный ремонт. Только инженерный job повышает HP машины, armor.drive больше не лечит. request(repair) выбирает настоящий расчёт, останавливает машину и делегирует старт; цена списывается один раз в engineer. ИИ удерживает повреждённую машину в пункте обслуживания до подхода расчёта, а рядом с инженерами может чиниться в поле. Restore привязывает optional дым через bindSmoke; visible проверяет его отдельно от коллизий, fog учитывает маску. Field cache добавляет доход в logistics только при связи; forward пересчитывается по живым бункерам пополнения. Upgrade входит в ключ sceneryCache и вызывает обновление геометрии. Нейтральная старая геометрия без владельца не превращается автоматически в свою ремонтируемую базу.

- operationalSectors в worlds создаёт расширенные25 точек/42 связи. createSupply копирует сеть, подписи и resourceScale в optional layout для новых больших матчей. supplyLinks/sectorNames/resourceOf выбирают сохранённую схему либо явно поддержанную legacy9. connected, доставка/выбор целей strategy и линии minimap используют supplyLinks. command увеличивает пул колец до nodes.length+2, повторно использует его и скрывает лишние кольца при загрузке старого матча. income масштабирует только ресурсы>=5 по сохранённому коэффициенту, три VP/штабы сохраняют прежнюю роль. Генератор карты освобождает площадки через World.sectors; загруженные blocks не пересоздаются.

- engineerMenu — read-only модель доступности/стоимости/статуса для инженерной панели. engineerPanel создаёт стабильные кнопки, фильтрует три вкладки и обновляет статус. До выбора цели меню показывает только известные ограничения; авторитетная проверка/оплата остаётся в fieldEngineering и старых игровых функциях. Выбранная вкладка не сериализуется, сбрасывается при новом расчёте/матче. Основной Stop вызывается существующей кнопкой; новое меню не дублирует отмену/возврат. Hidden flex-панель имеет явное display:none, список прокручивается внутри max-height.

- constructionPlan объединяет чистые проверки base.buildingPlacementReason/fieldEngineering.fieldWorkReason/engineer.buildStatus и размеры/цены для UI. constructionPreview рисует viewport SVG; main хранит временные point/tracking/token/cache, input снимает контур при начале pan. Реальные startBuilding/startFieldWork повторяют те же проверки, затем меняют Battle. approachPoint вычисляет подход без маршрутизации расчёта; approach выполняет order только при настоящем начале.

- clearPlacementPoint — чистый поиск ближайшего свободного экранного центра с полным размером пятна/отступами. frameBaseSite использует текущие прямоугольники HUD, screen/ground и focus/adjust для разового кадрирования. beginBasePlacement обновляет HUD и вызывает его в защищённом RAF; сравнение режима/жеста/initialView предотвращает поздний сдвиг после действий игрока. Нет подписки постоянного слежения или нового save-поля.

- productionQueues — read-only модель всех собственных активных очередей с progress/remaining/waiting; legacy bank.queue поддерживается без base. actionLabels выделяет прежний словарь command для единых имён. productionQueuePanel обновляет стабильные карточки внутри #queue; навигация использует openFactory, отмена/оплата остаётся в прежних кнопках/игровых функциях. DOM/фокус/полоса не входят в save.

- command.orderLabel создаёт постоянные orderName/orderPrice/orderReason; command обновляет reason из supply.check и data-unavailable без изменения request. basePanel показывает buildingReason вне кнопки с aria-describedby. Стиль orders использует auto-fit/min126px и полный перенос причин; никакого нового состояния Battle/save.
