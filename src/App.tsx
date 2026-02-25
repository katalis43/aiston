import { Container } from '@chakra-ui/react'
import Header from './components/Header'
import OrderTable from './components/OrderTable'
import RequestsToolbar from './components/Toolbar'
import { FilterProvider } from './context/FilterContext'

function App() {

    return (
        <FilterProvider>
            <Container maxWidth="1920px" width="100vw" px={{ base: "17px", md: "40px" }}>
                <Header />
                <RequestsToolbar />
                <OrderTable />
            </Container>
        </FilterProvider>
    )
}

export default App
