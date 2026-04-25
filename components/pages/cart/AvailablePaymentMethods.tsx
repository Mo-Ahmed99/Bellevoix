export default function AvailablePaymentMethods() {
  return (
    <div className="w-full flex flex-col items-center gap-4">
      <h5>Available Payment Methods</h5>
      <div className="flex flex-row items-center gap-4">
        <span className="icon-[logos--visa] w-[40px] h-[20px]"></span>
        <span className="icon-[logos--mastercard] w-[40px] h-[20px]"></span>
        <span className="icon-[logos--apple-pay] w-[40px] h-[20px]"></span>
        <span className="icon-[logos--google-pay] w-[40px] h-[20px]"></span>
      </div>
    </div>
  );
}
