import React, { useState, useEffect } from "react";
import axios from "axios";
import styles from "./Upload.module.scss";
import {
  orderCreateSuccessToast,
  uploadInventoryToast,
  somethingWentWrongToast,
  addInventoryToast,
} from "../../components/NotificationToast";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import CircularLoader from "../../components/Loader/CircularLoader";
import axiosClient from "../../service/axios";
import { IoChevronBackCircle } from "react-icons/io5";
import pdf from '../../assets/images/pdf.png'
import Modal from "./Modal";

const Upload = () => {
  const { id } = useParams();
  const location = useLocation();
  const selectedItems = location.state;
  const [selectedItem, setSelectedItem] = useState("");
  const [pricePerUnit, setPricePerUnit] = useState("");
  const [qttyUnit, setQttyPerUnit] = useState("");
  const [itemsList, setItemsList] = useState([]);
  const [newList, setNewList] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalImage, setModalImage] = useState("");

  const openModal = (image) => {
    setModalImage(image);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Fetch data for the selected ID
        const response = await axiosClient.get(
          `https://plus.lifebank.ng/lite/v2/api/admin/vendor/bulk/list/${id}`
        );

        setItemsList(response.data.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };

    // Fetch data when the component mounts
    fetchData();
  }, [id]);

  const handleAdd = () => {
    // Check if both selectedItem and pricePerUnit are truthy before adding the new item
    if (selectedItem && pricePerUnit && qttyUnit) {
      const newItem = {
        item: selectedItem,
        cost: pricePerUnit,
        quantity: qttyUnit,
      };

      setItemsList([...itemsList, newItem]);
      setNewList([...newList, newItem]);

      // Clear input fields after adding the new item
      setSelectedItem("");
      setPricePerUnit("");
      setQttyPerUnit("");
    } else {
      addInventoryToast();
    }
  };

  const goBack = () => {
    navigate(`/inventory-upload`);
  };

  const handleDelete = (index) => {
    const updatedItemsList = [...newList];
    updatedItemsList.splice(index, 1);
    setNewList(updatedItemsList);
  };

  const handleSubmit = async () => {
    try {
      if (newList.length === 0) {
        uploadInventoryToast();
        return;
      }
      // Assuming I have the vendor ID stored in a variable called id
      // const id = 1;

      // Make a POST request to the endpoint with the newList data
      const response = await axiosClient.post(
        `https://plus.lifebank.ng/lite/v2/api/admin/vendor/bulk/upload/${id}`,
        {
          selectedItems: newList,
        }
      );

      if (response.status === 200) {
        orderCreateSuccessToast();

        setTimeout(() => {
          navigate(`/inventory-upload`);
        }, 5000);
      } else {
        somethingWentWrongToast();
      }

      // Clear the newList array
      setNewList([]);
    } catch (error) {
      console.error("Error submitting data:", error);
      somethingWentWrongToast();
    }
  };

  if (loading) {
    return (
      <div>
        <CircularLoader />
      </div>
    );
  }
  const Image = selectedItems.filename;
  const isImage = /\.(jpeg|jpg|png|gif|bmp)$/i.test(Image);
  const isPDF = Image.toLowerCase().endsWith(".pdf");

  const imageLink = () => {
    window.open(Image, "_blank");
  };

  return (
    <>
      <div className={styles.purchaseOrderText} onClick={goBack}>
        <IoChevronBackCircle />
      </div>
      <div className={styles.uploadCon}>
        <div className={styles.imagecontainer}>
          <div className={styles.boxShadow}>
            {isPDF ? (
              // <div onClick={() => openModal(Image)}>
              <img src={pdf} alt="po_image" className={styles.imagedetails} />
            ) : (
              // </div>
              isImage && (
                // <div onClick={() => openModal(Image)}>
                <img
                  src={Image}
                  alt="po_image"
                  className={styles.imagedetails}
                />
                // </div>
              )
            )}
          </div>

          <button onClick={imageLink} className={styles.imgBtn}>
            VIEW IMAGE
          </button>
        </div>

        <div className={styles.updateCon}>
          <div className={styles.productContainer}>
            <div className={styles.header}>
              <h1>INVENTORY UPDATE</h1>
            </div>

            <div className={styles.productList}>
              <div className={styles.select}>
                <select
                  value={selectedItem}
                  onChange={(e) => setSelectedItem(e.target.value)}
                >
                  <option value="">Select Item</option>
                  {itemsList.map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.priceQtty}>
                <div className={styles.priceInput}>
                  <input
                    type="text"
                    placeholder="Price per unit"
                    value={pricePerUnit}
                    onChange={(e) => setPricePerUnit(e.target.value)}
                  />
                </div>

                <div className={styles.quantityControl}>
                  <div className={styles.plusMinus}>
                    <input
                      type="text"
                      placeholder="Quantity"
                      value={qttyUnit}
                      onChange={(e) => setQttyPerUnit(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.addButton} onClick={handleAdd}>
              Add
            </div>
          </div>

          {/* Scrollable container to display added items */}
          <div className={styles.submit}>
            <div className={styles.scrollableContainer} hover>
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Price per unit</th>
                    <th>Quantity</th>
                    <th>Remove</th>
                  </tr>
                </thead>
                <tbody>
                  {newList.map((item, index) => (
                    <tr key={index}>
                      <td>{item.item}</td>
                      <td>{item.cost}</td>
                      <td>{item.quantity}</td>
                      <td>
                        <button
                          className={styles.button}
                          onClick={() => handleDelete(index)}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className={styles.btnCon} onClick={handleSubmit}>
              <div className={styles.buttonText}>UPDATE</div>
            </div>
          </div>
        </div>

        {/* Modal */}
        {/* <Modal isOpen={isModalOpen} onClose={closeModal}>
          <img src={modalImage} alt="po_image" className={styles.modalImage} />
        </Modal> */}
      </div>
    </>
  );
};

export default Upload;
