import { Formik } from "formik";
import React, { useEffect, useState } from "react";
import { SelectField } from "../../Form/SelectField";
import { GoPlus } from "react-icons/go";
import { TbArrowsLeftRight } from "react-icons/tb";
import { FaMinus } from "react-icons/fa";
import style from "./Split.module.scss";
import { useDispatch } from "react-redux";
import {
  dispatchList,
  labList,
} from "../../../redux/orders/actions/orders.actions";
import { Form } from "react-bootstrap";
import { v4 as uuidv4 } from "uuid";

const ProcessCardSplit = (props) => {
  const [riderDropdown, setRiderDropDown] = useState();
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

  useEffect(() => {
    dispatch(dispatchList()).then((response) => {
      let options = Object.keys(response.data)
        .sort((a, b) => a.label - b.label)
        .map((rider) => ({
          label: `${response.data[rider].dispatch_name} (${response.data[rider].State})`,
          value: response.data[rider].dispatch_id,
        }));
      setRiderDropDown(options);
    });
  }, [dispatch]);

  const [split, setSplit] = React.useState([
    { id: uuidv4(), qty1: "", qty2: "", vendor: lab, rider: riderDropdown },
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

  const handleAdd = () => {
    console.log("add");
    setSplit([
      ...split,
      { id: uuidv4(), qty1: "", qty2: "", vendor: "", rider: "" },
    ]);
  };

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
  return (
    <>
      <Formik
        initialValues={{
          qty: "",
          qty2: "",
          rider: "",
          vendor: "",
          split: "",
        }}
        // validate={(values) => {
        //   const errors = {};
        //   if (!values.hospital) {
        //     errors.hospital = "Required";
        //   }
        //   return errors;
        // }}
        onSubmit={(values, actions) => {
          values.rider = values.rider.value;
          values.vendor = values.vendor.value;
          values.split = split;

          console.log("values::", values);
        }}
      >
        {({
          handleChange,
          handleSubmit,
          isSubmitting,
          values,
          resetForm,
          setFieldValue,
          handleBlur,
          errors,
          touched,
        }) => (
          <Form>
            {split.map((sp) => (
              <div className={style.mainContainer} key={sp.id}>
                <>
                  {items.length > 1 && (
                    <div onClick={() => handleRemove(sp.id)}>
                      <FaMinus
                        size={25}
                        color="brown"
                        style={{ cursor: "pointer", marginRight: "5px" }}
                      />
                    </div>
                  )}
                  <div onClick={handleAdd}>
                    <GoPlus
                      size={30}
                      color="brown"
                      style={{ cursor: "pointer" }}
                    />
                  </div>
                  <div className={style.container}>
                    <div className={style.innerContainer}>
                      <div className={`${style.formInput} shadow-none`}>
                        <SelectField
                          className={style.input}
                          name="vendor"
                          options={lab}
                          onChange={setFieldValue}
                          value={sp.vendor}
                          placeholder="Find Vendor"
                          onBlur={handleBlur}
                        />
                      </div>
                      <div>
                        <Form.Group
                          controlId="quantity"
                          // className={style.assign}
                        >
                          <Form.Control
                            type="text"
                            placeholder="Assign Quantity"
                            name="qty"
                            value={sp.qty1}
                            onChange={(event) =>
                              handleChangeInput(split.id, event)
                            }
                            className={`${style.input} rounded`}
                          ></Form.Control>
                        </Form.Group>
                      </div>
                      <TbArrowsLeftRight size={30} color="brown" />
                      <div className={`${style.formInput} shadow-none`}>
                        <SelectField
                          className={style.input}
                          name="rider"
                          options={riderDropdown}
                          onChange={setFieldValue}
                          value={sp.rider}
                          placeholder="Find Dispatch Rider"
                          onBlur={handleBlur}
                        />
                      </div>
                      <div>
                        <Form.Group
                          controlId="quantity"
                          // className={style.assign}
                        >
                          <Form.Control
                            type="text"
                            placeholder="Assign Quantity"
                            name="qty2"
                            value={sp.qty2}
                            onChange={(event) =>
                              handleChangeInput(split.id, event)
                            }
                            className={`${style.input} rounded`}
                          ></Form.Control>
                        </Form.Group>
                      </div>
                    </div>
                  </div>
                </>
              </div>
            ))}
            <div className="d-flex justify-content-end align-items-center me-5 mb-3">
              <button
                className={style.button}
                type="submit"
                onClick={handleSubmit}
              >
                Process
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </>
  );
};

export default ProcessCardSplit;
