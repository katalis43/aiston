import { useState } from "react";
import { Box, Button, Checkbox, CloseButton, createListCollection, Dialog, Field, FileUpload, Flex, Icon, Portal, Select, Stack, Text, Textarea } from "@chakra-ui/react";
import plusIcon from "@/assets/plusIcon.svg"
import priorityCritical from "@/assets/tableIcon/priorityTable/crit.svg"
import priorityHigh from "@/assets/tableIcon/priorityTable/high.svg"
import priorityMedium from "@/assets/tableIcon/priorityTable/medium.svg"
import priorityLow from "@/assets/tableIcon/priorityTable/low.svg"
import imgIcon from "@/assets/imgIcon.svg"
import backIcon from "@/assets/arrowBack.svg"

type PriorityItem = {
    label: string;
    description: string;
    value: string;
    icon: string;
};

const pharmacies = createListCollection({
    items: [
        { label: "Геленджик Островского 7", value: "065" },
        { label: "Кореновск Красная 108", value: "150" },
    ],
})

const categories = createListCollection({
    items: [
        { label: "Кассы", value: "1" },
        { label: "Холодильники", value: "2" },
    ],
})

const priority = createListCollection<PriorityItem>({
    items: [
        { label: "Критич.", description: "влияет на эффективность, стопорит", value: "critical", icon: priorityCritical },
        { label: "Высокий", description: "влияет на эффективность", value: "high", icon: priorityHigh },
        { label: "Средний", description: "влияет на эффективность, но не стопорит", value: "medium", icon: priorityMedium },
        { label: "Низкий", description: "не влияет на эффективность, но не стопорит", value: "low", icon: priorityLow },
    ],
});


