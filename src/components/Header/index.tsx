import { Avatar, Badge, Box, Button, Flex, Icon, Menu, Portal, Text } from "@chakra-ui/react"

import exitIcon from '@/assets/exitIcon.svg';
import avatar from "@/assets/avatar.svg"

const Header = () => {

    return (

        <Box
            as="header"
            borderBottomWidth="1px"
            borderColor="#d9e1ec"
        >
            <Flex
                py={{ base: "16px", md: "31 px" }}
                align="center"
                justify="space-between"
            >
                <Box>
                    <Flex
                        align="center"
                        display={{ base: "none", md: "flex" }}
                        css={{
                            '& button': {
                                fontSize: "16px",
                                fontWeight: "normal",
                                lineHeight: "150%",
                                p: 0,
                                color: "#b0b0b0",
                                '_hover': { color: "black" }
                            }
                        }}
                    >
                        <Flex as="nav" align="center" gap="14px">
                            <Box width="100px">{/* Возможно тут лого*/}</Box>
                            <Button variant="plain" css={{ color: "black !important" }}>Заявки</Button>
                            <Button variant="plain">Отчеты</Button>
                        </Flex>

                        <Button ml="35px" variant="plain" >
                            Справочники
                        </Button>

                        <Box
                            ml="4px"
                            as="span"
                            borderLeft="4px solid transparent"
                            borderRight="4px solid transparent"
                            borderTop="5px solid currentColor"
                            opacity="0.7"
                        />
                    </Flex>
                    <Box display={{ base: "flex", md: "none" }}>
                        <Menu.Root>
                            <Menu.Trigger asChild>
                                <Button variant="plain" size="sm" fontSize="20px" p={0}>
                                    Заявки
                                    <Box
                                        ml="4px"
                                        as="span"
                                        borderLeft="4px solid transparent"
                                        borderRight="4px solid transparent"
                                        borderTop="5px solid currentColor"
                                        opacity="0.7"
                                    />
                                </Button>

                            </Menu.Trigger>
                            <Portal>
                                <Menu.Positioner>
                                    <Menu.Content>
                                        <Menu.Item value="new-file">Отчеты</Menu.Item>
                                        <Menu.Item value="new-file">Справочники</Menu.Item>
                                    </Menu.Content>
                                </Menu.Positioner>
                            </Portal>
                        </Menu.Root>
                    </Box>

                </Box>


                <Flex align="center" gap="27px">
                    <Box position="relative" cursor="button" >
                        <Avatar.Root width="36px" height="36px" transition="0.3s" _hover={{ scale: "1.1" }}>
                            <Avatar.Image src={avatar} />
                            <Avatar.Fallback name="Aiston Avatar" />
                        </Avatar.Root>
                        <Badge
                            position="absolute"
                            right="-4px"
                            bottom="-4px"
                            borderRadius="full"
                            w="20px"
                            h="20px"
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            bg="#b93c3c"
                            color="white"
                            fontWeight="600"
                            fontSize="13px"
                            p="0"
                        >
                            2
                        </Badge>
                    </Box>
                    <Button
                        display={{ base: "none", md: "flex" }}
                        variant="outline"
                        bgColor=" #f1f1f1"
                        borderRadius="4px"
                        border="1px solid #d9e1ec"
                        fontSize="16px"
                        fontWeight="normal"
                        gap="4px"
                        padding="8px 20px"
                        _hover={{ bgColor: "#d5d5d5" }}
                    >
                        <Icon >
                            <img src={exitIcon} alt="Выйти" />
                        </Icon>
                        <Text>Выйти</Text>
                    </Button>
                </Flex>
            </Flex>
        </Box >
    )
}

export default Header