import { QrReader } from "react-qr-reader";

function QRScanner({ onScan }) {
  return (
    <QrReader
      onResult={(result) => {
        if (result) onScan(result?.text);
      }}
    />
  );
}

export default QRScanner;