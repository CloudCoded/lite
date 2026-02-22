import { Formik } from "formik";
import React, { useEffect, useState } from "react";
import { SelectField } from "../../Form/SelectField";
import { GoPlus } from "react-icons/go";
import { TbArrowsLeftRight } from "react-icons/tb";
import { FaMinus } from "react-icons/fa";
import style from "./Split.module.scss";
import { useDispatch } from "react-redux";
import { labList } from "../../../redux/orders/actions/orders.actions";
import { Form } from "react-bootstrap";
import { v4 as uuidv4 } from "uuid";
import { TextField } from "@mui/material";

const SplitStockBank = (props) => {
  const [lab, setLabDropDown] = useState();

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(labList()).then((response) => {
      let options = response.data
        .sort((a, b) => a.label - b.label)
        .map((vendor) => ({
          label: `${vendor.Name} (${vendor.State}-${vendor.City})`,
          value: vendor.Hospital_ID,
        }));
      setLabDropDown(options);
    });
  }, [dispatch]);

  const [split, setSplit] = useState([
    { id: uuidv4(), qty1: "", qty2: "", vendor: "" },
  ]);

  const handleChangeInput = (id, event) => {
    const newInputFields = split.map((i) => {
      if (id === i.id) {
        i[event.target.name] = event.target.value;
      }
      return i;
    });

    setSplit(newInputFields);
  };

  // const handleAdd = () => {
  //   setSplit([...split, { id: uuidv4(), qty1: "", qty2: "", vendor: "" }]);
  // };

  const items = [...split];
  const handleRemove = (id) => {
    if (items.length > 1) {
      items.splice(
        items.findIndex((value) => value.id === id),
        1
      );
      setSplit(items);
    } else {
      return null;
    }
  };

  // const handleSubmit = () => {
  //   console.log("values:::", split);
  // };

  let neworder;
  if (localStorage.getItem("newOrder"))
    neworder = JSON.parse(localStorage.getItem("newOrder"));

  const colors = () => {
    if (neworder?.title === "BLOOD") return "#B70303";
    if (neworder?.title === "OXYGEN") return "#0779F7";
    if (neworder?.title === "STOCKBANK") return "#066304";
    return "#DA621B";
  };

  // const badgeColor = () => {
  //   if (neworder?.title === "BLOOD") return "#FDE0E0";
  //   if (neworder?.title === "OXYGEN") return "#E0EFFD";
  //   return "#F0FDE0";
  // };

  let copy = neworder?.products;

  // const [dupl, setDupl] = useState([{ id: copy?.id, qty2: "" }]);

  const reduceAndDuplicate = (id) => {
    const index = copy.findIndex((v) => v.id === id);
    const cloneData = copy.filter((v) => v.id === id)[0];

    const newQtyForCloneData = { ...cloneData, qty: 1 };
    const itemToUpdate = copy.find((i) => i.id === id);
    const updateQty = { ...itemToUpdate, qty: itemToUpdate?.qty - 1 };

    copy.splice(index, 1, updateQty);
    copy.splice(index + 1, 0, newQtyForCloneData);

    // setDupl([...dupl, { id: copy?.id, qty2: "" }]);
    console.log(copy);
  };

  // const increaseQty = (index) => {
  //   const itemToIncrease = copy[index];
  //   const increase = { ...itemToIncrease, qty: itemToIncrease.qty + 1 };

  //   copy.splice(index, 1, increase);

  //   let done = false;
  //   copy.forEach((v, i) => {
  //     if (itemToIncrease.id === v.id) {
  //       if (!done && i !== index) {
  //         copy.splice(i, 1, { ...v, qty: v.qty - 1 });
  //         done = true;
  //       }
  //     }
  //   });
  // };

  return (
    <>
      {copy?.map((sp) => (
        <Formik
          initialValues={{
            rider: "",
            vendor: "",
            split: "",
          }}
          onSubmit={(values) => {
            console.log("values::", values);
            handleRemove();
          }}
        >
          {({
            handleChange,
            handleSubmit,
            isSubmitting,
            values,
            setFieldValue,
            handleBlur,
            errors,
            touched,
          }) => (
            <Form>
              <div className={style.mainContainer} key={sp.id}>
                <>
                  {items.length > 1 && (
                    <div onClick={() => handleRemove(sp.id)}>
                      <FaMinus
                        size={25}
                        color={colors()}
                        style={{ cursor: "pointer", marginRight: "5px" }}
                      />
                    </div>
                  )}
                  <div onClick={() => reduceAndDuplicate(sp.id)}>
                    <GoPlus
                      size={30}
                      color={colors()}
                      style={{ cursor: "pointer" }}
                    />
                  </div>
                  <div className={style.container}>
                    <div className={style.innerContainer}>
                      <div className={`${style.formInput} shadow-none`}>
                        {sp.name}
                      </div>

                      <TbArrowsLeftRight size={30} color={colors()} />
                      <div className={`${style.formInput} shadow-none`}>
                        <SelectField
                          className={style.input}
                          name="vendor"
                          options={lab}
                          //   value={sp.rider.value}
                          placeholder="Find Vendor"
                        />
                      </div>
                      <div>
                        <TextField
                          name="qty1"
                          label="Assign Quantity"
                          size="small"
                          type="number"
                          //   value={sp.qty1}
                          onChange={(event) => handleChangeInput(sp.id, event)}
                        />
                      </div>
                    </div>
                  </div>
                </>

                <div className="d-flex justify-content-end align-items-center me-5 mb-3">
                  <button
                    className={style.button}
                    type="submit"
                    onClick={handleSubmit}
                    style={{ border: `1px solid ${colors()}`, color: colors() }}
                  >
                    Process
                  </button>
                </div>
              </div>
            </Form>
          )}
        </Formik>
      ))}
    </>
  );
};

export default SplitStockBank;
