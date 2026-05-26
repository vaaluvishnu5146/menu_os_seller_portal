import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { Box, Heading, Textarea } from "@chakra-ui/react";
import { Container } from "@chakra-ui/react";
import { Button, Field, Fieldset, Input } from "@chakra-ui/react";
import { Checkbox } from "@chakra-ui/react";

export default function UpdateItem() {
  const { itemId } = useParams();
  const [item, setItem] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (itemId) {
      fetch(`http://localhost:3000/items/v1/${itemId}`)
        .then((response) => response.json())
        .then((result) => {
          if (result.success) {
            setItem(result.data);
          } else {
            alert(result.message);
          }
        })
        .catch((error) => console.log(error));
    }
  }, [itemId]);

  function handleInputChange(e) {
    if (e) {
      const itemCopy = {
        ...item,
      };

      itemCopy[e.target.name] = e.target.value;

      setItem(itemCopy);
    }
  }

  function handleCheckBoxChange(e) {
    if (e) {
      const itemCopy = {
        ...item,
      };

      itemCopy[e.target.name] = e.target.checked;

      setItem(itemCopy);
    }
  }

  function handleSubmit(e) {
    const updatedData = {
      ...item,
    };
    delete updatedData._id;
    fetch(`http://localhost:3000/items/v1/update/${itemId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedData),
    })
      .then((response) => response.json())
      .then((res) => {
        if (res) navigate("/items");
      })
      .catch((error) => {
        console.log(error);
        navigate("/items");
      });
  }

  return (
    <Container>
      <Heading margin={"50px 0px"}>Update Item</Heading>
      {item && (
        <Box bg={"bg.subtle"} w={"100%"} h={"500px"} p={"50px"}>
          <Fieldset.Root size="lg" maxW="md">
            <Fieldset.Content>
              <Field.Root>
                <Field.Label>Item Name</Field.Label>
                <Input
                  name="item_name"
                  type="text"
                  value={item.item_name}
                  onChange={handleInputChange}
                />
              </Field.Root>

              <Field.Root>
                <Field.Label>Item Description</Field.Label>
                <Textarea
                  name="item_description"
                  type="text"
                  value={item.item_description}
                  onChange={handleInputChange}
                />
              </Field.Root>

              <Field.Root>
                <Field.Label>Item Price</Field.Label>
                <Input
                  name="item_price"
                  type="number"
                  value={item.item_price}
                  onChange={handleInputChange}
                />
              </Field.Root>

              <Checkbox.Root
                checked={item.is_veg}
                name="is_veg"
                onChange={handleCheckBoxChange}
              >
                <Checkbox.HiddenInput />
                <Checkbox.Control _checked={true} />
                <Checkbox.Label>Veg</Checkbox.Label>
              </Checkbox.Root>

              <Checkbox.Root
                checked={item.is_active}
                name="is_active"
                onChange={handleCheckBoxChange}
              >
                <Checkbox.HiddenInput />
                <Checkbox.Control />
                <Checkbox.Label>Active / In-Active</Checkbox.Label>
              </Checkbox.Root>

              <Checkbox.Root
                checked={item.is_deleted}
                name="is_deleted"
                onChange={handleCheckBoxChange}
              >
                <Checkbox.HiddenInput />
                <Checkbox.Control />
                <Checkbox.Label>Deleted</Checkbox.Label>
              </Checkbox.Root>
            </Fieldset.Content>

            <Button type="submit" alignSelf="flex-start" onClick={handleSubmit}>
              Submit
            </Button>
          </Fieldset.Root>
        </Box>
      )}
    </Container>
  );
}
