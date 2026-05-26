import { Portal, Select, createListCollection } from "@chakra-ui/react";

export default function SelectComponent({ value = "" }) {
  return (
    <Select.Root collection={frameworks} size="sm" width="320px" value={value}>
      <Select.HiddenSelect />
      <Select.Label>Select Status</Select.Label>
      <Select.Control>
        <Select.Trigger>
          <Select.ValueText placeholder="Select framework" />
        </Select.Trigger>
        <Select.IndicatorGroup>
          <Select.Indicator />
        </Select.IndicatorGroup>
      </Select.Control>
      <Portal>
        <Select.Positioner>
          <Select.Content>
            {frameworks.items.map((status, i) => {
              return (
                <Select.Item item={status.value} key={status.value}>
                  {status.label}
                  <Select.ItemIndicator />
                </Select.Item>
              );
            })}
          </Select.Content>
        </Select.Positioner>
      </Portal>
    </Select.Root>
  );
}

const frameworks = createListCollection({
  items: [
    {
      label: "Pending",
      value: "pending",
    },
    {
      label: "Accepted",
      value: "accepted",
    },
    {
      label: "Delivered",
      value: "delivered",
    },
    {
      label: "Cancelled",
      value: "cancelled",
    },
  ],
});
