export type Priority = "Критич." | "Высокий" | "Средний" | "Низкий"
export type OrderStatus = "Новая" | "В работе" | "Готово" | "Закрыто"

export interface OrderRow {
    id?: number
    number: string
    pharmacyCode: string
    pharmacyAddress: string
    createdDate: string
    createdTime: string
    priority: Priority
    topic: string
    category: string
    technician: string
    reactionTime: string
    solutionTime: string
    status: OrderStatus
}

export const orderTableMockData: OrderRow[] = [
    {
        id: 1,
        number: "КС-0002",
        pharmacyCode: "085",
        pharmacyAddress: "Геленджик Островского 7",
        createdDate: "20.07.2025",
        createdTime: "12:35:45",
        priority: "Критич.",
        topic: "Поломка кассы",
        category: "Кассы",
        technician: "",
        reactionTime: "02:48",
        solutionTime: "",
        status: "Новая",
    },
    {
        id: 2,
        number: "ХЛ-0002",
        pharmacyCode: "150",
        pharmacyAddress: "Кореновск Красная 108",
        createdDate: "20.07.2025",
        createdTime: "12:35:45",
        priority: "Средний",
        topic: "Холодильник сильно гудит",
        category: "Холодильники",
        technician: "Федорович Н.",
        reactionTime: "05:01",
        solutionTime: "01:35:34",
        status: "В работе",
    },
    {
        number: "КнГ-0002",
        pharmacyCode: "045",
        pharmacyAddress: "Тимашевск Интерная 35",
        createdDate: "20.07.2025",
        createdTime: "12:35:45",
        priority: "Высокий",
        topic: "Конденцат на внутреннем блоке",
        category: "Кондиционеры",
        technician: "Максимус П.",
        reactionTime: "05:01",
        solutionTime: "02:30:17",
        status: "Готово",
    },
    {
        number: "ИЗ-0002",
        pharmacyCode: "164",
        pharmacyAddress: "РФД, Сельмаш 92",
        createdDate: "20.07.2025",
        createdTime: "12:35:45",
        priority: "Низкий",
        topic: "Нужно проверить гигрометр",
        category: "Изм. оборуд.",
        technician: "Алексеев Н.",
        reactionTime: "05:01",
        solutionTime: "02:30:17",
        status: "Готово",
    },
    {
        number: "ПО-0002",
        pharmacyCode: "190",
        pharmacyAddress: "Геленджик Дружбы 24",
        createdDate: "20.07.2025",
        createdTime: "12:35:45",
        priority: "Высокий",
        topic: "Заметили крыс у входа",
        category: "Помещения",
        technician: "Сидоров Е.",
        reactionTime: "05:01",
        solutionTime: "02:30:17",
        status: "Закрыто",
    },
    {
        number: "ИТ-0002",
        pharmacyCode: "287",
        pharmacyAddress: "Анапа Пионерская 67к2",
        createdDate: "20.07.2025",
        createdTime: "12:35:45",
        priority: "Высокий",
        topic: "Нужен новый компьютер",
        category: "ИТ",
        technician: "Китов В.",
        reactionTime: "05:01",
        solutionTime: "02:30:17",
        status: "Закрыто",
    },
    {
        number: "CA-0002",
        pharmacyCode: "150",
        pharmacyAddress: "Кореновск Красная 108",
        createdDate: "20.07.2025",
        createdTime: "12:35:45",
        priority: "Высокий",
        topic: "Унитаз перестал смывать",
        category: "Сантехника",
        technician: "Мягков Н.",
        reactionTime: "05:01",
        solutionTime: "02:30:17",
        status: "Готово",
    },
]
