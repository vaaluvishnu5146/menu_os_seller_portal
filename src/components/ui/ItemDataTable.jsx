import { Table } from "@chakra-ui/react";
import ItemDataTableMenu from "./ItemDataTableMenu";

export default function ItemDataTable({ data = [] }) {
  return (
    <Table.ScrollArea borderWidth="1px" rounded="md" height="auto">
      <Table.Root size="sm" stickyHeader>
        <Table.Header>
          <Table.Row bg="bg.subtle">
            <Table.ColumnHeader>Name</Table.ColumnHeader>
            <Table.ColumnHeader>Description</Table.ColumnHeader>
            <Table.ColumnHeader textAlign="end">Price</Table.ColumnHeader>
            <Table.ColumnHeader>Options</Table.ColumnHeader>
          </Table.Row>
        </Table.Header>

        <Table.Body>
          {data.map((item) => (
            <Table.Row key={item._id}>
              <Table.Cell>{item.item_name}</Table.Cell>
              <Table.Cell>{item.item_description}</Table.Cell>
              <Table.Cell textAlign="end">{item.item_price}</Table.Cell>
              <Table.Cell>
                <ItemDataTableMenu id={item._id} />
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </Table.ScrollArea>
  );
}
