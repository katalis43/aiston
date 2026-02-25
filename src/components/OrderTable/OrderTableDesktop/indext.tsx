import { Badge, Box, Flex, Icon, Table, Text } from "@chakra-ui/react"
import useTableSort from "../useTableSort"
import {
    type OrderStatus,
    type Priority,
    type OrderRow,
} from "@/mocs/mockData"
import filterIcon from "@/assets/filterIconGray.svg"
import priorityCritical from "@/assets/tableIcon/priorityTable/crit.svg"
import priorityHigh from "@/assets/tableIcon/priorityTable/high.svg"
import priorityMedium from "@/assets/tableIcon/priorityTable/medium.svg"
import priorityLow from "@/assets/tableIcon/priorityTable/low.svg"
import timeIcon from "@/assets/tableIcon/other/time.svg"
import readyIcon from "@/assets/tableIcon/other/ready.svg"

const getPriorityColor = (priority: Priority) => {
    switch (priority) {
        case "Критич.":
            return { icon: priorityCritical }
        case "Высокий":
            return { icon: priorityHigh }
        case "Средний":
            return { icon: priorityMedium }
        case "Низкий":
        default:
            return { icon: priorityLow }
    }
}

const getStatusColor = (status: OrderStatus) => {
    switch (status) {
        case "Новая":
            return { bg: "#f0cdfa" }
        case "В работе":
            return { bg: "#ffebb3" }
        case "Готово":
            return { bg: "#a2e3a4" }
        case "Закрыто":
        default:
            return { bg: "#f1f1f1" }
    }
}

interface OrderTableDesktopProps {
    rows: OrderRow[]
}

