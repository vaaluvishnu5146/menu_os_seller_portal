import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { Box, DataList, Heading, Textarea } from "@chakra-ui/react";
import { Container } from "@chakra-ui/react";
import { Button, Field, Fieldset, Input } from "@chakra-ui/react";
import { Checkbox } from "@chakra-ui/react";
import SelectComponent from "../../elements/SelectComponent";
import DataListComponent from "../../elements/DataList";

export default function UpdateOrder() {
  const { orderId } = useParams();
  const [item, setItem] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (orderId) {
      fetch(`http://localhost:3000/order/v1/${orderId}`)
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
  }, [orderId]);

  function handleSubmit(e) {
    const updatedData = {
      ...item,
    };
    delete updatedData._id;
    fetch(`http://localhost:3000/items/v1/update/${orderId}`, {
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
      <Heading margin={"50px 0px"}>Update Order</Heading>
      {item && (
        <Box bg={"bg.subtle"} w={"100%"} h={"500px"} p={"50px"}>
          <Fieldset.Root size="lg" maxW="md">
            <Fieldset.Content>
              <SelectComponent value={item.status} />
              <Field.Root readOnly>
                <Field.Label>Order Table Number</Field.Label>
                <Input
                  name="table_number"
                  type="text"
                  value={item.table_number}
                />
              </Field.Root>

              <DataListComponent data={item.items} />

              <Field.Root readOnly>
                <Field.Label>Order Bill Value</Field.Label>
                <Input
                  name="total_bill_value"
                  type="number"
                  value={item.total_bill_value}
                />
              </Field.Root>

              <Field.Root readOnly>
                <Field.Label>Order Note</Field.Label>
                <Textarea name="note" type="text" value={item.note} />
              </Field.Root>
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
