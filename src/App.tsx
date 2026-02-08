import Layout from "./components/layout/Layout.tsx";
import ShoppingList from "./components/shoppinglist/ShoppingList.tsx";
import {List} from "lucide-react";

function App() {


  return (
      <>
          <Layout>
          <ShoppingList/>
              <List />

          </Layout>
      </>
  )
}

export default App
