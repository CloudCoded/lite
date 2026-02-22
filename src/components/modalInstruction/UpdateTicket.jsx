import React, { useEffect, useState } from "react";
import { Col, Form, Row } from "react-bootstrap";
import { GiTicket } from "react-icons/gi";
import { BsFillReplyAllFill } from "react-icons/bs";
import { MdOutlineStickyNote2, MdCallMerge } from "react-icons/md";
import { HiMail, HiDotsVertical } from "react-icons/hi";
import { RiDeleteBin6Line, RiShareForwardFill } from "react-icons/ri";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import style from "./Update.module.scss";
import { Formik } from "formik";

const statuses = [
  {
    value: "open",
    label: "Open",
  },
  {
    value: "close",
    label: "Close",
  },
];

const UpdateTicket = (props) => {
  const [status, setStatus] = useState("open");
  const [actions, setActions] = useState(false);

  const handleToggle = () => {
    if (actions) {
      setActions(false);
    } else {
      setActions(true);
    }
  };

  useEffect(() => {
    let options = statuses?.map((status, index) => ({
      label: status?.label,
      value: status?.value,
    }));
    setStatus(options);
  }, []);
  return (
    <div>
      <Row>
        <Col md={9}>
          <div className={style.breadcrumb}>
            <GiTicket size={30} className={style.icon} />
            <p className={style.allticket} onClick={() => props.onClick()}>
              All Tickets
            </p>
            <p>{">"}</p>
            <p>{props.id}</p>
            <HiMail size={25} />
            <p className={style.overdue}>Overdue by 2 days</p>
          </div>
          <div className={style.innerContainer}>
            <p className={style.desc}>
              Need to change my hospital's shipping address
            </p>
            <div>
              <p className={style.hospital}>{props.hospital}</p>
              <p className={style.date}>
                2 days ago [Wed 08/04/2022 at 08:15AM]{" "}
              </p>
            </div>
          </div>
          <div className={style.messageContainer}>
            <p style={{ width: "80%" }}>{props.description}</p>
          </div>
          <div className={style.toggle}>
            {actions && (
              <div className={style.actions}>
                <div className={style.btn}>
                  <BsFillReplyAllFill size={20} />
                  <p>Reply</p>
                </div>
                <div className={style.dash}></div>
                <div className={style.btn}>
                  <MdOutlineStickyNote2 size={20} />
                  <p>Add Note</p>
                </div>
                <div className={style.dash}></div>
                <div className={style.btn}>
                  <RiShareForwardFill size={20} />
                  <p>Forward</p>
                </div>
                <div className={style.dash}></div>
                <div className={style.btn}>
                  <IoMdCheckmarkCircleOutline size={20} />
                  <p>Close</p>
                </div>
                <div className={style.dash}></div>
                <div className={style.btn}>
                  <MdCallMerge size={20} />
                  <p>Merge</p>
                </div>
                <div className={style.dash}></div>
                <div className={style.btn}>
                  <RiDeleteBin6Line size={20} />
                  <p>Delete</p>
                </div>
              </div>
            )}
            <HiDotsVertical
              className={style.dot}
              size={40}
              onClick={handleToggle}
            />
          </div>
        </Col>
        <Col md={3} className={style.updateCard}>
          <Formik
            initialValues={{ email: "", password: "" }}
            onSubmit={(values, { setSubmitting }) => {
              //   dispatch(login(values, setSubmitting));
            }}
          >
            {({
              values,
              errors,
              touched,
              handleChange,
              setFieldValue,
              handleBlur,
              handleSubmit,
              isSubmitting,
            }) => (
              <Form onSubmit={handleSubmit}>
                <p className={style.formHeader}>Ticket Options</p>
                <Form.Group controlId="email" className={`${style.group} mb-3`}>
                  <Form.Label className={style.label}>Type</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder={props.reason}
                    name="reason"
                    onChange={handleChange}
                    disabled
                    className={`${style.input} rounded p-2 shadow-none`}
                  ></Form.Control>
                </Form.Group>

                <Form.Group controlId="email" className={`${style.group} mb-3`}>
                  <Form.Label className={style.label}>Status</Form.Label>
                  <Form.Select
                    className={`${style.input} rounded p-2 shadow-none`}
                  >
                    <option value="open">Open</option>
                    <option value="close">Close</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group controlId="email" className={`${style.group} mb-3`}>
                  <Form.Label className={style.label}>Priority</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder={props.priority}
                    name="priority"
                    onChange={handleChange}
                    disabled
                    className={`${style.input} rounded p-2 shadow-none`}
                  ></Form.Control>
                </Form.Group>

                <Form.Group controlId="email" className={`${style.group} mb-3`}>
                  <Form.Label className={style.label}>Assign to</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder={props.assign}
                    name="assign"
                    onChange={handleChange}
                    disabled
                    className={`${style.input} rounded p-2 shadow-none`}
                  ></Form.Control>
                </Form.Group>

                <button
                  type="submit"
                  className={` shadow-none  ${style.actionBtn} ${style.reject}`}
                  onClick={handleSubmit}
                >
                  Update
                </button>
              </Form>
            )}
          </Formik>
        </Col>
      </Row>
    </div>
  );
};

export default UpdateTicket;
