export default function DaySelection(dayIndex, selectedDays, setSelectedDays) {
    const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const currentDay = daysOfWeek[dayIndex];

    {/* Checks which of the days in daysOfWeek have been selected, added to updatedDays*/}
    let updatedDays = [...selectedDays];

    {/* When user deselcts a day, removed from upDatedDays, else added */}
    if (updatedDays.includes(currentDay)) {
      updatedDays = updatedDays.filter((day) => day !== currentDay);
    } else {
      updatedDays.push(currentDay);
    }
  
    setSelectedDays(updatedDays);
    return updatedDays;
  }
  
  