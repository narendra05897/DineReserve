exports.reservationCreatedTemplate =
  ({
    name,
    restaurantName,
    reservationDate,
    reservationTime,
    guestCount,
  }) => {
    return `
      <h2>Reservation Confirmed</h2>

      <p>Hello ${name},</p>

      <p>
        Your reservation at
        <strong>${restaurantName}</strong>
        has been created successfully.
      </p>

      <p>
        <strong>Date:</strong>
        ${reservationDate}
      </p>

      <p>
        <strong>Time:</strong>
        ${reservationTime}
      </p>

      <p>
        <strong>Guests:</strong>
        ${guestCount}
      </p>

      <p>
        Thank you for using
        DineReserve.
      </p>
    `;
  };

  exports.reservationCancelledTemplate =
  ({
    name,
    restaurantName,
  }) => {
    return `
      <h2>Reservation Cancelled</h2>

      <p>Hello ${name},</p>

      <p>
        Your reservation at
        <strong>${restaurantName}</strong>
        has been cancelled.
      </p>

      <p>
        We hope to serve you again.
      </p>
    `;
  };