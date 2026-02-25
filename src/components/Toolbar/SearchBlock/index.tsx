import { Button, Flex, Icon, Input, InputGroup } from "@chakra-ui/react"

import pdfIcon from "@/assets/pdfIcon.svg"
import searchIcon from "@/assets/searchIcon.svg"
import searchIconBlack from "@/assets/search.svg"
import { CreateOrderModal as CreateOrderButton } from "../CreateOrderModal"



const SearchBlock = () => {
    return (<>
        <Flex
            display={{ base: "none", md: "flex" }}


            py={{ base: "16px", md: "21px" }}
            align="center"
            justify="space-between"
        >
            <Flex gap="13px" justifyContent="space-between" width="100%">
                <InputGroup startElement={<img src={searchIcon} />} >
                    <Input borderRadius="4px" placeholder="Поиск по номеру или теме заявки" color="#ababab" lineHeight="150%" />
                </InputGroup>
                <Button
                    variant="outline"
                    bgColor=" #f1f1f1"
                    borderRadius="4px"
                    border="1px solid #d9e1ec"
                    fontSize="16px"
                    fontWeight="normal"
                    gap="12px"
                    padding="8px 10px"
                    _hover={{ bgColor: "#d5d5d5" }}
                >
                    <Icon><img src={pdfIcon} /></Icon>
                    Экспорт
                </Button>


                <CreateOrderButton />

            </Flex>
        </Flex>
        <Flex display={{ base: "flex", md: "none" }} align="end" gap="10px" flexDir="column" position="fixed" bottom="30px" right="16px" >
            <Button p="12px 8px" border="2px solid #1c1c1c" bgColor="white" color="black" fontSize="16px" width="fit-content"><img src={searchIconBlack} alt="Поиск" />Поиск</Button>
            <CreateOrderButton />
        </Flex>
    </>)
}

export default SearchBlock