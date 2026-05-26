import { Table } from "@chakra-ui/react";
import OrderDataTableMenu from "./OrderDataTableMenu";

export default function OrderDataTable({ data = [] }) {
  return (
    <Table.ScrollArea borderWidth="1px" rounded="md" height="auto">
      <Table.Root size="sm" stickyHeader>
        <Table.Header>
          <Table.Row bg="bg.subtle">
            <Table.ColumnHeader>Table No</Table.ColumnHeader>
            <Table.ColumnHeader>Order Status</Table.ColumnHeader>
            <Table.ColumnHeader>Order Items</Table.ColumnHeader>
            <Table.ColumnHeader>Note</Table.ColumnHeader>
            <Table.ColumnHeader textAlign="end">Order Price</Table.ColumnHeader>
            <Table.ColumnHeader>Options</Table.ColumnHeader>
          </Table.Row>
        </Table.Header>

        <Table.Body>
          {data.map((order) => (
            <Table.Row key={order._id}>
              <Table.Cell>{order.table_number}</Table.Cell>
              <Table.Cell>{order.status}</Table.Cell>
              <Table.Cell>{order.items.toString()}</Table.Cell>
              <Table.Cell>{order.note}</Table.Cell>
              <Table.Cell textAlign="end">{order.total_bill_value}</Table.Cell>
              <Table.Cell>
                <OrderDataTableMenu id={order._id} />
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </Table.ScrollArea>
  );
}
