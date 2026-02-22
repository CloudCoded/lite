import React from 'react';
import styles from './Info.module.scss';
import { RiFileList2Line } from 'react-icons/ri';

const Info2 = () => {
  return (
    <div className={styles.container}>
      <div>
        <p className={styles.header}>Recently Viewed:</p>
        <div className={styles.icon}>
          <RiFileList2Line className="me-2" size={18} />
          <p className={styles.item}>Initiate a Refund</p>
        </div>
      </div>
    </div>
  );
};

export default Info2;