export const CreateOrderModal = () => {
    const [open, setOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState<PriorityItem | undefined>(undefined);
    const [pharmacy, setPharmacy] = useState<string>("");
    const [category, setCategory] = useState<string>("");
    const [warrantyCase, setWarrantyCase] = useState(false);
    const [topicTitle, setTopicTitle] = useState("");
    const [description, setDescription] = useState("");

    const handleCreateOrder = () => {
        const formData = {
            pharmacy,
            category,
            warrantyCase,
            topicTitle,
            priority: selectedItem || null,
            description,
            timestamp: new Date().toISOString(),
        };

        console.log("📋 Данные заявки:", formData);

        // Закрываем модалку
        setOpen(false);

        // Очищаем форму
        setPharmacy("");
        setCategory("");
        setWarrantyCase(false);
        setTopicTitle("");
        setSelectedItem(undefined);
        setDescription("");
    };

    return (<>
        <Dialog.Root open={open} onOpenChange={(e) => setOpen(e.open)}>
            <Dialog.Trigger asChild>
                <Button fontSize="16px" gap="10px">
                    <Icon><img src={plusIcon} /></Icon>
                    Создать новую заявка
                </Button>
            </Dialog.Trigger>
            <Portal  >
                <Dialog.Backdrop />
                <Dialog.Positioner  >
                    <Dialog.Content maxWidth="1007px" width="100%" p={{ base: "16px", md: "36px" }} >
                        <Dialog.Header p="0 0 32px 0">
                            <Dialog.ActionTrigger asChild>
                                <Box display="flex" gap="10px">
                                    <Icon display={{ base: "block", md: "none" }}><img src={backIcon} /></Icon>
                                    <Dialog.Title textWrap="nowrap" width="100%" fontSize="24px">Создание заявки</Dialog.Title>
                                </Box>
                            </Dialog.ActionTrigger>
                        </Dialog.Header>
                        <Dialog.Body p={0}>
                            <Flex flexDirection={{ base: "column", md: "row" }} justifyContent={{ base: "center", md: "space-between" }} gap={{ base: "35px", md: "32px" }}>
                                <Stack maxWidth={{ base: "100%", md: "50%" }} width="100%">
                                    <Select.Root collection={pharmacies} onValueChange={(e) => setPharmacy(e.value[0] || "")}>
                                        <Select.HiddenSelect />
                                        <Select.Label fontSize="12px" fontWeight="normal">Аптека</Select.Label>
                                        <Select.Control >
                                            <Select.Trigger height="48px" borderRadius="8px">
                                                <Select.ValueText _placeholder={{ color: "#B0B0B0" }} placeholder="Выберите аптеку от которой исходит заявка" />
                                            </Select.Trigger>
                                            <Select.IndicatorGroup>
                                                <Select.Indicator />
                                            </Select.IndicatorGroup>
                                        </Select.Control>
                                        <Portal>
                                            <Select.Positioner>
                                                <Select.Content>
                                                    {pharmacies.items.map((pharmacy) => (
                                                        <Select.Item item={pharmacy} key={pharmacy.value}>
                                                            {pharmacy.label}
                                                            <Select.ItemIndicator />
                                                        </Select.Item>
                                                    ))}
                                                </Select.Content>
                                            </Select.Positioner>
                                        </Portal>
                                    </Select.Root>

                                    <Select.Root collection={categories } mt={{ base: "24px", md: "46px" }} onValueChange={(e) => setCategory(e.value[0] || "")}>
                                        <Select.HiddenSelect />
                                        <Select.Label fontSize="12px" fontWeight="normal">Катагория заявки</Select.Label>
                                        <Select.Control>
                                            <Select.Trigger height="48px" borderRadius="8px">
                                                <Select.ValueText _placeholder={{ color: "#B0B0B0" }} placeholder="Холодильники, кондиционеры или другое" />
                                            </Select.Trigger>
                                            <Select.IndicatorGroup>
                                                <Select.Indicator />
                                            </Select.IndicatorGroup>
                                        </Select.Control>
                                        <Portal>
                                            <Select.Positioner>
                                                <Select.Content>
                                                    {categories.items.map((category) => (
                                                        <Select.Item item={category} key={category.value}>
                                                            {category.label}
                                                            <Select.ItemIndicator />
                                                        </Select.Item>
                                                    ))}
                                                </Select.Content>
                                            </Select.Positioner>
                                        </Portal>
                                    </Select.Root>

                                    <Checkbox.Root checked={warrantyCase} onCheckedChange={(e) => setWarrantyCase(e.checked === true)} pt="10px">
                                        <Checkbox.HiddenInput />
                                        <Checkbox.Control borderRadius="5px" />
                                        <Checkbox.Label fontSize="12px" fontWeight="normal" >Гарантийный случай?</Checkbox.Label>
                                    </Checkbox.Root>
                                </Stack>

                                <Stack maxWidth={{ base: "100%", md: "50%" }} width="100%" gap="24px">
                                    <Field.Root>
                                        <Field.Label fontSize="12px" fontWeight="normal">Тема заявки</Field.Label>
                                        <Textarea
                                            value={topicTitle}
                                            onChange={(e) => setTopicTitle(e.target.value)}
                                            height="70px"
                                            borderRadius="8px"
                                            _placeholder={{
                                                whiteSpace: 'wrap',
                                                alignItems: 'flex-start',
                                                color: "#B0B0B0"
                                            }}
                                            placeholder={`Дайте заявке краткое название: например,сломался холодильник или не работает кондиционер`}
                                        />
                                    </Field.Root>

                                    <Select.Root
                                        collection={priority}
                                        value={selectedItem ? [selectedItem.value] : []}
                                        onValueChange={(e) => {
                                            const selectedItem = priority.items.find(item => item.value === e.value[0]);
                                            setSelectedItem(selectedItem);
                                        }}
                                    >
                                        <Select.HiddenSelect />
                                        <Select.Label fontSize="12px" fontWeight="normal">Приоритет</Select.Label>
                                        <Select.Control>
                                            <Select.Trigger height="48px" borderRadius="8px">
                                                {selectedItem ? (
                                                    <Flex align="center" gap={2}>
                                                        <img src={selectedItem.icon} alt="" />
                                                        <Text fontSize="12px">{selectedItem.label}:</Text>
                                                        <Text fontSize="12px" color=" #b0b0b0" >{selectedItem.description}</Text>
                                                    </Flex>
                                                ) : (
                                                    <Select.ValueText color="#B0B0B0" placeholder="Какой приоритет задачи" />
                                                )}
                                            </Select.Trigger>
                                            <Select.IndicatorGroup>
                                                <Select.Indicator />
                                            </Select.IndicatorGroup>
                                        </Select.Control>
                                        <Portal>
                                            <Select.Positioner>
                                                <Select.Content>
                                                    {priority.items.map((item) => (
                                                        <Select.Item item={item} key={item.value}>
                                                            <Flex align="center" gap={2}>
                                                                <img src={item.icon} alt="" />
                                                                <Text>{item.label}</Text>
                                                            </Flex>
                                                            <Select.ItemIndicator />
                                                        </Select.Item>
                                                    ))}
                                                </Select.Content>
                                            </Select.Positioner>
                                        </Portal>
                                    </Select.Root>

                                    <Field.Root>
                                        <Field.Label fontSize="12px" fontWeight="normal">Описание проблемы</Field.Label>
                                        <Textarea
                                            value={description}
                                            onChange={(e) => setDescription(e.target.value)}
                                            borderRadius="8px"
                                            height="164px"
                                            _placeholder={{
                                                whiteSpace: 'pre-wrap',
                                                alignItems: 'flex-start',
                                                color: "#B0B0B0",
                                            }}
                                            placeholder={`Кратко опишите проблему:

• что случилось?
• дата и время произошедшего?
• сколько длится проблема?
• насколько она влияет на вашу работу?`}
                                        />

                                    </Field.Root>

                                    <FileUpload.Root display={{ base: "none", md: "block" }} alignItems="stretch" maxFiles={10} >
                                        <FileUpload.HiddenInput />
                                        <FileUpload.Label fontSize="12px" fontWeight="normal">Прикрепить файлы</FileUpload.Label>
                                        <FileUpload.Dropzone borderRadius="14px" minHeight="100px" gap="8px">
                                            <FileUpload.DropzoneContent >
                                                <Box>Выберите или перетащите фото или файл</Box>
                                            </FileUpload.DropzoneContent>
                                            <Icon >
                                                <Box><img src={imgIcon} alt="Upload icon" /></Box>
                                            </Icon>
                                        </FileUpload.Dropzone>
                                        <FileUpload.List />
                                    </FileUpload.Root>


                                </Stack>


                            </Flex>

                        </Dialog.Body>

                        <Dialog.Footer display={{ base: "none", md: "flex" }} justifyContent="flex-start" gap="17px" p={{ base: "24px 0 0 0", md: "0" }}>
                            <Button borderRadius="5px" onClick={handleCreateOrder}>Создать заявку</Button>
                            <Dialog.ActionTrigger asChild>
                                <Button border="1px solid #1c1c1c" borderRadius="5px" variant="outline">Отмена</Button>
                            </Dialog.ActionTrigger>
                        </Dialog.Footer>

                        <Dialog.Footer display={{ base: "flex", md: "none" }} flexDir="column" position="fixed" bottom="0" left="0" right="0" bg="white">
                            <FileUpload.Root>
                                <FileUpload.HiddenInput />
                                <FileUpload.Trigger asChild>
                                    <Button alignItems="center" variant="outline" width="100%" color="black" bg="#f1f1f1" borderRadius="4px" >
                                        <Text fontSize="24px">+</Text>
                                        <Text fontSize="16px">Прикрепить файлы</Text>
                                    </Button>
                                </FileUpload.Trigger>
                                <FileUpload.List />
                            </FileUpload.Root>
                            <Button borderRadius="5px" width="100%" color="white" bg="#1c1c1c" opacity="0.5" fontSize="16px" onClick={handleCreateOrder}>Создать заявку</Button>
                        </Dialog.Footer>

                        <Dialog.CloseTrigger asChild display={{ base: "none", md: "block" }}>
                            <CloseButton size="sm" />
                        </Dialog.CloseTrigger>
                    </Dialog.Content>
                </Dialog.Positioner>

            </Portal>
        </Dialog.Root>

    </>)
}