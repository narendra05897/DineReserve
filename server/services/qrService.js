const QRCode = require(
  "qrcode"
);

const generateQRCode =
  async (
    reservationId
  ) => {
    return await QRCode.toDataURL(
      reservationId.toString()
    );
  };

module.exports = {
  generateQRCode,
};