import { Button, Menu, Portal } from "@chakra-ui/react";
import { HiCog } from "react-icons/hi";
import { useNavigate } from "react-router";

export default function ItemDataTableMenu({ id = "" }) {
  const navigate = useNavigate();

  function handleDelete() {
    fetch(`http://localhost:3000/items/v1/delete/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ is_deleted: true }),
    })
      .then((response) => response.json())
      .then((res) => {
        console.log(res);
      })
      .catch((error) => {
        console.log(error);
      });
  }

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
            <Menu.Item
              value="update"
              onClick={() => navigate(`/item/update/${id}`)}
            >
              Update
            </Menu.Item>
            <Menu.Item
              value="delete"
              color="fg.error"
              _hover={{ bg: "bg.error", color: "fg.error" }}
              onClick={handleDelete}
            >
              Delete
            </Menu.Item>
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
}
