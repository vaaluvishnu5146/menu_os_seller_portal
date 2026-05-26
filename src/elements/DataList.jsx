import { Box, DataList, Heading } from "@chakra-ui/react";

export default function DataListComponent({ data = [] }) {
  return (
    <Box>
      <Heading>List of Ordered Items</Heading>
      <DataList.Root orientation="horizontal" divideY="1px" maxW="md">
        {data.map((item) => (
          <DataList.Item key={item.item_name} pt="4">
            <DataList.ItemLabel>{item.item_name}</DataList.ItemLabel>
            <DataList.ItemValue>x {item.quantity}</DataList.ItemValue>
          </DataList.Item>
        ))}
      </DataList.Root>
    </Box>
  );
}
