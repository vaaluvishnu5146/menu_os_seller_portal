import { Button, Menu, Portal } from "@chakra-ui/react";
import { HiCog } from "react-icons/hi";
import { useNavigate } from "react-router";

export default function OrderDataTableMenu({ id = "" }) {
  const navigate = useNavigate();

  return (
    <Menu.Root>
      <Menu.Trigger asChild>
        <Button variant="outline" size="sm">
          <HiCog />
        </Button>
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content>
            <Menu.Item value="update" onClick={() => navigate(`/order/${id}`)}>
              Update
            </Menu.Item>
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
}
