import React from "react";
import { Box } from "@chakra-ui/react";
import MenuComponent from "./MenuComponent";

const Items_Link = [
  {
    title: "List Items",
    path: "/items",
  },
  {
    title: "Create Item",
    path: "/item/create",
  },
];

const Orders_Link = [
  {
    title: "List Orders",
    path: "/orders",
  },
  // {
  //   title: "Create Item",
  //   path: "/item/create",
  // },
  // {
  //   title: "Update Item",
  //   path: "/item/update",
  // },
];

export default function Header() {
  return (
    <Box bg="black" w="100%" p="4" color="white" display={"flex"}>
      <Box w="50%">Menu OS</Box>
      <Box w="50%" display={"flex"} gap={"10px"} justifyContent={"flex-end"}>
        <MenuComponent title="Items" links={Items_Link} />
        <MenuComponent title="Orders" links={Orders_Link} />
      </Box>
    </Box>
  );
}
