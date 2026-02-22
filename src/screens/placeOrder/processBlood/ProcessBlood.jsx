import * as React from "react";
import ProcessCard from "../../../components/orders/process/ProcessCard";
import style from "./Process.module.scss";

import PropTypes from "prop-types";
import { styled } from "@mui/material/styles";
import RadioGroup, { useRadioGroup } from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
// import { makeStyles } from "@mui/material/styles";
import { red, green } from "@mui/material/colors";
import ProcessCardSplit from "../../../components/orders/process/ProcessCardSplit";
import ProcessCardSingle from "../../../components/orders/process/ProcessCardSingle";

// const useStyles = makeStyles((theme) => ({
//   root: {},
// }));

const ProcessOrder = () => {
  // const classes = useStyles();

  let checked;
  const StyledFormControlLabel = styled((props) => (
    <FormControlLabel {...props} />
  ))(({ _theme, checked }) => ({
    ".MuiFormControlLabel-label": checked && {
      color: "black",
    },
  }));

  function MyFormControlLabel(props) {
    const radioGroup = useRadioGroup();

    checked = false;

    if (radioGroup) {
      checked = radioGroup.value === props.value;
    }

    return <StyledFormControlLabel checked={checked} {...props} />;
  }

  MyFormControlLabel.propTypes = {
    /**
     * The value of the component.
     */
    value: PropTypes.any,
  };

  // const [split, setSplit] = React.useState([ProcessCardSplit]);

  // const handleAdd = () => {
  //   setSplit([...split, { ProcessCardSplit }]);
  // };

  return (
    <div style={{ width: "97%" }}>
      <p className={style.header}>BEST MATCH</p>
      <ProcessCard
        id={"1"}
        name="AirCo"
        address="50A Willie Omiyi St, 
        Animashaun 101241, 
        Lagos"
        dispatchName="Mr. John Timothy"
        dispatchAddress="6 Thomas St, West 101245, Lagos"
        time="35 MINS"
      />

      <ProcessCard
        id={"2"}
        name="AirCo"
        address="50A Willie Omiyi St, 
        Animashaun 101241, 
        Lagos"
        dispatchName="Mr. John Timothy"
        dispatchAddress="6 Thomas St, West 101245, Lagos"
        time="35 MINS"
        best="BEST MATCH"
      />

      <ProcessCard
        id={"3"}
        name="AirCo"
        address="50A Willie Omiyi St, 
        Animashaun 101241, 
        Lagos"
        dispatchName="Mr. John Timothy"
        dispatchAddress="6 Thomas St, West 101245, Lagos"
        time="35 MINS"
      />

      <p className={style.header}>CUSTOM MATCH</p>

      <RadioGroup name="use-radio-group" defaultValue="single">
        <MyFormControlLabel
          value="single"
          label="SINGLE DELIVERY"
          control={
            <Radio
              sx={{
                color: "gray",
                "&.Mui-checked": {
                  color: red[900],
                },
              }}
            />
          }
        />
        <ProcessCardSingle
          name="AirCo"
          address="50A Willie Omiyi St, 
          Animashaun 101241, 
          Lagos"
          dispatchName="Mr. John Timothy"
          dispatchAddress="6 Thomas St, West 101245, Lagos"
          time="35 MINS"
        />
        <MyFormControlLabel
          value="split"
          label="SPLIT DELIVERY"
          control={
            <Radio
              sx={{
                color: "gray",
                "&.Mui-checked": {
                  color: red[900],
                },
              }}
            />
          }
        />
        {/* {split.map(() => (
          <> */}
        <ProcessCardSplit />
        {/* </>
        ))} */}
      </RadioGroup>
    </div>
  );
};

export default ProcessOrder;
