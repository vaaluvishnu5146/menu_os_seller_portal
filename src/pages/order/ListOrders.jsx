import React, { useEffect, useState } from "react";
import ItemDataTable from "../../components/ui/ItemDataTable";
import { Heading } from "@chakra-ui/react";
import { Container } from "@chakra-ui/react";
import OrderDataTable from "../../components/ui/OrderDataTable";

export default function ListOrders() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/order/v1/", { method: "POST" })
      .then((response) => response.json())
      .then((result) => setItems(result.data))
      .catch((error) => console.log(error));
  }, []);

  return (
    <Container>
      <Heading margin={"50px 0px"}>List all items</Heading>
      <OrderDataTable data={items} />
    </Container>
  );
}