const OrderTableDesktop = ({ rows }: OrderTableDesktopProps) => {
    const { sortedRows, handleSort } = useTableSort(rows)

    return (
        <Box>
            <Table.Root>
                <Table.Header >
                    <Table.Row bgColor="#f1f1f1" borderBottom="1px solid #d9e1ec" lineHeight="171%" fontSize="14px">
                        <Table.ColumnHeader borderRadius="8px 0 0 0" cursor="pointer" onClick={() => handleSort("number")}>
                            <Box display="flex" alignItems="center" justifyContent="space-between" fontWeight={400}>
                                <Text>№</Text>
                                <Icon><img src={filterIcon} alt="filter icon" /></Icon>
                            </Box>
                        </Table.ColumnHeader>
                        <Table.ColumnHeader cursor="pointer" onClick={() => handleSort("pharmacy")}>
                            <Box display="flex" alignItems="center" justifyContent="space-between" fontWeight={400}>
                                <Text>Аптека </Text>
                                <Icon><img src={filterIcon} alt="filter icon" /></Icon>
                            </Box>
                        </Table.ColumnHeader>
                        <Table.ColumnHeader cursor="pointer" onClick={() => handleSort("created")}>
                            <Box display="flex" alignItems="center" justifyContent="space-between" fontWeight={400}>
                                <Text>Создана </Text>
                                <Icon><img src={filterIcon} alt="filter icon" /></Icon>
                            </Box>
                        </Table.ColumnHeader>
                        <Table.ColumnHeader cursor="pointer" onClick={() => handleSort("priority")}>
                            <Box display="flex" alignItems="center" justifyContent="space-between" fontWeight={400}>
                                <Text>Приоритет </Text>
                                <Icon><img src={filterIcon} alt="filter icon" /></Icon>
                            </Box>
                        </Table.ColumnHeader>
                        <Table.ColumnHeader cursor="pointer" onClick={() => handleSort("topic")}>
                            <Box display="flex" alignItems="center" justifyContent="space-between" fontWeight={400}>
                                <Text>Тема </Text>
                                <Icon><img src={filterIcon} alt="filter icon" /></Icon>
                            </Box>
                        </Table.ColumnHeader>
                        <Table.ColumnHeader cursor="pointer" onClick={() => handleSort("category")}>
                            <Box display="flex" alignItems="center" justifyContent="space-between" fontWeight={400}>
                                <Text>Категория </Text>
                                <Icon><img src={filterIcon} alt="filter icon" /></Icon>
                            </Box>
                        </Table.ColumnHeader>
                        <Table.ColumnHeader cursor="pointer" onClick={() => handleSort("technician")}>
                            <Box display="flex" alignItems="center" justifyContent="space-between" fontWeight={400}>
                                <Text>Техник </Text>
                                <Icon><img src={filterIcon} alt="filter icon" /></Icon>
                            </Box>
                        </Table.ColumnHeader>
                        <Table.ColumnHeader cursor="pointer" onClick={() => handleSort("reaction")}>
                            <Box display="flex" alignItems="center" justifyContent="space-between" fontWeight={400}>
                                <Text>Реакция </Text>
                                <Icon><img src={filterIcon} alt="filter icon" /></Icon>
                            </Box>
                        </Table.ColumnHeader>
                        <Table.ColumnHeader cursor="pointer" onClick={() => handleSort("solution")}>
                            <Box display="flex" alignItems="center" justifyContent="space-between" fontWeight={400}>
                                <Text>Решение </Text>
                                <Icon><img src={filterIcon} alt="filter icon" /></Icon>
                            </Box>
                        </Table.ColumnHeader>
                        <Table.ColumnHeader borderRadius="0 8px 0 0" cursor="pointer" onClick={() => handleSort("status")}>
                            <Box display="flex" alignItems="center" justifyContent="space-between" fontWeight={400}>
                                <Text>Статус </Text>
                                <Icon><img src={filterIcon} alt="filter icon" /></Icon>
                            </Box>
                        </Table.ColumnHeader>
                    </Table.Row>
                </Table.Header>
                <Table.Body>
                    {sortedRows.map((row, index) => {

                        const statusColors = getStatusColor(row.status)
                        const priorityIcon = getPriorityColor(row.priority)
                        const isLast = index === sortedRows.length - 1

                        return (
                            <Table.Row
                                key={row.id}
                                borderBottomWidth={isLast ? "0" : "1px"}
                                borderBottomColor="#e1e4ea"
                                lineHeight="171%"
                                css={{
                                    "& > td": {
                                        padding: "8px 10px",
                                        lineHeight: "171%",
                                    },
                                }}
                            >
                                <Table.Cell>{row.number || '—'}</Table.Cell>
                                <Table.Cell>
                                    <Flex gap="10px" alignItems="center">
                                        <Badge fontWeight="600">{row.pharmacyCode || '—'}
                                        </Badge>
                                        <Text>
                                            {row.pharmacyAddress}
                                        </Text>
                                    </Flex>

                                </Table.Cell>
                                <Table.Cell>
                                    <Flex alignItems="center" gap="6px">
                                        <Text>{row.createdDate} </Text>
                                        <Text color="#1c1c1c" opacity="0.3">{row.createdTime}</Text>
                                    </Flex>
                                </Table.Cell>
                                <Table.Cell>
                                    <Flex alignItems="center" gap="6px">
                                        <Box>
                                            <img src={priorityIcon.icon} />
                                        </Box>
                                        <Text color="#1c1c1c" opacity="0.3">
                                            {row.priority}
                                        </Text>
                                    </Flex>
                                </Table.Cell>
                                <Table.Cell>{row.topic || '—'}</Table.Cell>
                                <Table.Cell>{row.category || '—'}</Table.Cell>
                                <Table.Cell>{row.technician || '—'}</Table.Cell>
                                <Table.Cell color={row.solutionTime ? "#0e7411" : "#1c1c1c"}>
                                    <Flex alignItems="center" gap="4px">
                                        {row.solutionTime ? <Box><img src={readyIcon}></img></Box> : <Box><img src={timeIcon}></img></Box>}
                                        {row.reactionTime || '—'}
                                    </Flex>
                                </Table.Cell>
                                <Table.Cell color="#0e7411">
                                    <Flex alignItems="center" gap="4px">
                                        {row.solutionTime && <Box><img src={readyIcon}></img></Box>}
                                        {row.solutionTime || '—'}
                                    </Flex>

                                </Table.Cell>
                                <Table.Cell><Badge color="#1c1c1c" borderRadius="4px" padding="2px 6px" lineHeight="143%" bg={statusColors.bg}>{row.status}</Badge></Table.Cell>
                            </Table.Row>
                        )
                    })}
                </Table.Body>
            </Table.Root>
        </Box>
    )
}

export default OrderTableDesktop