
import { Box, useBreakpointValue } from "@chakra-ui/react"
import OrderTableDesktop from "./OrderTableDesktop/indext"
import OrderTableMobile from "./OrderTableMobile"
import { useFilter } from "@/context/FilterContext"
import { orderTableMockData } from "@/mocs/mockData"




const OrderTable = () => {
    const isMobile = useBreakpointValue({
        base: true,
        sm: true,
        md: true,
        lg: true,
        xl: false
    });
    const { activeStatus } = useFilter()

    // Фильтруем данные по статусу
    const filteredRows = activeStatus === "Все статусы"
        ? orderTableMockData
        : orderTableMockData.filter(row => row.status === activeStatus)

    return (
        <Box py={{ base: "16px", md: "31px" }}>
            {isMobile ? <OrderTableMobile rows={filteredRows} /> : <OrderTableDesktop rows={filteredRows} />}
        </Box>
    )
}

export default OrderTable
