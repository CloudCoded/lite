import React, { useState } from "react";
import styles from "./PoModal.module.css";
import { SyncOutlined } from "@ant-design/icons";
import axiosClient from "../../../service/axios";

const Modal = ({ item, id, setModal }) => {
  const [showSpinner, setShowSpinner] = useState();
  // console.log("item is here", id);

  const handleYesButton = () => {
    // dispatch(sendClaimDetails(dataItem));

    axiosClient
       .post(`/lite/v2/api/admin/po/set/${id}`, { product: item })
       .then((response) => {})
       .catch((error) => {
        console.error("Error sending data:", error);
       });

    setShowSpinner(true);
    setTimeout(() => {
      setShowSpinner(false);
      setModal(false);
    }, 1500);
  };
  const handleNoButton = () => {
    setModal(false);
  };

  if (item.length === 0) {
    return (
      <div className={styles.overlay}>
        <div className={styles.modalContent}>
          <h4 className={styles.headerModal}>Select one or more items before processing.</h4>
          <div className={styles.btnContainer}>
            <button className={styles.btn} onClick={handleNoButton}>
              OK
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.overlay}>
      <div className={styles.modalContent}>
        <h4 className={styles.headerModal}>
          You have selected{" "}
          <span className={styles.item}>
            {item.length === 1 ? "1 item" : `${item.length} items`}
          </span>{" "}
          to be processed. Do you want to continue with the process or not?
        </h4>
        <div className={styles.btnContainer}>
          <button className={styles.btn} onClick={handleYesButton}>
            {showSpinner ? <SyncOutlined spin /> : "Yes"}
          </button>
          <button className={styles.btn} onClick={handleNoButton}>
            No
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
