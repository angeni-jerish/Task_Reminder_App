import React, { useState } from "react";
import { Calendar } from "react-native-calendars";

const ChooseDate = ({ setFormattedDate }) => {
  const [selected, setSelected] = useState("");

  return (
    <Calendar
      // Sets date info when a date is selected on the calendar
      onDayPress={(day) => {
        console.log(day); //used to troubleshoot
        setSelected(day.dateString);
        setFormattedDate(day.dateString);
      }}
      markedDates={{
        [selected]: {
          selected: true,
          disableTouchEvent: true,
          selectedDotColor: "blue",
        },
      }}
    />
  );
};

export default ChooseDate;
