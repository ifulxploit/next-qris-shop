"use client";

import { QRCodeSVG } from "qrcode.react";

export default function QrBox({ value }: { value: string }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="rounded-2xl bg-white p-4 border shadow-sm">
        <QRCodeSVG value={value} size={240} />
      </div>
      <p className="text-sm text-gray-600">
        Scan QR ini dengan aplikasi e-wallet / m-banking untuk simulasi.
      </p>
    </div>
  );
}
