🍽 Restaurant Table Reservation System (Hexagonal Architecture)
Даний проєкт демонструє реалізацію системи бронювання столиків у ресторані, побудовану на принципах Гексагональної архітектури (Ports and Adapters).

🎯 Реалізований Use Case
Резервування столика: Користувач може забронювати столик на певну дату та час. Система автоматично перевіряє доступність столика та валідує бізнес-правила.

🏗 Архітектурний підхід
Обрано Hexagonal Architecture, оскільки вона дозволяє повністю відокремити бізнес-логіку від технічних деталей (інфраструктури).

Розподіл відповідальностей:
Domain Layer (src/domain): Містить сутність Reservation. Тут реалізовано бізнес-правило: "Бронювання неможливе на минулий час".

Application Layer (src/application):

Port (IReservationRepository): Інтерфейс, який визначає контракт для роботи з даними.

Use Case (ReservationUseCase): Сценарій, який координує перевірку доступності та збереження.

Infrastructure Layer (src/infrastructure):

Adapter (InMemoryReservationRepository): Реалізація порту, яка зберігає дані в оперативній пам'яті (Array).

Main (src/main.ts): Точка збірки (Composition Root), де відбувається впровадження залежностей (Dependency Injection).

🚀 Як запустити
Встановіть залежності: npm install

Запустіть тестові сценарії: npm start
