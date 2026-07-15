const Reservation = require(
  "../models/Reservation"
);
const isTimeOverlapping = (
  existingTime,
  requestedTime
) => {
  const [eh, em] =
    existingTime
      .split(":")
      .map(Number);

  const [rh, rm] =
    requestedTime
      .split(":")
      .map(Number);

  const existingMinutes =
    eh * 60 + em;

  const requestedMinutes =
    rh * 60 + rm;

  return (
    requestedMinutes >=
      existingMinutes &&
    requestedMinutes <
      existingMinutes + 120
  );
};

const getAvailableTables =
  async (
    restaurantId,
    reservationDate,
    reservationTime,
    allTables
  ) => {
    const reservations =
      await Reservation.find({
        restaurant: restaurantId,
        reservationDate,
        status: "booked",
      });

    const overlappingReservations =
  reservations.filter(
    (reservation) =>
      isTimeOverlapping(
        reservation.reservationTime,
        reservationTime
      )
  );

const reservedTableIds =
  overlappingReservations.flatMap(
    (reservation) =>
      reservation.tables.map(
        (table) =>
          table.toString()
      )
  );

    const availableTables =
      allTables.filter(
        (table) =>
          !reservedTableIds.includes(
            table._id.toString()
          )
      );

    return availableTables;
  };

module.exports =
  getAvailableTables;