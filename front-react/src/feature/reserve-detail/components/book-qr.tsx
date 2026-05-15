import style from "./book-qr.module.css";
import QRCode from "qrcode.react";

export const BookQR = (props: { bookingId: string }) => {
  return (
    <div className={style.container}>
      <QRCode value={props.bookingId} size={256} />
    </div>
  );
};
