import { useEffect } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";
import toast from "react-hot-toast";
import axios from "axios";

export default function ScanQR() {
  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      "reader",
      {
        fps: 10,
        qrbox: 250,
      },
      false
    );

    scanner.render(
      async (decodedText) => {
        try {
          const res = await axios.patch(
            `/api/reservations/checkin/${decodedText}`
          );

          toast.success(res.data.message);
        } catch (err) {
          toast.error(
            err.response?.data?.message ||
              "Check-in failed"
          );
        }
      },
      () => {}
    );

    return () => {
      try {
        scanner.clear();
      } catch (err) {
        console.log("Scanner cleanup skipped");
      }
    };
  }, []);

  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-bold">
        Scan Reservation QR
      </h1>

      <div
        id="reader"
        style={{
          width: "400px",
          margin: "0 auto",
        }}
      />
    </div>
  );
}