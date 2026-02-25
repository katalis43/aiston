import { Box, Button, Flex, Icon, Separator } from "@chakra-ui/react"
import filterIcon from "@/assets/filterIcon.svg"
import { useFilter } from "@/context/FilterContext"

const statuses = [
    "Новая",
    "Отклонены",
    "На рассмотрении",
    "В работе",
    "Ожидают запчасти",
    "Готово",
    "Закрыто",
    "Все статусы",
]

const FilterBlock = () => {
    const { activeStatus, setActiveStatus } = useFilter()

    return (
        <Box>
            <Flex
                align="center"
                pb={{ base: "0", md: "21px" }}
                pt={{ base: "21px", md: 0 }}
            >
                <Flex
                    gap="10px"
                    flexWrap="nowrap"
                    overflowX="auto"
                >
                    {statuses.map((status) => {
                        const isActive = activeStatus === status
                        return (
                            <Button
                                key={status}
                                borderRadius="4px"
                                p="8px 17px"
                                h="32px"
                                fontSize="16px"
                                fontWeight="normal"
                                height="40px"
                                bg={isActive ? "black" : "#f1f1f1"}
                                color={isActive ? "white" : "black"}
                                border="none"
                                _hover={{ bg: isActive ? "black" : "#e2e2e2" }}
                                onClick={() => setActiveStatus(status)}
                            >
                                {status}
                            </Button>
                        )
                    })}
                    <Separator orientation="vertical" size="md" mx="14px" borderColor="#d9e1ec" />
                    <Flex gap="10px">
                        <Button
                            borderRadius="4px"
                            p="8px 17px"
                            h="32px"
                            fontSize="16px"
                            fontWeight="normal"
                            height="40px"
                            bg={"#f1f1f1"}
                            color={"black"}
                            border="none"
                            _hover={{ bg: "#e2e2e2" }}
                        >
                            <Icon>
                                <img src={filterIcon} />
                            </Icon>
                            Показать только мои
                        </Button>
                    </Flex>
                </Flex>


            </Flex>
            <Separator display={{ base: "none", md: "block" }} orientation="horizontal" size="sm" borderColor="#d9e1ec" />
        </Box>
    )
}

export default FilterBlock