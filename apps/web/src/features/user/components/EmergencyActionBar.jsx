import { PhoneCall, ShieldAlert, Siren } from "lucide-react";

import Button from "../../../components/ui/Button";

export default function EmergencyActionBar({ onSos, onCall, onShare }) {
  return (
    <div className="fixed inset-x-4 bottom-4 z-40 mx-auto grid max-w-3xl grid-cols-3 gap-2 rounded-[24px] border border-white/10 bg-[#0A0F18]/90 p-2 shadow-2xl backdrop-blur-2xl">
      <Button variant="danger" className="px-2" onClick={onSos}>
        <Siren size={17} />
        SOS
      </Button>
      <Button variant="secondary" className="px-2" onClick={onCall}>
        <PhoneCall size={17} />
        Call
      </Button>
      <Button variant="outline" className="px-2" onClick={onShare}>
        <ShieldAlert size={17} />
        Share
      </Button>
    </div>
  );
}
