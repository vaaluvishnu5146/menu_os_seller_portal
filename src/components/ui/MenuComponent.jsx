import { Button, Menu, Portal } from "@chakra-ui/react";
import { useNavigate } from "react-router";

export default function MenuComponent({ title = "", links = [] }) {
  const navigate = useNavigate();
  return (
    <Menu.Root>
      <Menu.Trigger asChild>
        <Button variant="subtle" size="sm">
          {title}
        </Button>
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content>
            {links.map((e, i) => (
              <Menu.Item
                value={`${e.title}-${i}`}
                onClick={() => navigate(e.path)}
                key={`${e.title}-${i}`}
              >
                {e.title}
              </Menu.Item>
            ))}
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
}
