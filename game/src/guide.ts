import { L } from "./lang";
export function showGuide() {
  const panel = document.createElement("dialog");
  panel.id = "controlsGuide";
  panel.setAttribute("aria-labelledby", "guideTitle");
  const rows = [
    [
      L("Камера и выбор", "Camera and selection"),
      L(
        "Касание карточки или бойца выбирает отряд. Повторное касание карточки переносит камеру. Ведите пальцем по земле, чтобы двигать камеру. Два пальца меняют масштаб и поворачивают карту.",
        "Tap a card or soldier to select a squad. Tap its card again to focus the camera. Drag on the ground to pan. Use two fingers to zoom and rotate.",
      ),
    ],
    [
      L("Движение и укрытия", "Movement and cover"),
      L(
        "Коснитесь земли для движения, стены для занятия укрытия, видимого врага для атаки. Удерживайте землю для предпросмотра позиций пехоты. Зелёный квадрат означает тяжёлое укрытие, жёлтый круг — лёгкое, белое кольцо — открытую позицию. Отпустите палец для приказа или добавьте второе касание для отмены.",
        "Tap the ground to move, a wall to take cover or a visible enemy to attack. Hold the ground to preview infantry positions. Green squares mean hard cover, yellow circles mean light cover and white rings mark exposed positions. Release to issue the order or add a second touch to cancel.",
      ),
    ],
    [
      L("Группы отрядов", "Squad groups"),
      L(
        "«Группа» включает добавление отрядов в выделение. Выберите состав и коснитесь номера от 1 до 3 для сохранения. В обычном режиме номер выбирает группу, повторное касание переносит камеру. Ctrl + 1–3 сохраняет состав, цифра выбирает группу.",
        "Group enables adding squads to the selection. Pick the units, then tap 1–3 to save them. Outside group editing, tap a number to recall a group and tap again to focus its position. Ctrl + 1–3 assigns a group and a number recalls it.",
      ),
    ],
    [
      L("Бронетехника", "Vehicles"),
      L(
        "«Корпус» задаёт направление лобовой брони. «По цели» открывает прицел с дальностью и препятствиями. Ведите его пальцем и отпустите для выстрела. «Назад» включает задний ход для следующего приказа. В состоянии «Уступает» машина пропускает союзника и продолжает исходный маршрут. Тема «Танк» в «Обучении» позволяет отработать команды по шагам. Для БТР «Посадка» отправляет отряд к машине, «Отмена» прерывает посадку, «Высадить» работает после остановки. Для практики выберите «Обучение → БТР».",
        "Hull sets the direction of frontal armour. Fire here opens the sight with range and obstructions. Drag it and release to fire. Reverse applies to the next movement order. A Yielding vehicle lets an ally pass, then continues its original order. Training → Tank walks you through the commands. For half-tracks, Board sends infantry to the vehicle, Cancel interrupts boarding and Unload works after a full stop. Try Training → Transport to practise.",
      ),
    ],
    [
      L("Отмена и отход", "Cancel and retreat"),
      L(
        "«Стоп» закрывает прицел или отменяет выбор направления. В обычном режиме он останавливает выбранные отряды с учётом торможения техники. «Отход» отправляет их к своему берегу. Машину в разъезде можно остановить или перенаправить новым приказом.",
        "Stop closes the sight or cancels choosing a direction. Otherwise it stops selected units, allowing for vehicle braking. Retreat sends them towards their own bank. A yielding vehicle can be stopped or given a new movement order.",
      ),
    ],
    [
      L("Снабжение и подкрепления", "Supply and reinforcements"),
      L(
        "Штаб показывает ресурсы, доход, лимит армии и очередь производства. Заказ списывает ресурсы сразу, отряд появляется на базе после отсчёта. Связанные со своим складом переправы дают доход и снимают очки при перевесе по флагам. В сером отрезанном секторе нельзя пополняться. Выберите «Обучение → Снабжение», чтобы освоить заказ и захват моста.",
        "HQ shows resources, income, army capacity and the production queue. Orders spend resources immediately. Units arrive at your base after the countdown. Crossings linked to your depot provide income and drain points when you hold more flags. Gray cut-off sectors cannot reinforce troops. Training → Supply teaches ordering and bridge capture.",
      ),
    ],
    [
      L("Разведка и сохранения", "Recon and saves"),
      L(
        "Знак «?» отмечает последнюю известную позицию врага до 9 игровых секунд. Он не отслеживает скрытое перемещение. Пауза открывает сохранения. Для знакомства с пехотой выберите «Обучение» перед новым боем.",
        "A ? marks the last known enemy position for up to 9 game seconds. It does not track hidden movement. Pause provides save slots. Choose Training before starting a new battle to learn infantry controls.",
      ),
    ],
  ];
  panel.innerHTML =
    '<header><h2 id="guideTitle">' +
    L("Управление", "Controls") +
    '</h2><form method="dialog"><button autofocus>' +
    L("Закрыть", "Close") +
    "</button></form></header><dl>" +
    rows
      .map(([title, body]) => "<dt>" + title + "</dt><dd>" + body + "</dd>")
      .join("") +
    "</dl>";
  panel.addEventListener("close", () => panel.remove(), { once: true });
  document.body.append(panel);
  panel.showModal();
}
