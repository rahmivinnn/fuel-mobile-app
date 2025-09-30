
import React, { useState } from "react";
import { MapPin } from "lucide-react";
import { MapComponent } from "@/components/map-component";
import { Button } from "@/components/ui/button";

export function CheckoutScreen() {
  // Placeholder state values
  const [address, setAddress] = useState("Lorem ipsum");
  const [phone, setPhone] = useState("923556688");
  const [vehicleColor, setVehicleColor] = useState("Vehicle Color");
  const [vehicleBrand, setVehicleBrand] = useState("Toyota");
  const [numberPlate, setNumberPlate] = useState("Abc 123");
  const [fuelType, setFuelType] = useState("Petrol");
  const [quantity, setQuantity] = useState("10 liters");
  const [deliveryTime, setDeliveryTime] = useState("Instant");

  // Dummy, for now
  const fuelTypes = ["Petrol", "Diesel"];
  const deliveryTimes = ["Instant", "Scheduled"];

  return (
    <div className="min-h-screen bg-[#141414] text-white pb-6">
      <div className="flex items-center py-6 px-3">
        <button
          className="flex items-center justify-center rounded-full w-9 h-9 border border-[#444]"
          aria-label="Back"
        >
          <svg width="20" height="20" fill="none" stroke="#fff" strokeWidth={2} viewBox="0 0 24 24">
            <path d="M15 18l-6-6 6-6"/>
          </svg>
        </button>
        <h1 className="flex-1 text-center font-bold text-2xl -ml-9">Checkout</h1>
      </div>

      {/* Progress Bar */}
      <div className="w-full flex items-center justify-around px-7 mb-6">
        <StepCircle step={1} active label="Order" />
        <StepSeparator />
        <StepCircle step={2} label="Order summary" />
        <StepSeparator />
        <StepCircle step={3} label="Payment" />
      </div>

      {/* Mapbox */}
      <div className="rounded-2xl overflow-hidden border border-[#222] mb-6 mx-4" style={{ height: 210 }}>
        <MapComponent 
          stations={[
            { id: "me", name: "Me", location: { lat: -6.180392, lng: 106.825153 }},
          ]}
          center={[106.825153, -6.180392]}
        />
      </div>

      <form
        className="mx-4 space-y-5"
        onSubmit={e => {
          e.preventDefault();
          // handleNextStep();
          alert("Next step!");
        }}
      >
        <InputLabel label="Address" />
        <input
          className="bg-[#222] rounded-xl px-5 py-3 w-full text-lg outline-none border border-[#333] mb-3 placeholder:text-[#bbb]"
          value={address}
          onChange={e => setAddress(e.target.value)}
          placeholder="Enter address"
        />

        <InputLabel label="Phone Number" />
        <input
          className="bg-[#222] rounded-xl px-5 py-3 w-full text-lg outline-none border border-[#333] mb-3 placeholder:text-[#bbb]"
          value={phone}
          onChange={e => setPhone(e.target.value)}
          placeholder="Enter phone"
        />

        <div className="flex gap-2">
          <div className="flex-1">
            <InputLabel label="Vehicle Color" />
            <input
              className="bg-[#222] rounded-xl px-5 py-3 w-full text-lg outline-none border border-[#333] mb-3 placeholder:text-[#bbb]"
              value={vehicleColor}
              onChange={e => setVehicleColor(e.target.value)}
              placeholder="Vehicle Color"
            />
          </div>
          <div className="flex-1">
            <InputLabel label="Vehicle Brand" />
            <input
              className="bg-[#222] rounded-xl px-5 py-3 w-full text-lg outline-none border border-[#333] mb-3 placeholder:text-[#bbb]"
              value={vehicleBrand}
              onChange={e => setVehicleBrand(e.target.value)}
              placeholder="Vehicle Brand"
            />
          </div>
        </div>
        <div className="flex gap-2">
          <div className="flex-1">
            <InputLabel label="Number Plate" />
            <input
              className="bg-[#222] rounded-xl px-5 py-3 w-full text-lg outline-none border border-[#333] mb-3 placeholder:text-[#bbb]"
              value={numberPlate}
              onChange={e => setNumberPlate(e.target.value)}
              placeholder="Number Plate"
            />
          </div>
          <div className="flex-1">
            <InputLabel label="Fuel Type" />
            <select
              className="bg-[#222] rounded-xl px-5 py-3 w-full text-lg outline-none border border-[#333] mb-3 text-white"
              value={fuelType}
              onChange={e => setFuelType(e.target.value)}
            >
              {fuelTypes.map(f => <option value={f} key={f}>{f}</option>)}
            </select>
          </div>
        </div>
        <div className="flex gap-2">
          <div className="flex-1">
            <InputLabel label="Quantity" />
            <input
              className="bg-[#222] rounded-xl px-5 py-3 w-full text-lg outline-none border border-[#333] mb-3 placeholder:text-[#bbb]"
              value={quantity}
              onChange={e => setQuantity(e.target.value)}
              placeholder="Quantity"
            />
          </div>
          <div className="flex-1">
            <InputLabel label="Delivery Time" />
            <select
              className="bg-[#222] rounded-xl px-5 py-3 w-full text-lg outline-none border border-[#333] mb-3 text-white"
              value={deliveryTime}
              onChange={e => setDeliveryTime(e.target.value)}
            >
              {deliveryTimes.map(t => (
                <option value={t} key={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>
        <Button 
          className="w-full mt-1 rounded-full py-4 font-bold text-lg bg-[#20D262] hover:bg-[#16b655] transition"
          type="submit"
        >
          Save &amp; Continue
        </Button>
      </form>
    </div>
  );
}

// Stepper Components
function StepCircle({ step, label, active }: { step: number; label: string; active?: boolean }) {
  return (
    <div className="flex flex-col items-center">
      <span className={`w-8 h-8 flex items-center justify-center rounded-full border-2 text-lg font-semibold ${active ? "border-[#20D262] text-[#20D262] bg-[#161616]" : "border-[#444] text-[#aaa] bg-[#181818]"}`}>
        {step}
      </span>
      <span className={`text-xs mt-2 ${active ? "text-[#20D262] font-semibold" : "text-[#999]"}`}>{label}</span>
    </div>
  );
}
function StepSeparator() {
  return <div className="w-10 h-0.5 bg-[#20D262] rounded-full mx-1 my-2" />;
}
function InputLabel({ label }: { label: string }) {
  return <label className="text-[1rem] font-medium mb-1">{label}</label>;
}

export default CheckoutScreen;
