import { CreditCard, History, LogOut, MapPin, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import { ROUTES } from "../../constants/routes";
import { getUserProfile, updateUserProfile } from "../../features/user/api/user-api";
import VehicleSelector from "../../features/user/components/VehicleSelector";
import { useAuthStore } from "../../store/auth-store";

const demoHistory = [
  { id: "REQ-2041", issue: "Flat tire", date: "Today", amount: "₹450", status: "Completed" },
  { id: "REQ-1988", issue: "Battery", date: "12 May", amount: "₹700", status: "Completed" },
];

export default function UserProfilePage() {
  const navigate = useNavigate();
  const { phone, logout } = useAuthStore();
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState({
    name: "",
    phone,
    vehicleType: "car",
    vehicleNumber: "",
    emergencyContactName: "",
    emergencyContactPhone: "",
    address: "",
  });

  useEffect(() => {
    getUserProfile()
      .then((user) => {
        const contact = user?.emergencyContacts?.[0] || {};
        setProfile((current) => ({
          ...current,
          name: user?.name || "",
          phone: user?.phone || phone,
          vehicleType: user?.vehicleType || "car",
          vehicleNumber: user?.vehicleNumber || "",
          emergencyContactName: contact.name || "",
          emergencyContactPhone: contact.phone || "",
          address: user?.defaultLocation?.address || "",
        }));
      })
      .catch(() => {});
  }, [phone]);

  const updateField = (field, value) => setProfile((current) => ({ ...current, [field]: value }));

  const saveProfile = async () => {
    setSaving(true);
    try {
      await updateUserProfile({
        name: profile.name,
        vehicleType: profile.vehicleType,
        vehicleNumber: profile.vehicleNumber,
        emergencyContacts: profile.emergencyContactPhone
          ? [
              {
                name: profile.emergencyContactName || "Emergency contact",
                phone: profile.emergencyContactPhone,
              },
            ]
          : [],
      });
    } catch (error) {
      console.error("Profile save failed", error);
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate(ROUTES.PUBLIC.LANDING);
  };

  return (
    <main className="min-h-screen bg-[#0A0F18] px-4 pb-28 pt-5 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#30D158]">User profile</p>
            <h1 className="mt-2 text-4xl font-black sm:text-5xl">Identity and safety</h1>
            <p className="mt-2 text-white/50">Manage vehicle, emergency contacts, history, and payment readiness.</p>
          </div>
          <Button variant="ghost" onClick={handleLogout}>
            <LogOut size={17} />
            Logout
          </Button>
        </header>

        <section className="mt-6 grid gap-5 lg:grid-cols-[1fr_0.85fr]">
          <Card>
            <h2 className="text-2xl font-black">Personal details</h2>
            <div className="mt-5 grid gap-4">
              <input value={profile.name} onChange={(event) => updateField("name", event.target.value)} placeholder="Full name" className="rounded-2xl border border-white/10 bg-black/25 px-4 py-4 outline-none focus:border-[#FF9F0A]" />
              <input value={profile.phone} disabled className="rounded-2xl border border-white/10 bg-black/25 px-4 py-4 text-white/45 outline-none" />
              <VehicleSelector value={profile.vehicleType} onChange={(value) => updateField("vehicleType", value)} />
              <input value={profile.vehicleNumber} onChange={(event) => updateField("vehicleNumber", event.target.value.toUpperCase())} placeholder="Vehicle number" className="rounded-2xl border border-white/10 bg-black/25 px-4 py-4 outline-none focus:border-[#FF9F0A]" />
              <Button disabled={saving} onClick={saveProfile}>{saving ? "Saving..." : "Save profile"}</Button>
            </div>
          </Card>

          <div className="space-y-5">
            <Card>
              <ShieldCheck className="text-[#30D158]" />
              <h2 className="mt-4 text-2xl font-black">Emergency contact</h2>
              <div className="mt-5 grid gap-3">
                <input value={profile.emergencyContactName} onChange={(event) => updateField("emergencyContactName", event.target.value)} placeholder="Contact name" className="rounded-2xl border border-white/10 bg-black/25 px-4 py-4 outline-none focus:border-[#FF9F0A]" />
                <input value={profile.emergencyContactPhone} onChange={(event) => updateField("emergencyContactPhone", event.target.value)} placeholder="Contact phone" className="rounded-2xl border border-white/10 bg-black/25 px-4 py-4 outline-none focus:border-[#FF9F0A]" />
              </div>
            </Card>

            <Card>
              <MapPin className="text-[#FF9F0A]" />
              <h2 className="mt-4 text-2xl font-black">Saved address</h2>
              <input value={profile.address} onChange={(event) => updateField("address", event.target.value)} placeholder="Home / frequent route" className="mt-4 w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-4 outline-none focus:border-[#FF9F0A]" />
            </Card>
          </div>
        </section>

        <section className="mt-6 grid gap-5 lg:grid-cols-2">
          <Card>
            <div className="flex items-center gap-2">
              <History className="text-white/60" />
              <h2 className="text-2xl font-black">Request history</h2>
            </div>
            <div className="mt-5 space-y-3">
              {demoHistory.map((item) => (
                <div key={item.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex justify-between gap-3">
                    <span className="font-bold">{item.issue}</span>
                    <span className="text-[#30D158]">{item.status}</span>
                  </div>
                  <p className="mt-1 text-sm text-white/45">{item.id} · {item.date}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-2">
              <CreditCard className="text-white/60" />
              <h2 className="text-2xl font-black">Payment history</h2>
            </div>
            <div className="mt-5 space-y-3">
              {demoHistory.map((item) => (
                <div key={item.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <span>{item.issue}</span>
                  <span className="font-black">{item.amount}</span>
                </div>
              ))}
            </div>
          </Card>
        </section>
      </div>
    </main>
  );
}
