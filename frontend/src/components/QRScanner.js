import { useEffect } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";

function QRScanner({ onScan }) {

  useEffect(() => {

    const scanner = new Html5QrcodeScanner(
      "reader",
      { fps: 10, qrbox: 250 },
      false
    );

    scanner.render(
      (decodedText) => {
        onScan(decodedText);
        scanner.clear();
      },
      (error) => {
        console.log(error);
      }
    );

    return () => scanner.clear();

  }, [onScan]);

  return (
    <div>
      <div id="reader"></div>
    </div>
  );
}

export default QRScanner;