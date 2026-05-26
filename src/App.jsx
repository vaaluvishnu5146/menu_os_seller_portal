import { useState } from "react";
import Header from "./components/ui/Header";
import { Routes, Route } from "react-router";
import ListItems from "./pages/item/ListItems";
import CreateItem from "./pages/item/CreateItem";
import UpdateItem from "./pages/item/UpdateItem";
import ListOrders from "./pages/order/ListOrders";
import UpdateOrder from "./pages/order/UpdateOrder";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/items" Component={ListItems} />
        <Route path="/item/create" Component={CreateItem} />
        <Route path="/item/update/:itemId" Component={UpdateItem} />
        <Route path="/orders" Component={ListOrders} />
        <Route path="/order/:orderId" Component={UpdateOrder} />
      </Routes>
    </>
  );
}

export default App;
