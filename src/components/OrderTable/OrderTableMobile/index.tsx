import { Box, Badge, Flex, Icon, Stack, Text } from "@chakra-ui/react"
import timeIcon from "@/assets/tableIcon/other/time.svg"
import errorIcon from "@/assets/tableIcon/other/error.svg"
import priorityCritical from "@/assets/tableIcon/priorityTable/crit.svg"
import priorityHigh from "@/assets/tableIcon/priorityTable/high.svg"
import priorityMedium from "@/assets/tableIcon/priorityTable/medium.svg"
import priorityLow from "@/assets/tableIcon/priorityTable/low.svg"
import {
    type OrderRow,
} from "@/mocs/mockData"

const getStatusColor = (status: OrderRow["status"]) => {
    switch (status) {
        case "Новая":
            return { bg: "#f0cdfa", color: "#1c1c1c" }
        case "В работе":
            return { bg: "#ffebb3", color: "#1c1c1c" }
        case "Готово":
            return { bg: "#a2e3a4", color: "#1c1c1c" }
        case "Закрыто":
        default:
            return { bg: "#f1f1f1", color: "#1c1c1c" }
    }
}

const getReactionIcon = (reactionTime?: string) => {
    const [m = 0, s = 0] = (reactionTime || "0:0").split(":").map(Number)
    return (m * 60 + s) > 300 ? errorIcon : timeIcon
}

const getPriorityIcon = (priority?: string) => {
    switch (priority) {
        case "Критич.":
            return priorityCritical
        case "Высокий":
            return priorityHigh
        case "Средний":
            return priorityMedium
        case "Низкий":
        default:
            return priorityLow
    }
}

const OrderCard = ({ row }: { row: OrderRow }) => {
    const statusColors = getStatusColor(row.status)
    const reactionIcon = getReactionIcon(row.reactionTime)

    return (
        <Box borderRadius="8px" border="1px solid #ddd" p="15px 14px" bg="white">
            <Flex alignItems="center" justifyContent="space-between">
                <Text fontSize="14px" lineHeight="171%" color="#1c1c1c">{row.topic}</Text>
                <Flex alignItems="center" gap="2px">
                    <Icon><img src={getPriorityIcon(row.priority)} alt="priority" /></Icon>
                    <Badge fontSize="14px" lineHeight="143%" fontWeight="500" bg={statusColors.bg} color={statusColors.color} borderRadius="4px" padding="2px 6px">{row.status}</Badge>
                </Flex>
            </Flex>

            <Flex alignItems="center" justifyContent="space-between" mt="15px">
                <Box>
                    <Flex alignItems="center" gap="6px">
                        <Badge color="#1c1c1c" fontWeight="500" fontSize="14px" letterSpacing="0.05em" borderRadius="4px" padding="3px 5px" bg="#f3f3f3">{row.number}</Badge>
                        <Text fontWeight="500" fontSize="12px" lineHeight="167%" color="#a4a4a4">{row.pharmacyAddress}</Text>
                    </Flex>
                </Box>

                <Flex alignItems="center" gap="5px">
                    <Icon><img src={reactionIcon} alt="time" /></Icon>
                    <Text fontSize="14px" lineHeight="143%" letterSpacing="0.02em" color="#0e7411">{row.solutionTime || row.reactionTime || '—'}</Text>
                </Flex>
            </Flex>
        </Box>
    )
}

interface OrderTableMobileProps {
    rows: OrderRow[]
}

const OrderTableMobile = ({ rows }: OrderTableMobileProps) => {
    const todayRows = rows.filter(r => !r.createdDate)
    const otherRows = rows.filter(r => r.createdDate)

    return (
        <Stack>
            {todayRows.length > 0 && (
                <Box>
                    <Text fontSize="14px" lineHeight="171%" color="#1c1c1c" fontWeight={600} mb="8px">СЕГОДНЯ</Text>
                    <Stack >
                        {todayRows.map(r => (
                            <OrderCard row={r} key={r.number} />
                        ))}
                    </Stack>
                </Box>
            )}

            {otherRows.length > 0 && (
                <Box>
                    <Text fontSize="14px" lineHeight="171%" fontWeight={600} color="#1c1c1c" mb="8px">ВЧЕРА</Text>
                    <Stack >
                        {otherRows.map(r => (
                            <OrderCard row={r} key={r.number} />
                        ))}
                    </Stack>
                </Box>
            )}
        </Stack>
    )
}

export default OrderTableMobile